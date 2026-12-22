import { getItems, tourRowsMeta, tourErrorStatus, keywordCandidates, resolveTourPlace, resolveParentTourPlace, parentMatchMetadata, type TourItem } from "./tourApiPhotoService.js";
import { selectTourPlace, matchMetadata, type MatchMetadata, type PlaceAddresses } from "./tourPlaceMatchService.js";

export type TourPlaceDetail = Partial<MatchMetadata> & {
  parentOverview?: string | null;
  overviewScope?: "direct" | "parent";
  fallbackStatus?: "API_LIMIT"|"API_ERROR";
  detailStatus?: "PROVIDED" | "NO_DETAILS" | "NOT_FOUND" | "AMBIGUOUS" | "PARTIAL";
  status?: "matched" | "not_found" | "ambiguous" | "no_details";
  matchedName?: string;
  contentId?: string;
  contentTypeId?: string;
  candidates?: { contentId: string; contentTypeId: string; name: string; address: string }[];
  additionalInfo?: { label: string; value: string }[];
  overview?: string | null;
  overviewStatus?: "provided" | "empty_record" | "missing_field" | "empty_value" | "request_failed";
  commonFields?: string[];
  parking?: string | null;
  parkingHours?: string | null;
  parkingFee?: string | null;
  partial?: boolean;
  stale?: boolean;
  fetchedAt?: string;
  hours: string | null;
  hoursLabel: string;
  restDays: string | null;
  menu: string | null;
  fee: string | null;
  source: "한국관광공사 TourAPI" | null;
};
const empty = (): TourPlaceDetail => ({ hours: null, hoursLabel: "영업시간", restDays: null, menu: null, fee: null, source: null });
const detailCache = new Map<string, { expires: number; data: TourPlaceDetail }>();
const detailPending = new Map<string, Promise<TourPlaceDetail>>();
const VERSION = "licensed-detail-v5";

// HTML은 렌더링하지 않고 줄바꿈을 보존한 일반 문자열로만 전달합니다.
export function cleanTourText(value: unknown, maxLength = 2000): string | null {
  if (typeof value !== "string") return null;
  const text = value.replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
  return !text || /^(?:-|정보\s*없음|미등록|null|undefined)$/i.test(text) ? null : text.slice(0, maxLength);
}
export function parseTourIntro(type: string, row: Record<string, unknown>): TourPlaceDetail {
  const pick = (...keys: string[]) => keys.map(key => cleanTourText(row[key])).find(Boolean) ?? null;
  const fields: Record<string, [string[], string[]]> = {
    "12": [["usetime"], ["restdate"]],
    "14": [["usetimeculture"], ["restdateculture"]],
    "15": [["playtime"], []],
    "28": [["usetimeleports"], ["restdateleports"]],
    "38": [["opentime"], ["restdateshopping"]],
    "39": [["opentimefood"], ["restdatefood"]],
  };
  const mapping = fields[type];
  const checkin = type === "32" ? pick("checkintime") : null;
  const checkout = type === "32" ? pick("checkouttime") : null;
  return {
    hours: type === "32"
      ? [checkin && `체크인 ${checkin}`, checkout && `체크아웃 ${checkout}`].filter(Boolean).join(" · ") || null
      : mapping ? pick(...mapping[0]) : null,
    hoursLabel: type === "32" ? "체크인·체크아웃" : ["12", "14", "28"].includes(type) ? "이용시간" : type === "15" ? "행사시간" : "영업시간",
    restDays: mapping ? pick(...mapping[1]) : null,
    menu: type === "39" ? pick("firstmenu") : null,
    fee: type === "14" ? pick("usefee") : type === "28" ? pick("usefeeleports") : type === "15" ? pick("usetimefestival") : null,
    source: "한국관광공사 TourAPI",
  };
}

export function parseTourExtra(type: string, intro: Record<string, unknown>, common: Record<string, unknown>, rows: Record<string, unknown>[]) {
  const repeated = (pattern: RegExp, maxLength = 2000) => {
    const values = rows.filter(row => pattern.test(cleanTourText(row.infoname) ?? ""))
      .map(row => cleanTourText(row.infotext, maxLength)).filter((value): value is string => Boolean(value));
    return [...new Set(values)].join("\n") || null;
  };
  const parkingField: Record<string, string> = {
    "12": "parking", "14": "parkingculture", "28": "parkingleports",
    "32": "parkinglodging", "38": "parkingshopping", "39": "parkingfood",
  };
  // Expose labelled visitor information only, never raw IDs or response metadata.
  const introLabels: Record<string, string> = {
    expguide: "체험 안내", expagerange: "체험 가능 연령", accomcount: "수용 인원",
    useseason: "이용 시기", chkbabycarriage: "유모차 대여",
    chkpet: "반려동물 동반", chkcreditcard: "신용카드 결제",
    infocenter: "문의 및 안내", infocenterculture: "문의 및 안내",
    infocenterleports: "문의 및 안내", infocenterlodging: "예약 문의",
    reservationfood: "예약 안내", reservation: "예약 안내", reservationlodging: "예약 안내",
    treatmenu: "취급 메뉴", packing: "포장 가능 여부", smoking: "금연·흡연 여부",
    kidsfacility: "어린이 놀이방", scale: "규모", scalelodging: "규모",
    roomcount: "객실 수", roomtype: "객실 유형", subfacility: "부대시설",
    foodplace: "식음료장", pickup: "픽업 서비스", refundregulation: "취소·환불 규정",
    eventstartdate: "행사 시작일", eventenddate: "행사 종료일", eventplace: "행사 장소",
    agelimit: "관람 가능 연령", spendtimefestival: "관람 소요시간",
    spendtime: "관람 소요시간", bookingplace: "예매 안내",
    saleitem: "판매 품목", fairday: "장서는 날", shopguide: "매장 안내",
  };
  const additionalInfo: { label: string; value: string }[] = [];
  const add = (label: string | null, value: string | null) => {
    if (!label || !value) return;
    if (!additionalInfo.some(item => item.label === label && item.value === value))
      additionalInfo.push({ label, value });
  };
  for (const [key, label] of Object.entries(introLabels)) add(label, cleanTourText(intro[key]));
  // Repeated information already has human-readable labels supplied by TourAPI.
  const overviewLabel = /^(?:개요|소개|상세\s*(?:소개|설명|정보)|소개글|설명|장소\s*소개|관광지\s*소개|시설\s*소개)$/u;
  const displayed = /주차|입장료|입장요금|이용요금|관람료|관람요금/;
  for (const row of rows) {
    const label = cleanTourText(row.infoname);
    if (label && !displayed.test(label) && !overviewLabel.test(label)) add(label, cleanTourText(row.infotext));
  }
  return {
    additionalInfo,
    overview: cleanTourText(common.overview, 12000) ?? cleanTourText(intro.overview, 12000) ?? repeated(overviewLabel, 12000),
    parking: cleanTourText(intro[parkingField[type] ?? "parking"]) ?? repeated(/주차시설|주차장/),
    parkingHours: repeated(/주차.*(?:시간|운영)|(?:시간|운영).*주차/),
    parkingFee: cleanTourText(intro.parkingfee) ?? repeated(/주차.*(?:요금|비용)|(?:요금|비용).*주차/),
    fee: repeated(/입장료|입장요금|이용요금|관람료|관람요금/),
  };
}

export function detailSearchTerms(name: string, address = ""): string[] {
  const plain = name.replace(/\([^)]*\)|\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
  const alias = plain === "롯데월드 어드벤처" ? "롯데월드" : "";
  return [...new Set([...keywordCandidates(name, address), plain, alias].filter(Boolean))].slice(0, 3);
}

// Match the exact same content categories as the image service.
export const TOUR_CATEGORY_TYPES: Record<string, readonly string[]> = {
  관광: ["12", "14", "15", "25", "28", "38"],
  음식점: ["39"], 카페: ["39"], 숙소: ["32"], 쇼핑: ["38"],
};

export function selectDetailPlace(items:TourItem[],name:string,address:string,lat?:number,lng?:number,expectedType?:string,extra?:PlaceAddresses){
  return selectTourPlace(items,name,address,lat,lng,expectedType,extra);
}

async function readVerifiedDetail(item: TourItem, key: string): Promise<TourPlaceDetail> {
  const contentId = String(item.contentid), contentTypeId = String(item.contenttypeid);
  const cacheKey = JSON.stringify([VERSION, contentId, contentTypeId]);
  const cached = detailCache.get(cacheKey);
  if (cached && cached.expires > Date.now()) return cached.data;
  const active = detailPending.get(cacheKey);
  if (active) return active;
  const task = (async (): Promise<TourPlaceDetail> => {
    const params = { contentId, contentTypeId };
    const requests = await Promise.allSettled([
      getItems<Record<string, unknown>>("detailIntro2", params, key),
      getItems<Record<string, unknown>>("detailCommon2", { contentId }, key),
      getItems<Record<string, unknown>>("detailInfo2", { ...params, numOfRows: "100" }, key),
    ]);
    if (requests.every(request => request.status === "rejected")) {
      const failure = requests.find(request => request.status === "rejected" && tourErrorStatus(request.reason) === 429) ??
        requests.find(request => request.status === "rejected");
      if (failure?.status === "rejected") throw failure.reason;
      throw new Error("TOUR_DETAIL_UNAVAILABLE");
    }
    const intro = requests[0].status === "fulfilled" ? requests[0].value[0] ?? {} : {};
    const common = requests[1].status === "fulfilled" ? requests[1].value[0] ?? {} : {};
    const repeated = requests[2].status === "fulfilled" ? requests[2].value : [];
    const basic = parseTourIntro(contentTypeId, intro);
    const extra = parseTourExtra(contentTypeId, intro, common, repeated);
    const result: TourPlaceDetail = {
      ...basic, ...extra, fee: basic.fee ?? extra.fee,
      status: "matched", matchedName: item.title, contentId, contentTypeId,
      partial: requests.some(request => request.status === "rejected"),
      stale: requests.some(request => request.status === "fulfilled" && tourRowsMeta(request.value)?.stale),
      fetchedAt: requests.flatMap(request => request.status === "fulfilled" ? [tourRowsMeta(request.value)?.fetchedAt] : [])
        .filter((date): date is string => Boolean(date)).sort()[0],
      overviewStatus: extra.overview ? "provided" : requests[1].status === "rejected" ? "request_failed"
        : !requests[1].value.length ? "empty_record" : !("overview" in common) ? "missing_field" : "empty_value",
      commonFields: Object.keys(common),
    };
    if (detailCache.size >= 350) detailCache.delete(detailCache.keys().next().value ?? "");
    detailCache.set(cacheKey, { data: result, expires: Date.now() + (result.overview && !result.partial && !result.stale ? 60 * 60 * 1000 : 30 * 1000) });
    return result;
  })().finally(() => detailPending.delete(cacheKey));
  detailPending.set(cacheKey, task);
  return task;
}

export async function lookupTourPlaceDetail(name:string,address:string,lat?:number,lng?:number,expectedType?:string,kakaoId?:string,extra?:PlaceAddresses):Promise<TourPlaceDetail>{
  const key=process.env.TOUR_API_SERVICE_KEY?.trim();
  if(!key)throw new Error("TOUR_API_SERVICE_KEY_MISSING");
  const selected=await resolveTourPlace(name,address,lat,lng,expectedType,kakaoId,extra);
  const meta=matchMetadata(selected,name,address,lat,lng,extra);
  const direct:TourPlaceDetail=selected.item?await readVerifiedDetail(selected.item,key):{
    ...empty(),status:selected.status,
    ...(selected.candidates?{candidates:selected.candidates.map(item=>({contentId:String(item.contentid),contentTypeId:String(item.contenttypeid),name:item.title??"",address:item.addr1??""}))}:{})};
  const result:TourPlaceDetail={...direct,...meta,
    overviewScope:direct.overview?"direct":undefined,
    detailStatus:direct.partial?"PARTIAL":selected.item?(direct.overview||direct.hours||direct.restDays||direct.fee||direct.menu||direct.additionalInfo?.length||direct.parking?"PROVIDED":"NO_DETAILS"):selected.status==="ambiguous"?"AMBIGUOUS":"NOT_FOUND"};
  if(direct.overview||direct.partial||selected.status==="ambiguous")return result;
  try {
  const parent=await resolveParentTourPlace(name,address,lat,lng,expectedType,kakaoId,extra);
  if(!parent.item){
    return !selected.item&&parent.status==="ambiguous"?{...result,status:"ambiguous",matchStatus:"AMBIGUOUS",detailStatus:"AMBIGUOUS"}:result;
  }
  // Only the parent's overview is eligible. Never return parent opening hours,
  // holidays, fees, coordinates, phone, parking or other child-specific data.
  const common=await getItems<Record<string,unknown>>("detailCommon2",{contentId:String(parent.item.contentid)},key);
  const overview=cleanTourText(common[0]?.overview,12000);
  const pm=parentMatchMetadata(parent);
  return {...result,...pm,matchedName:direct.matchedName??name,
    status:selected.item||overview?"matched":"no_details",
    source:overview?"한국관광공사 TourAPI":result.source,
    overview:overview?("상위 관광지 소개 · "+(parent.item.title??"")+"\n\n"+overview):result.overview,
    parentOverview:overview,overviewScope:overview?"parent":undefined,
    overviewStatus:overview?"provided":common.length?"empty_value":"empty_record",
    detailStatus:overview?"PROVIDED":result.detailStatus==="PROVIDED"?"PROVIDED":"NO_DETAILS",
    stale:result.stale||tourRowsMeta(common)?.stale,
  };
  }catch(error){
    if(!selected.item)throw error;
    return {...result,partial:true,detailStatus:"PARTIAL",fallbackStatus:tourErrorStatus(error)===429?"API_LIMIT":"API_ERROR"};
  }
}
