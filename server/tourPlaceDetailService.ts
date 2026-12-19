import { getItems, canonicalName, matchesPlace, rankedItems, keywordCandidates, getVerifiedTourItem, type TourItem } from "./tourApiPhotoService.js";

export type TourPlaceDetail = {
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
  hours: string | null;
  hoursLabel: string;
  restDays: string | null;
  menu: string | null;
  fee: string | null;
  source: "한국관광공사 TourAPI" | null;
};
const empty = (): TourPlaceDetail => ({ hours: null, hoursLabel: "영업시간", restDays: null, menu: null, fee: null, source: null });
const cache = new Map<string, { expires: number; data: TourPlaceDetail }>();
const pending = new Map<string, Promise<TourPlaceDetail>>();
const detailCache = new Map<string, { expires: number; data: TourPlaceDetail }>();
const detailPending = new Map<string, Promise<TourPlaceDetail>>();
const VERSION = "common-detail-2";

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

const compactName = (text: string) => text.replace(/\([^)]*\)|\[[^\]]*\]/g, "").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
const compactAddress = (text: string) => text.replace(/(?:서울특별시|서울)/g, "서울").replace(/(?:경상북도|경북)/g, "경북").replace(/(?:경상남도|경남)/g, "경남").replace(/[^\p{L}\p{N}]/gu, "");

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

function distance(item: TourItem, lat?: number, lng?: number): number {
  const y = Number(item.mapy), x = Number(item.mapx);
  if (typeof lat !== "number" || typeof lng !== "number" || !Number.isFinite(lat) || !Number.isFinite(lng) ||
      !Number.isFinite(y) || !Number.isFinite(x) || y < 33 || y > 43 || x < 124 || x > 132) return Infinity;
  return Math.hypot((y - lat) * 111320, (x - lng) * 111320 * Math.cos(lat * Math.PI / 180));
}
function sameAddress(item: TourItem, address: string) {
  const a = compactAddress(address), b = compactAddress(item.addr1 ?? "");
  const road = (value: string) => value.match(/([가-힣0-9·]+(?:대로|로|길))\s*(\d+(?:-\d+)?)/)?.slice(1).join("") ?? "";
  const roadA = road(address), roadB = road(item.addr1 ?? "");
  return Boolean(a && b && (a === b || (roadA && roadA === roadB)));
}

export function selectDetailPlace(items: TourItem[], name: string, address: string, lat?: number, lng?: number, expectedType?: string): { item?: TourItem; status: "matched" | "not_found" | "ambiguous"; candidates?: TourItem[] } {
  const allowedTypes = expectedType ? TOUR_CATEGORY_TYPES[expectedType] ?? [expectedType] : null;
  const type = expectedType && TOUR_CATEGORY_TYPES[expectedType] ? expectedType : undefined;
  const business = ["39", "32", "음식점", "카페", "숙소"].includes(expectedType ?? "");
  const base = canonicalName(name, address);
  const unique = [...new Map(items.filter(item => item.contentid && item.contenttypeid &&
    (!allowedTypes || allowedTypes.includes(String(item.contenttypeid)))).map(item => [String(item.contentid), item])).values()];
  const valid = unique.filter(item => {
    const other = canonicalName(item.title ?? "", address, item.addr1 ?? "");
    const strictName = other === canonicalName(name, address, item.addr1 ?? "");
    const oldAlias = compactName(name) === "롯데월드어드벤처" &&
      compactName(item.title ?? "") === "롯데월드" && (compactAddress(item.addr1 ?? "") === compactAddress(address) || distance(item, lat, lng) <= 100);
    if (!strictName && !oldAlias) return false;
    if (!oldAlias && !matchesPlace(item, name, address, lat, lng)) return false;
    // Do not use another shop or branch's description just because names match.
    if ((business || ["39", "32"].includes(String(item.contenttypeid))) && !sameAddress(item, address) && distance(item, lat, lng) > 100) return false;
    return true;
  });
  const ranked = rankedItems(valid, name, address, lat, lng, type);
  // Preserve the previously supported explicit alias with address evidence.
  for (const item of valid) if (!ranked.includes(item)) ranked.push(item);
  if (!ranked.length) return { status: "not_found" };
  if (ranked.length > 1) {
    const first = ranked[0], second = ranked[1];
    const firstDistance = distance(first, lat, lng), secondDistance = distance(second, lat, lng);
    const pairDistance = distance(second, Number(first.mapy), Number(first.mapx));
    const generic = /^(중앙공원|중앙시장|전망대|공원|시장|카페|해수욕장)$/u.test(base) || /(?:코스|구간|호점|분점|지점)$/u.test(base);
    const sameAttractionGroup = type === "관광" && !generic && base.length >= 3 &&
      pairDistance <= 350 && firstDistance <= 350 && secondDistance <= 350;
    const clearlyClosest = Number.isFinite(firstDistance) && secondDistance - firstDistance >= 150;
    if (!sameAttractionGroup && !clearlyClosest && !(sameAddress(first, address) && !sameAddress(second, address))) {
      return { status: "ambiguous", candidates: ranked.slice(0, 5) };
    }
  }
  return { item: ranked[0], status: "matched" };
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
    if (requests.every(request => request.status === "rejected")) throw new Error("TOUR_DETAIL_UNAVAILABLE");
    const intro = requests[0].status === "fulfilled" ? requests[0].value[0] ?? {} : {};
    const common = requests[1].status === "fulfilled" ? requests[1].value[0] ?? {} : {};
    const repeated = requests[2].status === "fulfilled" ? requests[2].value : [];
    const basic = parseTourIntro(contentTypeId, intro);
    const extra = parseTourExtra(contentTypeId, intro, common, repeated);
    const result: TourPlaceDetail = {
      ...basic, ...extra, fee: basic.fee ?? extra.fee,
      status: "matched", matchedName: item.title, contentId, contentTypeId,
      partial: requests.some(request => request.status === "rejected"),
      overviewStatus: extra.overview ? "provided" : requests[1].status === "rejected" ? "request_failed"
        : !requests[1].value.length ? "empty_record" : !("overview" in common) ? "missing_field" : "empty_value",
      commonFields: Object.keys(common),
    };
    if (detailCache.size >= 350) detailCache.delete(detailCache.keys().next().value ?? "");
    detailCache.set(cacheKey, { data: result, expires: Date.now() + (result.overview && !result.partial ? 60 * 60 * 1000 : 30 * 1000) });
    return result;
  })().finally(() => detailPending.delete(cacheKey));
  detailPending.set(cacheKey, task);
  return task;
}

export async function lookupTourPlaceDetail(name: string, address: string, lat?: number, lng?: number, expectedType?: string): Promise<TourPlaceDetail> {
  const key = process.env.TOUR_API_SERVICE_KEY?.trim();
  if (!key) throw new Error("TOUR_API_SERVICE_KEY_MISSING");
  const category = expectedType && TOUR_CATEGORY_TYPES[expectedType] ? expectedType : undefined;
  // The same verified image content ID is preferred when available.
  const shared = getVerifiedTourItem(name, address, lat, lng, category);
  if (shared?.contentid && shared.contenttypeid) return readVerifiedDetail(shared, key);
  const cacheKey = JSON.stringify([VERSION, canonicalName(name, address), address, lat ?? null, lng ?? null, expectedType ?? null]);
  const saved = cache.get(cacheKey);
  if (saved && saved.expires > Date.now()) return saved.data;
  const running = pending.get(cacheKey);
  if (running) return running;
  const task = (async (): Promise<TourPlaceDetail> => {
    const items: TourItem[] = [];
    let selection: ReturnType<typeof selectDetailPlace> = { status: "not_found" };
    for (const keyword of detailSearchTerms(name, address)) {
      items.push(...await getItems<TourItem>("searchKeyword2", { keyword }, key));
      selection = selectDetailPlace(items, name, address, lat, lng, expectedType);
      if (selection.item) break;
    }
    if (!selection.item && typeof lat === "number" && typeof lng === "number" && Number.isFinite(lat) && Number.isFinite(lng)) {
      items.push(...await getItems<TourItem>("locationBasedList2", { mapX: String(lng), mapY: String(lat), radius: "650", numOfRows: "60" }, key));
      selection = selectDetailPlace(items, name, address, lat, lng, expectedType);
    }
    // 기존 카테고리에서 장소를 찾지 못한 경우에만 재검증합니다.
    // 주소와 정규화된 장소명이 일치하고 실제 위치까지 검증된 장소만
    // 허용하며, 명시적인 TourAPI 유형 ID나 모호한 결과는 변경하지 않습니다.
    if (selection.status === "not_found" && expectedType && TOUR_CATEGORY_TYPES[expectedType]) {
      const exactAddressMatches = items.filter(item =>
        sameAddress(item, address) &&
        canonicalName(item.title ?? "", address, item.addr1 ?? "") ===
          canonicalName(name, address, item.addr1 ?? "") &&
        matchesPlace(item, name, address, lat, lng),
      );
      const alternative = selectDetailPlace(exactAddressMatches, name, address, lat, lng);
      if (alternative.status === "matched") selection = alternative;
    }
    const result: TourPlaceDetail = selection.item ? await readVerifiedDetail(selection.item, key) : {
      ...empty(), status: selection.status,
      ...(selection.candidates ? { candidates: selection.candidates.map(item => ({
        contentId: String(item.contentid), contentTypeId: String(item.contenttypeid),
        name: item.title ?? "", address: item.addr1 ?? "",
      })) } : {}),
    };
    if (cache.size >= 350) cache.delete(cache.keys().next().value ?? "");
    cache.set(cacheKey, { expires: Date.now() + (result.overview && !result.partial ? 60 * 60 * 1000 : 30 * 1000), data: result });
    return result;
  })().finally(() => pending.delete(cacheKey));
  pending.set(cacheKey, task);
  return task;
}
