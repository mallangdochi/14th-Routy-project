import {
  useMemo,
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  type SubmitEvent,
} from "react";
import { Link, useNavigate } from "react-router";
import {
  Search as SearchIcon,
  X,
  Bookmark,
  Map as MapIcon,
  MapPin,
  Plus,
} from "lucide-react";

import Dropdown from "../dropdown/Dropdown";
import AddPlaceModal, {
  type AddPlaceResult,
} from "../modal/addPlace/AddPlaceModal";
import SearchMascot from "../../assets/SearchMascot.webp";
import TourPlaceImage, { type SearchPlace } from "./TourPlaceImage";
import MainSidebar from "../MainSidebar/MainSidebar";
import MobileHeader from "../mobileBanner/MobileHeader";
import MobileNav from "../mobileBanner/MobileFooter";
import Breadcrumb from "../MainSidebar/mainHeader/Breadcrumb";
import KakaoSavedPlaceModal from "../modal/saved-place/KakaoSavedPlaceModal";
import { loadKakaoMaps } from "../../api/kakao/kakaoSdk";
import { REGIONS } from "../../data/regions";
import * as S from "./SearchStyle";
import { useSavedPlaces } from "../../contexts/SavedPlacesContext";

import { type SavedPlace, type PlaceCategory } from "../../data/saved";
import Scrollbar from "../scrollbar/Scrollbar";
import ScrollToTop from "../common/scrollToTop/ScrollToTop";

type Category = "전체" | PlaceCategory;
type SortOption = "추천순" | "이름순";

const CATEGORIES: Category[] = ["전체", "관광", "음식점", "카페", "숙소"];

const SORT_OPTIONS: readonly {
  value: SortOption;
  label: string;
}[] = [
  { value: "추천순", label: "추천순" },
  { value: "이름순", label: "이름순" },
];

// Kakao Maps JS SDK의 장소 검색 응답. API 키와 SDK 로더는 팀원 코드 그대로 사용합니다.
type KakaoSearchPlace = {
  id: string;
  place_name: string;
  category_name: string;
  category_group_code: string;
  address_name: string;
  road_address_name?: string;
  x: string;
  y: string;
  phone?: string;
  place_url?: string;
};

type KakaoSearchClient = {
  keywordSearch: (
    query: string,
    callback: (places: KakaoSearchPlace[], status: string) => void,
    options?: { category_group_code?: string; size?: number; page?: number },
  ) => void;
};

type SearchTask = {
  query: string;
  group?: string;
};

type SearchState = {
  results: SearchPlace[];
  loading: boolean;
  error: string;
};

const EMPTY_SEARCH: SearchState = {
  results: [],
  loading: false,
  error: "",
};

// 카카오 장소 검색은 사진을 반환하지 않아 앱에 있는 안내 이미지로 표시합니다.
const FALLBACK_PLACE_IMAGE = SearchMascot;

const GROUP_CODE: Record<PlaceCategory, string> = {
  관광: "AT4",
  음식점: "FD6",
  카페: "CE7",
  숙소: "AD5",
};

const NORMALIZE = (value: string) => value.replace(/\s+/g, "").toLowerCase();
const REGION_ENDING = /(특별자치시|특별시|광역시|특별자치도|시|군|구|도)$/;
const INTENT_WORDS =
  /(관광명소|관광지|가볼만한곳|볼거리|명소|명물|맛집|음식점|식당|카페|숙소|호텔|펜션|여행)$/g;

function getRegionLabel(value: string): string | null {
  const key = NORMALIZE(value).replace(REGION_ENDING, "");
  if (!key) return null;
  // '진주' → '진주시', '경남 진주' → '진주시' 등 주소에 표시되는 시·군 이름 확보
  for (const region of REGIONS) {
    const last = region.name.split(" ").at(-1) ?? "";
    const candidates = [
      last,
      last.replace(REGION_ENDING, ""),
      region.name,
      ...(region.keywords ?? []),
    ];
    if (candidates.some((item) => NORMALIZE(item) === key)) {
      return last;
    }
  }
  return null;
}

function getSearchPlan(rawKeyword: string, category: Category) {
  const keyword = rawKeyword.trim().replace(/\s+/g, " ");
  const tailRemoved = keyword.replace(INTENT_WORDS, "").trim();
  const region = getRegionLabel(tailRemoved || keyword);
  const isRegionSearch = region !== null;
  const hasFoodIntent = /맛집|음식점|식당|명물/.test(keyword);
  const hasCafeIntent = /카페/.test(keyword);
  const hasStayIntent = /숙소|호텔|펜션/.test(keyword);
  const hasTourIntent = /관광|명소|볼거리|가볼만한곳/.test(keyword);

  let target = category;
  if (target === "전체" && isRegionSearch) {
    if (hasFoodIntent) target = "음식점";
    else if (hasCafeIntent) target = "카페";
    else if (hasStayIntent) target = "숙소";
    else if (hasTourIntent) target = "관광";
  }

  if (!isRegionSearch) {
    if (target === "전체") return { region: null, tasks: [{ query: keyword }] };
    if (target === "관광") {
      return {
        region: null,
        tasks: [
          { query: keyword, group: "AT4" },
          { query: keyword, group: "CT1" },
        ],
      };
    }
    return {
      region: null,
      tasks: [{ query: keyword, group: GROUP_CODE[target] }],
    };
  }

  const regionWord = region.replace(REGION_ENDING, "");
  const tourTasks: SearchTask[] = [
    { query: `${regionWord} 관광지`, group: "AT4" },
    { query: `${regionWord} 관광명소`, group: "AT4" },
    { query: `${regionWord} 박물관`, group: "CT1" },
  ];
  const categoryTasks: Record<PlaceCategory, SearchTask[]> = {
    관광: tourTasks,
    음식점: [{ query: `${regionWord} 맛집`, group: "FD6" }],
    카페: [{ query: `${regionWord} 카페`, group: "CE7" }],
    숙소: [{ query: `${regionWord} 숙소`, group: "AD5" }],
  };

  // 지역만 입력한 경우 다양한 종류의 장소를 함께 보여줍니다.
  const tasks =
    target === "전체"
      ? [
          ...tourTasks.slice(0, 2),
          ...categoryTasks.음식점,
          ...categoryTasks.카페,
          ...categoryTasks.숙소,
        ]
      : categoryTasks[target];

  return { region, tasks };
}

function toSavedPlace(
  place: KakaoSearchPlace,
): SearchPlace & { phone?: string; placeUrl?: string; categoryName?: string } {
  const code = place.category_group_code;
  const category: PlaceCategory =
    code === "FD6"
      ? "음식점"
      : code === "CE7"
        ? "카페"
        : code === "AD5"
          ? "숙소"
          : "관광";

  return {
    id: `kakao-${place.id}`,
    name: place.place_name,
    category,
    address: place.road_address_name || place.address_name || "주소 정보 없음",
    description: place.category_name || `${category} · 카카오맵 장소 검색 결과`,
    image: FALLBACK_PLACE_IMAGE,
    savedAt: new Date().toISOString(),
    lat: Number(place.y),
    lng: Number(place.x),
    phone: place.phone || "",
    placeUrl: place.place_url || "",
    categoryName: place.category_name || "",
  };
}

function keywordSearch(
  client: KakaoSearchClient,
  task: SearchTask,
): Promise<KakaoSearchPlace[]> {
  return new Promise((resolve, reject) => {
    client.keywordSearch(
      task.query,
      (places, status) => {
        if (status === "OK") resolve(places);
        else if (status === "ZERO_RESULT" || status === "RESULT_NOT_FOUND")
          resolve([]);
        else
          reject(new Error(`카카오 장소 검색 실패 (${status || "응답 없음"})`));
      },
      {
        size: 15,
        page: 1,
        ...(task.group ? { category_group_code: task.group } : {}),
      },
    );
  });
}

// 화면의 한글 카테고리를 저장 API의 값으로 변환합니다.
const BOOKMARK_CATEGORIES = {
  관광: "attraction",
  음식점: "restaurant",
  카페: "cafe",
  숙소: "accommodation",
} as const;

function toBookmarkInput(place: SearchPlace) {
  return {
    provider: "kakao",
    placeId: place.id.replace(/^kakao-/, ""),
    name: place.name,
    category: BOOKMARK_CATEGORIES[place.category],
    address: place.address,
    description: place.description ?? "",
    // 현재 이미지는 번들 마스코트이므로 DB에는 저장하지 않습니다.
    imageUrl: null,
    latitude:
      typeof place.lat === "number" && Number.isFinite(place.lat)
        ? place.lat
        : null,
    longitude:
      typeof place.lng === "number" && Number.isFinite(place.lng)
        ? place.lng
        : null,
  };
}

export default function Search() {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLElement>(null);
  const [keyword, setKeyword] = useState("");
  const [submittedKeyword, setSubmittedKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("전체");
  const categoryListRef = useRef<HTMLDivElement>(null);
  const categoryButtonRefs = useRef<
    Partial<Record<Category, HTMLButtonElement | null>>
  >({});
  const [categoryIndicator, setCategoryIndicator] = useState({
    left: 0,
    width: 0,
  });

  const {
    isSaved,
    isPending,
    isLoading: bookmarksLoading,
    loadError: bookmarksLoadError,
    toggleSaved,
    reload: reloadBookmarks,
  } = useSavedPlaces();
  const [bookmarkError, setBookmarkError] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<SavedPlace | null>(null);
  const [mapPlace, setMapPlace] = useState<SavedPlace | null>(null);
  const [addedPlaces, setAddedPlaces] = useState<
    Record<string, AddPlaceResult>
  >({});

  const [sort, setSort] = useState<SortOption>("추천순");
  const [searchState, setSearchState] = useState<SearchState>(EMPTY_SEARCH);

  useLayoutEffect(() => {
    const list = categoryListRef.current;
    const button = categoryButtonRefs.current[selectedCategory];
    if (!list || !button) return;

    const updatePosition = () => {
      const left = button.offsetLeft;
      const width = button.offsetWidth;
      setCategoryIndicator((previous) =>
        previous.left === left && previous.width === width
          ? previous
          : { left, width },
      );
    };

    updatePosition();
    const observer = new ResizeObserver(updatePosition);
    observer.observe(list);
    observer.observe(button);
    return () => observer.disconnect();
  }, [selectedCategory]);

  const results = useMemo(() => {
    if (sort === "이름순") {
      return [...searchState.results].sort((a, b) =>
        a.name.localeCompare(b.name, "ko"),
      );
    }
    return searchState.results;
  }, [searchState.results, sort]);

  // 사용자가 입력을 멈추면 자동으로 검색합니다. Enter를 누르면 즉시 검색합니다.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSubmittedKeyword(keyword.trim());
    }, 500);
    return () => window.clearTimeout(timer);
  }, [keyword]);

  useEffect(() => {
    if (!submittedKeyword) return;
    let active = true;
    const { region, tasks } = getSearchPlan(submittedKeyword, selectedCategory);

    const run = async () => {
      setSearchState({ results: [], loading: true, error: "" });
      try {
        // 팀원이 기존에 작성한 SDK 로더와 환경변수 사용. 키를 새로 발급하거나 수정하지 않습니다.
        const sdk = await loadKakaoMaps();
        const client =
          new sdk.services.Places() as unknown as KakaoSearchClient;
        const outcomes = await Promise.allSettled(
          tasks.map((task) => keywordSearch(client, task)),
        );
        if (!active) return;
        const successful = outcomes.filter(
          (result): result is PromiseFulfilledResult<KakaoSearchPlace[]> =>
            result.status === "fulfilled",
        );
        if (successful.length === 0) {
          const firstError = outcomes.find(
            (result) => result.status === "rejected",
          );
          const detail =
            firstError?.status === "rejected" &&
            firstError.reason instanceof Error
              ? firstError.reason.message
              : "응답을 받을 수 없습니다.";
          throw new Error(
            `${detail} 카카오맵 권한 및 localhost 등록을 확인해 주세요.`,
          );
        }

        const unique = new Map<string, SearchPlace>();
        successful.forEach(({ value }) => {
          value.forEach((item) => {
            const addr = item.road_address_name || item.address_name || "";
            if (region) {
              const normalizedAddress = NORMALIZE(addr);
              const fullRegion = NORMALIZE(region);
              const shortRegion = NORMALIZE(region.replace(REGION_ENDING, ""));
              if (
                !normalizedAddress.includes(fullRegion) &&
                !normalizedAddress.includes(shortRegion)
              )
                return;
            }
            if (!item.id || !item.place_name) return;
            const converted = toSavedPlace(item);
            unique.set(converted.id, converted);
          });
        });

        // 선택한 카테고리에 맞는 장소만 노출합니다.
        const values = [...unique.values()].filter(
          (place) =>
            selectedCategory === "전체" || place.category === selectedCategory,
        );
        setSearchState({ results: values, loading: false, error: "" });
      } catch (reason) {
        if (!active) return;
        setSearchState({
          results: [],
          loading: false,
          error:
            reason instanceof Error
              ? reason.message
              : "장소 검색 중 오류가 발생했습니다.",
        });
      }
    };

    void run();
    return () => {
      active = false;
    };
  }, [submittedKeyword, selectedCategory]);

  const detailUrl = (place: SearchPlace) => {
    const query = new URLSearchParams({
      id: place.id,
      name: place.name,
      address: place.address,
      category: place.category,
    });
    if (Number.isFinite(place.lat)) query.set("lat", String(place.lat));
    if (Number.isFinite(place.lng)) query.set("lng", String(place.lng));
    return `/place/detail?${query.toString()}`;
  };
  const openDetail = (place: SearchPlace) => {
    navigate(detailUrl(place), { state: { place } });
  };

  const handleSearch = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextKeyword = keyword.trim();
    setSubmittedKeyword(nextKeyword);
  };

  const clearSearch = () => {
    setKeyword("");
    setSubmittedKeyword("");
    setSearchState(EMPTY_SEARCH);
  };

  const toggleFavorite = async (place: SearchPlace) => {
    setBookmarkError(null);

    try {
      await toggleSaved(toBookmarkInput(place));
    } catch (error: unknown) {
      setBookmarkError(
        error instanceof Error
          ? error.message
          : "저장 상태를 변경하지 못했어요.",
      );
    }
  };

  const handleAddPlace = (result: AddPlaceResult) => {
    setAddedPlaces((previous) => ({
      ...previous,
      [result.place.id]: result,
    }));
  };

  return (
    <Scrollbar>
      <S.Page>
        <S.MobileHeaderArea>
          <MobileHeader />
        </S.MobileHeaderArea>

        <S.SidebarArea>
          <MainSidebar />
        </S.SidebarArea>

        <S.MainContent ref={scrollRef}>
          <S.Container>
            <S.BreadcrumbArea>
              <Breadcrumb />
            </S.BreadcrumbArea>

            <S.PageTitle>여행지 검색</S.PageTitle>

            <S.SearchForm onSubmit={handleSearch} role="search">
              <SearchIcon size={21} strokeWidth={2} aria-hidden="true" />

              <S.SearchInput
                type="search"
                aria-label="여행지 검색"
                placeholder="여행지나 장소를 검색해보세요"
                value={keyword}
                onChange={(event) => {
                  setKeyword(event.target.value);
                  if (!event.target.value.trim()) clearSearch();
                }}
              />

              {keyword && (
                <S.ClearButton
                  type="button"
                  onClick={clearSearch}
                  aria-label="검색어 지우기"
                >
                  <X size={19} />
                </S.ClearButton>
              )}
            </S.SearchForm>

            <S.CategoryList ref={categoryListRef} aria-label="장소 카테고리">
              {CATEGORIES.map((category) => (
                <S.CategoryButton
                  key={category}
                  ref={(element) => {
                    categoryButtonRefs.current[category] = element;
                  }}
                  type="button"
                  $active={selectedCategory === category}
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </S.CategoryButton>
              ))}
              <S.CategoryIndicator
                aria-hidden="true"
                style={{
                  width: `${categoryIndicator.width}px`,
                  transform: `translateX(${categoryIndicator.left}px)`,
                  opacity: categoryIndicator.width > 0 ? 1 : 0,
                }}
              />
            </S.CategoryList>

            {submittedKeyword ? (
              <S.ResultsSection
                aria-live="polite"
                aria-busy={searchState.loading}
              >
                <S.ResultsToolbar>
                  <S.ResultsCount>
                    {searchState.loading ? (
                      "장소를 검색하는 중이에요…"
                    ) : searchState.error ? (
                      "검색 연결을 확인해 주세요."
                    ) : (
                      <>
                        총 <strong>{results.length}개</strong>의 장소를
                        찾았어요.
                      </>
                    )}
                  </S.ResultsCount>

                  <S.SortArea>
                    <Dropdown<SortOption>
                      label="검색 결과 정렬"
                      value={sort}
                      options={SORT_OPTIONS}
                      onChange={setSort}
                    />
                  </S.SortArea>
                </S.ResultsToolbar>

                {bookmarksLoadError && (
                  <div role="alert">
                    <S.EmptyDescription>
                      {bookmarksLoadError}
                    </S.EmptyDescription>
                    <S.MapButton
                      type="button"
                      disabled={bookmarksLoading}
                      onClick={() => void reloadBookmarks()}
                    >
                      저장 목록 다시 불러오기
                    </S.MapButton>
                  </div>
                )}

                {bookmarkError && (
                  <S.EmptyDescription role="alert">
                    {bookmarkError}
                  </S.EmptyDescription>
                )}

                {searchState.error ? (
                  <S.EmptyState role="alert">
                    <S.EmptyTitle>장소 검색에 실패했어요</S.EmptyTitle>
                    <S.EmptyDescription>{searchState.error}</S.EmptyDescription>
                  </S.EmptyState>
                ) : searchState.loading ? (
                  <S.EmptyState role="status">
                    <S.EmptyTitle>장소를 찾고 있어요</S.EmptyTitle>
                    <S.EmptyDescription>
                      카카오맵에서 실제 장소를 검색 중입니다.
                    </S.EmptyDescription>
                  </S.EmptyState>
                ) : results.length ? (
                  <S.ResultList>
                    {results.map((place) => {
                      const bookmarkPlace = toBookmarkInput(place);
                      const isFavorite = isSaved(bookmarkPlace);
                      const bookmarkPending = isPending(bookmarkPlace);
                      const isAdded = Boolean(addedPlaces[place.id]);

                      return (
                        <S.PlaceCard
                          key={place.id}
                          style={{ cursor: "pointer" }}
                          onClick={(event) => {
                            if (
                              !(event.target as HTMLElement).closest("button,a")
                            )
                              openDetail(place);
                          }}
                        >
                          <TourPlaceImage place={place} />

                          <S.PlaceContent>
                            <S.PlaceHeading>
                              <S.PlaceName>
                                <Link
                                  to={detailUrl(place)}
                                  state={{ place }}
                                  style={{
                                    color: "inherit",
                                    textDecoration: "none",
                                  }}
                                >
                                  {place.name}
                                </Link>
                              </S.PlaceName>
                              <S.CategoryTag>{place.category}</S.CategoryTag>
                            </S.PlaceHeading>

                            <S.PlaceAddress>
                              <MapPin size={14} color="#6478A5" />
                              {place.address}
                            </S.PlaceAddress>

                            <S.PlaceDescription>
                              {place.description}
                            </S.PlaceDescription>
                          </S.PlaceContent>

                          <S.FavoriteButton
                            type="button"
                            aria-label={`${place.name} ${
                              isFavorite ? "저장 취소" : "장소 저장"
                            }`}
                            aria-pressed={isFavorite}
                            disabled={
                              bookmarksLoading ||
                              bookmarkPending ||
                              Boolean(bookmarksLoadError)
                            }
                            aria-busy={bookmarkPending}
                            title={
                              bookmarksLoading
                                ? "저장 목록을 불러오고 있어요."
                                : bookmarksLoadError
                                  ? "저장 목록을 다시 불러와 주세요."
                                  : undefined
                            }
                            onClick={(event) => {
                              event.stopPropagation();
                              void toggleFavorite(place);
                            }}
                            $active={isFavorite}
                          >
                            <Bookmark
                              size={24}
                              fill={isFavorite ? "currentColor" : "none"}
                              strokeWidth={2}
                            />
                          </S.FavoriteButton>

                          <S.CardActions>
                            <S.MapButton
                              type="button"
                              onClick={() => setMapPlace(place)}
                            >
                              <MapIcon size={17} />
                              지도 보기
                            </S.MapButton>

                            <S.AddButton
                              type="button"
                              $added={isAdded}
                              onClick={() => setSelectedPlace(place)}
                            >
                              <Plus size={17} />
                              일정에 추가
                            </S.AddButton>
                          </S.CardActions>
                        </S.PlaceCard>
                      );
                    })}
                  </S.ResultList>
                ) : (
                  <S.EmptyState>
                    <S.EmptyIcon>
                      <S.MascotImage src={SearchMascot} alt="Routy 마스코트" />
                    </S.EmptyIcon>

                    <S.EmptyTitle>검색 결과가 없어요</S.EmptyTitle>

                    <S.EmptyDescription>
                      다른 검색어나 카테고리로 다시 검색해보세요.
                    </S.EmptyDescription>
                  </S.EmptyState>
                )}
              </S.ResultsSection>
            ) : (
              <S.EmptyState aria-live="polite">
                <S.EmptyIcon>
                  <S.MascotImage src={SearchMascot} alt="Routy 마스코트" />
                </S.EmptyIcon>

                <S.EmptyTitle>어디로 떠나고 싶으세요?</S.EmptyTitle>

                <S.EmptyDescription>
                  도시, 관광지, 음식점, 카페를 검색해보세요.
                </S.EmptyDescription>
              </S.EmptyState>
            )}
          </S.Container>
        </S.MainContent>
        <S.MobileNavArea>
          <MobileNav />
        </S.MobileNavArea>

        {mapPlace && (
          <KakaoSavedPlaceModal
            place={mapPlace}
            onClose={() => setMapPlace(null)}
          />
        )}

        {selectedPlace && (
          <AddPlaceModal
            open={true}
            place={selectedPlace}
            onClose={() => setSelectedPlace(null)}
            onAdd={handleAddPlace}
          />
        )}
      </S.Page>
      {!mapPlace && !selectedPlace && <ScrollToTop scrollRef={scrollRef} />}
    </Scrollbar>
  );
}
