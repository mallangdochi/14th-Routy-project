/**
 * TourAPI 사진 조회 - 대표 이미지가 없을 때 detailImage2까지 확인하는 버전.
 * 카카오 API/프런트 UI/키 설정은 변경하지 않습니다.
 */
export type TourPhotoResult = {
  image: string | null;
  source: "한국관광공사 TourAPI" | null;
  contentId?: string;
  images?: string[];
};

export type TourItem = {
  contenttypeid?: string | number;
  title?: string;
  addr1?: string;
  contentid?: string | number;
  firstimage?: string;
  firstimage2?: string;
  mapx?: string;
  mapy?: string;
};
type DetailPhotoItem = {
  originimgurl?: string;
  smallimageurl?: string;
  cpyrhtDivCd?: string;
};
type ApiPayload<T> = {
  response?: {
    header?: { resultCode?: string; resultMsg?: string };
    body?: { items?: { item?: T | T[] } | string };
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
const GENERIC = /^(중앙공원|중앙시장|전망대|공원|시장|카페|해수욕장|해파랑길\d*코스)$/u;
const ALIAS_RADIUS = 350;

const normalize = (s: string) => s
  .replace(/<[^>]*>/g, "")
  .replace(/\([^)]*\)|\[[^\]]*\]/g, "")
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
};

export function administrativeProvince(value: string): string | null {
  return PROVINCES[value] ?? null;
}

function locality(address: string) {
  const parts = address.trim().split(/\s+/u).filter(Boolean);
  const province = PROVINCES[parts[0]] ?? null;
  const admin = parts.slice(province ? 1 : 0, 4)
    .filter((part) => /^[가-힣]{2,}(?:시|군|구|읍|면|동)$/u.test(part));
  const district = admin.find((part) => /[시군]$/u.test(part)) ??
    admin.find((part) => /구$/u.test(part)) ?? null;
  return { province, district, admin };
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

function validPoint(lat: unknown, lng: unknown): boolean {
  return typeof lat === "number" && typeof lng === "number" &&
    Number.isFinite(lat) && Number.isFinite(lng) &&
    lat >= 33 && lat <= 43 && lng >= 124 && lng <= 132;
}

function placeDistance(item: TourItem, lat?: number, lng?: number): number {
  const itemLat = Number(item.mapy);
  const itemLng = Number(item.mapx);
  return validPoint(lat, lng) && validPoint(itemLat, itemLng)
    ? metersBetween(lat!, lng!, itemLat, itemLng) : Infinity;
}

function matchScore(item: TourItem, name: string, address: string, lat?: number, lng?: number): number {
  const title = item.title ?? "";
  const x = normalize(title);
  const y = normalize(name);
  if (!x || !y) return 0;
  const left = locality(address);
  const right = locality(item.addr1 ?? "");
  // Avoid using an identically named attraction in another municipality.
  if (left.province && right.province && left.province !== right.province) return 0;
  if (left.district && right.district && left.district !== right.district) return 0;
  const sharedDistrict = Boolean(left.district && right.district && left.district === right.district);
  const sharedAdmin = left.admin.some((part) => right.admin.includes(part));
  const sameLocality = sharedDistrict || sharedAdmin;
  const xBase = canonicalName(title, address, item.addr1 ?? "");
  const yBase = canonicalName(name, address, item.addr1 ?? "");
  const exact = x === y;
  const alias = xBase.length >= 3 && xBase === yBase;
  const distance = placeDistance(item, lat, lng);

  if (exact || alias) {
    // An alias must be geographically corroborated. With no coordinates,
    // require a shared district/municipality, not merely a province.
    if (Number.isFinite(distance)) {
      const maximum = sameLocality ? 1500 : 650;
      if (distance > maximum) return 0;
      const generic = /^(중앙공원|중앙시장|전망대|공원|시장|카페|해수욕장)$/u.test(xBase);
      if (generic && distance > 250) return 0;
      return 100 - Math.min(9, distance / 1000);
    }
    if (!sameLocality) return 0;
    if (/^(중앙공원|중앙시장|전망대|공원|시장|카페|해수욕장)$/u.test(xBase) &&
        normalize(address) !== normalize(item.addr1 ?? "") &&
        !left.admin.some(part => /[읍면동]$/u.test(part) && right.admin.includes(part))) return 0;
    return 90;
  }

  // Preserve the existing conservative prefix match for long names,
  // but do not equate an attraction with its parking lot or entrance.
  const short = xBase.length <= yBase.length ? xBase : yBase;
  const long = xBase.length > yBase.length ? xBase : yBase;
  const suffix = long.slice(short.length);
  if (short.length < 5 || !long.startsWith(short) ||
      short.length / long.length < 0.72 ||
      /^(?:주차장|매표소|입구|출구|정류장|화장실|분점|지점|[0-9]+(?:호점|점))$/u.test(suffix)) return 0;
  if (Number.isFinite(distance)) return distance <= 650 ? 75 - distance / 1000 : 0;
  return sameLocality ? 70 : 0;
}

export function matchesPlace(item: TourItem, name: string, address: string, lat?: number, lng?: number): boolean {
  return matchScore(item, name, address, lat, lng) > 0;
}

function categoryMatches(item: TourItem, category?: string): boolean {
  const code = String(item.contenttypeid ?? "");
  if (!code || !category) return true;
  if (category === "음식점" || category === "카페") return code === "39";
  if (category === "숙소") return code === "32";
  if (category === "관광") return ["12", "14", "15", "25", "28", "38"].includes(code);
  return true;
}

function groupKey(name: string, address: string, category?: string): string | null {
  const area = locality(address);
  const base = canonicalName(name, address);
  // Cross-address reuse is deliberately restricted to distinctive attractions.
  if (category !== "관광" || !area.province || !area.district ||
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
    canonicalName(entry.item.title ?? "", address, entry.item.addr1 ?? "") === canonicalName(name, address) &&
    categoryMatches(entry.item, category) &&
    matchesPlace(entry.item, name, address, lat, lng) &&
    placeDistance(entry.item, lat, lng) <= ALIAS_RADIUS,
  );
}

/** Reuse the same verified content identity in non-photo TourAPI consumers. */
export function getVerifiedTourItem(name: string, address: string, lat?: number, lng?: number, category?: string): TourItem | undefined {
  return getVerifiedEntry(name, address, lat, lng, category)?.item;
}

function registerVerified(item: TourItem, result: TourPhotoResult, name: string, address: string, category?: string) {
  const key = groupKey(name, address, category);
  if (!key || !item.contentid || !result.image ||
      canonicalName(item.title ?? "", address, item.addr1 ?? "") !== canonicalName(name, address)) return;
  if (verifiedPhotos.size >= 350 && !verifiedPhotos.has(key)) verifiedPhotos.delete(verifiedPhotos.keys().next().value ?? "");
  const entries = (verifiedPhotos.get(key) ?? []).filter(entry =>
    entry.expires > Date.now() && String(entry.item.contentid) !== String(item.contentid));
  verifiedPhotos.set(key, [...entries, { item, data: result, expires: Date.now() + SUCCESS_TTL }].slice(-6));
}

export function rankedItems(items: TourItem[], name: string, address: string, lat?: number, lng?: number, category?: string): TourItem[] {
  const ranked = items.filter(item => categoryMatches(item, category))
    .map(item => ({ item, score: matchScore(item, name, address, lat, lng) }))
    .filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score ||
      String(a.item.contentid ?? "").localeCompare(String(b.item.contentid ?? "")));
  const top = ranked[0];
  if (!top || !groupKey(name, address, category) || !validPoint(lat, lng)) return ranked.map(entry => entry.item);
  // A nearby cluster with the same canonical title uses a stable content-ID
  // order rather than choosing a different representative for each map pin.
  const topLat = Number(top.item.mapy);
  const topLng = Number(top.item.mapx);
  const group = ranked.filter(entry => entry.score >= 90 && entry.item.contentid &&
    canonicalName(entry.item.title ?? "", address, entry.item.addr1 ?? "") === canonicalName(name, address) &&
    placeDistance(entry.item, lat, lng) <= ALIAS_RADIUS &&
    placeDistance(entry.item, topLat, topLng) <= ALIAS_RADIUS);
  group.sort((a,b) => String(a.item.contentid).localeCompare(String(b.item.contentid)));
  const grouped = new Set(group);
  return [...group, ...ranked.filter(entry => !grouped.has(entry))].map(entry => entry.item);
}

export function keywordCandidates(name: string, address: string): string[] {
  const base = canonicalName(name, address);
  const { province, district } = locality(address);
  const local = district?.slice(0, -1) || province;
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
    return [...new Set([queryName, `${local} ${queryName}`])];
  }
  return [...new Set([name.trim(), normalizedName])].filter(Boolean).slice(0, 2);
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

function safePhotoURL(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:") return parsed.toString();
    if (parsed.protocol === "http:" && (
      parsed.hostname === "visitkorea.or.kr" ||
      parsed.hostname.endsWith(".visitkorea.or.kr")
    )) {
      parsed.protocol = "https:";
      return parsed.toString();
    }
  } catch { /* URL 형식 오류 */ }
  return null;
}

function imageList(values: Array<string | undefined>): string[] {
  return [...new Set(values.map(safePhotoURL).filter((url): url is string => Boolean(url)))];
}

export function bestTourImage(items: TourItem[], name: string, address: string, lat?: number, lng?: number, category?: string): TourPhotoResult {
  for (const item of rankedItems(items, name, address, lat, lng, category)) {
    const existing = rememberedContent(item);
    const images = imageList([item.firstimage, item.firstimage2]);
    const result = existing ?? (images[0] ? rememberContent(item, {
      image: images[0], images, contentId: item.contentid ? String(item.contentid) : undefined,
      source: "한국관광공사 TourAPI",
    }) : undefined);
    if (result) {
      registerVerified(item, result, name, address, category);
      return result;
    }
  }
  return EMPTY;
}

export function isTourKeyConfigured() {
  return Boolean(process.env.TOUR_API_SERVICE_KEY?.trim());
}

export async function getItems<T>(endpoint: string, params: Record<string, string>, key: string): Promise<T[]> {
  const url = new URL(`${API_ROOT}/${endpoint}`);
  const query = new URLSearchParams({
    serviceKey: key,
    MobileOS: "ETC",
    MobileApp: "Routy",
    _type: "json",
    numOfRows: "30",
    pageNo: "1",
    ...params,
  });
  url.search = query.toString();
  // 인증키가 포함된 URL을 기록하거나 브라우저로 보내지 마세요.
  const response = await fetch(url, {
    signal: AbortSignal.timeout(6500),
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`TourAPI HTTP ${response.status}`);
  const payload = (await response.json()) as ApiPayload<T>;
  const code = payload.response?.header?.resultCode;
  if (code && code !== "0000") throw new Error(`TourAPI 응답 오류 (${code})`);
  const rawItems = payload.response?.body?.items;
  const raw = rawItems && typeof rawItems === "object" ? rawItems.item : undefined;
  return raw === undefined ? [] : Array.isArray(raw) ? raw : [raw];
}

export async function lookupTourImage(name: string, address: string, lat?: number, lng?: number, category?: string): Promise<TourPhotoResult> {
  const key = process.env.TOUR_API_SERVICE_KEY?.trim();
  if (!key) throw new Error("TOUR_API_SERVICE_KEY가 서버에 설정되지 않았습니다.");
  const shared = getVerifiedEntry(name, address, lat, lng, category)?.data;
  if (shared) return shared;
  const cacheKey = JSON.stringify(["place-match-3", canonicalName(name, address), address.trim().replace(/\s+/gu, " "), lat ?? null, lng ?? null, category ?? null]);
  const cached = cache.get(cacheKey);
  if (cached && cached.expires > Date.now()) return cached.data;
  const inFlight = pending.get(cacheKey);
  if (inFlight) return inFlight;

  const task = (async (): Promise<TourPhotoResult> => {
    const verified = new Map<string, TourItem>();
    let failed: unknown;
    let result = EMPTY;

    const inspect = (items: TourItem[]) => {
      const photo = bestTourImage(items, name, address, lat, lng, category);
      for (const item of rankedItems(items, name, address, lat, lng, category)) {
        if (item.contentid) verified.set(String(item.contentid), item);
      }
      return photo;
    };

    for (const keyword of keywordCandidates(name, address)) {
      try {
        result = inspect(await getItems<TourItem>("searchKeyword2", { keyword }, key));
        if (result.image) break;
      } catch (error) { failed = error; break; }
    }

    // Search geographically only if keyword results had no usable image
    // and no verified content ID is available for detailImage2.
    if (!result.image && verified.size === 0 && validPoint(lat, lng) && !failed) {
      try {
        result = inspect(await getItems<TourItem>("locationBasedList2", {
          mapX: String(lng), mapY: String(lat), radius: "650", numOfRows: "60",
        }, key));
      } catch (error) { failed = error; }
    }

    if (!result.image) {
      const candidates = rankedItems([...verified.values()], name, address, lat, lng, category).slice(0, 2);
      for (const item of candidates) {
        try {
          const details = await getItems<DetailPhotoItem>("detailImage2", {
            contentId: String(item.contentid), imageYN: "Y", numOfRows: "10",
          }, key);
          const images = imageList(details.flatMap(photo => [photo.originimgurl, photo.smallimageurl])).slice(0, 10);
          if (images.length) {
            result = rememberContent(item, { image: images[0], images, contentId: String(item.contentid), source: "한국관광공사 TourAPI" });
            registerVerified(item, result, name, address, category);
            break;
          }
        } catch (error) { failed = error; break; }
      }
    }

    // Temporary provider failures must not be cached as a confirmed absence.
    if (!result.image && failed) throw failed;
    if (cache.size >= 350) cache.delete(cache.keys().next().value ?? "");
    cache.set(cacheKey, {
      expires: Date.now() + (result.image ? SUCCESS_TTL : NO_PHOTO_TTL),
      data: result,
    });
    return result;
  })();

  pending.set(cacheKey, task);
  try { return await task; } finally { pending.delete(cacheKey); }
}
