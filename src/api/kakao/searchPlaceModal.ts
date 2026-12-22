import { loadKakaoMaps } from "./kakaoSdk";
import { REGIONS, type TravelRegion } from "../../data/regions";
import fallbackImage from "../../assets/where.webp";

/**
 * Adapter for the existing place-add modal. Kakao Places provides location metadata,
 * while /api/tour/photos supplies only verified, licensed TourAPI images.
 */
type KakaoItem = {
  id: string;
  place_name: string;
  address_name?: string;
  road_address_name?: string;
  category_group_code?: string;
  category_name?: string;
  place_url?: string;
  phone?: string;
  x: string;
  y: string;
};

type KakaoService = {
  keywordSearch: (
    keyword: string,
    callback: (items: KakaoItem[], status: string) => void,
    options?: { page?: number; size?: number; category_group_code?: string },
  ) => void;
};

type ModalSearchRequest = { query: string; region: string; category: string };
export type ModalSearchPlace = {
  id: string;
  name: string;
  title: string;
  address: string;
  roadAddress?: string;
  jibunAddress?: string;
  category: string;
  image: string;
  thumbnail: string;
  thumbnailUrl: string;
  imageUrl: string;
  lat: number;
  lng: number;
  latitude: number;
  longitude: number;
  placeUrl: string;
  description: string;
};

/** Array and common response aliases for older versions of PlaceAddModal. */
export type ModalSearchPayload = ModalSearchPlace[] & {
  places: ModalSearchPlace[];
  items: ModalSearchPlace[];
  results: ModalSearchPlace[];
  data: ModalSearchPlace[];
  total: number;
  totalCount: number;
  count: number;
  nextCursor: null;
  hasMore: false;
};

const CATEGORY_MAP: Record<string, string> = {
  관광지: "AT4",
  관광: "AT4",
  맛집: "FD6",
  음식점: "FD6",
  카페: "CE7",
  숙소: "AD5",
};

function categoryOf(place: KakaoItem): string {
  return place.category_group_code === "FD6"
    ? "맛집"
    : place.category_group_code === "CE7"
      ? "카페"
      : place.category_group_code === "AD5"
        ? "숙소"
        : "관광지";
}

const knownPlaces = new Map<string, ModalSearchPlace>();
export function getKnownModalPlace(id: string): ModalSearchPlace | undefined {
  return knownPlaces.get(id) ?? knownPlaces.get(id.replace(/^kakao-/, ""));
}

function parseRequest(args: unknown[]): ModalSearchRequest {
  const request: ModalSearchRequest = {
    query: "",
    category: "전체",
    region: "",
  };
  const textArgs: string[] = [];
  for (const arg of args) {
    if (typeof arg === "string") {
      textArgs.push(arg.trim());
    } else if (arg && typeof arg === "object") {
      const obj = arg as Record<string, unknown>;
      const first = (...names: string[]) => {
        for (const key of names) {
          if (typeof obj[key] === "string" && String(obj[key]).trim())
            return String(obj[key]).trim();
        }
        return "";
      };
      request.query ||= first(
        "keyword",
        "query",
        "search",
        "searchTerm",
        "searchText",
        "term",
        "q",
      );
      request.region ||= first("region", "regionName", "location", "city");
      const category = first("category", "filter", "categoryName");
      if (category) request.category = category;
    }
  }
  for (const word of textArgs) {
    if (!word) continue;
    if (word === "전체" || word in CATEGORY_MAP) request.category = word;
    else if (
      /^(서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충청|전라|경상|제주|경기도|강원도|충북|충남|전북|전남|경북|경남)/.test(
        word,
      ) &&
      word.includes(" ")
    )
      request.region ||= word;
    else request.query ||= word;
  }
  return request;
}

// 지역 선택 데이터의 공식 명칭과 카카오 주소의 축약 명칭을 함께 비교합니다.
const REGION_ENDING = /(특별자치도|특별자치시|광역시|특별시|자치도|자치시|도|시|군|구)$/;
const isCombinedRegionName = (value: string) => /^(?:전남광주통합특별시|전남광주)$/u.test(value.trim());
const regionKey = (value: string) =>
  value.trim().replace(/\s+/g, "").toLowerCase();
const regionPart = (value: string) =>
  regionKey(value.replace(REGION_ENDING, ""));

function findRegion(region: string): TravelRegion | undefined {
  const key = regionKey(region);
  const aliases = (item: TravelRegion) => [item.name, ...(item.keywords ?? [])];
  if (isCombinedRegionName(region)) {
    const combined = REGIONS.find(item => item.id === "jeonnamgwangju");
    if (combined) return combined;
  }
  const exact = REGIONS.find((item) =>
    item.id === region || aliases(item).some((name) => regionKey(name) === key),
  );
  if (exact) return exact;

  const shortened = (name: string) =>
    name.trim().split(/\s+/).map(regionPart).join("");
  const matches = REGIONS.filter((item) =>
    aliases(item).some((name) => shortened(name) === shortened(region)) ||
    (item.id.includes("-") &&
      regionPart(item.name.split(" ").at(-1) ?? "") === regionPart(region)),
  );
  // 중구처럼 여러 시·도에 존재하는 지역을 임의로 하나 선택하지 않습니다.
  return matches.length === 1 ? matches[0] : undefined;
}

function matchesKnownRegion(address: string, region: TravelRegion): boolean {
  if (region.memberRegionIds?.length) {
    if (region.id === "jeonnamgwangju" &&
      isCombinedRegionName(address.trim().split(/\s+/)[0] ?? "")) return true;
    return REGIONS.some((member) =>
      region.memberRegionIds?.includes(member.id) &&
      matchesKnownRegion(address, member),
    );
  }

  const rootId = region.id.split("-")[0];
  const root = REGIONS.find((item) => item.id === rootId) ?? region;
  const rootNames = [root.name, ...(root.keywords ?? [])].map(regionPart);
  const [first = "", ...rest] = address.trim().split(/\s+/);
  const area = region.name.split(" ").at(-1) ?? "";
  const matchesArea = (word: string) =>
    Boolean(word) && (regionPart(word) === regionPart(area) || word.startsWith(area));

  if (isCombinedRegionName(first)) {
    const combined = REGIONS.find((item) => item.id === "jeonnamgwangju");
    if (!combined?.memberRegionIds?.includes(rootId)) return false;
    const explicitRoot = rootNames.includes(regionPart(rest[0] ?? ""));
    if (explicitRoot) return region.id === rootId || matchesArea(rest[1] ?? "");
    return REGIONS.some((child) =>
      child.id.startsWith(rootId + "-") &&
      (region.id === rootId || child.id === region.id) &&
      regionPart(child.name.split(" ").at(-1) ?? "") === regionPart(rest[0] ?? ""),
    );
  }

  if (!rootNames.includes(regionPart(first))) return false;
  if (region.id === rootId) return true;
  // 송도·영종·청라처럼 시·군·구가 아닌 기존 지역은 하위 주소도 확인합니다.
  return /(?:시|군|구)$/.test(area)
    ? matchesArea(rest[0] ?? "")
    : rest.some(matchesArea);
}

function matchesRegion(item: KakaoItem, region: string) {
  if (!region.trim()) return true;
  const addresses = [item.road_address_name || "", item.address_name || ""];
  const selected = findRegion(region);
  if (selected) {
    return addresses.some((address) => matchesKnownRegion(address, selected));
  }

  // 지역 목록에 없는 기존 여행 지역에는 이전 비교 방식을 유지합니다.
  const normalized = (value: string) =>
    value.trim().split(/\s+/u).map(word => word.replace(REGION_ENDING, "")).join("");
  const parts = region.trim().split(/\s+/).map(normalized).filter(Boolean);
  return addresses.some((address) =>
    parts.length > 0 && parts.every((part) => normalized(address).includes(part)),
  );
}

function keywordSearch(
  service: KakaoService,
  query: string,
  categoryCode?: string,
  page = 1,
): Promise<KakaoItem[]> {
  return new Promise((resolve, reject) => {
    service.keywordSearch(
      query,
      (items, status) => {
        if (status === "OK") resolve(items);
        else if (status === "ZERO_RESULT") resolve([]);
        else reject(new Error(`카카오 장소 검색 실패 (${status})`));
      },
      {
        page,
        size: 15,
        ...(categoryCode ? { category_group_code: categoryCode } : {}),
      },
    );
  });
}


export async function searchPlaceModal(
  ...args: unknown[]
): Promise<ModalSearchPayload> {
  const { query, region, category } = parseRequest(args);
  const sdk = await loadKakaoMaps();
  const service = new sdk.services.Places() as unknown as KakaoService;
  const categoryCode = CATEGORY_MAP[category];
  // Blank input: search a few real places near the selected travel destination.
  const terms = query
    ? [
        query,
        ...(region && !query.includes(region) ? [`${region} ${query}`] : []),
      ]
    : [
        `${region || "대한민국"} 관광지`,
        `${region || "대한민국"} 맛집`,
        `${region || "대한민국"} 카페`,
      ];
  const outcomes = await Promise.allSettled(
    terms.map((term) => keywordSearch(service, term, categoryCode)),
  );
  const good = outcomes.filter(
    (entry): entry is PromiseFulfilledResult<KakaoItem[]> =>
      entry.status === "fulfilled",
  );
  if (!good.length) {
    const fail = outcomes.find(
      (entry): entry is PromiseRejectedResult => entry.status === "rejected",
    );
    throw fail?.reason instanceof Error
      ? fail.reason
      : new Error("카카오 장소 검색에 실패했습니다.");
  }
  const unique = new Map<string, KakaoItem>();
  for (const outcome of good)
    for (const item of outcome.value) {
      if (
        item.id &&
        Number.isFinite(Number(item.y)) &&
        Number.isFinite(Number(item.x))
      )
        unique.set(item.id, item);
    }
  let items = [...unique.values()].filter((item) =>
    matchesRegion(item, region),
  );
  if (categoryCode)
    items = items.filter((item) => item.category_group_code === categoryCode);
  items = items.slice(0, 30);
  // Do not fetch photos here: visible cards use the common lazy photo hook.
  const places: ModalSearchPlace[] = items.map((item) => {
    const image = fallbackImage;
    const place: ModalSearchPlace = {
      id: `kakao-${item.id}`,
      name: item.place_name,
      title: item.place_name,
      address: item.road_address_name || item.address_name || "",
      roadAddress: item.road_address_name || "",
      jibunAddress: item.address_name || "",
      category: categoryOf(item),
      image,
      thumbnail: image,
      imageUrl: image,
      thumbnailUrl: image,
      lat: Number(item.y),
      lng: Number(item.x),
      latitude: Number(item.y),
      longitude: Number(item.x),
      placeUrl: item.place_url || "",
      description: item.category_name || "",
    };
    knownPlaces.set(place.id, place);
    knownPlaces.set(item.id, place);
    return place;
  });
  // Preserve both array and object-response conventions while the exact modal
  // implementation is not present in the supplied project snapshot.
  return Object.assign([...places], {
    places,
    items: places,
    results: places,
    data: places,
    total: places.length,
    totalCount: places.length,
    count: places.length,
    nextCursor: null,
    hasMore: false as const,
  });
}
