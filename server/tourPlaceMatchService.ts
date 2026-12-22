import type { TourItem } from "./tourApiPhotoService.js";
export const GENERIC = /^(중앙공원|중앙시장|전망대|공원|시장|카페|해수욕장|해파랑길\d*코스)$/u;
export const ALIAS_RADIUS = 350;
const HERITAGE_DESCRIPTOR = /^(?:과|와|및)(?:후원|정원|별궁|부속정원)$/u;
const AMUSEMENT_DESCRIPTOR = /^(?:어뮤즈먼트|어뮤즈먼트파크|테마파크|놀이공원|어드벤처)$/u;

const normalize = (s: string) => s
  .replace(/<[^>]*>/g, "")
  .replace(/\([^)]*\)|\[[^\]]*\]/g, annotation => {
    // Trail identity sometimes lives inside brackets rather than outside them.
    // Preserve route labels and numbered sections; remove ordinary annotations.
    const value = annotation.slice(1, -1);
    return /(?:본점|직영점|지점|분점|호점|주차장|매표소|입구|출구|정거장|승강장|정류장|워터파크|제?\s*\d{1,3}\s*(?:구간|코스)|(?:둘레길|올레길|트레일|해파랑길|남파랑길|서해랑길)\s*$)/u.test(value) ? value : "";
  })
  .replace(/[^\p{L}\p{N}]/gu, "")
  .toLocaleLowerCase("ko");

function metersBetween(lat1: number, lng1: number, lat2: number, lng2: number) {
  const r = Math.PI / 180;
  const dLat = (lat2 - lat1) * r;
  const dLng = (lng2 - lng1) * r;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dLng / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const PROVINCES: Record<string, string> = {
  서울특별시: "서울", 서울: "서울", 부산광역시: "부산", 부산: "부산",
  대구광역시: "대구", 대구: "대구", 인천광역시: "인천", 인천: "인천",
  광주광역시: "광주", 광주: "광주", 대전광역시: "대전", 대전: "대전",
  울산광역시: "울산", 울산: "울산", 세종특별자치시: "세종", 세종: "세종",
  경기도: "경기", 경기: "경기", 강원특별자치도: "강원", 강원도: "강원", 강원: "강원",
  충청북도: "충북", 충북: "충북", 충청남도: "충남", 충남: "충남",
  전북특별자치도: "전북", 전라북도: "전북", 전북: "전북", 전라남도: "전남", 전남: "전남",
  경상북도: "경북", 경북: "경북", 경상남도: "경남", 경남: "경남",
  제주특별자치도: "제주", 제주도: "제주", 제주: "제주",
  전남광주통합특별시: "전남광주", 전남광주: "전남광주",
};

export function administrativeProvince(value: string): string | null {
  return PROVINCES[value] ?? null;
}

const GWANGJU_DISTRICTS = new Set(["동구", "서구", "남구", "북구", "광산구"]);
const ADMIN_TOKEN = /^[가-힣0-9·]+(?:시|군|구|읍|면|동|리)$/u;

// 신·구 행정구역 명칭을 비교할 때만 사용합니다. 원본 주소는 변경하지 않습니다.
export function locality(address: string) {
  const parts = address.trim().split(/\s+/u).filter(Boolean);
  let province = administrativeProvince(parts[0] ?? "");
  let start = province ? 1 : 0;
  if (province === "전남광주") {
    const explicit = administrativeProvince(parts[start] ?? "");
    if (explicit === "광주" || explicit === "전남") {
      province = explicit;
      start += 1;
    } else if (GWANGJU_DISTRICTS.has(parts[start] ?? "")) {
      province = "광주";
    } else if (/^[가-힣]+(?:시|군)$/u.test(parts[start] ?? "")) {
      province = "전남";
    }
  }
  const admin: string[] = [];
  for (const part of parts.slice(start, start + 4)) {
    if (!ADMIN_TOKEN.test(part)) break;
    admin.push(part);
  }
  const city = admin.find(part => /[시군]$/u.test(part)) ?? null;
  const borough = admin.find(part => /구$/u.test(part)) ?? null;
  return { province, district: city ?? borough, city, borough, admin };
}

export function compatibleProvinces(a: string | null, b: string | null): boolean {
  if (!a || !b || a === b) return true;
  return (a === "전남광주" && (b === "광주" || b === "전남")) ||
    (b === "전남광주" && (a === "광주" || a === "전남"));
}

export function compatibleLocalities(a: string, b: string): boolean {
  const left = locality(a), right = locality(b);
  return compatibleProvinces(left.province, right.province) &&
    !(left.city && right.city && left.city !== right.city) &&
    !(left.borough && right.borough && left.borough !== right.borough) &&
    !(left.district && right.district && left.district !== right.district);
}

function regionPrefixes(...addresses: string[]): string[] {
  const prefixes = new Set<string>();
  for (const address of addresses) {
    const { province, admin } = locality(address);
    if (province) prefixes.add(province);
    for (const word of admin) {
      // Prefer city/county/district aliases, not road or building names.
      if (!/[시군구]$/u.test(word)) continue;
      prefixes.add(word);
      const short = word.slice(0, -1);
      if (short.length >= 2) prefixes.add(short);
    }
  }
  return [...prefixes].sort((a, b) => b.length - a.length);
}

export function canonicalName(name: string, ...addresses: string[]): string {
  let value = normalize(name);
  const prefixes = regionPrefixes(...addresses);
  // Strip known locality prefixes only, never arbitrary words or suffixes.
  for (let pass = 0; pass < 2; pass += 1) {
    const prefix = prefixes.find((part) =>
      value.startsWith(part) && value.length - part.length >= 3,
    );
    if (!prefix) break;
    value = value.slice(prefix.length);
  }
  return value;
}

export function validPoint(lat: unknown, lng: unknown): boolean {
  return typeof lat === "number" && typeof lng === "number" &&
    Number.isFinite(lat) && Number.isFinite(lng) &&
    lat >= 33 && lat <= 43 && lng >= 124 && lng <= 132;
}

export function placeDistance(item: TourItem, lat?: number, lng?: number): number {
  const itemLat = Number(item.mapy);
  const itemLng = Number(item.mapx);
  return validPoint(lat, lng) && validPoint(itemLat, itemLng)
    ? metersBetween(lat!, lng!, itemLat, itemLng) : Infinity;
}

type TrailIdentity = { route: string; section: number; unit: "구간" | "코스"; label: string };

/** Brackets, whitespace, and optional 제/leading zero are formatting, not identity. */
export function parseTrailIdentity(name: string): TrailIdentity | null {
  const value = normalize(name);
  const match = value.match(/^(.+?(?:길|올레|트레일|트레킹))제?(\d{1,3})(구간|코스)(.*)$/u);
  if (!match) return null;
  const [, route, number, unit, label] = match;
  if (route.length < 3 || /^(?:둘레길|산책길|걷는길|올레길|트레일)$/u.test(route) ||
      Number(number) < 1) return null;
  return { route, section: Number(number), unit: unit as TrailIdentity["unit"], label };
}

/** A trail is a line, not a single building: two pins may represent different endpoints. */
export function matchesTrailAttraction(item: TourItem, name: string, address: string, lat?: number, lng?: number): boolean {
  const requested = parseTrailIdentity(name), official = parseTrailIdentity(item.title ?? "");
  if (!requested || !official || !["12", "28"].includes(String(item.contenttypeid ?? ""))) return false;
  const itemAddress = item.addr1 ?? "";
  const routeA = canonicalName(requested.route, address, itemAddress);
  const routeB = canonicalName(official.route, address, itemAddress);
  if (!(requested.route === official.route || (routeA.length >= 3 && routeA === routeB)) ||
      requested.section !== official.section || requested.unit !== official.unit ||
      (requested.label && official.label && requested.label !== official.label) ||
      [requested.label, official.label].some(label => /(?:주차장|매표소|입구|출구|정류장|화장실|안내소|탐방지원센터)$/u.test(label))) return false;

  const left = locality(address), right = locality(itemAddress);
  if (!left.province || !right.province || !left.district || !right.district ||
      left.district !== right.district || !compatibleLocalities(address, itemAddress)) return false;
  const sameNeighborhood = left.admin.some(part => /[읍면동리]$/u.test(part) && right.admin.includes(part));
  const completeLabel = !!requested.label && requested.label === official.label;
  const distance = placeDistance(item, lat, lng);
  if ((lat !== undefined || lng !== undefined) && !validPoint(lat, lng)) return false;
  // Only a complete trail identity + the same neighborhood may use a wider
  // endpoint tolerance. With partial labels or different neighborhoods,
  // require a verified nearby point. No-coordinate matches need full identity.
  if (!Number.isFinite(distance)) return completeLabel && sameNeighborhood;
  return distance <= (completeLabel && sameNeighborhood ? 5000 : 2000);
}

// Compare both the normalized original names and the locality-stripped names.
// A locality can also be part of the proper name: 경주월드 stays 4 characters,
// but stripping 경주 from 경주월드 어뮤즈먼트 would destroy the shared prefix.
function compoundDescriptor(item: TourItem, name: string, address: string): "heritage" | "amusement" | null {
  const official = item.title ?? "", itemAddress = item.addr1 ?? "";
  const pairs = [
    [normalize(name), normalize(official)],
    [canonicalName(name, address, itemAddress), canonicalName(official, address, itemAddress)],
  ];
  for (const [base, title] of pairs) {
    if (base.length < 3 || GENERIC.test(base) ||
        /(?:주차장|매표소|입구|출구|정류장|화장실|분점|지점|호점|코스|구간|워터파크|수영장)$/u.test(base) ||
        !title.startsWith(base)) continue;
    const suffix = title.slice(base.length);
    if (HERITAGE_DESCRIPTOR.test(suffix)) return "heritage";
    if (AMUSEMENT_DESCRIPTOR.test(suffix)) return "amusement";
  }
  return null;
}

// Admit only known official-name descriptors, with matching geography and type.
// Do not conflate an amusement park with a water park, resort or other facility.
export function matchesCompoundAttraction(item: TourItem, name: string, address: string, lat?: number, lng?: number): boolean {
  const descriptor = compoundDescriptor(item, name, address);
  const code = String(item.contenttypeid ?? "");
  if (!descriptor || !(descriptor === "heritage" ? ["12", "14"] : ["12", "28"]).includes(code)) return false;
  const itemAddress = item.addr1 ?? "";

  // Require a fully corroborated road/building number and municipality.
  const left = locality(address), right = locality(itemAddress);
  if (!left.province || !right.province || !left.district || !right.district ||
      left.district !== right.district || !compatibleLocalities(address, itemAddress) ||
      (left.borough ?? null) !== (right.borough ?? null)) return false;
  const road = (value: string) =>
    value.match(/(?:^|\s)([가-힣0-9·]+(?:대로|로|길))\s+(\d+(?:-\d+)?)(?=\s|\(|$)/u)?.slice(1).join(" ") ?? "";
  const roadA = road(address), roadB = road(itemAddress);
  if (!roadA || roadA !== roadB) return false;
  const distance = placeDistance(item, lat, lng);
  // A supplied pair must be valid and nearby; without coordinates the exact
  // municipal road + building number and constrained title provide the evidence.
  if (lat !== undefined || lng !== undefined) {
    return validPoint(lat, lng) && Number.isFinite(distance) && distance <= 650;
  }
  return true;
}

export function categoryMatches(item: TourItem, category?: string): boolean {
  const code = String(item.contenttypeid ?? "");
  if (!code || !category) return true;
  if (/^\d+$/u.test(category)) return code === category;
  if (category === "음식점" || category === "카페") return code === "39";
  if (category === "숙소") return code === "32";
  if (category === "쇼핑") return code === "38";
  if (category === "관광") return ["12", "14", "15", "25", "28", "38"].includes(code);
  return true;
}

// A broad tourism search may include shopping-classified tourism content.
// Keep it as a fallback, rather than treating it as equal to tourism records.
export function isLowerPriorityTourCategory(item:TourItem,category?:string):boolean {
  return (!category||category==="관광"||category==="관광지"||category==="attraction")&&String(item.contenttypeid)==="38";
}
function isPrimaryTourCategory(item:TourItem):boolean {
  return ["12","14","15","25","28"].includes(String(item.contenttypeid));
}
export function keywordCandidates(name: string, address: string): string[] {
  if (/^롯데월드(?:어드벤처)?(?:서울|부산)?$/u.test(normalize(name))) {
    const base=normalize(name).replace(/(?:서울|부산)$/u,"");
    const alternate=base==="롯데월드"?"롯데월드 어드벤처":"롯데월드";
    return [...new Set([name.trim(),alternate, "롯데월드"])].slice(0,3);
  }
  const trail = parseTrailIdentity(name);
  if (trail) {
    const route = trail.route.replace(/(.+)(둘레길|올레길|트레일)$/u, "$1 $2");
    const section = `${route} ${trail.section}${trail.unit}`;
    // Use the exact formatted title first, then the original input and section
    // label (or route+number). The overall three-keyword cap is unchanged.
    const formatted = `[${section}]${trail.label ? ` ${trail.label}` : ""}`;
    return [...new Set([formatted, name.trim(), trail.label || section])].filter(Boolean).slice(0, 3);
  }
  const base = canonicalName(name, address);
  const { province, district } = locality(address);
  const districtShort = district?.slice(0, -1);
  const local = districtShort && districtShort.length >= 2 ? districtShort : province;
  const normalizedName = normalize(name);
  // Use the same query sequence for both qualified and unqualified names.
  if (local && base.length >= 3) {
    // Keep meaningful spaces for names that did not contain a region prefix.
    let queryName = name.trim();
    if (base !== normalizedName) {
      for (let pass = 0; pass < 2; pass += 1) {
        const prefix = regionPrefixes(address).find(part =>
          queryName.startsWith(part) && normalize(queryName.slice(part.length)).length >= 3,
        );
        if (!prefix) break;
        queryName = queryName.slice(prefix.length).trim();
      }
      if (normalize(queryName) !== base) queryName = base;
    }
    // Avoid a duplicate locality prefix (경주 경주월드). For a branded
    // world/land attraction use one specific fallback, without increasing calls.
    const fallback = normalize(queryName).startsWith(local) && /(?:월드|랜드)$/u.test(normalize(queryName))
      ? `${queryName} 어뮤즈먼트`
      : `${local} ${queryName}`;
    return [...new Set([name.trim(), queryName, normalizedName, fallback])].filter(Boolean).slice(0,3);
  }
  return [...new Set([name.trim(), normalizedName])].filter(Boolean).slice(0, 2);
}


/** Optional fields preserve the existing single-address API contract. */
export type PlaceAddresses = { roadAddress?: string; jibunAddress?: string };
export function addressVariants(address: string, extra?: PlaceAddresses): string[] {
  return [...new Set([address, extra?.roadAddress, extra?.jibunAddress]
    .filter((v): v is string => typeof v === "string" && !!v.trim()).map(v => v.trim()))];
}
function addressParts(address: string) {
  const area = locality(address);
  const plain = address.replace(/\([^)]*\)|\[[^\]]*\]/g, "").trim();
  const road = plain.match(/(?:^|\s)([가-힣0-9·]+(?:대로|로|길))\s+(\d+(?:-\d+)?)(?=\s|$)/u);
  const lot = plain.match(/(?:^|\s)([가-힣0-9·]+(?:동|읍|면|리|가))\s+(산\s*)?(\d+(?:-\d+)?)(?=\s|$)/u);
  return { area, kind: road ? "road" : lot ? "lot" : null,
    key: road ? road[1]+":"+road[2] : lot ? lot[1]+":"+(lot[2]?"산":"")+lot[3] : "" };
}
export function exactAddressMatch(a: string, b: string): boolean {
  const x = addressParts(a), y = addressParts(b);
  return !!(x.key && x.kind === y.kind && x.key === y.key &&
    x.area.province && y.area.province && x.area.district && y.area.district &&
    x.area.district === y.area.district && compatibleLocalities(a,b) &&
    !(x.area.borough && y.area.borough && x.area.borough !== y.area.borough));
}
function sameDistrict(a: string, b: string): boolean {
  const x=locality(a),y=locality(b);
  return !!(x.province && y.province && x.district && x.district===y.district && compatibleLocalities(a,b));
}
function conflictingAddress(a: string,b: string): boolean {
  const x=addressParts(a),y=addressParts(b);
  return !!(x.key && y.key && x.kind===y.kind && x.key!==y.key);
}
function editSimilarity(a: string,b: string): number {
  if (!a || !b) return 0;
  let prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const row=[i];
    for(let j=1;j<=b.length;j++)row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
    prev=row;
  }
  return 1-prev[b.length]/Math.max(a.length,b.length);
}
const FACILITY = /(?:주차장|매표소|입구|출구|정거장|승강장|정류장|화장실|워터파크|수영장|리조트|호텔|안내소|탐방지원센터|분점|지점|호점)$/u;
const BRANCH = /(?:본점|직영점|지점|분점|[0-9]+호점|[0-9]+점)$/u;
function distinctive(base: string){ return base.length>=3 && !GENERIC.test(base); }
export type PlaceEvidence = { score:number; method:"exact"|"compound"|"trail"|"address_alias"; distance:number; addressMatch:boolean };
/** Hard gates precede scoring: an address or distance alone cannot identify a venue. */
export function scorePlaceIdentity(item:TourItem,name:string,address:string,lat?:number,lng?:number,category?:string,extra?:PlaceAddresses):PlaceEvidence|null {
  if(!item.contentid || !item.contenttypeid || !categoryMatches(item,category) || !name.trim() || !item.title?.trim())return null;
  const variants=addressVariants(address,extra), official=item.addr1??"";
  // Never use an alternative address to override a contradicted primary locality.
  if(variants.some(a=>!compatibleLocalities(a,official)))return null;
  if((lat!==undefined||lng!==undefined)&&!validPoint(lat,lng))return null;
  const distance=placeDistance(item,lat,lng), hasDistance=Number.isFinite(distance);
  const exactAddress=variants.some(a=>exactAddressMatch(a,official));
  const sharedDistrict=variants.some(a=>sameDistrict(a,official));
  const conflicting=variants.some(a=>conflictingAddress(a,official))&&!exactAddress;
  const code=String(item.contenttypeid);
  const business=["32","38","39"].includes(code);
  const trail=parseTrailIdentity(name)||parseTrailIdentity(item.title);
  if(trail){
    if(!variants.some(a=>matchesTrailAttraction(item,name,a,lat,lng)))return null;
    return {score:95,method:"trail",distance,addressMatch:exactAddress};
  }
  const a=normalize(name),b=normalize(item.title);
  const an=canonicalName(name,...variants,official),bn=canonicalName(item.title,...variants,official);
  // A named beach can become the generic "해수욕장" after stripping
  // 해운대. Preserve the distinctive original name as well.
  const named=distinctive(a)&&distinctive(b);
  const exact=a===b||(an===bn&&(distinctive(an)||(named&&sharedDistrict)));
  const generic=!named||(!distinctive(an)&&!distinctive(bn)&&!sharedDistrict);
  const tourism=["12","14","28"].includes(code);
  const broadVenue=tourism&&named&&!FACILITY.test(a)&&!FACILITY.test(b)&&!BRANCH.test(a)&&!BRANCH.test(b)&&!/\d/u.test(a+b);
  const maxDistance=business?100:generic?250:broadVenue?(sharedDistrict?1500:650):300;
  // Distinct branch, facility or numbered group may never be a fuzzy alias.
  if(!exact&&(FACILITY.test(a)||FACILITY.test(b)||BRANCH.test(a)||BRANCH.test(b)||
    /\d/u.test(a+b)))return null;
  if(exact){
    // Restore the prior exact-name geographic rule for named attractions.
    // Large grounds can have different official entrances/lot numbers.
    const nearbyVenue=broadVenue&&sharedDistrict&&hasDistance&&distance<=maxDistance;
    if(conflicting&&!nearbyVenue&&!(broadVenue&&sharedDistrict&&!hasDistance&&a===b&&/(?:해수욕장|월드|랜드|공원|파크|궁|수목원|유원지)$/u.test(a)))return null;
    if(hasDistance&&distance>maxDistance)return null;
    const close=hasDistance&&distance<=(business||generic?100:300);
    const nearby=hasDistance&&!business&&!generic&&distance<=maxDistance;
    const largeNamedVenue=broadVenue&&/(?:해수욕장|월드|랜드|공원|파크|궁|놀이공원|수목원|유원지)$/u.test(a);
    const districtWithoutPoint=!hasDistance&&sharedDistrict&&!business&&!generic&&(!conflicting||largeNamedVenue&&a===b);
    if(!exactAddress&&!close&&!nearby&&!districtWithoutPoint)return null;
    return {score:exactAddress?100:close?94:nearbyVenue?89:nearby?86:85,
      method:"exact",distance,addressMatch:exactAddress};
  }
  // Explicit symmetric alias, with any trailing region required to match
  // the corresponding address. Never conflate Seoul and Busan parks.
  const world=(value:string,addr:string)=>{
    const m=value.match(/^롯데월드(?:어드벤처)?(서울|부산)?$/u);
    return !!m&&(!m[1]||locality(addr).province===m[1]);
  };
  if(world(a,address)&&world(b,official)&&["12","28"].includes(code)&&
    (exactAddress&&(!hasDistance||distance<=1500)||sharedDistrict&&hasDistance&&distance<=650))
    return {score:exactAddress?95:87,method:"compound",distance,addressMatch:exactAddress};
  const reversed:TourItem={...item,title:name,addr1:address,mapx:String(lng??""),mapy:String(lat??"")};
  const descriptors=compoundDescriptor(item,name,address)||compoundDescriptor(reversed,item.title,official);
  const allowedDescriptor=descriptors==="heritage"?["12","14"]:["12","28"];
  const strongDescriptor=!!descriptors&&allowedDescriptor.includes(code)&&
    (exactAddress&&(!hasDistance||distance<=1500)||sharedDistrict&&hasDistance&&distance<=650);
  const compound=strongDescriptor||variants.some(v=>matchesCompoundAttraction(item,name,v,lat,lng)) ||
    (!!compoundDescriptor(item,name,address)&&!conflicting&&sharedDistrict&&hasDistance&&distance<=300&&
      (compoundDescriptor(item,name,address)==="heritage"?["12","14"]:["12","28"]).includes(code));
  if(compound) return {score:exactAddress?95:86,method:"compound",distance,addressMatch:exactAddress};
  // Only distinctive, strongly corroborated near-spelling variations qualify.
  // Do not treat an arbitrary additional proper name (another attraction) as a suffix.
  if(business||generic||conflicting||!exactAddress||!hasDistance||distance>100)return null;
  if(compoundDescriptor(item,name,address))return null;
  if(Math.min(an.length,bn.length)<5 || editSimilarity(an,bn)<0.86)return null;
  return {score:86,method:"address_alias",distance,addressMatch:true};
}
export function matchesPlace(item:TourItem,name:string,address:string,lat?:number,lng?:number,extra?:PlaceAddresses):boolean{
  return !!scorePlaceIdentity(item,name,address,lat,lng,undefined,extra);
}
export const matchesVerifiedIdentity=matchesPlace;
export type PlaceSelection={status:"matched"|"not_found"|"ambiguous";item?:TourItem;candidates?:TourItem[];evidence?:PlaceEvidence;matchSource?:"mapping"|"search";diagnostics?:MatchDiagnostics};
function evaluated(items:TourItem[],name:string,address:string,lat?:number,lng?:number,category?:string,extra?:PlaceAddresses){
  const unique=new Map<string,{item:TourItem;evidence:PlaceEvidence}>();
  for(const item of items){
    const evidence=scorePlaceIdentity(item,name,address,lat,lng,category,extra);
    if(!evidence||evidence.score<80)continue;
    const id=String(item.contentid),old=unique.get(id);
    if(!old||evidence.score>old.evidence.score)unique.set(id,{item,evidence});
  }
  const priority=(r:{item:TourItem;evidence:PlaceEvidence})=>r.evidence.method==="exact"
    ?r.item.title?.trim()===name.trim()?4:3:r.evidence.addressMatch?2:1;
  return [...unique.values()].sort((a,b)=>priority(b)-priority(a)||
    b.evidence.score-a.evidence.score||a.evidence.distance-b.evidence.distance||String(a.item.contentid).localeCompare(String(b.item.contentid)));
}
export function selectTourPlace(items:TourItem[],name:string,address:string,lat?:number,lng?:number,category?:string,extra?:PlaceAddresses):PlaceSelection{
  const evaluatedRows=evaluated(items,name,address,lat,lng,category,extra);
  // Resolve cross-category duplicate records only when the candidate titles
  // and municipal building / lot number identify the same physical place.
  // Do not resolve distinct addresses, different names or duplicate primary
  // records by category or content ID alone.
  const ranked=evaluatedRows.filter(row=>!isLowerPriorityTourCategory(row.item,category)||
    !evaluatedRows.some(other=>isPrimaryTourCategory(other.item)&&
      normalize(row.item.title??"")===normalize(other.item.title??"")&&
      exactAddressMatch(row.item.addr1??"",other.item.addr1??"")));
  const first=ranked[0],second=ranked[1];
  if(!first)return {status:"not_found"};
  if(second){
    const decisiveExact=first.evidence.method==="exact"&&second.evidence.method!=="exact";
    const decisiveAddress=first.evidence.addressMatch&&!second.evidence.addressMatch&&first.evidence.method==="exact";
    const decisiveDistance=first.evidence.method==="exact"&&second.evidence.method==="exact"&&first.evidence.score>=second.evidence.score&&
      Number.isFinite(first.evidence.distance)&&first.evidence.distance<=350&&second.evidence.distance-first.evidence.distance>=150&&!second.evidence.addressMatch;
    if(!decisiveExact&&!decisiveAddress&&!decisiveDistance)
      return {status:"ambiguous",candidates:ranked.slice(0,5).map(r=>r.item)};
  }
  return {status:"matched",item:first.item,evidence:first.evidence};
}
export function rankedItems(items:TourItem[],name:string,address:string,lat?:number,lng?:number,category?:string,extra?:PlaceAddresses):TourItem[]{
  const selection=selectTourPlace(items,name,address,lat,lng,category,extra);
  return selection.item?[selection.item]:[];
}

export function canEnrichAddress(item:TourItem,name:string,address:string):boolean{
  if(!compatibleLocalities(address,item.addr1??""))return false;
  const a=canonicalName(name,address,item.addr1??""),b=canonicalName(item.title??"",address,item.addr1??"");
  return a===b||!!compoundDescriptor(item,name,address)||!!parseTrailIdentity(name)&&!!parseTrailIdentity(item.title??"")||
    Math.min(a.length,b.length)>=5&&editSimilarity(a,b)>=0.86;
}

/** Prior detail fallback: broad Kakao categories are hints, not exact KTO types. */
export function categoryFallbackEligible(item:TourItem,name:string,address:string,lat?:number,lng?:number,category?:string,extra?:PlaceAddresses):boolean {
  if(!category||!["관광","음식점","카페","숙소","쇼핑"].includes(category)||categoryMatches(item,category))return false;
  const title=item.title??"";
  if(!distinctive(normalize(name))||normalize(name)!==normalize(title))return false;
  const evidence=scorePlaceIdentity(item,name,address,lat,lng,undefined,extra);
  return !!evidence&&evidence.method==="exact"&&evidence.addressMatch&&
    (!Number.isFinite(evidence.distance)||evidence.distance<=100);
}

/** Backward-compatible diagnostic fields; content availability is separate. */
export type MatchStatus="EXACT_MATCH"|"NORMALIZED_MATCH"|"ADDRESS_MATCH"|"LOCATION_MATCH"|"PARENT_MATCH"|"AMBIGUOUS"|"NOT_FOUND"|"API_LIMIT"|"API_ERROR";
export type MatchDiagnostics={
  searchedKeywords:string[];
  usedNearbySearch:boolean;
  candidateCount:number;
  candidates:{name:string;address:string;contentTypeId:string;reason:"CATEGORY_MISMATCH"|"LOCALITY_MISMATCH"|"INSUFFICIENT_EVIDENCE"|"VALID_CANDIDATE"}[];
};
export type MatchMetadata={
  matchStatus:MatchStatus;
  matchedName?:string;
  matchSource?:"mapping"|"search"|"parent_mapping"|"parent_search";
  parentName?:string;
  parentContentId?:string;
  parentContentTypeId?:string;
  parentEvidence?:"explicit_facility_name_and_location";
  diagnostics?:MatchDiagnostics;
};
export function matchMetadata(selection:PlaceSelection,name:string,address:string,lat?:number,lng?:number,extra?:PlaceAddresses):MatchMetadata{
  const item=selection.item;
  if(!item)return {matchStatus:selection.status==="ambiguous"?"AMBIGUOUS":"NOT_FOUND",diagnostics:selection.diagnostics};
  const evidence=selection.evidence??scorePlaceIdentity(item,name,address,lat,lng,undefined,extra);
  const matchStatus:MatchStatus=evidence?.method==="exact"
    ?name.trim()===item.title?.trim()?"EXACT_MATCH":"NORMALIZED_MATCH"
    :evidence?.addressMatch?"ADDRESS_MATCH":"LOCATION_MATCH";
  return {matchStatus,matchedName:item.title,matchSource:selection.matchSource??"search"};
}
export type ParentIntent={query:string;kind:"station"|"entrance";base:string};
export type ParentSelection={status:"matched"|"not_found"|"ambiguous";item?:TourItem;matchSource?:"parent_mapping"|"parent_search";intent?:ParentIntent};
/**
 * Infer only explicit subordinate facilities, never arbitrary partial names.
 * A branded station may be several km from the parent representative pin.
 * This is name + geography evidence, not an official relationship ID.
 */
export function parentIntent(name:string,address:string,category?:string):ParentIntent|null{
  if(category&&!["관광","12","14","28"].includes(category))return null;
  if(parseTrailIdentity(name))return null;
  const plain=name.replace(/<[^>]*>/g,"").trim();
  const compact=normalize(plain);
  if(/(?:워터파크|리조트|호텔|수영장|주차장|맛집|카페|분점|지점|호점)/u.test(compact))return null;
  // Common venue-name endings, allowing a station's proper name between parent and suffix.
  const station=compact.match(/^(.+?(?:파크|공원|랜드|월드|해변열차|케이블카|모노레일|레일바이크))([가-힣a-z0-9]*)(?:정거장|승강장|정류장)$/u);
  const entrance=compact.match(/^(.+?(?:파크|공원|랜드|월드|궁|박물관|미술관|수목원|유원지|케이블카))(?:정문|후문|입구|출구|매표소)$/u);
  const match=station??entrance;
  if(!match)return null;
  const base=canonicalName(match[1],address);
  if(!distinctive(base)||base.length<(station?4:3)||/^(?:테마파크|레일바이크|케이블카|해변열차|놀이공원|국립공원|박물관|미술관|수목원|유원지)$/u.test(base))return null;
  // Preserve the human-friendly spacing when it is present in the input.
  const query=plain.match(new RegExp("^(.+?(?:"+ (station?"파크|공원|랜드|월드|해변열차|케이블카|모노레일|레일바이크":"파크|공원|랜드|월드|궁|박물관|미술관|수목원|유원지|케이블카") +"))","u"))?.[1]??match[1];
  return {query:query.trim(),base,kind:station?"station":"entrance"};
}
export function parentEvidence(item:TourItem,intent:ParentIntent,address:string,lat?:number,lng?:number,extra?:PlaceAddresses):boolean{
  if(!item.contentid||!["12","14","28"].includes(String(item.contenttypeid))||!item.title||!validPoint(lat,lng))return false;
  const official=item.addr1??"", variants=addressVariants(address,extra);
  if(!variants.length||variants.some(v=>!compatibleLocalities(v,official))||!variants.some(v=>sameDistrict(v,official)))return false;
  const title=normalize(item.title);
  if(FACILITY.test(title)||BRANCH.test(title)||parseTrailIdentity(item.title))return false;
  const candidate=canonicalName(item.title,...variants,official);
  const base=canonicalName(intent.base,...variants,official);
  // E.g. '블루라인파크' and '해운대 블루라인파크' only when 해운대 is the local district.
  if(base!==candidate&&normalize(intent.query)!==title)return false;
  const distance=placeDistance(item,lat,lng);
  return Number.isFinite(distance)&&distance<=(intent.kind==="station"?6500:1000);
}
export function selectParentPlace(items:TourItem[],intent:ParentIntent,address:string,lat?:number,lng?:number,extra?:PlaceAddresses):ParentSelection{
  const unique=[...new Map(items.filter(item=>parentEvidence(item,intent,address,lat,lng,extra))
    .map(item=>[String(item.contentid),item])).values()];
  // Different IDs must never be chosen just because one is nearer.
  return unique.length===1?{status:"matched",item:unique[0],intent,matchSource:"parent_search"}
    :{status:unique.length?"ambiguous":"not_found",intent};
}

export function matchDiagnostics(items:TourItem[],name:string,address:string,lat:number|undefined,lng:number|undefined,category:string|undefined,extra:PlaceAddresses|undefined,searchedKeywords:string[],usedNearbySearch:boolean):MatchDiagnostics{
  const unique=[...new Map(items.filter(item=>item.contentid&&item.title).map(item=>[String(item.contentid),item])).values()];
  const variants=addressVariants(address,extra);
  return {searchedKeywords,usedNearbySearch,candidateCount:unique.length,candidates:unique.slice(0,8).map(item=>({
    name:item.title??"",address:item.addr1??"",contentTypeId:String(item.contenttypeid??""),
    reason:!categoryMatches(item,category)?"CATEGORY_MISMATCH":variants.some(v=>!compatibleLocalities(v,item.addr1??""))?"LOCALITY_MISMATCH":
      scorePlaceIdentity(item,name,address,lat,lng,category,extra)?"VALID_CANDIDATE":"INSUFFICIENT_EVIDENCE",
  }))};
}
