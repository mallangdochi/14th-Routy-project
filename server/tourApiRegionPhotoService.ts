/** Server-only: search TourAPI for an attraction photo in a selected travel region. */
import { administrativeProvince, locality, compatibleProvinces, getItems, normalizePhotoLicense, safePhotoURL, licensedContentPhoto, photoCredit, TOUR_SOURCE_URL, type TourPhotoLicense, type TourItem } from "./tourApiPhotoService.js";
export type TourRegionPhoto = {
  image: string | null;
  title: string | null;
  source: "한국관광공사 TourAPI" | null;
  images?: string[];
  licenseType?: TourPhotoLicense;
  attribution?: string;
  sourceUrl?: string;
  photoCredits?: Record<string,string>;
  photoLicenses?: Record<string,TourPhotoLicense>;
};

const EMPTY: TourRegionPhoto = { image: null, title: null, source: null };
const cache = new Map<string, { value: TourRegionPhoto; expires: number }>();
const pending = new Map<string, Promise<TourRegionPhoto>>();

const safePhotoUrl = safePhotoURL;

function distanceMeters(lat1: number, lng1: number, lat2: number, lng2: number) {
  const rad = Math.PI / 180;
  const a = Math.sin((lat2 - lat1) * rad / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) *
    Math.sin((lng2 - lng1) * rad / 2) ** 2;
  return 12742000 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function keywordCandidates(regionName: string): string[] {
  const parts = regionName.split(/\s+/).filter(Boolean);
  const terms = parts.slice(-2).reverse().map((word) =>
    word.replace(/(특별자치도|특별자치시|특별시|광역시|도|시|군|구|읍|면|동|리)$/u, ""),
  );
  const province = administrativeProvince(parts[0] ?? "");
  const combined = province === "전남광주" ? ["광주", "전남"] : [];
  return [...new Set([regionName.trim(), ...terms, ...combined].filter(term => term.length >= 2))];
}

function adminToken(value: string): string {
  return value.replace(/(특별자치도|특별자치시|특별시|광역시|도|시|군|구|읍|면|동|리)$/u, "");
}

function regionAddressMatch(address: string, name: string): boolean {
  const target = name.trim().split(/\s+/u).filter(Boolean);
  if (!target.length || !address.trim()) return false;
  const actual = locality(address);
  const expected = locality(name);
  const province = administrativeProvince(target[0]);
  if (province) {
    if (!actual.province || !compatibleProvinces(expected.province, actual.province)) return false;
    if (expected.province !== "전남광주" && actual.province === "전남광주") return false;
    target.shift();
    if (province === "전남광주" && ["광주", "전남"].includes(administrativeProvince(target[0] ?? "") ?? "")) target.shift();
  }
  const tokens = actual.admin.map(adminToken);
  let position = 0;
  return target.every(word => {
    const found = tokens.indexOf(adminToken(word), position);
    if (found < 0) return false;
    position = found + 1;
    return true;
  });
}

function matchesRegion(item: TourItem, regionName: string, latitude?: number, longitude?: number) {
  const address = item.addr1?.trim() ?? "";
  const normalized = regionName.trim().replace(/\s+/g, " ");
  const addressMatch = Boolean(address && regionAddressMatch(address, normalized));
  const itemLat = Number(item.mapy);
  const itemLng = Number(item.mapx);
  const validPoint = latitude !== undefined && longitude !== undefined &&
    Number.isFinite(latitude) && Number.isFinite(longitude) &&
    Number.isFinite(itemLat) && Number.isFinite(itemLng) && itemLat !== 0 && itemLng !== 0;
  const radius = regionName.split(/\s+/).length >= 3 ? 12000 :
    regionName.split(/\s+/).length === 2 ? 35000 : 80000;
  // For precise region names, never use images from a neighboring region.
  if (addressMatch) return true;
  // A known administrative address in another region must not be used.
  if (address && administrativeProvince(address.split(/\s+/u)[0])) return false;
  // Fallback only when location coordinates verify the match.
  return validPoint && distanceMeters(latitude!, longitude!, itemLat, itemLng) <= radius &&
    (regionName.split(/\s+/).length <= 2 || address.includes(regionName.split(/\s+/).at(-1)!));
}

/** Exported separately so regional image choice can be tested with mock API data. */
export function bestRegionPhoto(items: TourItem[], regionName: string, lat?: number, lng?: number, type1Only = false): TourRegionPhoto {
  const eligible = items
    .filter((item) => matchesRegion(item, regionName, lat, lng) && normalizePhotoLicense(item.cpyrhtDivCd) &&
      (!type1Only || normalizePhotoLicense(item.cpyrhtDivCd) === "Type1") &&
      Boolean(safePhotoUrl(item.firstimage) || (normalizePhotoLicense(item.cpyrhtDivCd)==="Type1" && safePhotoUrl(item.firstimage2))))
    .sort((a, b) => {
      const exactA = regionAddressMatch(a.addr1 ?? "", regionName) ? 1 : 0;
      const exactB = regionAddressMatch(b.addr1 ?? "", regionName) ? 1 : 0;
      if (exactA !== exactB) return exactB - exactA;
      if (exactA && exactB) {
        return String(a.contentid ?? a.title ?? "").localeCompare(String(b.contentid ?? b.title ?? ""));
      }
      if (lat === undefined || lng === undefined) {
        return String(a.contentid ?? a.title ?? "").localeCompare(String(b.contentid ?? b.title ?? ""));
      }
      const distance = (item: TourItem) => {
        const itemLat = Number(item.mapy);
        const itemLng = Number(item.mapx);
        return itemLat && itemLng ? distanceMeters(lat, lng, itemLat, itemLng) : Infinity;
      };
      return distance(a) - distance(b);
    });
  const selected = eligible[0];
  const license=normalizePhotoLicense(selected?.cpyrhtDivCd);
  if (!selected || !license) return EMPTY;
  const images=[...new Set((license==="Type3"?[selected.firstimage]:[selected.firstimage,selected.firstimage2])
    .map(safePhotoUrl).filter((url):url is string=>Boolean(url)))];
  if(!images[0])return EMPTY;
  const attribution=photoCredit(selected,license,selected.title);
  return {
    image: images[0], images,
    title: (selected.title ?? "").replace(/<[^>]*>/g, "").trim() || null,
    source: "한국관광공사 TourAPI", licenseType:license, attribution,sourceUrl:TOUR_SOURCE_URL,
    photoCredits:Object.fromEntries(images.map(url=>[url,attribution])),
    photoLicenses:Object.fromEntries(images.map(url=>[url,license])),
  };
}

async function requestItems(endpoint: string, query: Record<string, string>, key: string): Promise<TourItem[]> {
  return getItems<TourItem>(endpoint, { numOfRows: "80", ...query }, key);
}

export async function lookupRegionPhoto(name: string, lat?: number, lng?: number, type1Only = false): Promise<TourRegionPhoto> {
  const key = process.env.TOUR_API_SERVICE_KEY?.trim();
  if (!key) throw new Error("Missing TOUR_API_SERVICE_KEY");
  const cacheKey = JSON.stringify([name, lat ?? null, lng ?? null, type1Only]);
  const cached = cache.get(cacheKey);
  if (cached && cached.expires > Date.now()) return cached.value;
  const inflight = pending.get(cacheKey);
  if (inflight) return inflight;

  const task = (async () => {
    let value: TourRegionPhoto = EMPTY;
    // 제1유형 전용 조회는 상세 이미지 추가 조회를 최대 1회로 제한합니다.
    let checkedDetail = false;
    for (const keyword of keywordCandidates(name)) {
      const items = await requestItems("searchKeyword2", { keyword, arrange: "Q" }, key);
      value = bestRegionPhoto(items, name, lat, lng, type1Only);
      if (value.image) break;
      const candidate=items.find(item=>item.contentid && matchesRegion(item,name,lat,lng));
      if (type1Only) {
        // 목록의 Type3 사진을 채택하지 않고 다음 지역 검색어도 검사합니다.
        const detailCandidate = !checkedDetail && items.find(item =>
          item.contentid && matchesRegion(item, name, lat, lng) &&
          !normalizePhotoLicense(item.cpyrhtDivCd));
        if (detailCandidate) {
          checkedDetail = true;
          const photo = await licensedContentPhoto(detailCandidate, key);
          const images = (photo.images ?? (photo.image ? [photo.image] : []))
            .filter(url => photo.photoLicenses?.[url] === "Type1" &&
              !(url === photo.image && photo.licenseType === "Type3"));
          const image = images[0];
          if (image && photo.source === "한국관광공사 TourAPI") {
            value = {...photo, image, images, licenseType: "Type1",
              attribution: photo.photoCredits?.[image] ?? photoCredit(detailCandidate, "Type1", detailCandidate.title),
              title: detailCandidate.title ?? null,
              photoCredits: Object.fromEntries(images.map(url => [url, photo.photoCredits?.[url] ?? photoCredit(detailCandidate, "Type1", detailCandidate.title)])),
              photoLicenses: Object.fromEntries(images.map(url => [url, "Type1" as const]))};
            break;
          }
        }
      } else if(candidate){
        const photo=await licensedContentPhoto(candidate,key);
        if(photo.image){value={...photo,title:candidate.title??null};break;}
        // Avoid N queries for unknown licenses; show fallback instead.
        break;
      }
    }
    if (!value.image && lat !== undefined && lng !== undefined) {
      const items = await requestItems("locationBasedList2", {
        mapX: String(lng), mapY: String(lat), radius: "20000",
      }, key);
      value = bestRegionPhoto(items, name, lat, lng, type1Only);
    }
    if (cache.size > 350) cache.clear();
    cache.set(cacheKey, {
      value,
      expires: Date.now() + (value.image ? 60 * 60 * 1000 : 30 * 1000),
    });
    return value;
  })();
  pending.set(cacheKey, task);
  try {
    return await task;
  } finally {
    pending.delete(cacheKey);
  }
}
