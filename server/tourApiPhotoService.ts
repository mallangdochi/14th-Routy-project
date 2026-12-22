import { GENERIC, ALIAS_RADIUS, canonicalName, locality, validPoint, placeDistance, parseTrailIdentity, matchesVerifiedIdentity, categoryMatches, isLowerPriorityTourCategory, rankedItems, keywordCandidates, selectTourPlace, addressVariants, exactAddressMatch, canEnrichAddress, categoryFallbackEligible, matchMetadata, matchDiagnostics, parentIntent, parentEvidence, selectParentPlace, type MatchMetadata, type ParentSelection, type PlaceAddresses, type PlaceSelection } from "./tourPlaceMatchService.js";
export { administrativeProvince, locality, compatibleProvinces, compatibleLocalities, canonicalName, parseTrailIdentity, matchesTrailAttraction, matchesCompoundAttraction, matchesPlace, matchesVerifiedIdentity, rankedItems, keywordCandidates } from "./tourPlaceMatchService.js";
import { identityHash, readTourRows, writeTourRows, readTourMapping, writeTourMapping, reserveTourCall, pauseTourCalls, secondsUntilQuotaReset, TourQuotaError, TourBudgetStoreError } from "./tourCacheStore.js";
/**
 * TourAPI 사진 조회 - 대표 이미지가 없을 때 detailImage2까지 확인하는 버전.
 * 카카오 API/프런트 UI/키 설정은 변경하지 않습니다.
 */
export type TourPhotoLicense = "Type1" | "Type3";
export type TourPhotoResult = Partial<MatchMetadata> & {
  photoStatus?: "PROVIDED"|"NO_LICENSED_IMAGE"|"NOT_FOUND"|"AMBIGUOUS"|"CLIENT_LICENSE_UNSUPPORTED";
  image: string | null;
  source: "한국관광공사 TourAPI" | null;
  contentId?: string;
  contentTypeId?: string;
  images?: string[];
  licenseType?: TourPhotoLicense;
  attribution?: string;
  sourceUrl?: string;
  photoCredits?: Record<string, string>;
  photoLicenses?: Record<string, TourPhotoLicense>;
  contentTitle?: string;
};

export type TourItem = {
  contenttypeid?: string | number;
  title?: string;
  addr1?: string;
  contentid?: string | number;
  firstimage?: string;
  firstimage2?: string;
  cpyrhtDivCd?: string;
  imgname?: string;
  copyrightHolder?: string;
  mapx?: string;
  mapy?: string;
};
type DetailPhotoItem = {
  originimgurl?: string;
  smallimageurl?: string;
  cpyrhtDivCd?: string;
  imgname?: string;
  copyrightHolder?: string;
};
type ApiPayload<T> = {
  response?: {
    header?: { resultCode?: string | number; resultMsg?: string };
    body?: { items?: { item?: T | T[] } | string; totalCount?: string | number };
  };
};

const API_ROOT = "https://apis.data.go.kr/B551011/KorService2";
const cache = new Map<string, { expires: number; data: TourPhotoResult }>();
const pending = new Map<string, Promise<TourPhotoResult>>();
const EMPTY: TourPhotoResult = { image: null, source: null };
const SUCCESS_TTL = 60 * 60 * 1000;
const NO_PHOTO_TTL = 30 * 1000;
// Once a content ID has been verified, reuse its image across name aliases.
const contentPhotos = new Map<string, { expires: number; data: TourPhotoResult }>();
type VerifiedPhoto = { item: TourItem; data: TourPhotoResult; expires: number };
const verifiedPhotos = new Map<string, VerifiedPhoto[]>();
function groupKey(name: string, address: string, category?: string): string | null {
  const area = locality(address);
  const base = canonicalName(name, address);
  // Cross-address reuse is deliberately restricted to distinctive attractions.
  if (category !== "관광" || !area.province || !area.district || parseTrailIdentity(name) ||
      base.length < 3 || GENERIC.test(base) || /(?:코스|구간|호점|분점|지점)$/u.test(base)) return null;
  return JSON.stringify([area.province, area.district, base, category]);
}

function getVerifiedEntry(name: string, address: string, lat?: number, lng?: number, category?: string) {
  const key = groupKey(name, address, category);
  if (!key || !validPoint(lat, lng)) return undefined;
  const entries = verifiedPhotos.get(key) ?? [];
  const current = entries.filter(entry => entry.expires > Date.now());
  if (current.length) verifiedPhotos.set(key, current);
  else verifiedPhotos.delete(key);
  return current.find(entry =>
    matchesVerifiedIdentity(entry.item, name, address, lat, lng) &&
    categoryMatches(entry.item, category) &&
    placeDistance(entry.item, lat, lng) <= ALIAS_RADIUS,
  );
}

/** Reuse the same verified content identity in non-photo TourAPI consumers. */
export function getVerifiedTourItem(name: string, address: string, lat?: number, lng?: number, category?: string): TourItem | undefined {
  return getVerifiedEntry(name, address, lat, lng, category)?.item;
}

function registerVerified(item: TourItem, result: TourPhotoResult, name: string, address: string, lat?: number, lng?: number, category?: string) {
  const key = groupKey(name, address, category);
  if (!key || !item.contentid || !result.image ||
      !matchesVerifiedIdentity(item, name, address, lat, lng)) return;
  if (verifiedPhotos.size >= 350 && !verifiedPhotos.has(key)) verifiedPhotos.delete(verifiedPhotos.keys().next().value ?? "");
  const entries = (verifiedPhotos.get(key) ?? []).filter(entry =>
    entry.expires > Date.now() && String(entry.item.contentid) !== String(item.contentid));
  verifiedPhotos.set(key, [...entries, { item, data: result, expires: Date.now() + SUCCESS_TTL }].slice(-6));
}

function rememberedContent(item: TourItem): TourPhotoResult | undefined {
  if (!item.contentid) return undefined;
  const entry = contentPhotos.get(String(item.contentid));
  return entry && entry.expires > Date.now() ? entry.data : undefined;
}

function rememberContent(item: TourItem, result: TourPhotoResult): TourPhotoResult {
  if (item.contentid && result.image) {
    if (contentPhotos.size >= 350) contentPhotos.delete(contentPhotos.keys().next().value ?? "");
    contentPhotos.set(String(item.contentid), { data: result, expires: Date.now() + SUCCESS_TTL });
  }
  return result;
}

export const TOUR_ATTRIBUTION = "사진: 한국관광공사 · 공공누리 제1유형";
export const TOUR_SOURCE_URL = "https://api.visitkorea.or.kr/";
export function safePhotoURL(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw) return null;
  try {
    const u = new URL(raw);
    if (u.username || u.password || u.port || !["https:", "http:"].includes(u.protocol)) return null;
    if (!(u.hostname === "visitkorea.or.kr" || u.hostname.endsWith(".visitkorea.or.kr") ||
          u.hostname === "knto.or.kr" || u.hostname.endsWith(".knto.or.kr"))) return null;
    u.protocol = "https:";
    return u.href;
  } catch { return null; }
}
export function normalizePhotoLicense(value: unknown): TourPhotoLicense | null {
  if (typeof value !== "string") return null;
  const code = value.trim().toLowerCase();
  return code === "type1" ? "Type1" : code === "type3" ? "Type3" : null;
}
export function allowedPhotoLicense(value: unknown): boolean {
  return normalizePhotoLicense(value) !== null;
}
function imageList(values: unknown[]): string[] {
  return [...new Set(values.map(safePhotoURL).filter((url): url is string => Boolean(url)))];
}
export function photoCredit(row: { imgname?: string; copyrightHolder?: string }, license: TourPhotoLicense, fallbackTitle?: string) {
  return [`사진: 한국관광공사 · 공공누리 제${license === "Type3" ? 3 : 1}유형`, row.imgname || fallbackTitle, row.copyrightHolder].filter(Boolean).join(" · ");
}
type LicensedImages = { images: string[]; credits: Record<string,string>; licenses: Record<string,TourPhotoLicense> };
function makeLicensedPhoto(item: TourItem, {images, credits, licenses}: LicensedImages): TourPhotoResult {
  if (!images[0] || !licenses[images[0]]) return EMPTY;
  return { image: images[0], images, contentId: item.contentid ? String(item.contentid) : undefined,
    contentTypeId: item.contenttypeid ? String(item.contenttypeid) : undefined,
    licenseType: licenses[images[0]], attribution: credits[images[0]],
    sourceUrl: TOUR_SOURCE_URL, photoCredits: credits, photoLicenses: licenses, contentTitle: item.title, source: "한국관광공사 TourAPI" };
}
function representativeImages(item: TourItem): LicensedImages {
  const license=normalizePhotoLicense(item.cpyrhtDivCd);
  // Type3: prefer the publisher's original image; use only the original field to avoid ambiguous thumbnail crops.
  const images=license ? imageList(license==="Type3" ? [item.firstimage] : [item.firstimage,item.firstimage2]) : [];
  const credits: Record<string,string>={}, licenses: Record<string,TourPhotoLicense>={};
  if(license) for(const url of images){credits[url]=photoCredit(item,license,item.title);licenses[url]=license;}
  return {images,credits,licenses};
}
export function bestTourImage(items: TourItem[], name: string, address: string, lat?: number, lng?: number, category?: string): TourPhotoResult {
  for (const item of rankedItems(items, name, address, lat, lng, category).slice(0,1)) {
    const existing = rememberedContent(item);
    const licensed=representativeImages(item);
    const result = existing ?? (licensed.images[0] ? rememberContent(item, makeLicensedPhoto(item, licensed)) : undefined);
    if (result?.image) {
      registerVerified(item, result, name, address, lat, lng, category);
      return result;
    }
  }
  return EMPTY;
}
export async function licensedContentPhoto(item: TourItem, key: string): Promise<TourPhotoResult> {
  const existing = rememberedContent(item);
  if (existing?.image) return existing;
  const licensed=representativeImages(item);
  if (licensed.images.length) return rememberContent(item,makeLicensedPhoto(item,licensed));
  if (!/^\d{1,20}$/u.test(String(item.contentid ?? ""))) return EMPTY;
  const details = await getItems<DetailPhotoItem>("detailImage2", { contentId: String(item.contentid), imageYN: "Y", numOfRows:"10" },key);
  const credits: Record<string,string> = {}, licenses: Record<string,TourPhotoLicense> = {};
  for(const row of details) {
    const license=normalizePhotoLicense(row.cpyrhtDivCd);
    if(!license) continue;
    for(const url of imageList(license==="Type3"?[row.originimgurl]:[row.originimgurl,row.smallimageurl])){
      // Conflicting approved metadata takes the stricter license.
      if(licenses[url]==="Type3" && license==="Type1")continue;
      licenses[url]=license;credits[url]=photoCredit(row,license,item.title);
    }
  }
  const images=Object.keys(licenses).sort((a,b)=>Number(licenses[a]==="Type3")-Number(licenses[b]==="Type3")).slice(0,10);
  return images.length ? rememberContent(item, makeLicensedPhoto(item,{images,credits,licenses})) : EMPTY;
}
// A Kakao ID is only an index hint. Every hit is checked against current location/name/type.
// Existing v1 entries remain readable; v2 does not depend on exact address formatting.
function legacyMappingKey(name:string,address:string,lat?:number,lng?:number,category?:string,kakaoId?:string) {
  return identityHash(["tour-map-v1",/^\d{1,20}$/u.test(kakaoId ?? "") ? kakaoId : null,name.trim(),address.trim(),lat??null,lng??null,category??null]);
}
function previousMappingKey(name:string,address:string,lat?:number,lng?:number,category?:string,kakaoId?:string) {
  return identityHash(/^\d{1,20}$/u.test(kakaoId??"") ? ["tour-map-v2-kakao",kakaoId] :
    ["tour-map-v2-place",canonicalName(name,address),address.trim(),lat??null,lng??null,category??null]);
}
function mappingKey(name:string,address:string,lat?:number,lng?:number,category?:string,kakaoId?:string) {
  // Shopping and tourism may refer to different KTO records of the same
  // building. Keep verified mappings scoped to the requested category.
  return identityHash(/^\d{1,20}$/u.test(kakaoId??"") ? ["tour-map-v3-kakao",kakaoId,category??null] :
    ["tour-map-v3-place",canonicalName(name,address),address.trim(),lat??null,lng??null,category??null]);
}
const resolvedMappings=new Map<string,{item:TourItem;expires:number}>();
export async function readVerifiedMapping(name:string,address:string,lat?:number,lng?:number,category?:string,kakaoId?:string,extra?:PlaceAddresses):Promise<TourItem|undefined> {
  const id=mappingKey(name,address,lat,lng,category,kakaoId);
  const validate=(item:TourItem|null|undefined)=>item?.contentid&&item.contenttypeid&&(categoryMatches(item,category)||categoryFallbackEligible(item,name,address,lat,lng,category,extra))&&matchesVerifiedIdentity(item,name,address,lat,lng,extra);
  const memory=resolvedMappings.get(id);
  if(memory&&memory.expires>Date.now()&&validate(memory.item))return memory.item;
  for(const key of [id,previousMappingKey(name,address,lat,lng,category,kakaoId),legacyMappingKey(name,address,lat,lng,category,kakaoId)]){
    const item=await readTourMapping(key) as TourItem|null;
    if(!item||!validate(item))continue;
    // An older shopping mapping for broad tourism may have hidden a higher
    // priority record. Re-evaluate it once; keep valid older primary matches.
    if(key!==id&&(!categoryMatches(item,category)||isLowerPriorityTourCategory(item,category)))continue;
    return item;
  }
  return undefined;
}
export async function saveVerifiedMapping(item:TourItem,name:string,address:string,lat?:number,lng?:number,category?:string,kakaoId?:string,extra?:PlaceAddresses) {
  if(!item.contentid||!item.contenttypeid||!(categoryMatches(item,category)||categoryFallbackEligible(item,name,address,lat,lng,category,extra))||!matchesVerifiedIdentity(item,name,address,lat,lng,extra))return;
  const id=mappingKey(name,address,lat,lng,category,kakaoId);
  if(resolvedMappings.size>=350)resolvedMappings.delete(resolvedMappings.keys().next().value??"");
  resolvedMappings.set(id,{item,expires:Date.now()+SUCCESS_TTL});
  await writeTourMapping(id,{...item});
}
export function isTourKeyConfigured() {
  return Boolean(process.env.TOUR_API_SERVICE_KEY?.trim());
}

export class TourApiError extends Error {
  readonly endpoint: string;
  readonly kind: string;
  readonly upstreamStatus?: number;
  readonly resultCode?: string;
  retryAtMs?:number;
  constructor(endpoint: string, kind: string, upstreamStatus?: number, resultCode?: string) {
    super(`TourAPI ${endpoint} ${kind}${upstreamStatus ? ` HTTP ${upstreamStatus}` : ""}${resultCode ? ` (${resultCode})` : ""}`);
    this.name = "TourApiError";
    this.endpoint = endpoint;
    this.kind = kind;
    this.upstreamStatus = upstreamStatus;
    this.resultCode = resultCode;
  }
}

// Do not print raw error stacks, URLs, provider bodies, service keys or cookies.
export function tourErrorDiagnostic(error: unknown) {
  if(error instanceof TourQuotaError)return {kind:error.message,...tourQuotaDiagnostic(error)};
  if(error instanceof TourBudgetStoreError)return {kind:error.message};
  if(error instanceof TourApiError){
    if(tourErrorStatus(error)===429)return {kind:error.kind,...tourQuotaDiagnostic(error)};
    return {endpoint:error.endpoint,kind:error.kind,upstreamStatus:error.upstreamStatus,resultCode:error.resultCode};
  }
  const message = error instanceof Error ? error.message : "";
  const safeMessage = /^(?:DAUM_IMAGE_HTTP_\d{3}|PHOTO_SERVICE_NOT_CONFIGURED|REGION_IMAGE_SERVICE_NOT_CONFIGURED|KAKAO_REST_API_KEY_MISSING|TOUR_DETAIL_UNAVAILABLE|TOUR_API_SERVICE_KEY_MISSING)$/u.test(message) ? message : undefined;
  return { kind: safeMessage ?? (error instanceof Error && ["TimeoutError", "AbortError", "TypeError", "SyntaxError"].includes(error.name) ? error.name : "UnknownError") };
}

export function tourErrorStatus(error: unknown): number {
  if (error instanceof TourQuotaError) return 429;
  if (error instanceof TourBudgetStoreError) return 503;
  if (error instanceof TourApiError && (error.upstreamStatus === 429 ||
      (error.resultCode !== undefined && /^0*(?:22|23)$/u.test(error.resultCode)))) return 429;
  if (error instanceof Error && error.message === "DAUM_IMAGE_HTTP_429") return 429;
  return 502;
}

/** Safe 429 response metadata: no provider bodies, secrets, cookies or URLs. */
export function tourQuotaDiagnostic(error:unknown){
  let quotaReason:string="RATE_LIMIT";
  let retryAtMs=Date.now()+60_000;
  let provider: {endpoint?:string;upstreamStatus?:number;resultCode?:string}={};
  if(error instanceof TourQuotaError){
    quotaReason=error.reason;retryAtMs=error.retryAtMs;
  }else if(error instanceof TourApiError){
    quotaReason=/^0*22$/u.test(error.resultCode??"")?"UPSTREAM_CODE_22":/^0*23$/u.test(error.resultCode??"")?"UPSTREAM_CODE_23":"UPSTREAM_429";
    retryAtMs=error.retryAtMs??retryAtMs;
    provider={endpoint:error.endpoint,upstreamStatus:error.upstreamStatus,resultCode:error.resultCode};
  }
  const retryAfterSeconds=Math.max(1,Math.ceil((retryAtMs-Date.now())/1000));
  return {quotaReason,retryAfterSeconds,retryAt:new Date(retryAtMs).toISOString(),...provider};
}

function safeCode(value: unknown): string | undefined {
  const code = typeof value === "number" || typeof value === "string" ? String(value).trim() : "";
  return /^[A-Za-z0-9_-]{1,30}$/u.test(code) ? code : undefined;
}
function decodedServiceKey(key: string): string {
  // URLSearchParams performs encoding itself; accept a once-encoded key as well.
  if (!/%[0-9a-f]{2}/i.test(key)) return key;
  try { return decodeURIComponent(key); } catch { return key; }
}

const searchRequests = new Map<string, Promise<unknown[]>>();
const searchResults = new Map<string, { expires: number; data: unknown[] }>();
let cacheServiceKey = "";
async function requestItems<T>(endpoint: string, params: Record<string, string>, key: string): Promise<T[]> {
  const url = new URL(`${API_ROOT}/${endpoint}`);
  const query = new URLSearchParams({
    serviceKey: decodedServiceKey(key), MobileOS: "ETC", MobileApp: "Routy",
    _type: "json", numOfRows: "30", pageNo: "1", ...params,
  });
  url.search = query.toString();
  await reserveTourCall();
  let status: number | undefined;
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(6500), headers: { Accept: "application/json" },
    });
    status = response.status;
    const raw = await response.text();
    let payload: ApiPayload<T> | undefined;
    try { payload = JSON.parse(raw) as ApiPayload<T>; } catch { /* gateway may return XML */ }
    const xmlCode = raw.match(/<(?:returnReasonCode|resultCode)>\s*([A-Za-z0-9_-]{1,30})\s*<\//i)?.[1];
    const code = safeCode(payload?.response?.header?.resultCode) ??
      safeCode((payload as { OpenAPI_ServiceResponse?: { cmmMsgHeader?: { returnReasonCode?: unknown } } } | undefined)?.OpenAPI_ServiceResponse?.cmmMsgHeader?.returnReasonCode) ?? safeCode(xmlCode);
    if (!response.ok) throw new TourApiError(endpoint, "http", status, code);
    if (code && !/^0+$/u.test(code)) throw new TourApiError(endpoint, "provider", status, code);
    if (!payload?.response?.header || !payload.response.body) {
      throw new TourApiError(endpoint, payload ? "unexpected_response" : "non_json", status, code);
    }
    const body = payload.response.body;
    const rawItems = body.items;
    const items = rawItems && typeof rawItems === "object" ? rawItems.item : undefined;
    if (items == null) {
      if (Number(body.totalCount) > 0) throw new TourApiError(endpoint, "missing_items", status, code);
      return [];
    }
    if (typeof items !== "object") throw new TourApiError(endpoint, "invalid_items", status, code);
    return (Array.isArray(items) ? items : [items]).filter(item => item && typeof item === "object");
  } catch (error) {
    const failure = error instanceof TourApiError ? error : new TourApiError(endpoint,
      error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name) ? "timeout" : "network", status);
    if(tourErrorStatus(failure)===429) {
      failure.retryAtMs=await pauseTourCalls(/^0*22$/u.test(failure.resultCode??"")?secondsUntilQuotaReset():60);
    }
    console.error("[TourAPI request]", tourErrorDiagnostic(failure));
    throw failure;
  }
}

const endpointFields: Record<string,string[]> = {
  searchKeyword2: ["title","addr1","contentid","contenttypeid","mapx","mapy","firstimage","firstimage2","cpyrhtDivCd","imgname","copyrightHolder"],
  locationBasedList2: ["title","addr1","contentid","contenttypeid","mapx","mapy","firstimage","firstimage2","cpyrhtDivCd","imgname","copyrightHolder"],
  detailCommon2: ["overview"],
  detailIntro2: "overview usetime restdate usetimeculture restdateculture playtime usetimeleports restdateleports opentime restdateshopping opentimefood restdatefood checkintime checkouttime firstmenu usefee usefeeleports usetimefestival parking parkingculture parkingleports parkinglodging parkingshopping parkingfood parkingfee expguide expagerange accomcount useseason chkbabycarriage chkpet chkcreditcard infocenter infocenterculture infocenterleports infocenterlodging reservationfood reservation reservationlodging treatmenu packing smoking kidsfacility scale scalelodging roomcount roomtype subfacility foodplace pickup refundregulation eventstartdate eventenddate eventplace agelimit spendtimefestival spendtime bookingplace saleitem fairday shopguide".split(" "),
  detailInfo2: ["infoname","infotext"],
  detailImage2: ["originimgurl","smallimageurl","cpyrhtDivCd","imgname","copyrightHolder"],
};
function cleanRows(endpoint:string,rows:unknown[]):Record<string,unknown>[] {
  const fields=endpointFields[endpoint] ?? [];
  const filtered:Record<string,unknown>[]=[];
  for(const row of rows.slice(0,100)) {
    if(!row || typeof row!=="object" || Array.isArray(row)) continue;
    const raw=row as Record<string,unknown>;
    if(endpoint==="detailImage2" && !allowedPhotoLicense(raw.cpyrhtDivCd)) continue;
    const item:Record<string,unknown>={};
    for(const field of fields) {
      const value=raw[field];
      if(["firstimage","firstimage2","originimgurl","smallimageurl"].includes(field)) {
        if(allowedPhotoLicense(raw.cpyrhtDivCd)) { const url=safePhotoURL(value);if(url)item[field]=url; }
      } else if(typeof value==="string") item[field]=value.slice(0,field==="overview" || field==="infotext" ? 12000 : 3000);
      else if(typeof value==="number" && Number.isFinite(value)) item[field]=value;
    }
    if(Object.keys(item).length) filtered.push(item);
  }
  return filtered;
}
const rowMetadata = new WeakMap<object,{stale:boolean;fetchedAt:string}>();
export const tourRowsMeta = (rows: unknown[]) => rowMetadata.get(rows);
const metaRows = <T>(items:T[],stale:boolean,fetchedAt:string):T[] => {
  rowMetadata.set(items,{stale,fetchedAt});return items;
};
function rowsCacheId(endpoint:string,params:Record<string,string>){
  return identityHash([["searchKeyword2","locationBasedList2","detailImage2"].includes(endpoint)?"tour-licensed-v2":"tour-licensed-v1",endpoint,Object.entries(params).sort(([a],[b])=>a.localeCompare(b))]);
}
export async function getItems<T>(endpoint: string, params: Record<string, string>, key: string): Promise<T[]> {
  if(!endpointFields[endpoint]) throw new Error("TOUR_ENDPOINT_NOT_ALLOWED");
  if (cacheServiceKey !== key) {cacheServiceKey=key;searchRequests.clear();searchResults.clear();}
  const id = rowsCacheId(endpoint,params);
  const saved=searchResults.get(id);
  if(saved && saved.expires>Date.now()) return saved.data as T[];
  const pending=searchRequests.get(id);
  if(pending) return pending as Promise<T[]>;
  const task:Promise<T[]>=(async()=>{
    const durable=await readTourRows(endpoint,id);
    const cachedRows=durable ? cleanRows(endpoint,durable.rows) as T[] : null;
    if(durable?.fresh && cachedRows) return metaRows(cachedRows,false,durable.fetchedAt);
    try {
      const rows=cleanRows(endpoint,await requestItems<T>(endpoint,params,key)) as T[];
      await writeTourRows(endpoint,id,rows as unknown as Record<string,unknown>[]);
      return metaRows(rows,false,new Date().toISOString());
    } catch(error) {
      // Stale positive responses only. Failed and empty requests never become durable negative responses.
      if(cachedRows?.length && durable) return metaRows(cachedRows,true,durable.fetchedAt);
      throw error;
    }
  })().then(rows=>{
    if(cacheServiceKey===key){
      if(searchResults.size>=350)searchResults.delete(searchResults.keys().next().value??"");
      const ttl=!rows.length||tourRowsMeta(rows)?.stale?30_000:
        ["searchKeyword2","locationBasedList2"].includes(endpoint)?10*60_000:30*60_000;
      searchResults.set(id,{expires:Date.now()+ttl,data:rows});
    }
    return rows;
  }).finally(()=>{if(searchRequests.get(id)===task)searchRequests.delete(id);});
  searchRequests.set(id,task);
  return task;
}

const resolvingPlaces = new Map<string,Promise<PlaceSelection>>();
const placeSelections = new Map<string,{selection:PlaceSelection;expires:number}>();
function requestIdentity(name:string,address:string,lat?:number,lng?:number,category?:string,kakaoId?:string,extra?:PlaceAddresses) {
  return JSON.stringify(["place-match-priority-v4",name.trim(),addressVariants(address,extra).sort(),lat??null,lng??null,category??null,kakaoId??null]);
}
// Only enrich a legacy single-address request when a candidate needs corroboration.
// Reverse geocoding is optional, bounded and never sent to TourAPI.
async function enrichAddresses(address:string,lat?:number,lng?:number,extra?:PlaceAddresses):Promise<PlaceAddresses|undefined>{
  if(extra?.roadAddress&&extra?.jibunAddress||!address||!validPoint(lat,lng))return extra;
  const key=process.env.KAKAO_REST_API_KEY?.trim();
  if(!key)return extra;
  try{
    const query=new URLSearchParams({x:String(lng),y:String(lat),input_coord:"WGS84"});
    const res=await fetch("https://dapi.kakao.com/v2/local/geo/coord2address.json?"+query,{headers:{Authorization:`KakaoAK ${key}`},signal:AbortSignal.timeout(2500)});
    if(!res.ok)return extra;
    const body=await res.json() as {documents?:{road_address?:{address_name?:string};address?:{address_name?:string}}[]};
    const row=body.documents?.[0],road=row?.road_address?.address_name,jibun=row?.address?.address_name;
    // The supplied address must agree with one returned address. Never attach
    // a neighboring building simply because its coordinates were closest.
    if(![road,jibun].some(v=>typeof v==="string"&&exactAddressMatch(address,v)))return extra;
    return {roadAddress:extra?.roadAddress??road,jibunAddress:extra?.jibunAddress??jibun};
  }catch{return extra;}
}
export async function resolveTourPlace(name:string,address:string,lat?:number,lng?:number,category?:string,kakaoId?:string,extra?:PlaceAddresses):Promise<PlaceSelection>{
  const key=process.env.TOUR_API_SERVICE_KEY?.trim();
  if(!key)throw new Error("TOUR_API_SERVICE_KEY_MISSING");
  const id=requestIdentity(name,address,lat,lng,category,kakaoId,extra);
  const cached=placeSelections.get(id);
  if(cached&&cached.expires>Date.now())return cached.selection;
  const active=resolvingPlaces.get(id);if(active)return active;
  const task=(async()=>{
    const saved=await readVerifiedMapping(name,address,lat,lng,category,kakaoId,extra);
    if(saved)return {status:"matched",item:saved,matchSource:"mapping"} as PlaceSelection;
    const rows:TourItem[]=[];
    let addresses=extra, enriched=false;
    const searchedKeywords:string[]=[];let usedNearbySearch=false;
    let selected:PlaceSelection={status:"not_found"};
    const inspect=async()=>{
      selected=selectTourPlace(rows,name,address,lat,lng,category,addresses);
      if(selected.status!=="matched"&&!enriched&&rows.some(row=>canEnrichAddress(row,name,address))){
        enriched=true;
        addresses=await enrichAddresses(address,lat,lng,addresses);
        selected=selectTourPlace(rows,name,address,lat,lng,category,addresses);
      }
      return selected;
    };
    const intent=parentIntent(name,address,category);
    for(const keyword of keywordCandidates(name,address).slice(0,intent?2:3)){
      try {
        searchedKeywords.push(keyword);
        rows.push(...await getItems<TourItem>("searchKeyword2",{keyword},key));
      } catch(error) {
        if(selected.status==="matched")break;
        // Recover an already-seen, exact address/name category alternative
        // before failing due to an optional additional keyword request.
        const alternative=selectTourPlace(rows.filter(item=>categoryFallbackEligible(item,name,address,lat,lng,category,addresses)),name,address,lat,lng,undefined,addresses);
        if(selected.status==="not_found"&&alternative.status==="matched"){selected=alternative;break;}
        throw error;
      }
      await inspect();
      if(selected.status==="matched"&&selected.evidence?.method==="exact"&&selected.item&&
        !isLowerPriorityTourCategory(selected.item,category))break;
    }
    if(selected.status!=="matched"&&validPoint(lat,lng)){
      usedNearbySearch=true;
      rows.push(...await getItems<TourItem>("locationBasedList2",{mapX:String(lng),mapY:String(lat),radius:"650",numOfRows:"60"},key));
      await inspect();
    }
    if(selected.status==="not_found") {
      // Only after ordinary lookup failed, recover exact name/address
      // matches with a different broad Kakao category.
      const alternative=rows.filter(item=>categoryFallbackEligible(item,name,address,lat,lng,category,addresses));
      selected=selectTourPlace(alternative,name,address,lat,lng,undefined,addresses);
    }
    if(selected.item)selected={...selected,matchSource:"search"};
    else selected={...selected,diagnostics:matchDiagnostics(rows,name,address,lat,lng,category,addresses,searchedKeywords,usedNearbySearch)};
    if(selected.item)await saveVerifiedMapping(selected.item,name,address,lat,lng,category,kakaoId,addresses);
    if(placeSelections.size>=350)placeSelections.delete(placeSelections.keys().next().value??"");
    placeSelections.set(id,{selection:selected,expires:Date.now()+(selected.item?SUCCESS_TTL:NO_PHOTO_TTL)});
    return selected;
  })();
  resolvingPlaces.set(id,task);
  try{return await task;}finally{resolvingPlaces.delete(id);}
}


// Parent mappings have a different durable key and never enter the direct
// Kakao-ID mapping. Child identity and parent media identity stay separate.
const parentSelections=new Map<string,{selection:ParentSelection;expires:number}>();
const parentPending=new Map<string,Promise<ParentSelection>>();
export async function resolveParentTourPlace(name:string,address:string,lat?:number,lng?:number,category?:string,kakaoId?:string,extra?:PlaceAddresses):Promise<ParentSelection>{
  const intent=parentIntent(name,address,category);
  if(!intent||!validPoint(lat,lng))return {status:"not_found"};
  const key=process.env.TOUR_API_SERVICE_KEY?.trim();
  if(!key)throw new Error("TOUR_API_SERVICE_KEY_MISSING");
  const id=identityHash(["tour-parent-v1",kakaoId??null,name.trim(),addressVariants(address,extra).sort(),lat,lng,category??null]);
  const memory=parentSelections.get(id);
  if(memory&&memory.expires>Date.now())return memory.selection;
  const running=parentPending.get(id);if(running)return running;
  const task=(async():Promise<ParentSelection>=>{
    const saved=await readTourMapping(id) as TourItem|null;
    if(saved&&parentEvidence(saved,intent,address,lat,lng,extra))return {status:"matched",item:saved,matchSource:"parent_mapping",intent};
    // A single bounded parent search after direct lookup has failed or its
    // content is absent. No global fuzzy parent/brand search.
    const rows=await getItems<TourItem>("searchKeyword2",{keyword:intent.query},key);
    const picked=selectParentPlace(rows,intent,address,lat,lng,extra);
    if(picked.item)await writeTourMapping(id,{...picked.item});
    if(parentSelections.size>=350)parentSelections.delete(parentSelections.keys().next().value??"");
    parentSelections.set(id,{selection:picked,expires:Date.now()+(picked.item?SUCCESS_TTL:NO_PHOTO_TTL)});
    return picked;
  })();
  parentPending.set(id,task);
  try{return await task;}finally{parentPending.delete(id);}
}
export function parentMatchMetadata(selection:ParentSelection):MatchMetadata{
  const item=selection.item;
  if(!item)return {matchStatus:selection.status==="ambiguous"?"AMBIGUOUS":"NOT_FOUND"};
  return {matchStatus:"PARENT_MATCH",matchedName:item.title,parentName:item.title,
    parentContentId:String(item.contentid),parentContentTypeId:String(item.contenttypeid),
    matchSource:selection.matchSource??"parent_search",parentEvidence:"explicit_facility_name_and_location"};
}

// Durable mappings store identity only. Restore approved representative
// photos from the fresh search-row cache without a new TourAPI call.
async function restoreCachedRepresentative(item:TourItem,name:string,address:string,lat?:number,lng?:number):Promise<TourItem>{
  if(representativeImages(item).images.length||rememberedContent(item)?.image)return item;
  const queries:{endpoint:string;params:Record<string,string>}[]=keywordCandidates(name,address).slice(0,3)
    .map(keyword=>({endpoint:"searchKeyword2",params:{keyword}}));
  if(validPoint(lat,lng))queries.push({endpoint:"locationBasedList2",params:{mapX:String(lng),mapY:String(lat),radius:"650",numOfRows:"60"}});
  for(const {endpoint,params} of queries){
    const id=rowsCacheId(endpoint,params),memory=searchResults.get(id);
    const durable=memory&&memory.expires>Date.now()?null:await readTourRows(endpoint,id);
    const rows=memory&&memory.expires>Date.now()?memory.data:durable?.fresh?durable.rows:[];
    const match=(cleanRows(endpoint,rows) as TourItem[]).find(row=>String(row.contentid)===String(item.contentid)&&
      String(row.contenttypeid)===String(item.contenttypeid)&&representativeImages(row).images.length);
    if(match)return {...item,firstimage:match.firstimage,firstimage2:match.firstimage2,cpyrhtDivCd:match.cpyrhtDivCd,imgname:match.imgname,copyrightHolder:match.copyrightHolder};
  }
  return item;
}

export async function lookupTourImage(name:string,address:string,lat?:number,lng?:number,category?:string,kakaoId?:string,extra?:PlaceAddresses):Promise<TourPhotoResult>{
  const key=process.env.TOUR_API_SERVICE_KEY?.trim();if(!key)throw new Error("TOUR_API_SERVICE_KEY_MISSING");
  const id=requestIdentity(name,address,lat,lng,category,kakaoId,extra);
  const cached=cache.get(id);if(cached&&cached.expires>Date.now())return cached.data;
  const active=pending.get(id);if(active)return active;
  const task=(async()=>{
    const selected=await resolveTourPlace(name,address,lat,lng,category,kakaoId,extra);
    const meta=matchMetadata(selected,name,address,lat,lng,extra);
    const direct=selected.item?await licensedContentPhoto(await restoreCachedRepresentative(selected.item,name,address,lat,lng),key):EMPTY;
    let result:TourPhotoResult={...direct,...meta,contentId:selected.item?String(selected.item.contentid):undefined,contentTypeId:selected.item?String(selected.item.contenttypeid):undefined,photoStatus:direct.image?"PROVIDED":selected.item?"NO_LICENSED_IMAGE":selected.status==="ambiguous"?"AMBIGUOUS":"NOT_FOUND"};
    if(!direct.image&&selected.status!=="ambiguous"){
      const parent=await resolveParentTourPlace(name,address,lat,lng,category,kakaoId,extra);
      if(parent.item){
        const photo=await licensedContentPhoto(await restoreCachedRepresentative(parent.item,parent.intent?.query??parent.item.title??name,address,lat,lng),key);
        const pm=parentMatchMetadata(parent);
        const label=(credit?:string)=>[credit,"상위 관광지 대표 사진: "+(parent.item?.title??"")].filter(Boolean).join(" · ");
        result={...photo,...meta,...pm,contentId:selected.item?String(selected.item.contentid):undefined,
          contentTypeId:selected.item?String(selected.item.contenttypeid):undefined,
          photoStatus:photo.image?"PROVIDED":"NO_LICENSED_IMAGE",
          attribution:photo.image?label(photo.attribution):undefined,
          photoCredits:photo.photoCredits?Object.fromEntries(Object.entries(photo.photoCredits).map(([url,credit])=>[url,label(credit)])):undefined};
      }else if(!selected.item&&parent.status==="ambiguous")result={...result,matchStatus:"AMBIGUOUS",photoStatus:"AMBIGUOUS"};
    }
    if(cache.size>=350)cache.delete(cache.keys().next().value??"");
    cache.set(id,{data:result,expires:Date.now()+(result.image?SUCCESS_TTL:NO_PHOTO_TTL)});
    return result;
  })();
  pending.set(id,task);
  try{return await task;}finally{pending.delete(id);}
}
