import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Grid2X2, List, Plus, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router";

import { MyTripsPageStyle } from "./MyTripsPageStyle";
import MobileHeader from "../../components/mobileBanner/MobileHeader";
import TripCard from "../../components/main/TripCard";
import MainSidebar from "../../components/MainSidebar/MainSidebar";
import EmptyTravel from "../../components/emptyUI/travel/EmptyTravel";
import MobileNav from "../../components/mobileBanner/MobileFooter";
import Breadcrumb from "../../components/MainSidebar/mainHeader/Breadcrumb";
import Dropdown from "../../components/dropdown/Dropdown";
import Logout from "../../components/emptyUI/logout/Logout";

import { useAuth } from "../../contexts/AuthContext";
import { getMyTrips, resolveMyTrips, type SavedTrip } from "../../api/trips";
import type { trips, TripStatus } from "../../data/trips";
import { getTripPermission } from "../../utils/tripPermissions";
import Loader from "../../components/loader/Loader";
import Scrollbar from "../../components/scrollbar/Scrollbar";
import ScrollToTop from "../../components/common/scrollToTop/ScrollToTop";

type TripCardData = (typeof trips)[number];

type FilterType = "ALL" | TripStatus;
type ViewType = "grid" | "list";
type SortType = "recent" | "oldest" | "startDate" | "planOrder";

type TripQueryResult = {
  userId: string;
  attempt: number;
  trips: SavedTrip[];
  error: string;
};

const filters: { label: string; value: FilterType }[] = [
  { label: "전체", value: "ALL" },
  { label: "예정", value: "PLANNING" },
  { label: "진행", value: "IN_PROGRESS" },
  { label: "완료", value: "COMPLETED" },
];

const emptyFilterMessages: Record<FilterType, string> = {
  ALL: "아직 등록된 일정이 없어요.",
  PLANNING: "예정인 일정이 없습니다.",
  IN_PROGRESS: "진행중인 일정이 없습니다.",
  COMPLETED: "완료된 일정이 없습니다.",
};

const tripStatusOrder: Record<TripStatus, number> = {
  IN_PROGRESS: 0,
  PLANNING: 1,
  COMPLETED: 2,
};

const sortOptions: { value: SortType; label: string }[] = [
  { value: "planOrder", label: "일정 계획순" },
  { value: "recent", label: "최근 수정순" },
  { value: "oldest", label: "오래된 수정순" },
  { value: "startDate", label: "여행 시작일순" },
];

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getTripStatus(
  startDate: string,
  endDate: string,
  today: string,
): TripStatus {
  if (today < startDate) {
    return "PLANNING";
  }

  if (today > endDate) {
    return "COMPLETED";
  }

  return "IN_PROGRESS";
}

function toTripCardData(trip: SavedTrip, today: string): TripCardData {
  return {
    id: trip.id,
    title: trip.name,
    region: trip.region,
    startDate: trip.startDate,
    endDate: trip.endDate,
    startTime: trip.startTime,
    status: getTripStatus(trip.startDate, trip.endDate, today),

    image: "",
    places: 0,
    schedules: 0,
    items: [],

    updatedAt: trip.updatedAt,
  };
}
export default function MyTripsPage() {
  const { user, loading: authLoading, takeInitialTrips } = useAuth();
  const userId = user?.id;
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLElement>(null);

  const tabsRef = useRef<HTMLDivElement>(null);
  const tabIndicatorRef = useRef<HTMLSpanElement>(null);
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [sort, setSort] = useState<SortType>("planOrder");
  const [view, setView] = useState<ViewType>("grid");

  const [attempt, setAttempt] = useState(0);
  const [queryResult, setQueryResult] = useState<TripQueryResult | null>(null);
  const tripRequest = useRef<{
    userId: string;
    attempt: number;
    promise: Promise<SavedTrip[]>;
  } | null>(null);

  // 현재 계정과 현재 요청에 해당하는 결과만 사용합니다.
  const currentResult =
    userId && queryResult?.userId === userId && queryResult.attempt === attempt
      ? queryResult
      : null;

  const isLoading =
    (authLoading && !userId) || (Boolean(userId) && currentResult === null);
  const loadError = currentResult?.error ?? "";

  useEffect(() => {
    if (!userId) {
      tripRequest.current = null;
      return;
    }
    let active = true;
    // StrictMode cleanup/setup for the same account and attempt shares a request.
    let request = tripRequest.current;
    if (!request || request.userId !== userId || request.attempt !== attempt) {
      const initialTrips = attempt === 0 ? takeInitialTrips(userId) : undefined;
      request = {
        userId,
        attempt,
        promise:
          initialTrips === undefined
            ? getMyTrips()
            : resolveMyTrips(initialTrips),
      };
      tripRequest.current = request;
    }
    void request.promise
      .then((savedTrips) => {
        if (!active) return;

        setQueryResult({
          userId,
          attempt,
          trips: savedTrips,
          error: "",
        });
      })
      .catch((error: unknown) => {
        if (!active) return;

        setQueryResult({
          userId,
          attempt,
          trips: [],
          error:
            error instanceof Error
              ? error.message
              : "여행 목록을 조회하지 못했습니다.",
        });
      });

    return () => {
      active = false;
    };
  }, [userId, attempt, takeInitialTrips]);

  // 활성 탭의 실제 위치와 너비에 맞춰 공통 메뉴 인디케이터를 이동합니다.
  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const indicator = tabIndicatorRef.current;
    if (!tabs || !indicator) return;

    const updateIndicator = () => {
      const activeTab = tabs.querySelector<HTMLButtonElement>("button.active");
      if (!activeTab) return;

      indicator.style.width = `${activeTab.offsetWidth}px`;
      indicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
      tabs.dataset.indicatorReady = "true";
    };

    updateIndicator();

    // 화면 크기, 폰트 및 탭 너비 변경에도 밑줄을 맞춥니다.
    const observer = new ResizeObserver(updateIndicator);
    observer.observe(tabs);
    tabs
      .querySelectorAll("button")
      .forEach((button) => observer.observe(button));

    return () => observer.disconnect();
  }, [filter, isLoading, userId]);

  const today = getTodayDate();

  const tripData = (currentResult?.trips ?? []).map((trip) =>
    toTripCardData(trip, today),
  );

  const filteredTrips = tripData
    .filter((trip) => filter === "ALL" || trip.status === filter)
    .sort((a, b) => {
      if (sort === "planOrder") {
        const statusDifference =
          tripStatusOrder[a.status] - tripStatusOrder[b.status];
        if (statusDifference !== 0) return statusDifference;
        return b.updatedAt.localeCompare(a.updatedAt);
      }

      if (sort === "oldest") {
        return a.updatedAt.localeCompare(b.updatedAt);
      }

      if (sort === "startDate") {
        return a.startDate.localeCompare(b.startDate);
      }

      return b.updatedAt.localeCompare(a.updatedAt);
    });

  const isFilteredEmpty =
    !isLoading &&
    Boolean(user) &&
    !loadError &&
    tripData.length > 0 &&
    filter !== "ALL" &&
    filteredTrips.length === 0;

  const getCount = (value: FilterType) => {
    if (value === "ALL") return tripData.length;

    return tripData.filter((trip) => trip.status === value).length;
  };

  const handleCreateTrip = () => {
    navigate("/trips/new");
  };

  const handleOpenTrip = (id: string) => {
    navigate(`/trip-schedule/${id}`);
  };

  const handleEditTrip = (id: string) => {
    console.log("여행 수정:", id);
  };

  const handleDeleteTrip = (id: string) => {
    console.log("여행 삭제:", id);
  };

  return (
    <Scrollbar>
      <MyTripsPageStyle>
        <aside className="page-sidebar">
          <MainSidebar />
        </aside>

        <div className="page-mobile-header">
          <MobileHeader />
        </div>

        <main
          ref={scrollRef}
          className="page-content"
          data-filtered-empty={isFilteredEmpty ? "true" : undefined}
          data-empty={
            !isLoading &&
            Boolean(user) &&
            !loadError &&
            filteredTrips.length === 0
              ? "true"
              : "false"
          }
          style={
            isLoading
              ? {
                  display: "grid",
                  placeItems: "center",
                }
              : undefined
          }
          aria-busy={isLoading}
        >
          {isLoading ? (
            <Loader />
          ) : !user ? (
            <Logout />
          ) : (
            <div className="trips-page-inner">
              <div className="trips-breadcrumb" aria-label="현재 위치">
                <Breadcrumb />
              </div>

              <header className="trips-header">
                <div className="trips-header-top">
                  <h1>내 여행 일정</h1>

                  <button
                    type="button"
                    className="schedule-button"
                    aria-label="나의 일정표"
                    onClick={() => navigate("/schedule")}
                  >
                    <span className="schedule-button-label">나의 일정표</span>

                    <CalendarDays
                      className="schedule-button-icon"
                      aria-hidden="true"
                      size={24}
                    />
                  </button>
                </div>

                <p>
                  다가올 여행을 계획하고, 진행 중인 일정을 한눈에 관리해 보세요.{" "}
                  <br className="description-desktop-break" />
                  다녀온 여행의 기록도 이곳에서 다시 확인할 수 있어요.
                </p>
              </header>

              <div className="trips-toolbar">
                <div
                  ref={tabsRef}
                  className="trips-tabs"
                  role="group"
                  aria-label="여행 상태 필터"
                >
                  <span
                    ref={tabIndicatorRef}
                    className="trips-tab-indicator"
                    aria-hidden="true"
                  />

                  {filters.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      className={filter === item.value ? "active" : ""}
                      aria-pressed={filter === item.value}
                      onClick={() => setFilter(item.value)}
                    >
                      {item.label}

                      <span className="tab-count">{getCount(item.value)}</span>
                    </button>
                  ))}
                </div>

                <div className="trips-controls">
                  <Dropdown
                    label="여행 정렬"
                    value={sort}
                    options={sortOptions}
                    onChange={setSort}
                  />

                  <div
                    className="view-switch"
                    role="group"
                    aria-label="보기 방식"
                  >
                    <button
                      type="button"
                      className={view === "grid" ? "active" : ""}
                      aria-label="그리드 보기"
                      aria-pressed={view === "grid"}
                      onClick={() => setView("grid")}
                    >
                      <Grid2X2 aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      className={view === "list" ? "active" : ""}
                      aria-label="리스트 보기"
                      aria-pressed={view === "list"}
                      onClick={() => setView("list")}
                    >
                      <List aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <section
                className={`trips-content-region ${
                  filter === "ALL" ? "is-all" : ""
                }`}
                data-empty={
                  !loadError && filteredTrips.length === 0 ? "true" : "false"
                }
                aria-label="여행 목록"
                aria-busy={isLoading}
              >
                {loadError ? (
                  <div className="trips-load-error">
                    <p role="alert">{loadError}</p>

                    <button
                      type="button"
                      onClick={() => setAttempt((previous) => previous + 1)}
                    >
                      다시 불러오기
                    </button>
                  </div>
                ) : filteredTrips.length === 0 ? (
                  isFilteredEmpty ? (
                    <div className="trips-empty-state is-filtered-empty">
                      <div
                        className="trips-filtered-empty-image"
                        aria-hidden="true"
                      >
                        <EmptyTravel />
                      </div>
                      <h2 role="status">{emptyFilterMessages[filter]}</h2>
                    </div>
                  ) : (
                    <div className="trips-empty-state">
                      <EmptyTravel />
                    </div>
                  )
                ) : (
                  <div className={`trips-grid view-${view}`}>
                    {filteredTrips.map((trip) => (
                      <TripCard
                        key={trip.id}
                        trip={trip}
                        type1Only
                        view={view}
                        permission={getTripPermission(
                          currentResult?.trips.find(
                            (saved) => saved.id === trip.id,
                          ),
                        )}
                        onOpen={handleOpenTrip}
                        onEdit={handleEditTrip}
                        onDelete={handleDeleteTrip}
                      />
                    ))}

                    {filter === "ALL" && (
                      <button
                        type="button"
                        className="create-trip-card"
                        onClick={handleCreateTrip}
                      >
                        <span className="create-icon">
                          <Plus aria-hidden="true" />
                        </span>

                        <strong>새 여행 만들기</strong>

                        <span className="create-description">
                          새로운 여행을 계획해 보세요.
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </section>
            </div>
          )}
        </main>

        <div className="page-mobile-footer">
          <MobileNav />
        </div>
      </MyTripsPageStyle>
      <ScrollToTop scrollRef={scrollRef} />
    </Scrollbar>
  );
}
