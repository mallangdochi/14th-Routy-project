import { TourPhotoFrame, tourPhotoImageStyle } from "../../api/TourPhotoCredit";
import {
  useDayTourPhotos,
  useTourPhoto,
  type TourPhotoInput,
  type TourPhotoLicense,
} from "../../api/useTourPhoto";
import {
  findPlaceDetail,
  type KakaoPlaceInfo,
} from "../../api/kakao/placeDetails";
import { Global } from "@emotion/react";
import Dropdown from "../../components/dropdown/Dropdown";
import TimePicker from "../../components/pickers/TimePicker";
import { loadKakaoMaps, getKakaoMapKey } from "../../api/kakao/kakaoSdk";
import {
  DEFAULT_MAP_CENTER,
  resolveKakaoPlace,
} from "../../api/kakao/kakaoPlaces";
import type {
  KakaoMapsSDK,
  MapInstance,
  OverlayInstance,
} from "../../api/kakao/kakaoTypes";
import type { KakaoStop, LocatedStop } from "../../api/kakao/kakaoPlaces";

import {
  loadTripParticipants,
  getSharedTripDetail,
  getTripMembers,
  saveTripMembers,
  leaveTrip,
  type TripMembersResult,
} from "../../api/tripSharing";
import TripParticipants, {
  type TripParticipantsSource,
} from "../../components/modal/trip-participants/TripParticipants";
import { createPortal } from "react-dom";
import RegionSelectModal from "../../components/modal/travel-region-selector/RegionSelectModal";
import { searchTravelRegions } from "../../api/kakao/searchTravelRegions";
import {
  searchPlaceModal,
  getKnownModalPlace,
} from "../../api/kakao/searchPlaceModal";
import React, {
  Fragment,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  Phone,
  FileText,
  LogOut,
  TriangleAlert,
  Info,
  CircleAlert,
  CircleX,
  Check,
  Pencil,
  Plus,
  CalendarDays,
  MapPin,
  Wallet,
  ClipboardCheck,
  Cloud,
  CarFront,
  // TrainFront,
  TramFront,
  BusFront,
  // CarTaxiFront,
  Footprints,
  // Plane,
  type LucideIcon,
  Camera,
  Utensils,
  Coffee,
  BedDouble,
  ShoppingBag,
  Trash2,
  X,
  Route,
  Minus,
  LocateFixed,
  Save,
  GripVertical,
  ChevronDown,
  LayoutGrid,
  Users,
  Bike,
} from "lucide-react";
import avatarP1 from "../../assets/profileAvatars/P1.webp";
import avatarP2 from "../../assets/profileAvatars/P2.webp";
import avatarP3 from "../../assets/profileAvatars/P3.webp";
import avatarP7 from "../../assets/profileAvatars/P7.webp";
import avatarP8 from "../../assets/profileAvatars/P8.webp";
import avatarP9 from "../../assets/profileAvatars/P9.webp";
import avatarP10 from "../../assets/profileAvatars/p10.webp";
import avatarP11 from "../../assets/profileAvatars/P11.webp";
import avatarP12 from "../../assets/profileAvatars/P12.webp";
import avatarP13 from "../../assets/profileAvatars/P13.webp";
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router";
import type { SavedTrip } from "../../api/trips";
import { useAuth } from "../../contexts/AuthContext";
import defaultTripImage from "../../assets/where.webp";
import MainSidebar from "../../components/MainSidebar/MainSidebar";
import ScrollToTop from "../../components/common/scrollToTop/ScrollToTop";
import * as S from "./ScheduleStyle";
import {
  MapViewport,
  PlaceRoutePopup,
  buildDisplayRoutes,
  useTouchMap,
  type PlaceRouteSelection,
  type TravelMode,
} from "../../components/map/RouteMapInfo";
import {
  createMapPlacePin,
  mountPlacePinLayout,
  closeMapPlacePins,
} from "../../components/map/MapPlacePin";
import { mountRouteOverlapLayer } from "../../components/map/RouteOverlapLayer";
import type { RouteLine } from "../../components/map/RouteMapInfo";
import {
  useScheduleRoutes,
  type ScheduleLeg,
} from "../../hooks/useScheduleRoutes";
import {
  resolveScheduleTransport,
  formatLegDistance,
  formatLegDuration,
} from "../../utils/scheduleTransport";
import ShareModal from "../../components/modal/share/ShareModal";
import MobileHeader from "../../components/mobileBanner/MobileHeader";
import MobileNav from "../../components/mobileBanner/MobileFooter";
import MobileUpdate from "../../components/mobileBanner/MobileUpdate";
import Breadcrumb from "../../components/MainSidebar/mainHeader/Breadcrumb";
import TripChecklist from "../../components/checklist/TripChecklist";
import TravelBudgetTab from "../../components/travelBudget/TravelBudgetTab";
import { getTripDays } from "../../api/tripDays";
import {
  getTripPlaces,
  replaceTripPlaces,
  type TripPlacesResult,
} from "../../api/tripPlaces";
import TripDateModal from "../../components/modal/updateTrpDate/TripDateModal";

import {
  normalizeTripDates,
  reindexTripDays,
  remapStopsByDate,
} from "../../utils/tripDateUtils";
import { saveTripName } from "../../api/tripName";
import Loader from "../../components/loader/Loader";

import PlaceAddModal, {
  type Props as PlaceModalProps,
  type ScheduledPlace,
} from "../../components/modal/add-plan/PlaceAddModal";
// 실제 빈 일정 이미지 파일명에 맞게 변경하세요.
import emptyScheduleImage from "../../assets/where2.webp";
import TripPeopleModal, {
  type TripMemberChanges,
} from "../../components/modal/select-trip-people/TripPeopleModal";
import TripInviteGate from "../../components/modal/trip-invite-gate/TripInviteGate";

const BudgetTabWithPermission = TravelBudgetTab as React.ComponentType<
  React.ComponentProps<typeof TravelBudgetTab> & { canEdit?: boolean }
>;

export type PlaceModalSource = Pick<
  PlaceModalProps,
  | "loadPlaces"
  | "savedPlaces"
  | "onToggleSave"
  | "defaultTransport"
  | "defaultTransportLabel"
  | "transportOptions"
>;
type ScheduleProps = {
  placeModalSource?: PlaceModalSource;
  loadParticipants?: TripParticipantsSource;
};
const livePlacesSource: PlaceModalSource = {
  savedPlaces: [],
  // 기본 교통수단을 비워두면 PlaceAddModal이 일정 추가를 차단합니다.
  defaultTransport: "자동차",
  defaultTransportLabel: "자동차",
  // 각 팀의 PlaceAddModal에서 transportOptions를 필수 속성으로 정의한 경우를 지원합니다.
  transportOptions: [],
  loadPlaces: (async (...args: unknown[]) =>
    searchPlaceModal(...args)) as PlaceModalSource["loadPlaces"],
  onToggleSave: () => {
    // 저장 장소 API는 팀의 별도 기능입니다. 성공한 척하지 않습니다.
    window.alert("저장 장소 기능은 별도 API 연결이 필요합니다.");
  },
};

type ScheduleTrip = SavedTrip & {
  dates: string[];
  schedule: TripPlacesResult;
  permission?: "owner" | "editor" | "viewer";
};

type Category = "맛집" | "카페" | "관광지" | "숙소" | "쇼핑" | "교통";

type Stop = {
  id: number;
  title: string;
  time: string;
  description: string;
  address: string;
  category: Category;
  image: string;
  x: number;
  y: number;
  placeId?: string;
  stayDurationMinutes?: number;
  transport?: string;
  lat?: number;
  lng?: number;
  externalId?: string;
  sourcePlaceId?: string;
};

// Only the first stop supplies a time. Never treat an unavailable route as zero minutes.
function calculateStopTimes(
  items: Stop[],
  durations: Array<number | undefined>,
): Stop[] {
  if (!items.length) return items;
  const match = /^(\d{1,2}):(\d{2})$/.exec(items[0].time);
  let minutes: number | undefined =
    match && Number(match[2]) < 60
      ? Number(match[1]) * 60 + Number(match[2])
      : undefined;
  return items.map((stop, index) => {
    if (index > 0) {
      const duration = durations[index - 1];
      const stay = items[index - 1].stayDurationMinutes ?? 60;
      minutes =
        minutes !== undefined &&
        duration !== undefined &&
        Number.isFinite(duration) &&
        duration >= 0 &&
        Number.isFinite(stay) &&
        stay >= 0
          ? minutes + Math.floor(stay) + Math.ceil(duration / 60)
          : undefined;
    }
    const time =
      minutes === undefined
        ? "—"
        : `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
    return time === stop.time ? stop : { ...stop, time };
  });
}

// Recalculate every saved day, including days that were not opened after moving stops.
async function resolveDayStopTimes(
  items: Stop[],
  defaultTransport: string,
): Promise<Stop[]> {
  if (!items.length) return items;
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(items[0].time)) {
    throw new Error("첫 일정의 시작 시간을 입력해주세요.");
  }
  if (items.length === 1) return items;
  let located = items;
  if (
    items.some(
      (stop) => !Number.isFinite(stop.lat) || !Number.isFinite(stop.lng),
    )
  ) {
    const sdk = await loadKakaoMaps();
    const places = new sdk.services.Places();
    located = await Promise.all(
      items.map(async (stop) => {
        if (Number.isFinite(stop.lat) && Number.isFinite(stop.lng)) return stop;
        const point = await resolveKakaoPlace(sdk, places, {
          id: stop.id,
          title: stop.title,
          address: stop.address,
          latitude: stop.lat,
          longitude: stop.lng,
        });
        if (!point)
          throw new Error(
            `${stop.title}의 위치를 확인한 후 다시 저장해주세요.`,
          );
        return { ...stop, lat: point.latitude, lng: point.longitude };
      }),
    );
  }
  const durations: number[] = [];
  // Limit route requests to three at a time.
  for (let start = 0; start < located.length - 1; start += 3) {
    const batch = await Promise.all(
      located
        .slice(start, Math.min(start + 3, located.length - 1))
        .map(async (from, offset) => {
          const to = located[start + offset + 1];
          const choice = resolveScheduleTransport(
            from.transport,
            defaultTransport,
          );
          if (!choice.mode)
            throw new Error(`${from.title}의 이용 교통을 선택해주세요.`);
          const params = new URLSearchParams({
            mode: choice.mode,
            fromLat: String(from.lat),
            fromLng: String(from.lng),
            toLat: String(to.lat),
            toLng: String(to.lng),
            ...(choice.transitType ? { transitType: choice.transitType } : {}),
          });
          const response = await fetch(`/api/travel/route?${params}`);
          const data = await response.json().catch(() => null);
          if (
            !response.ok ||
            data?.mode !== choice.mode ||
            typeof data?.durationSeconds !== "number" ||
            !Number.isFinite(data.durationSeconds) ||
            data.durationSeconds < 0
          ) {
            throw new Error(
              `${from.title} → ${to.title} 이동 시간을 확인하지 못했어요. 경로를 다시 조회해주세요.`,
            );
          }
          return data.durationSeconds as number;
        }),
    );
    durations.push(...batch);
  }
  const calculated = calculateStopTimes(located, durations);
  if (
    calculated.some(
      (stop) => stop.time === "—" || Number(stop.time.split(":")[0]) >= 24,
    )
  ) {
    throw new Error(
      "일정이 자정을 넘거나 시작 시간이 올바르지 않아요. 첫 시작 시간이나 체류 시간을 조정해주세요.",
    );
  }
  return calculated;
}

function normalizeDayStartTime(value?: string | null): string | undefined {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d(?:\.\d+)?)?$/.exec(
    value?.trim() ?? "",
  );
  return match ? `${match[1].padStart(2, "0")}:${match[2]}` : undefined;
}

function withDayStartTime(stops: Stop[], time: string): Stop[] {
  const [first, ...rest] = stops;
  return first && first.time !== time ? [{ ...first, time }, ...rest] : stops;
}

// DB 응답을 날짜별 카드로 변환합니다. 빈 날짜는 빈 배열을 유지합니다.
function createStoredStopsByDay(
  schedule: TripPlacesResult,
  dates: string[],
  defaultStartTime: string,
): Record<number, Stop[]> {
  return Object.fromEntries(
    dates.map((date, index) => [
      index + 1,
      schedule.places
        .filter((place) => place.date === date)
        .map((place, stopIndex) => ({
          ...place,
          time:
            stopIndex === 0
              ? (normalizeDayStartTime(place.time) ?? defaultStartTime)
              : place.time,
          placeId: place.placeId ?? undefined,
          transport: place.transport ?? undefined,
          image: place.image?.trim() || defaultTripImage,
          lat: typeof place.lat === "number" ? place.lat : undefined,
          lng: typeof place.lng === "number" ? place.lng : undefined,
        })),
    ]),
  );
}

type Day = {
  id: number;
  date: string;
  isoDate: string;
  weekday: string;
  image: string;
};

// 이동 경로 조회로 자동 계산되는 후속 시작시간은 편집 여부에 포함하지 않습니다.
function scheduleEditSignature(
  days: Day[],
  stopsByDay: Record<number, Stop[]>,
) {
  return JSON.stringify(
    days.map((day) => [
      day.isoDate,
      (stopsByDay[day.id] ?? []).map((stop, index) => ({
        id: stop.id,
        title: stop.title,
        time: index === 0 ? stop.time : undefined,
        description: stop.description,
        address: stop.address,
        category: stop.category,
        image: stop.image,
        placeId: stop.placeId,
        stayDurationMinutes: stop.stayDurationMinutes ?? 60,
        transport: stop.transport?.trim() || "",
        lat: stop.lat,
        lng: stop.lng,
        externalId: stop.externalId,
        sourcePlaceId: stop.sourcePlaceId,
      })),
    ]),
  );
}

const SCHEDULE_MOBILE_QUERY = "(max-width: 767px)";
const getScheduleMobileViewport = () =>
  typeof window !== "undefined" &&
  window.matchMedia(SCHEDULE_MOBILE_QUERY).matches;
function subscribeScheduleMobileViewport(onChange: () => void) {
  const media = window.matchMedia(SCHEDULE_MOBILE_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

type Tab = "schedule" | "map" | "budget" | "checklist";
type Filter = "전체" | Category;

const CATEGORY_ICONS = {
  맛집: Utensils,
  카페: Coffee,
  관광지: Camera,
  숙소: BedDouble,
  쇼핑: ShoppingBag,
  교통: CarFront,
};

const DEFAULT_PROFILE_IMAGES: Record<string, string> = {
  P1: avatarP1,
  P2: avatarP2,
  P3: avatarP3,
  P7: avatarP7,
  P8: avatarP8,
  P9: avatarP9,
  P10: avatarP10,
  P11: avatarP11,
  P12: avatarP12,
  P13: avatarP13,
};

const FILTERS: {
  key: Filter;
  label: string;
  icon: React.ElementType;
}[] = [
  { key: "전체", label: "전체", icon: MapPin },
  { key: "맛집", label: "맛집", icon: Utensils },
  { key: "카페", label: "카페", icon: Coffee },
  { key: "관광지", label: "관광지", icon: Camera },
  { key: "숙소", label: "숙소", icon: BedDouble },
  { key: "쇼핑", label: "쇼핑", icon: ShoppingBag },
  { key: "교통", label: "교통", icon: CarFront },
];

const MAIN_TABS: {
  key: Tab;
  label: string;
  icon: React.ElementType;
}[] = [
  {
    key: "schedule",
    label: "일정",
    icon: CalendarDays,
  },
  {
    key: "map",
    label: "지도",
    icon: MapPin,
  },
  {
    key: "budget",
    label: "예산",
    icon: Wallet,
  },
  {
    key: "checklist",
    label: "체크리스트",
    icon: ClipboardCheck,
  },
];

function createDay(isoDate: string, id: number, image = defaultTripImage): Day {
  const date = new Date(`${isoDate}T00:00:00Z`);
  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
  return {
    id,
    isoDate,
    date: `${isoDate.slice(5, 7)}.${isoDate.slice(8, 10)}`,
    weekday: weekdays[date.getUTCDay()],
    image,
  };
}

// 같은 장소 사진을 중복 표시하지 않고 기본 일러스트는 마지막에만 사용합니다.
function getPhotoCandidates(
  ...sources: (string | null | undefined)[]
): string[] {
  const unique = new Set<string>();
  for (const source of sources) {
    const url = typeof source === "string" ? source.trim() : "";
    if (
      !url ||
      url === defaultTripImage ||
      /(?:^|\/)where2?\.webp(?:\?.*)?$/i.test(url)
    ) {
      continue;
    }
    unique.add(url);
  }
  return [...unique];
}

type TripPhotoKind = "cover" | "day";

// Day 썸네일은 해당 날짜의 장소 중 제1유형을 우선합니다.
function TripPhoto({
  candidates,
  kind,
  alt,
  onImageError,
  dayPhotoInputs = [],
  candidateCredit,
  candidateLicense,
}: {
  candidates: string[];
  kind: TripPhotoKind;
  alt: string;
  onImageError?: (url: string) => void;
  dayPhotoInputs?: TourPhotoInput[];
  candidateCredit?: (url: string) => string | null;
  candidateLicense?: (url: string) => TourPhotoLicense | null;
}) {
  const [photoNode, setPhotoNode] = useState<HTMLImageElement | null>(null);
  const [failedUrls, setFailedUrls] = useState<string[]>([]);
  const dayPhotos = useDayTourPhotos(dayPhotoInputs, photoNode, [
    ...failedUrls,
    ...candidates.filter((url) => candidateLicense?.(url) === "Type3"),
  ]);
  const getLicense = (url: string) => {
    const placeLicense =
      dayPhotos.find((photo) => photo.image === url)?.licenseType ?? null;
    const regionLicense = candidateLicense?.(url) ?? null;
    return placeLicense === "Type3" || regionLicense === "Type3"
      ? "Type3"
      : (placeLicense ?? regionLicense);
  };
  const dayType1 = dayPhotos.filter(
    (photo) => getLicense(photo.image) === "Type1",
  );
  // 날짜별 장소의 제3유형은 표시 후보에서 제외합니다.
  const allCandidates = getPhotoCandidates(
    ...dayType1.map((photo) => photo.image),
    ...candidates,
  );
  const imageUrl =
    allCandidates.find((url) => !failedUrls.includes(url)) ?? defaultTripImage;
  const handleError = () => {
    if (imageUrl === defaultTripImage) return;
    // 다른 장소의 제1유형도 확인하도록 실패 URL을 조회 훅에 전달합니다.
    onImageError?.(imageUrl);
    setFailedUrls((current) =>
      current.includes(imageUrl) ? current : [...current, imageUrl],
    );
  };

  const selectedPhoto = dayType1.find((photo) => photo.image === imageUrl);
  const regionLicense = candidateLicense?.(imageUrl) ?? null;
  const licenseType = getLicense(imageUrl);
  const stricterPlacePhoto = dayPhotos.find(
    (photo) => photo.image === imageUrl && photo.licenseType === "Type3",
  );
  const attribution =
    regionLicense === "Type3"
      ? (candidateCredit?.(imageUrl) ?? null)
      : (stricterPlacePhoto?.attribution ??
        selectedPhoto?.attribution ??
        candidateCredit?.(imageUrl) ??
        null);
  if (kind === "cover") {
    return (
      <TourPhotoFrame attribution={attribution} licenseType={licenseType}>
        <S.TripThumbnail
          src={imageUrl}
          alt={alt}
          title={attribution ?? undefined}
          style={tourPhotoImageStyle(licenseType)}
          loading="lazy"
          onError={handleError}
        />
      </TourPhotoFrame>
    );
  }
  return (
    <TourPhotoFrame attribution={attribution} licenseType={licenseType}>
      <S.DayThumbnail
        ref={setPhotoNode}
        src={imageUrl}
        alt={alt}
        title={attribution ?? undefined}
        style={tourPhotoImageStyle(licenseType)}
        loading="lazy"
        onError={handleError}
      />
    </TourPhotoFrame>
  );
}

const moveStop = (
  items: Stop[],
  fromIndex: number,
  toIndex: number,
): Stop[] => {
  const result = [...items];
  const firstTime = items[0]?.time;

  const [moved] = result.splice(fromIndex, 1);
  result.splice(toIndex, 0, moved);

  return result.map((item, index) => ({
    ...item,
    time: index === 0 ? (firstTime ?? item.time) : "—",
  }));
};

const TRANSPORT_ICONS: Record<string, LucideIcon> = {
  "자동차·택시": CarFront,
  // 기차: TrainFront,
  // 지하철: TramFront,
  // 버스: BusFront,
  "대중교통(혼합)": BusFront,
  도보: Footprints,
  자전거: Bike,
  // 비행기: Plane,
};

// 아이콘을 포함하는 일정 교통 선택기. 공용 Dropdown 파일은 수정하지 않습니다.
function StopTransportDropdown({
  value,
  defaultTransport,
  onChange,
}: {
  value: string;
  defaultTransport: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [present, setPresent] = useState(false);
  const options = [
    "",
    ...Object.keys(TRANSPORT_ICONS),
    ...(value && !(value in TRANSPORT_ICONS) ? [value] : []),
  ];
  const TriggerIcon = TRANSPORT_ICONS[value || defaultTransport] ?? MapPin;
  const close = () => setOpen(false);
  useEffect(() => {
    if (!present || open) return;
    const timer = window.setTimeout(() => setPresent(false), 240);
    return () => window.clearTimeout(timer);
  }, [open, present]);
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      )
        setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);
  return (
    <S.StopTransportDropdownRoot
      ref={rootRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          close();
          triggerRef.current?.focus();
        }
        if (
          !open ||
          !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)
        )
          return;
        event.preventDefault();
        event.stopPropagation();
        const buttons = Array.from(
          event.currentTarget.querySelectorAll<HTMLButtonElement>(
            "[data-transport-option]",
          ),
        );
        if (buttons.length === 0) return;
        const current = buttons.indexOf(
          document.activeElement as HTMLButtonElement,
        );
        const next =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? buttons.length - 1
              : (current +
                  (event.key === "ArrowDown" ? 1 : -1) +
                  buttons.length) %
                buttons.length;
        buttons[next]?.focus();
      }}
    >
      <button
        type="button"
        className="transport-trigger"
        ref={triggerRef}
        aria-label={`이용 예정 교통: ${value || "여행 기본 교통 사용"}`}
        aria-expanded={open}
        aria-controls={present ? id : undefined}
        onClick={() => {
          if (open) close();
          else {
            setPresent(true);
            setOpen(true);
          }
        }}
      >
        {value &&
          (value === "대중교통(혼합)" ? (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 2,
                flex: "0 0 auto",
              }}
            >
              <BusFront size={20} aria-hidden="true" />
              <TramFront size={20} aria-hidden="true" />
            </span>
          ) : (
            <TriggerIcon size={20} aria-hidden="true" />
          ))}
        <span>{value || "여행 기본 교통 사용"}</span>
        <ChevronDown
          size={18}
          className="transport-chevron"
          aria-hidden="true"
        />
      </button>
      {present && (
        <S.StopTransportOptions
          data-sheet-transport-options
          id={id}
          data-open={open}
          inert={!open}
          aria-hidden={!open}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && !open)
              setPresent(false);
          }}
        >
          {options.map((option) => {
            const Icon = TRANSPORT_ICONS[option || defaultTransport] ?? MapPin;
            return (
              <button
                type="button"
                key={option}
                data-transport-option
                aria-pressed={value === option}
                onClick={() => {
                  onChange(option);
                  close();
                  triggerRef.current?.focus();
                }}
              >
                {option &&
                  (option === "대중교통(혼합)" ? (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 2,
                        flex: "0 0 auto",
                      }}
                    >
                      <BusFront size={20} aria-hidden="true" />
                      <TramFront size={20} aria-hidden="true" />
                    </span>
                  ) : (
                    <Icon size={20} aria-hidden="true" />
                  ))}
                <span>{option || "여행 기본 교통 사용"}</span>
                {value === option && <Check size={17} aria-hidden="true" />}
              </button>
            );
          })}
        </S.StopTransportOptions>
      )}
    </S.StopTransportDropdownRoot>
  );
}

type StopCardProps = {
  stop: Stop;
  index: number;
  isEditMode: boolean;
  mobileEditMode: boolean;
  selected: boolean;
  previewOffset: number;
  defaultTransport: string;
  leg?: ScheduleLeg;
  canChangeTransport: boolean;
  onSwitchToWalking: () => void;
  expanded: boolean;
  onToggleExpanded: () => void;
  onUpdate: (patch: Partial<Stop>) => void;
  onSelect: (id: number) => void;
  onConfirmMobileEdit: () => void;
  draggingId: number | null;
  dragOverId: number | null;
  dragOverEdge: "before" | "after";
  onDragStart: (event: React.DragEvent<HTMLButtonElement>, id: number) => void;
  onDragOver: (event: React.DragEvent<HTMLDivElement>, id: number) => void;
  onDrop: (event: React.DragEvent<HTMLDivElement>, id: number) => void;
  onDragEnd: () => void;
  onHandlePointerDown: (
    event: React.PointerEvent<HTMLButtonElement>,
    id: number,
  ) => void;
  onHandlePointerMove: (event: React.PointerEvent<HTMLButtonElement>) => void;
  onHandlePointerUp: (event: React.PointerEvent<HTMLButtonElement>) => void;
};

// 입력 중 빈 문자열을 허용합니다. PC는 입력 종료 시, 모바일은 입력 중에도 체류 시간을 반영합니다.
function StopDurationInput({
  value,
  max,
  label,
  liveCommit = false,
  onCommit,
  onConfirm,
}: {
  value: number;
  max?: number;
  label: string;
  liveCommit?: boolean;
  onCommit: (value: number) => void;
  onConfirm: () => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const focusValueRef = useRef(value);
  const commit = (raw: string) => {
    if (raw.trim() === "") {
      if (liveCommit && value !== focusValueRef.current)
        onCommit(focusValueRef.current);
      return;
    }
    const number = Number(raw);
    if (!Number.isFinite(number)) return;
    const next = Math.min(max ?? Infinity, Math.max(0, Math.floor(number)));
    if (next !== value) onCommit(next);
  };

  return (
    <input
      type="number"
      min={0}
      max={max}
      step={1}
      inputMode="numeric"
      enterKeyHint="done"
      aria-label={label}
      value={draft ?? String(value)}
      onFocus={() => {
        focusValueRef.current = value;
        setDraft("");
      }}
      onChange={(event) => {
        const raw = event.currentTarget.value;
        setDraft(raw);
        // 모바일에서는 입력 중에도 실제 변경사항을 감지하여 저장 버튼을 활성화합니다.
        if (liveCommit) commit(raw);
      }}
      onBlur={(event) => {
        const raw = event.currentTarget.value;
        setDraft(null);
        commit(raw);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
        event.preventDefault();
        event.stopPropagation();
        // blur에서 입력값을 먼저 반영한 후 아코디언을 닫습니다.
        event.currentTarget.blur();
        onConfirm();
      }}
    />
  );
}

// 지도 카테고리 메뉴: 공통 menuAnimation 인디케이터를 선택 항목으로 이동합니다.
function MapCategoryFilters({
  filters,
  value,
  onSelect,
}: {
  filters: typeof FILTERS;
  value: Filter;
  onSelect: (value: Filter) => void;
}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const group = groupRef.current;
    const indicator = indicatorRef.current;
    if (!group || !indicator) return;

    const buttons = Array.from(
      group.querySelectorAll<HTMLButtonElement>("button[data-map-category]"),
    );
    const syncIndicator = () => {
      const active = buttons.find(
        (button) => button.dataset.mapCategory === value,
      );
      if (!active || !active.offsetWidth || !active.offsetHeight) {
        indicator.dataset.visible = "false";
        group.dataset.indicatorReady = "false";
        return;
      }

      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.height = `${active.offsetHeight}px`;
      indicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
      indicator.dataset.visible = "true";
      group.dataset.indicatorReady = "true";
    };

    syncIndicator();
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncIndicator)
        : null;
    observer?.observe(group);
    buttons.forEach((button) => observer?.observe(button));
    const frame = window.requestAnimationFrame(syncIndicator);
    window.addEventListener("resize", syncIndicator);

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", syncIndicator);
    };
  }, [filters, value]);

  return (
    <S.MapFilters ref={groupRef} role="group" aria-label="지도 카테고리 선택">
      <S.MapFilterIndicator ref={indicatorRef} aria-hidden="true" />
      {filters.map((filter) => {
        const Icon = filter.icon;
        return (
          <S.FilterButton
            key={filter.key}
            type="button"
            data-map-category={filter.key}
            aria-pressed={value === filter.key}
            $active={value === filter.key}
            onClick={() => onSelect(filter.key)}
          >
            <span className="map-filter-content">
              <Icon size={15} />
              {filter.label}
            </span>
          </S.FilterButton>
        );
      })}
    </S.MapFilters>
  );
}

// 공통 menuAnimation의 인디케이터가 빠른 선택 버튼 사이를 이동합니다.
function StopDurationQuickSelect({
  value,
  onSelect,
}: {
  value: number;
  onSelect: (minutes: number) => void;
}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const group = groupRef.current;
    const indicator = indicatorRef.current;
    if (!group || !indicator) return;

    const buttons = Array.from(
      group.querySelectorAll<HTMLButtonElement>("button"),
    );
    const syncIndicator = () => {
      const active = buttons.find(
        (button) => Number(button.dataset.durationMinutes) === value,
      );

      // 직접 입력한 시간이 빠른 선택 항목과 일치하지 않으면 표시를 숨깁니다.
      // 모바일 dialog가 아직 열리지 않은 경우에도 fallback 스타일을 유지합니다.
      if (!active || !active.offsetWidth || !active.offsetHeight) {
        indicator.dataset.visible = "false";
        group.dataset.indicatorReady = "false";
        return;
      }

      // 부모 아코디언/바텀시트의 transform 애니메이션에 영향을 받지 않도록
      // 그룹 내부의 offset 위치를 사용합니다. 줄바꿈 시에도 정확히 맞춥니다.
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.height = `${active.offsetHeight}px`;
      indicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
      indicator.dataset.visible = "true";
      group.dataset.indicatorReady = "true";
    };

    syncIndicator();

    // 모바일 바텀시트 열림, 화면 크기 및 버튼 줄바꿈에 맞춰 위치를 재계산합니다.
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncIndicator)
        : null;
    observer?.observe(group);
    buttons.forEach((button) => observer?.observe(button));
    const frame = window.requestAnimationFrame(syncIndicator);
    window.addEventListener("resize", syncIndicator);

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", syncIndicator);
    };
  }, [value]);

  return (
    <S.StopDurationPresets
      ref={groupRef}
      role="group"
      aria-label="체류 시간 빠른 선택"
    >
      <S.StopDurationPresetIndicator ref={indicatorRef} aria-hidden="true" />
      {[
        { minutes: 15, label: "15분" },
        { minutes: 30, label: "30분" },
        { minutes: 60, label: "1시간" },
        { minutes: 120, label: "2시간" },
      ].map(({ minutes, label }) => (
        <button
          key={minutes}
          type="button"
          data-duration-minutes={minutes}
          aria-pressed={value === minutes}
          onClick={() => onSelect(minutes)}
        >
          <span>{label}</span>
        </button>
      ))}
    </S.StopDurationPresets>
  );
}

function ScheduleStopCard({
  stop,
  index,
  isEditMode,
  mobileEditMode,
  selected,
  previewOffset,
  defaultTransport,
  leg,
  canChangeTransport,
  onSwitchToWalking,
  expanded,
  onToggleExpanded,
  onUpdate,
  onSelect,
  onConfirmMobileEdit,
  draggingId,
  dragOverId,
  dragOverEdge,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  onHandlePointerDown,
  onHandlePointerMove,
  onHandlePointerUp,
}: StopCardProps) {
  const [stopImageNode, setStopImageNode] = useState<HTMLImageElement | null>(
    null,
  );
  const stopPhoto = useTourPhoto(
    {
      name: stop.title,
      kakaoId: stop.placeId || stop.sourcePlaceId,
      address: stop.address,
      category: stop.category,
      lat: stop.lat,
      lng: stop.lng,
      fallback: defaultTripImage,
    },
    { lazy: true, target: stopImageNode },
  );
  const stopImageUrl = stopPhoto.image ?? defaultTripImage;
  const stopIsType3 = stopPhoto.licenseType === "Type3";
  const [loadedStopPhotoShape, setLoadedStopPhotoShape] = useState<{
    url: string;
    ratio: number;
  } | null>(null);
  const naturalStopRatio =
    loadedStopPhotoShape?.url === stopImageUrl
      ? loadedStopPhotoShape.ratio
      : null;
  // 가로형은 이미지 폭을 채우고, 세로형은 사진 영역 높이를 채우도록
  // 거의 정사각형인 가로 사진도 잘리지 않게 제3유형의 높이만 조정합니다.
  const stopPhotoRatio =
    naturalStopRatio !== null && naturalStopRatio >= 1
      ? Math.min(108 / 82, naturalStopRatio)
      : 108 / 82;
  const infoId = useId();
  const expandTriggerRef = useRef<HTMLButtonElement>(null);
  const durationControlRef = useRef<HTMLDivElement>(null);
  const confirmEditor = () => {
    if (!expanded) return;
    onToggleExpanded();
    if (!mobileEditMode) {
      expandTriggerRef.current?.focus({ preventScroll: true });
    }
  };
  const [infoRetry, setInfoRetry] = useState(0);
  const placeInfoRequest = React.useMemo(
    () => ({
      enabled: !isEditMode && expanded,
      retry: infoRetry,
      input: {
        id: stop.placeId || stop.sourcePlaceId || stop.externalId || "",
        name: stop.title,
        address: stop.address,
        lat: stop.lat,
        lng: stop.lng,
      },
    }),
    [
      isEditMode,
      expanded,
      infoRetry,
      stop.placeId,
      stop.sourcePlaceId,
      stop.externalId,
      stop.title,
      stop.address,
      stop.lat,
      stop.lng,
    ],
  );
  const [placeInfoResult, setPlaceInfoResult] = useState<{
    request: typeof placeInfoRequest;
    status: "ready" | "error";
    record: KakaoPlaceInfo | null;
  } | null>(null);
  const currentPlaceInfoResult =
    placeInfoResult?.request === placeInfoRequest ? placeInfoResult : null;
  const placeInfo = placeInfoRequest.enabled
    ? (currentPlaceInfoResult?.record ?? null)
    : null;
  const infoStatus = !placeInfoRequest.enabled
    ? "idle"
    : (currentPlaceInfoResult?.status ?? "loading");

  // Loading is derived from the current request. State changes only on completion.
  useEffect(() => {
    if (!placeInfoRequest.enabled) return;
    let active = true;
    void findPlaceDetail(placeInfoRequest.input)
      .then((record) => {
        if (!active) return;
        setPlaceInfoResult({
          request: placeInfoRequest,
          status: "ready",
          record,
        });
      })
      .catch(() => {
        if (!active) return;
        setPlaceInfoResult({
          request: placeInfoRequest,
          status: "error",
          record: null,
        });
      });
    return () => {
      active = false;
    };
  }, [placeInfoRequest]);
  const [editorPresent, setEditorPresent] = useState(expanded);
  const [previousExpanded, setPreviousExpanded] = useState(expanded);
  if (previousExpanded !== expanded) {
    setPreviousExpanded(expanded);
    if (expanded) setEditorPresent(true);
  }
  useEffect(() => {
    if (expanded || !editorPresent) return;
    const timer = window.setTimeout(
      () => setEditorPresent(false),
      mobileEditMode ? 320 : 240,
    );
    return () => window.clearTimeout(timer);
  }, [expanded, editorPresent, mobileEditMode]);
  const transport = resolveScheduleTransport(
    stop.transport,
    defaultTransport,
  ).label;
  const TransportIcon =
    TRANSPORT_ICONS[transport] ??
    (resolveScheduleTransport(stop.transport, defaultTransport).mode === "car"
      ? CarFront
      : MapPin);
  const showWalkingSuggestion =
    leg?.status === "error" &&
    leg.choice.mode === "transit" &&
    leg.error !== "장소 좌표 확인 필요";
  const travelTimeLabel = !leg
    ? "다음 이동 없음"
    : leg.status === "ready" && leg.route
      ? `${formatLegDistance(leg.route.distanceMeters!)} · 약 ${formatLegDuration(leg.route.durationSeconds!)}` +
        (leg.route.transfers !== undefined
          ? ` · 환승 ${leg.route.transfers}회`
          : "") +
        (leg.choice.mode === "car"
          ? typeof leg.route.taxiFareWon === "number" &&
            Number.isFinite(leg.route.taxiFareWon) &&
            leg.route.taxiFareWon >= 0
            ? ` · 예상 택시비 약 ${leg.route.taxiFareWon.toLocaleString("ko-KR")}원`
            : " · 예상 택시비 조회 정보 없음"
          : "") +
        (leg.route.path.length < 2 ? " · 지도 경로 없음" : "")
      : leg.status === "loading"
        ? "경로 계산 중…"
        : leg.status === "unsupported"
          ? "경로 조회 미지원"
          : leg.error === "장소 좌표 확인 필요"
            ? leg.error
            : "경로 조회 실패";
  // 이동 정보는 두 줄로 나눠 글자가 애매하게 잘리지 않게 합니다.
  // 1줄: 교통수단 · 거리 (또는 상태)  /  2줄: 소요 시간 · 환승 · 예상 요금
  const readyRoute = leg?.status === "ready" && leg.route ? leg.route : null;
  const travelPrimaryLabel = readyRoute
    ? formatLegDistance(readyRoute.distanceMeters!)
    : travelTimeLabel;
  const travelDetailLabel =
    readyRoute && leg
      ? [
          `약 ${formatLegDuration(readyRoute.durationSeconds!)}`,
          typeof readyRoute.transfers === "number" &&
          Number.isFinite(readyRoute.transfers)
            ? `환승 ${readyRoute.transfers}회`
            : "",
          leg.choice.mode === "car"
            ? typeof readyRoute.taxiFareWon === "number" &&
              Number.isFinite(readyRoute.taxiFareWon) &&
              readyRoute.taxiFareWon >= 0
              ? `예상 택시비 약 ${readyRoute.taxiFareWon.toLocaleString("ko-KR")}원`
              : "예상 택시비 조회 정보 없음"
            : "",
          readyRoute.path.length < 2 ? "지도 경로 없음" : "",
        ]
          .filter(Boolean)
          .join(" · ")
      : "";
  const renderTravelLines = (transportLabel: string) => (
    <span className="travel-lines">
      <span>
        {transportLabel} · {travelPrimaryLabel}
      </span>
      {travelDetailLabel && <span>{travelDetailLabel}</span>}
    </span>
  );
  const editorFields =
    isEditMode && (expanded || editorPresent) ? (
      <>
        {index === 0 && (
          <S.StopEditorRow>
            <span>일정 시작 시간</span>
            <S.StopTimePickerField>
              <TimePicker
                label=""
                value={stop.time}
                placement="bottom"
                onChange={(value) => onUpdate({ time: value })}
              />
            </S.StopTimePickerField>
          </S.StopEditorRow>
        )}
        <S.StopEditorRow data-duration-row>
          <span>예정 체류 시간</span>
          <S.StopDurationControl ref={durationControlRef}>
            <S.StopDurationFields>
              <StopDurationInput
                label="예정 체류 시간 (시간)"
                liveCommit={mobileEditMode}
                value={Math.floor((stop.stayDurationMinutes ?? 60) / 60)}
                onCommit={(hours) =>
                  onUpdate({
                    stayDurationMinutes:
                      hours * 60 + ((stop.stayDurationMinutes ?? 60) % 60),
                  })
                }
                onConfirm={mobileEditMode ? onConfirmMobileEdit : confirmEditor}
              />
              <span>시간</span>
              <StopDurationInput
                max={59}
                label="예정 체류 시간 (분)"
                liveCommit={mobileEditMode}
                value={(stop.stayDurationMinutes ?? 60) % 60}
                onCommit={(minutes) =>
                  onUpdate({
                    stayDurationMinutes:
                      Math.floor((stop.stayDurationMinutes ?? 60) / 60) * 60 +
                      minutes,
                  })
                }
                onConfirm={mobileEditMode ? onConfirmMobileEdit : confirmEditor}
              />
              <span>분</span>
            </S.StopDurationFields>
            <StopDurationQuickSelect
              value={stop.stayDurationMinutes ?? 60}
              onSelect={(minutes) => {
                // 기존 입력을 먼저 마무리하고 선택한 시간으로 전체 값을 변경합니다.
                durationControlRef.current
                  ?.querySelector<HTMLInputElement>("input:focus")
                  ?.blur();
                onUpdate({ stayDurationMinutes: minutes });
              }}
            />
          </S.StopDurationControl>
        </S.StopEditorRow>
        <S.StopEditorRow>
          <span>이용 예정 교통</span>
          <S.StopTransportField>
            <StopTransportDropdown
              value={stop.transport ?? ""}
              defaultTransport={defaultTransport}
              onChange={(value) => onUpdate({ transport: value || undefined })}
            />
            {leg && (
              <S.StopTransportNotice role="status" aria-live="polite">
                {transport === "대중교통(혼합)" ? (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 2,
                      flex: "0 0 auto",
                    }}
                  >
                    <BusFront size={18} aria-hidden="true" />
                    <TramFront size={18} aria-hidden="true" />
                  </span>
                ) : (
                  <TransportIcon size={18} aria-hidden="true" />
                )}
                {renderTravelLines(transport || "여행 기본 교통")}
              </S.StopTransportNotice>
            )}
          </S.StopTransportField>
        </S.StopEditorRow>
      </>
    ) : null;
  return (
    <S.StopRow
      data-stop-row
      data-stop-type3={stopIsType3 ? "true" : undefined}
      data-has-next={Boolean(leg)}
      data-walking-suggestion={showWalkingSuggestion}
      data-preview-offset={previewOffset}
      style={
        {
          transform: `translateY(${previewOffset}px)`,
          // 간격 값은 ScheduleStyle의 --schedule-leg-space(타임라인 점선과 공유)를 따릅니다.
          paddingBottom:
            leg && !showWalkingSuggestion
              ? "var(--schedule-leg-space, 40px)"
              : undefined,
          ...(stopIsType3
            ? { "--stop-type3-photo-ratio": stopPhotoRatio }
            : {}),
        } as React.CSSProperties
      }
      data-editor-present={isEditMode && !mobileEditMode && editorPresent}
      data-stop-id={stop.id}
      data-edit-mode={isEditMode}
      $isDragging={draggingId === stop.id}
      $dropEdge={dragOverId === stop.id ? dragOverEdge : null}
      onDragOver={(event) => onDragOver(event, stop.id)}
      onDrop={(event) => onDrop(event, stop.id)}
    >
      <S.DragSlot data-edit-mode={isEditMode}>
        {isEditMode && (
          <S.DragHandle
            type="button"
            draggable={false}
            aria-label={`${stop.title} 순서 변경`}
            title="드래그하여 순서 변경"
            onDragStart={(event) => onDragStart(event, stop.id)}
            onDragEnd={onDragEnd}
            onPointerDown={(event) => onHandlePointerDown(event, stop.id)}
            onPointerMove={onHandlePointerMove}
            onPointerUp={onHandlePointerUp}
            onPointerCancel={onDragEnd}
            onLostPointerCapture={onDragEnd}
            onContextMenu={(event) => event.preventDefault()}
          >
            <GripVertical size={30} />
          </S.DragHandle>
        )}
      </S.DragSlot>

      <S.InformationTimeline data-edit-mode={isEditMode}>
        {isEditMode ? (
          <S.StopCheckbox
            type="checkbox"
            checked={selected}
            onChange={() => onSelect(stop.id)}
            aria-label={`${stop.title} 선택`}
          />
        ) : (
          <S.TimelineDot>{index + 1}</S.TimelineDot>
        )}
      </S.InformationTimeline>

      <S.InformationStopCard
        data-info-open={!isEditMode && expanded}
        data-stop-card
        data-stop-type3={stopIsType3 ? "true" : undefined}
        data-edit-mode={isEditMode}
        data-expanded={isEditMode && !mobileEditMode && editorPresent}
      >
        {!mobileEditMode && (
          <S.StopExpandTrigger
            ref={expandTriggerRef}
            type="button"
            aria-label={`${stop.title} ${isEditMode ? "일정 편집" : "장소 정보"} ${expanded ? "접기" : "펼치기"}`}
            aria-expanded={expanded}
            aria-controls={isEditMode ? `stop-editor-${stop.id}` : infoId}
            onClick={onToggleExpanded}
          />
        )}
        <S.StopTime data-stop-time>
          <span>{stop.time}</span>
          <S.MobileStopCategory $category={stop.category}>
            {stop.category === "관광지"
              ? "관광"
              : stop.category === "맛집"
                ? "음식점"
                : stop.category}
          </S.MobileStopCategory>
        </S.StopTime>

        <TourPhotoFrame
          attribution={stopPhoto.attribution}
          licenseType={stopPhoto.licenseType}
        >
          <S.StopImage
            ref={setStopImageNode}
            data-stop-image
            src={stopImageUrl}
            alt={stop.title}
            draggable={false}
            title={stopPhoto.attribution ?? undefined}
            style={
              stopIsType3
                ? {
                    ...tourPhotoImageStyle("Type3"),
                    // 출처 20px가 사진 자체의 높이를 줄이지 않도록 별도 확보.
                    boxSizing: "content-box",
                    height: "auto",
                    aspectRatio: String(stopPhotoRatio),
                    padding: "0 0 20px",
                  }
                : tourPhotoImageStyle(stopPhoto.licenseType)
            }
            onLoad={(event) => {
              if (!stopIsType3) return;
              const { naturalWidth, naturalHeight } = event.currentTarget;
              if (naturalWidth > 0 && naturalHeight > 0) {
                const ratio = naturalWidth / naturalHeight;
                setLoadedStopPhotoShape((current) =>
                  current?.url === stopImageUrl && current.ratio === ratio
                    ? current
                    : { url: stopImageUrl, ratio },
                );
              }
            }}
            onError={() => stopPhoto.onError()}
          />
        </TourPhotoFrame>

        <S.StopDetails data-stop-details>
          <S.StopTitleLine>
            <strong>{stop.title}</strong>
            <S.StopCategoryBadge $category={stop.category}>
              {stop.category === "관광지"
                ? "관광"
                : stop.category === "맛집"
                  ? "음식점"
                  : stop.category}
            </S.StopCategoryBadge>
          </S.StopTitleLine>
          <small>
            <MapPin size={11} />
            <span className="stop-address-text" title={stop.address}>
              {stop.address}
            </span>
          </small>
        </S.StopDetails>
        {isEditMode &&
          (mobileEditMode ? (
            <ScheduleBottomSheet
              open={expanded}
              title={`${stop.title} 일정 수정`}
              onClose={confirmEditor}
            >
              {editorFields}
              <S.StopEditorConfirmButton
                type="button"
                onClick={(event) => {
                  event.currentTarget.focus({ preventScroll: true });
                  onConfirmMobileEdit();
                }}
              >
                확인
              </S.StopEditorConfirmButton>
            </ScheduleBottomSheet>
          ) : (
            editorPresent && (
              <S.StopEditor
                data-open={expanded}
                inert={!expanded}
                aria-hidden={!expanded}
                onAnimationEnd={(event) => {
                  if (event.target === event.currentTarget && !expanded) {
                    setEditorPresent(false);
                  }
                }}
                id={`stop-editor-${stop.id}`}
                role="region"
                aria-label={`${stop.title} 일정 편집`}
              >
                {editorFields}
              </S.StopEditor>
            )
          ))}
        {!isEditMode && (
          <S.StopInformationCollapse
            data-open={expanded}
            inert={!expanded}
            aria-hidden={!expanded}
          >
            <S.StopInformationClip>
              <S.StopInformation
                id={infoId}
                role="region"
                aria-label={`${stop.title} 장소 정보`}
                data-open={expanded}
                aria-busy={infoStatus === "loading"}
              >
                <dl>
                  <div className="place-info-row">
                    <dt>
                      <MapPin size={20} aria-hidden="true" />
                      주소
                    </dt>
                    <dd>
                      {placeInfo?.road_address_name ||
                        placeInfo?.address_name ||
                        stop.address ||
                        "정보 없음"}
                    </dd>
                  </div>
                  <div className="place-info-row">
                    <dt>
                      <Phone size={20} aria-hidden="true" />
                      전화번호
                    </dt>
                    <dd>
                      {placeInfo?.phone ? (
                        <a
                          href={`tel:${placeInfo.phone.replace(/[^\d+]/g, "")}`}
                        >
                          {placeInfo.phone}
                        </a>
                      ) : infoStatus === "loading" ? (
                        "확인 중…"
                      ) : infoStatus === "error" ? (
                        "조회 실패"
                      ) : (
                        "정보 없음"
                      )}
                    </dd>
                  </div>
                  <div className="place-info-row">
                    <dt>
                      <FileText size={20} aria-hidden="true" />
                      분류
                    </dt>
                    <dd>
                      {placeInfo?.category_name || stop.category || "정보 없음"}
                    </dd>
                  </div>
                </dl>
                {infoStatus === "error" && (
                  <p className="place-info-status" role="status">
                    장소 정보를 불러오지 못했어요.
                    <button
                      type="button"
                      onClick={() => setInfoRetry((value) => value + 1)}
                    >
                      다시 시도
                    </button>
                  </p>
                )}
              </S.StopInformation>
            </S.StopInformationClip>
          </S.StopInformationCollapse>
        )}
      </S.InformationStopCard>
      {showWalkingSuggestion && (
        <S.StopWalkingNotice role="status" aria-live="polite">
          <TramFront
            className="walking-notice-icon"
            size={22}
            aria-hidden="true"
          />
          <div className="walking-notice-copy">
            <strong>{transport} 경로를 찾지 못했어요.</strong>
            <span>가까운 구간이라면 도보로 이동해 보세요.</span>
          </div>
          {canChangeTransport && (
            <button
              type="button"
              aria-label={`${stop.title}에서 ${leg?.to.title ?? "다음 장소"}까지 도보로 변경`}
              onClick={onSwitchToWalking}
            >
              도보로 변경
            </button>
          )}
        </S.StopWalkingNotice>
      )}
      {leg && !showWalkingSuggestion && (
        <S.StopLegInfo
          title={leg.error}
          aria-label={`${stop.title}에서 ${leg.to.title}까지 이동`}
        >
          {transport === "대중교통(혼합)" ? (
            <span className="leg-icons">
              <BusFront size={14} aria-hidden="true" />
              <TramFront size={14} aria-hidden="true" />
            </span>
          ) : (
            <TransportIcon size={14} aria-hidden="true" />
          )}
          {renderTravelLines(transport)}
        </S.StopLegInfo>
      )}
    </S.StopRow>
  );
}

export default function Schedule(props: ScheduleProps) {
  const location = useLocation();
  const params = useParams();
  const tripId = params.tripId ?? params.id;
  return (
    <TripInviteGate key={tripId} tripId={tripId}>
      <SchedulePage key={location.key} {...props} />
    </TripInviteGate>
  );
}

function SchedulePage({
  placeModalSource = livePlacesSource,
  loadParticipants = loadTripParticipants,
}: ScheduleProps) {
  const params = useParams();
  const tripId = params.tripId ?? params.id;
  const { user } = useAuth();
  const userId = user?.id;
  const navigate = useNavigate();
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{
    userId: string;
    tripId: string;
    retry: number;
    trip: ScheduleTrip | null;
    error: string;
  } | null>(null);

  useEffect(() => {
    if (!userId || !tripId) return;

    const controller = new AbortController();

    void Promise.all([
      getSharedTripDetail(tripId, controller.signal),
      getTripDays(tripId, controller.signal),
      getTripPlaces(tripId, controller.signal),
    ])
      .then(([detail, tripDays, schedule]) => {
        if (controller.signal.aborted) return;

        const savedTrip = detail.trip;

        const trip: ScheduleTrip | null = savedTrip
          ? {
              ...savedTrip,
              permission: detail.permission,
              dates: tripDays.dates,
              schedule,
              startDate: tripDays.startDate,
              endDate: tripDays.endDate,
              updatedAt: tripDays.updatedAt,
            }
          : null;

        setResult({
          userId,
          tripId,
          retry,
          trip,
          error: trip ? "" : "여행이 없거나 조회 권한이 없습니다.",
        });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;

        setResult({
          userId,
          tripId,
          retry,
          trip: null,
          error:
            error instanceof Error
              ? error.message
              : "여행 정보를 불러오지 못했습니다.",
        });
      });

    return () => controller.abort();
  }, [userId, tripId, retry]);

  const current =
    result?.userId === userId &&
    result?.tripId === tripId &&
    result?.retry === retry &&
    (result.trip === null ||
      (result.trip.schedule != null &&
        Array.isArray(result.trip.schedule.places)))
      ? result
      : null;

  if (userId && tripId && current?.trip) {
    return (
      <ScheduleContent
        key={`${userId}:${tripId}`}
        selectedTrip={current.trip}
        placeModalSource={placeModalSource}
        loadParticipants={loadParticipants}
      />
    );
  }

  const isLoading = Boolean(userId && tripId && !current);

  const message = !userId
    ? "로그인 후 여행을 선택해주세요."
    : !tripId
      ? "내 여행에서 여행 카드를 선택해주세요."
      : current?.error || "여행이 없거나 조회 권한이 없습니다.";

  return (
    <S.Page>
      <S.SidebarArea>
        <MainSidebar />
      </S.SidebarArea>

      <S.MobileHeaderArea>
        <MobileHeader />
      </S.MobileHeaderArea>

      <S.MainContent>
        {isLoading ? (
          <Loader />
        ) : (
          <S.Container>
            <p role={current?.error ? "alert" : "status"}>{message}</p>

            {current?.error && (
              <S.SecondaryButton
                type="button"
                onClick={() => setRetry((value) => value + 1)}
              >
                다시 불러오기
              </S.SecondaryButton>
            )}

            <S.SecondaryButton type="button" onClick={() => navigate("/")}>
              내 여행으로 이동
            </S.SecondaryButton>
          </S.Container>
        )}
      </S.MainContent>

      <S.MobileNavArea>
        <MobileNav />
      </S.MobileNavArea>
    </S.Page>
  );
}

function ScheduleContent({
  selectedTrip,
  placeModalSource,
  loadParticipants,
}: {
  selectedTrip: ScheduleTrip;
  placeModalSource: PlaceModalSource;
  loadParticipants?: TripParticipantsSource;
}) {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const routerLocation = useLocation();

  const isHost = selectedTrip.permission === "owner";
  const canLeaveTrip =
    selectedTrip.permission === "editor" ||
    selectedTrip.permission === "viewer";
  const [leaveDialogOpen, setLeaveDialogOpen] = useState(false);
  const canEditTrip =
    selectedTrip.permission === "owner" || selectedTrip.permission === "editor";

  const handleTimetable = () =>
    navigate(`/trips/${selectedTrip.id}`, {
      state: routerLocation.state,
    });

  // The saved trip is authoritative. Empty means unset; do not silently route by car.
  const modalDefaultTransport = selectedTrip.transport?.trim() || "";
  const modalDefaultTransportLabel = modalDefaultTransport || "교통수단 미설정";

  const [tripName, setTripName] = useState(selectedTrip.name);
  const [draftTripName, setDraftTripName] = useState(selectedTrip.name);
  const [isEditingTripName, setIsEditingTripName] = useState(false);
  const [isSavingTripName, setIsSavingTripName] = useState(false);
  const [tripNameError, setTripNameError] = useState("");

  const tripNameSavingRef = useRef(false);
  const tripNameEditButtonRef = useRef<HTMLButtonElement>(null);

  const [isTripNameMenuOpen, setIsTripNameMenuOpen] = useState(false);
  const tripNameMenuRef = useRef<HTMLDivElement>(null);
  const [isTripNameMenuMounted, setIsTripNameMenuMounted] = useState(false);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleteDialogMounted, setIsDeleteDialogMounted] = useState(false);
  const [isDeletingTrip, setIsDeletingTrip] = useState(false);
  const [deleteTripError, setDeleteTripError] = useState("");
  const deletingTripRef = useRef(false);
  const deleteAliveRef = useRef(false);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);
  const deleteCancelRef = useRef<HTMLButtonElement>(null);
  const deleteTitleId = React.useId();
  const deleteDescriptionId = React.useId();
  const deleteErrorId = React.useId();

  useEffect(() => {
    deleteAliveRef.current = true;
    return () => {
      deleteAliveRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!isDeleteDialogMounted) return;

    const dialog = deleteDialogRef.current;
    if (!dialog) return;

    const tripNameEditButton = tripNameEditButtonRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    if (!dialog.open) dialog.showModal();

    deleteCancelRef.current?.focus({ preventScroll: true });

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;

      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      } else if (tripNameEditButton?.isConnected) {
        tripNameEditButton.focus({ preventScroll: true });
      }
    };
  }, [isDeleteDialogMounted]);

  useEffect(() => {
    if (isDeleteDialogOpen || !isDeleteDialogMounted) return;
    const timer = window.setTimeout(() => setIsDeleteDialogMounted(false), 320);
    return () => window.clearTimeout(timer);
  }, [isDeleteDialogOpen, isDeleteDialogMounted]);

  const openTripDeleteDialog = () => {
    if (selectedTrip.permission !== "owner" || deletingTripRef.current) return;
    setIsTripNameMenuOpen(false);
    setDeleteTripError("");
    setIsDeleteDialogMounted(true);
    setIsDeleteDialogOpen(true);
  };

  const closeTripDeleteDialog = () => {
    if (deletingTripRef.current) return;
    setIsDeleteDialogOpen(false);
  };

  const handleConfirmTripDelete = async () => {
    if (
      !isDeleteDialogOpen ||
      deletingTripRef.current ||
      selectedTrip.permission !== "owner"
    )
      return;
    deletingTripRef.current = true;
    setIsDeletingTrip(true);
    setDeleteTripError("");
    try {
      const tripId = String(selectedTrip.id);
      const response = await fetch("/api/trips/delete", {
        method: "POST",
        credentials: "include",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tripId }),
      });
      const value: unknown = await response.json().catch(() => null);
      const result =
        value && typeof value === "object"
          ? (value as Record<string, unknown>)
          : null;
      if (!response.ok) {
        throw new Error(
          typeof result?.message === "string"
            ? result.message
            : "여행을 삭제하지 못했습니다.",
        );
      }
      if (result?.tripId !== tripId || result.deleted !== true) {
        throw new Error(
          "삭제 결과를 확인하지 못했습니다. 내 여행 목록에서 확인해주세요.",
        );
      }
    } catch (reason: unknown) {
      deletingTripRef.current = false;
      if (deleteAliveRef.current) {
        setIsDeletingTrip(false);
        setDeleteTripError(
          reason instanceof Error
            ? reason.message
            : "여행을 삭제하지 못했습니다.",
        );
      }
      return;
    }
    if (deleteAliveRef.current) navigate("/", { replace: true });
  };

  useEffect(() => {
    if (!isTripNameMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !tripNameMenuRef.current?.contains(event.target)
      ) {
        setIsTripNameMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setIsTripNameMenuOpen(false);
      tripNameEditButtonRef.current?.focus();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isTripNameMenuOpen]);

  const startEditingTripName = () => {
    if (!isHost) return;
    setIsTripNameMenuOpen(false);
    setDraftTripName(tripName);
    setTripNameError("");
    setIsEditingTripName(true);
  };

  const finishEditingTripName = () => {
    setIsEditingTripName(false);
    setTripNameError("");

    requestAnimationFrame(() => {
      tripNameEditButtonRef.current?.focus();
    });
  };

  const cancelEditingTripName = () => {
    if (tripNameSavingRef.current) return;

    setDraftTripName(tripName);
    finishEditingTripName();
  };

  const handleSaveTripName = async () => {
    if (!isHost || tripNameSavingRef.current) return;

    const name = draftTripName.trim();

    if (!name) {
      setTripNameError("여행 이름을 입력해주세요.");
      return;
    }

    if (name.length > 50) {
      setTripNameError("여행 이름은 50자 이내로 입력해주세요.");
      return;
    }

    if (name === tripName) {
      finishEditingTripName();
      return;
    }

    tripNameSavingRef.current = true;
    setIsSavingTripName(true);
    setTripNameError("");

    try {
      const saved = await saveTripName(String(selectedTrip.id), name);

      setTripName(saved.name);
      setDraftTripName(saved.name);
      finishEditingTripName();
    } catch (error) {
      setTripNameError(
        error instanceof Error
          ? error.message
          : "여행 이름을 저장하지 못했습니다.",
      );
    } finally {
      tripNameSavingRef.current = false;
      setIsSavingTripName(false);
    }
  };
  const [days, setDays] = useState<Day[]>(() =>
    selectedTrip.dates.map((date, index) => createDay(date, index + 1)),
  );

  const [activeDayId, setActiveDayId] = useState(() => {
    const date = searchParams.get("date");
    const index = date ? selectedTrip.dates.indexOf(date) : -1;
    return index >= 0 ? index + 1 : 1;
  });
  const [showDateModal, setShowDateModal] = useState(false);
  const [showRegionModal, setShowRegionModal] = useState(false);
  const [showPeopleModal, setShowPeopleModal] = useState(false);
  const [tripPeople, setTripPeople] = useState(selectedTrip.people);
  const [membersRevision, setMembersRevision] = useState(0);
  const [memberData, setMemberData] = useState<TripMembersResult | null>(null);
  const [memberLoadError, setMemberLoadError] = useState("");
  const [memberSession, setMemberSession] = useState(0);
  const [memberRetry, setMemberRetry] = useState(0);
  const openMembersModal = () => {
    setMemberData(null);
    setMemberLoadError("");
    setMemberSession((n) => n + 1);
    setShowPeopleModal(true);
  };
  useEffect(() => {
    if (!showPeopleModal) return;
    const controller = new AbortController();
    void getTripMembers(String(selectedTrip.id), controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setMemberData(result);
          setTripPeople(result.editorLimit);
          setMemberLoadError("");
        }
      })
      .catch((reason: unknown) => {
        if (!controller.signal.aborted)
          setMemberLoadError(
            reason instanceof Error
              ? reason.message
              : "참여자를 불러오지 못했습니다.",
          );
      });
    return () => controller.abort();
  }, [showPeopleModal, selectedTrip.id, memberSession, memberRetry]);
  const handleMembersSaved = (editorLimit: number) => {
    setTripPeople(editorLimit);
    setMembersRevision((n) => n + 1);
  };
  const handleSaveMembers = async (changes: TripMemberChanges) => {
    if (!isHost) throw new Error("호스트만 멤버를 관리할 수 있습니다.");
    const tripId = String(selectedTrip.id);
    const result = await saveTripMembers(tripId, changes);
    if (result.tripId !== tripId || result.editorLimit !== changes.editorLimit)
      throw new Error("저장 결과를 확인해주세요.");
    handleMembersSaved(result.editorLimit);
    return true;
  };
  const handleLeaveTrip = async () => {
    if (!canLeaveTrip) throw new Error("참여한 여행에서만 나갈 수 있습니다.");
    const tripId = String(selectedTrip.id);
    const result = await leaveTrip(tripId);
    if (result.tripId !== tripId || !result.left)
      throw new Error("탈퇴 결과를 확인해주세요.");
    setShowPeopleModal(false);
    navigate("/", { replace: true });
    return true;
  };
  const resolveMemberAvatar = (value: string | null | undefined) => {
    if (value?.startsWith("default:"))
      return DEFAULT_PROFILE_IMAGES[value.slice(8).toUpperCase()];
    return value || undefined;
  };
  const [selectedRegion, setSelectedRegion] =
    useState<React.ComponentProps<typeof RegionSelectModal>["value"]>(null);
  const tripRegion = selectedRegion?.name ?? selectedTrip.region;
  const regionName = tripRegion.trim();
  const regionPoint = selectedRegion as typeof selectedRegion & {
    latitude?: number;
    longitude?: number;
  };
  const regionPhoto = useTourPhoto(
    regionName
      ? {
          name: regionName,
          kind: "region",
          lat: regionPoint?.latitude,
          lng: regionPoint?.longitude,
        }
      : null,
  );
  // 여행 카드와 동일한 지역명·제1유형 전용 요청을 사용합니다.
  // Day 탭의 지역 대체 사진은 기존 조회 조건을 유지합니다.
  const {
    candidates: coverPhotoCandidates,
    creditFor: coverPhotoCredit,
    licenseFor: coverPhotoLicense,
    onError: onCoverPhotoError,
  } = useTourPhoto(
    regionName
      ? {
          name: regionName,
          kind: "region",
          requiredLicense: "Type1",
          fallback: defaultTripImage,
        }
      : null,
  );
  const tripRegionSavingRef = useRef(false);

  const handleSaveTripRegion = async (
    region: NonNullable<
      React.ComponentProps<typeof RegionSelectModal>["value"]
    >,
  ): Promise<void> => {
    if (!isHost || tripRegionSavingRef.current) return;

    const nextRegion = region.name.trim();

    if (nextRegion === tripRegion) return;

    tripRegionSavingRef.current = true;

    try {
      const tripId = String(selectedTrip.id);

      const response = await fetch("/api/trips/share", {
        method: "POST",
        credentials: "include",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "update",
          tripId,
          region: nextRegion,
        }),
      });

      const data: unknown = await response.json().catch(() => null);
      const result =
        data !== null && typeof data === "object"
          ? (data as Record<string, unknown>)
          : null;

      if (!response.ok) {
        throw new Error(
          typeof result?.message === "string"
            ? result.message
            : "여행 지역을 저장하지 못했습니다.",
        );
      }

      if (
        result?.tripId !== tripId ||
        result.region !== nextRegion ||
        typeof result.updatedAt !== "string"
      ) {
        throw new Error(
          "저장 결과를 확인하지 못했습니다. 새로고침 후 확인해주세요.",
        );
      }

      // 서버 저장에 성공한 뒤 화면에 반영합니다.
      setSelectedRegion({
        ...region,
        name: nextRegion,
      });
    } catch (error: unknown) {
      window.alert(
        error instanceof Error
          ? error.message
          : "여행 지역을 저장하지 못했습니다.",
      );

      setShowRegionModal(true);
    } finally {
      tripRegionSavingRef.current = false;
    }
  };
  const tripDateText = (() => {
    const first = days[0];
    const last = days[days.length - 1];

    if (!first || !last) return "";

    const calendarDays =
      Math.round(
        (Date.parse(`${last.isoDate}T00:00:00Z`) -
          Date.parse(`${first.isoDate}T00:00:00Z`)) /
          86400000,
      ) + 1;

    const duration =
      days.length === calendarDays
        ? calendarDays === 1
          ? "당일 여행"
          : `${calendarDays - 1}박 ${calendarDays}일`
        : `선택한 일정 ${days.length}일`;

    return (
      `${first.isoDate.replaceAll("-", ".")} - ` +
      `${last.isoDate.replaceAll("-", ".")} · ${duration}`
    );
  })();
  // 통계 화면에서 돌아오면 예산 탭을 다시 엽니다.
  const [activeTab, setActiveTab] = useState<Tab>(() =>
    searchParams.get("tab") === "budget" ? "budget" : "schedule",
  );

  const usesDynamicBottomSpace =
    activeTab === "budget" || activeTab === "checklist";
  const bottomSpaceRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [mobileNav, setMobileNav] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!usesDynamicBottomSpace) return;

    const bottomSpace = bottomSpaceRef.current;
    if (!bottomSpace || !mobileNav) return;

    const mobile = window.matchMedia("(max-width: 767px)");
    const viewport = window.visualViewport;
    let frame = 0;
    let hasClearance = false;

    const update = () => {
      frame = 0;
      const clearance =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--mobile-footer-height",
          ),
        ) || 0;
      if (
        !mobile.matches ||
        !mobileNav.getClientRects().length ||
        clearance <= 0
      ) {
        hasClearance = false;
        bottomSpace.removeAttribute("data-expanded");
        return;
      }

      const viewportBottom = viewport
        ? viewport.offsetTop + viewport.height
        : window.innerHeight;
      const navElement =
        mobileNav.querySelector("nav") ?? mobileNav.firstElementChild;
      const navBounds = navElement?.getBoundingClientRect();
      const wrapperBounds = mobileNav.getBoundingClientRect();
      const navTop =
        navBounds && navBounds.height > 0
          ? navBounds.top
          : wrapperBounds.height > 0
            ? wrapperBounds.top
            : viewportBottom - clearance;
      const contentBottom = bottomSpace.getBoundingClientRect().top;

      let scrollOffset = window.scrollY;
      for (
        let ancestor = bottomSpace.parentElement;
        ancestor;
        ancestor = ancestor.parentElement
      ) {
        if (ancestor !== document.scrollingElement) {
          scrollOffset += ancestor.scrollTop;
        }
      }

      // The spacer's top stays at the content end even when its height changes.
      const canOverlapNav = contentBottom + scrollOffset > navTop;
      const isNearEnd =
        contentBottom <= viewportBottom + (hasClearance ? 64 : 16);
      hasClearance = clearance > 0 && canOverlapNav && isNearEnd;
      bottomSpace.toggleAttribute("data-expanded", hasClearance);
    };

    const queueUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(queueUpdate);
    if (bottomSpace.parentElement) observer.observe(bottomSpace.parentElement);
    observer.observe(mobileNav);
    if (mobileNav.firstElementChild)
      observer.observe(mobileNav.firstElementChild);

    window.addEventListener("scroll", queueUpdate, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", queueUpdate);
    viewport?.addEventListener("resize", queueUpdate);
    viewport?.addEventListener("scroll", queueUpdate);
    queueUpdate();

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueUpdate, true);
      window.removeEventListener("resize", queueUpdate);
      viewport?.removeEventListener("resize", queueUpdate);
      viewport?.removeEventListener("scroll", queueUpdate);
      bottomSpace.removeAttribute("data-expanded");
    };
  }, [activeTab, mobileNav, usesDynamicBottomSpace]);

  const defaultStartTime = normalizeDayStartTime(selectedTrip.startTime) ?? "";
  const [stopsByDay, setStopsByDay] = useState<Record<number, Stop[]>>(() =>
    createStoredStopsByDay(
      selectedTrip.schedule,
      selectedTrip.dates,
      defaultStartTime,
    ),
  );

  // 지역 대표 사진을 우선 사용하고, 없거나 로딩에 실패하면
  // 기존 서버 대표 이미지와 일정 장소 사진으로 대체합니다.
  const tripPhotoCandidates = regionPhoto.candidates;

  const savedStopsRef = useRef(stopsByDay);
  const savedDaysRef = useRef(days);
  const scheduleVersionRef = useRef(selectedTrip.schedule.version);
  const scheduleSaveLock = useRef(false);
  const [scheduleSaving, setScheduleSaving] = useState(false);
  const [scheduleError, setScheduleError] = useState("");
  const [editModeRequested, setIsEditMode] = useState(false);
  const isEditMode = canEditTrip && editModeRequested;
  const isMobileViewport = React.useSyncExternalStore(
    subscribeScheduleMobileViewport,
    getScheduleMobileViewport,
    () => false,
  );
  const mobileEditMode = isMobileViewport && isEditMode;
  const [mobileMoveOpen, setMobileMoveOpen] = useState(false);
  const [savedScheduleSignature, setSavedScheduleSignature] = useState(() =>
    scheduleEditSignature(days, stopsByDay),
  );
  const hasScheduleChanges =
    isEditMode &&
    scheduleEditSignature(days, stopsByDay) !== savedScheduleSignature;

  const [expandedStopId, setExpandedStopId] = useState<number | null>(null);
  const [selectedStopIds, setSelectedStopIds] = useState<number[]>([]);
  const [stopDeleteIds, setStopDeleteIds] = useState<number[] | null>(null);
  const [isStopDeleteOpen, setIsStopDeleteOpen] = useState(false);
  const [editMapFitVersion, setEditMapFitVersion] = useState(0);
  const editAllSnapshotRef = useRef<Record<number, Stop[]> | null>(null);
  const toggleStopSelection = (id: number) => {
    if (mobileEditMode) {
      setExpandedStopId(null);
      setMobileMoveOpen(false);
    }
    setSelectedStopIds((previous) =>
      previous.includes(id)
        ? previous.filter((value) => value !== id)
        : [...previous, id],
    );
  };
  const [, setMenuId] = useState<number | null>(null);
  const editSnapshotRef = useRef<Stop[] | null>(null);

  const [showSaveStatus, setShowSaveStatus] = useState(false);

  useEffect(() => {
    if (!showSaveStatus) return;

    const timer = window.setTimeout(() => {
      setShowSaveStatus(false);
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [showSaveStatus]);

  const [draggingId, setDraggingId] = useState<number | null>(null);
  const [dragOverId, setDragOverId] = useState<number | null>(null);

  const [dragOverEdge, setDragOverEdge] = useState<"before" | "after">(
    "before",
  );
  const draggingIdRef = useRef<number | null>(null);
  const [dragRowStep, setDragRowStep] = useState(0);
  const touchPreviewRef = useRef<HTMLElement | null>(null);
  const previewOriginRef = useRef({ x: 0, y: 0 });
  useEffect(
    () => () => {
      touchPreviewRef.current?.remove();
    },
    [],
  );
  const prepareDragVisual = (handle: HTMLElement) => {
    const row = handle.closest<HTMLElement>("[data-stop-row]");
    if (!row) return;
    const gap = parseFloat(getComputedStyle(row.parentElement!).rowGap) || 0;
    setDragRowStep(row.getBoundingClientRect().height + gap);
    setExpandedStopId(null);
  };
  const moveTouchPreview = (x: number, y: number) => {
    const preview = touchPreviewRef.current;
    const drag = touchDragRef.current;
    if (preview && drag)
      preview.style.transform = `translate3d(${previewOriginRef.current.x + x - drag.startX}px, ${previewOriginRef.current.y + y - drag.startY - 5}px, 0) scale(1.025)`;
  };
  const touchDragRef = useRef<{
    pointerId: number;
    sourceId: number;
    startX: number;
    startY: number;
    list: HTMLElement;
    targetId: number | null;
    edge: "before" | "after";
    active: boolean;
  } | null>(null);

  const [isPlaceModalOpen, setIsPlaceModalOpen] = useState(false);
  const [placeModalDay, setPlaceModalDay] = useState<Day | null>(null);
  const openPlaceModal = () => {
    if (!canEditTrip) return;
    setPlaceModalDay(activeDay);
    setIsPlaceModalOpen(true);
  };
  const [editingStop, setEditingStop] = useState<Stop | null>(null);

  const [requestedFilter, setActiveFilter] = useState<Filter>("전체");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const [showRoute, setShowRoute] = useState(true);
  const routeMode = resolveScheduleTransport(null, modalDefaultTransport).mode;
  const [locatedResult, setLocatedResult] = useState<{
    source: Stop[] | null;
    points: Record<number, { lat: number; lng: number }>;
  }>({ source: null, points: {} });
  const [mapZoom, setMapZoom] = useState(1);
  const [showShareModal, setShowShareModal] = useState(false);

  const activeDay =
    days.find((day) => day.id === activeDayId) ??
    days[0] ??
    createDay(selectedTrip.startDate, 1);

  const rawStops = React.useMemo(
    () => stopsByDay[activeDayId] ?? [],
    [stopsByDay, activeDayId],
  );

  // 좌표 조회 여부와 무관하게 현재 일자의 등록 장소 카테고리만 노출합니다.
  const availableMapFilters = React.useMemo(() => {
    const categories = new Set<Filter>(rawStops.map((stop) => stop.category));
    return FILTERS.filter(({ key }) => key === "전체" || categories.has(key));
  }, [rawStops]);
  const activeFilter = availableMapFilters.some(
    ({ key }) => key === requestedFilter,
  )
    ? requestedFilter
    : "전체";
  // 날짜 전환 또는 장소 삭제/수정으로 선택 항목이 사라지면 전체로 확정합니다.
  // 렌더에서 조건부로 동기화해 잘못된 필터가 한 프레임 노출되지 않게 합니다.
  if (activeFilter !== requestedFilter) setActiveFilter(activeFilter);

  // 저장된 좌표가 없는 장소도 경로 조회에 사용할 수 있도록 화면에서만 보완합니다.
  useEffect(() => {
    let cancelled = false;
    if (
      !rawStops.some(
        (stop) => !Number.isFinite(stop.lat) || !Number.isFinite(stop.lng),
      )
    ) {
      return () => {
        cancelled = true;
      };
    }
    void loadKakaoMaps()
      .then(async (maps) => {
        const places = new maps.services.Places();
        const found = await Promise.all(
          rawStops.map((stop) =>
            resolveKakaoPlace(maps, places, {
              id: stop.id,
              title: stop.title,
              address: stop.address,
              latitude: stop.lat,
              longitude: stop.lng,
            }),
          ),
        );
        if (cancelled) return;
        const locations: Record<number, { lat: number; lng: number }> = {};
        found.forEach((point, index) => {
          if (point)
            locations[rawStops[index].id] = {
              lat: point.latitude,
              lng: point.longitude,
            };
        });
        setLocatedResult({ source: rawStops, points: locations });
      })
      .catch(() => {
        /* 위치 조회 실패 구간은 미조회 상태로 둡니다. */
      });
    return () => {
      cancelled = true;
    };
  }, [rawStops]);

  const routeInputStops = React.useMemo(() => {
    const locatedStops =
      locatedResult.source === rawStops ? locatedResult.points : {};
    return rawStops.map((stop) => ({
      ...stop,
      lat: Number.isFinite(stop.lat) ? stop.lat : locatedStops[stop.id]?.lat,
      lng: Number.isFinite(stop.lng) ? stop.lng : locatedStops[stop.id]?.lng,
    }));
  }, [rawStops, locatedResult]);

  const { legs: routeLegs, routes: rawRoutePaths } = useScheduleRoutes(
    routeInputStops,
    modalDefaultTransport,
    `${selectedTrip.id}:${activeDay.isoDate}`,
  );

  const stops = React.useMemo(
    () =>
      calculateStopTimes(
        rawStops,
        routeLegs.map((leg) =>
          leg.status === "ready" ? leg.route?.durationSeconds : undefined,
        ),
      ),
    [rawStops, routeLegs],
  );
  const routeStops = React.useMemo(
    () =>
      routeInputStops.map((stop, index) => ({
        ...stop,
        time: stops[index].time,
      })),
    [routeInputStops, stops],
  );
  const routePaths = React.useMemo(
    () =>
      rawRoutePaths.map((route, index) => ({
        ...route,
        fromTime: stops[index]?.time,
        toTime: stops[index + 1]?.time,
      })),
    [rawRoutePaths, stops],
  );

  const selectedStopCount = stops.filter((stop) =>
    selectedStopIds.includes(stop.id),
  ).length;
  const allStopsSelected =
    stops.length > 0 && selectedStopCount === stops.length;
  const someStopsSelected = selectedStopCount > 0 && !allStopsSelected;
  const handleSelectAllStops = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!canEditTrip || !isEditMode) return;
    if (mobileEditMode) {
      setExpandedStopId(null);
      setMobileMoveOpen(false);
    }
    setSelectedStopIds(
      event.currentTarget.checked ? stops.map((stop) => stop.id) : [],
    );
  };
  const showMapPanel = activeTab === "map" || stops.length > 0;

  const kakaoMapStops = React.useMemo(
    () =>
      routeStops.map((stop) => ({
        ...stop,
        latitude: stop.lat,
        longitude: stop.lng,
      })),
    [routeStops],
  );

  const updateStops = (updater: (previous: Stop[]) => Stop[]) => {
    if (!canEditTrip || scheduleSaveLock.current) return;
    setStopsByDay((previous) => {
      const current = previous[activeDayId] ?? [];
      const calculated = calculateStopTimes(
        current,
        routeLegs.map((leg) =>
          leg.status === "ready" ? leg.route?.durationSeconds : undefined,
        ),
      );
      // Keep valid computed times when a later stop becomes the first stop.
      const timed = calculated.map((stop, index) =>
        stop.time === "—" ? current[index] : stop,
      );
      return { ...previous, [activeDayId]: updater(timed) };
    });

    setShowSaveStatus(false);
  };

  const getDragPreviewOffset = (index: number) => {
    if (draggingId === null || dragOverId === null) return 0;
    const sourceIndex = stops.findIndex((stop) => stop.id === draggingId);
    const targetIndex = stops.findIndex((stop) => stop.id === dragOverId);
    if (sourceIndex < 0 || targetIndex < 0) return 0;
    const insertion = targetIndex + (dragOverEdge === "after" ? 1 : 0);
    const destination = insertion - (sourceIndex < insertion ? 1 : 0);
    if (index > sourceIndex && index <= destination) return -dragRowStep;
    if (index < sourceIndex && index >= destination) return dragRowStep;
    return 0;
  };

  const resetDrag = () => {
    touchPreviewRef.current?.remove();
    touchPreviewRef.current = null;
    touchDragRef.current = null;
    draggingIdRef.current = null;
    setDraggingId(null);
    setDragOverId(null);
  };

  const handleCancelEdit = () => {
    if (scheduleSaveLock.current) return;
    setMobileMoveOpen(false);
    setEditingStop(null);
    setIsPlaceModalOpen(false);
    setIsStopDeleteOpen(false);
    setStopDeleteIds(null);
    setScheduleError("");
    setExpandedStopId(null);
    setSelectedStopIds([]);

    setStopsByDay(savedStopsRef.current);
    setDays(savedDaysRef.current);
    setActiveDayId((current) =>
      savedDaysRef.current.some((day) => day.id === current)
        ? current
        : savedDaysRef.current[0]!.id,
    );
    editAllSnapshotRef.current = null;

    editSnapshotRef.current = null;
    setIsEditMode(false);
    setMenuId(null);
    setShowSaveStatus(false);
    resetDrag();
  };

  const toggleEditMode = () => {
    if (!canEditTrip) return;
    setMobileMoveOpen(false);
    setExpandedStopId(null);
    setSelectedStopIds([]);

    if (!isEditMode) {
      editAllSnapshotRef.current = stopsByDay;
      editSnapshotRef.current = stops.map((stop) => ({
        ...stop,
      }));
      setIsEditMode(true);
    } else {
      handleCancelEdit();
    }

    setShowSaveStatus(false);
    setMenuId(null);
    resetDrag();
  };

  const handleSave = async () => {
    if (!canEditTrip || !isEditMode || scheduleSaveLock.current) return;
    setMobileMoveOpen(false);
    scheduleSaveLock.current = true;
    setScheduleSaving(true);
    setScheduleError("");
    try {
      const calculatedDays: Record<number, Stop[]> = {};
      for (const day of days) {
        calculatedDays[day.id] = await resolveDayStopTimes(
          stopsByDay[day.id] ?? [],
          modalDefaultTransport,
        );
      }
      const payload = days.flatMap((day) =>
        calculatedDays[day.id].map((stop) => ({ ...stop, date: day.isoDate })),
      );
      const saved = await replaceTripPlaces(
        String(selectedTrip.id),
        scheduleVersionRef.current,
        payload,
        days.map((day) => day.isoDate),
        savedDaysRef.current.map((day) => day.isoDate),
      );
      scheduleVersionRef.current = saved.version;
      const persisted = createStoredStopsByDay(
        saved,
        days.map((day) => day.isoDate),
        defaultStartTime,
      );
      savedStopsRef.current = persisted;
      savedDaysRef.current = days;
      setSavedScheduleSignature(scheduleEditSignature(days, persisted));
      setStopsByDay(persisted);
      window.dispatchEvent(new Event("routy:schedule-saved"));

      setExpandedStopId(null);
      setSelectedStopIds([]);

      editAllSnapshotRef.current = null;
      setIsEditMode(false);
      setMenuId(null);
      resetDrag();
      editSnapshotRef.current = null;
      setShowSaveStatus(true);
    } catch (error) {
      setScheduleError(
        error instanceof Error ? error.message : "일정을 저장하지 못했습니다.",
      );
    } finally {
      scheduleSaveLock.current = false;
      setScheduleSaving(false);
    }
  };

  // 마우스·터치·펜 모두 포인터 캡처와 불투명한 카드 오버레이를 사용합니다.
  const handleTouchPointerDown = (
    event: React.PointerEvent<HTMLButtonElement>,
    id: number,
  ) => {
    if (!event.isPrimary || event.button !== 0 || !isEditMode) return;
    const list = event.currentTarget.closest("[data-stop-row]")?.parentElement;
    if (!list) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    touchDragRef.current = {
      pointerId: event.pointerId,
      sourceId: id,
      startX: event.clientX,
      startY: event.clientY,
      list,
      targetId: null,
      edge: "before",
      active: false,
    };
  };

  const handleTouchPointerMove = (
    event: React.PointerEvent<HTMLButtonElement>,
  ) => {
    const drag = touchDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (!drag.active) {
      if (
        Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 6
      )
        return;
      drag.active = true;
      prepareDragVisual(event.currentTarget);
      const card = event.currentTarget
        .closest("[data-stop-row]")
        ?.querySelector<HTMLElement>("[data-stop-card]");
      if (card) {
        const preview = card.cloneNode(true) as HTMLElement;
        preview.querySelectorAll("[id]").forEach((node) => {
          node.removeAttribute("id");
        });
        preview.removeAttribute("id");
        preview
          .querySelectorAll("button, input, [role='region']")
          .forEach((node) => {
            node.remove();
          });
        const rect = card.getBoundingClientRect();
        previewOriginRef.current = { x: rect.left, y: rect.top };
        Object.assign(preview.style, {
          position: "fixed",
          top: "0",
          left: "0",
          width: `${Math.min(rect.width, window.innerWidth - 40)}px`,
          boxSizing: "border-box",
          margin: "0",
          pointerEvents: "none",
          zIndex: "10000",
          opacity: "1",
          backgroundColor: "#FFFFFF",
          filter: "none",
          transformOrigin: "center",
          willChange: "transform",
          transition: "none",
          boxShadow:
            "0 18px 42px rgba(13,62,65,.28), 0 4px 12px rgba(13,62,65,.14)",
          borderColor: "#00858A",
          borderRadius: "10px",
        });
        preview.setAttribute("aria-hidden", "true");
        document.body.appendChild(preview);
        touchPreviewRef.current = preview;
      }
      draggingIdRef.current = drag.sourceId;
      setDraggingId(drag.sourceId);
      setMenuId(null);
    }
    event.preventDefault();
    moveTouchPreview(event.clientX, event.clientY);
    const rows = Array.from(
      drag.list.querySelectorAll<HTMLElement>("[data-stop-id]"),
    );
    const listRect = drag.list.getBoundingClientRect();
    const withinX =
      event.clientX >= listRect.left - 32 &&
      event.clientX <= listRect.right + 32;
    const row = withinX
      ? rows.find((item) => {
          const top = listRect.top + item.offsetTop - drag.list.scrollTop;
          return (
            event.clientY >= top - 6 &&
            event.clientY <= top + item.offsetHeight + 6
          );
        })
      : undefined;
    drag.targetId = row ? Number(row.dataset.stopId) : null;
    if (row) {
      const top = listRect.top + row.offsetTop - drag.list.scrollTop;
      drag.edge =
        event.clientY < top + row.offsetHeight / 2 ? "before" : "after";
    }
    setDragOverId(drag.targetId === drag.sourceId ? null : drag.targetId);
    setDragOverEdge(drag.edge);
  };

  const handleTouchPointerUp = (
    event: React.PointerEvent<HTMLButtonElement>,
  ) => {
    const drag = touchDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const { sourceId, targetId, edge, active } = drag;
    if (active && targetId !== null && sourceId !== targetId && isEditMode) {
      updateStops((previous) => {
        const fromIndex = previous.findIndex((item) => item.id === sourceId);
        const toIndex = previous.findIndex((item) => item.id === targetId);
        if (fromIndex < 0 || toIndex < 0) return previous;
        const insertionIndex = toIndex + (edge === "after" ? 1 : 0);
        const destinationIndex =
          insertionIndex - (fromIndex < insertionIndex ? 1 : 0);
        return destinationIndex === fromIndex
          ? previous
          : moveStop(previous, fromIndex, destinationIndex);
      });
    }
    resetDrag();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleDragStart = (
    event: React.DragEvent<HTMLButtonElement>,
    id: number,
  ) => {
    if (!isEditMode) {
      event.preventDefault();
      return;
    }

    const handle = event.currentTarget;
    prepareDragVisual(handle);
    const row = handle.closest("[data-stop-row]");
    const card = row?.querySelector("[data-stop-card]") as HTMLElement | null;

    draggingIdRef.current = id;
    setDraggingId(id);
    setDragOverId(null);
    setMenuId(null);

    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(id));

    if (card) {
      const rect = card.getBoundingClientRect();
      const offsetX = Math.min(rect.width / 2, 80);
      const offsetY = rect.height / 2;

      event.dataTransfer.setDragImage(card, offsetX, offsetY);
    }
  };

  const handleDragOver = (
    event: React.DragEvent<HTMLDivElement>,
    id: number,
  ) => {
    if (!isEditMode || draggingIdRef.current === null) {
      return;
    }

    event.preventDefault();
    event.dataTransfer.dropEffect = "move";

    const rect = event.currentTarget.getBoundingClientRect();
    setDragOverEdge(
      event.clientY <
        rect.top -
          Number(event.currentTarget.dataset.previewOffset || 0) +
          rect.height / 2
        ? "before"
        : "after",
    );
    setDragOverId(draggingIdRef.current === id ? null : id);
  };

  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>,
    targetId: number,
  ) => {
    event.preventDefault();

    const sourceId = draggingIdRef.current;

    if (sourceId === null || sourceId === targetId) {
      resetDrag();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const edge =
      event.clientY <
      rect.top -
        Number(event.currentTarget.dataset.previewOffset || 0) +
        rect.height / 2
        ? "before"
        : "after";

    updateStops((previous) => {
      const fromIndex = previous.findIndex((item) => item.id === sourceId);
      const toIndex = previous.findIndex((item) => item.id === targetId);

      if (fromIndex < 0 || toIndex < 0) {
        return previous;
      }

      const insertionIndex = toIndex + (edge === "after" ? 1 : 0);
      const destinationIndex =
        insertionIndex - (fromIndex < insertionIndex ? 1 : 0);
      if (destinationIndex === fromIndex) return previous;
      return moveStop(previous, fromIndex, destinationIndex);
    });

    resetDrag();
  };

  const hasStopTitle = (stop: Stop | null): stop is Stop => {
    if (stop?.title.trim()) return true;

    alert("장소 이름을 입력해주세요.");
    return false;
  };

  const saveEditedStop = () => {
    if (!hasStopTitle(editingStop)) return;

    const updated = editingStop;

    updateStops((previous) =>
      previous.map((item) => (item.id === updated.id ? updated : item)),
    );

    setEditingStop(null);
    setMenuId(null);
  };

  const deleteSelectedStops = () => {
    if (!canEditTrip || selectedStopIds.length === 0) return;
    setStopDeleteIds([...selectedStopIds]);
    setIsStopDeleteOpen(true);
  };
  const confirmSelectedStopDelete = () => {
    if (!canEditTrip || !stopDeleteIds) return;
    updateStops((previous) =>
      withDayStartTime(
        previous.filter((stop) => !stopDeleteIds.includes(stop.id)),
        previous[0]?.time ?? defaultStartTime,
      ),
    );
    setSelectedStopIds((previous) =>
      previous.filter((id) => !stopDeleteIds.includes(id)),
    );
    setIsStopDeleteOpen(false);
  };

  const moveSelectedStops = (targetDayId: number) => {
    if (
      !canEditTrip ||
      targetDayId === activeDayId ||
      selectedStopIds.length === 0
    )
      return;
    if (scheduleSaveLock.current) return;
    const selectedIds = new Set(selectedStopIds);
    setStopsByDay((previous) => {
      const current = previous[activeDayId] ?? [];
      const calculated = calculateStopTimes(
        current,
        routeLegs.map((leg) =>
          leg.status === "ready" ? leg.route?.durationSeconds : undefined,
        ),
      );
      const source = calculated.map((stop, index) =>
        stop.time === "—" ? current[index] : stop,
      );
      const moved = source.filter((stop) => selectedIds.has(stop.id));
      const target = previous[targetDayId] ?? [];
      const usedIds = new Set(target.map((stop) => stop.id));
      let nextId =
        Math.max(
          0,
          ...Object.values(previous)
            .flat()
            .map((stop) => stop.id),
        ) + 1;
      const appended = moved.map((stop) => {
        const id = usedIds.has(stop.id) ? nextId++ : stop.id;
        usedIds.add(id);
        return { ...stop, id };
      });
      return {
        ...previous,
        [activeDayId]: withDayStartTime(
          source.filter((stop) => !selectedIds.has(stop.id)),
          source[0]?.time ?? defaultStartTime,
        ),
        [targetDayId]: withDayStartTime(
          [...target, ...appended],
          target[0]?.time ?? defaultStartTime,
        ),
      };
    });
    setExpandedStopId(null);
    setSelectedStopIds([]);

    setShowSaveStatus(false);
    resetDrag();
  };

  const handleAddPlaces = async (places: ScheduledPlace[]) => {
    if (!canEditTrip) throw new Error("일정을 추가할 권한이 없습니다.");
    if (scheduleSaveLock.current)
      throw new Error("저장 중입니다. 잠시 후 다시 시도해주세요.");
    const targetDay = days.find(
      (day) => day.isoDate === placeModalDay?.isoDate,
    );
    if (!targetDay)
      throw new Error("추가할 날짜가 변경되었습니다. 다시 열어 주세요.");
    const added: Stop[] = places.map((place, index) => {
      // MY: recover Kakao metadata if PlaceAddModal omits coordinates/images.
      // DEV: keep persisted append and version/conflict detection below unchanged.
      const kakaoPlace = getKnownModalPlace(String(place.id));
      const placeWithCoords = place as ScheduledPlace & {
        lat?: number;
        lng?: number;
      };
      return {
        id: Date.now() + index,
        placeId: place.id,
        title: place.name,
        time: "—",
        description: kakaoPlace?.description ?? "",
        address: place.address || kakaoPlace?.address || "",
        category: Object.prototype.hasOwnProperty.call(
          CATEGORY_ICONS,
          place.category,
        )
          ? (place.category as Category)
          : "관광지",
        image: defaultTripImage,
        x: 50,
        y: 50,
        stayDurationMinutes: place.stayDurationMinutes ?? 60,
        transport: place.transport?.trim() || undefined,
        lat:
          typeof placeWithCoords.lat === "number"
            ? placeWithCoords.lat
            : kakaoPlace?.lat,
        lng:
          typeof placeWithCoords.lng === "number"
            ? placeWithCoords.lng
            : kakaoPlace?.lng,
      };
    });
    // Keep additions in this page's draft until the header Save succeeds.
    if (!places.length) return;
    if (!isEditMode) {
      editAllSnapshotRef.current = savedStopsRef.current;
      setIsEditMode(true);
    }
    setStopsByDay((previous) => {
      const current = previous[targetDay.id] ?? [];
      return {
        ...previous,
        [targetDay.id]: withDayStartTime(
          [...current, ...added],
          current[0]?.time ?? defaultStartTime,
        ),
      };
    });
    setShowSaveStatus(false);
    setIsPlaceModalOpen(false);
  };

  const handleApplyDates = async (dates: string[]) => {
    if (!isHost) return;
    const nextDates = normalizeTripDates(dates);

    if (!nextDates.length) {
      throw new Error("여행 날짜는 최소 1개 이상이어야 합니다.");
    }

    const nextDateSet = new Set(nextDates);

    const removedCount = days
      .filter((day) => !nextDateSet.has(day.isoDate))
      .reduce((count, day) => count + (stopsByDay[day.id]?.length ?? 0), 0);

    if (
      removedCount > 0 &&
      !window.confirm(
        `삭제할 날짜에 일정 ${removedCount}개가 있습니다. 해당 날짜와 일정을 삭제할까요?`,
      )
    ) {
      return false;
    }

    if (scheduleSaveLock.current)
      throw new Error("저장 중입니다. 잠시 후 다시 시도해주세요.");
    const saved = { dates: nextDates };
    const activeDate = days.find((day) => day.id === activeDayId)?.isoDate;

    const nextDays = reindexTripDays(days, saved.dates, createDay);

    // Day 번호가 변경되어도 기존 일정은 원래 날짜에 유지
    const nextStops = remapStopsByDate<Stop>(days, nextDays, stopsByDay);

    setDays(nextDays);
    setStopsByDay(nextStops);

    setActiveDayId(
      nextDays.find((day) => day.isoDate === activeDate)?.id ?? nextDays[0]!.id,
    );

    setIsEditMode(true);
    setMenuId(null);
    setIsPlaceModalOpen(false);
    setEditingStop(null);
    setShowSaveStatus(false);

    editSnapshotRef.current = null;
    resetDrag();

    return true;
  };
  return (
    <S.Page
      data-schedule-scroll
      inert={scheduleSaving}
      aria-busy={scheduleSaving}
    >
      <Global
        styles={{
          '[role="menu"][aria-label="이동"], [role="menu"][aria-label="이동"] > button':
            { fontSize: "16px" },
          // 제3유형 일정 카드만 사진 + 출처가 원래 행 높이보다 클 경우 확장합니다.
          // 나머지 라이선스·모바일 카드 배치에는 이 규칙을 적용하지 않습니다.
          "@media (min-width: 768px)": {
            '[data-stop-row][data-stop-type3="true"]': {
              "--stop-type3-photo-width": "108px",
              "--stop-type3-row-height":
                "max(104px, calc(var(--stop-type3-photo-width) / var(--stop-type3-photo-ratio) + 20px))",
              "--stop-type3-extra":
                "calc(var(--stop-type3-row-height) - 104px)",
            },
            '[data-stop-card][data-stop-type3="true"][data-edit-mode="false"]':
              {
                gridTemplateRows: "var(--stop-type3-row-height)",
                "& > button": {
                  height: "calc(var(--stop-type3-row-height) + 20px)",
                },
              },
            '[data-stop-row][data-stop-type3="true"][data-edit-mode="false"] > div:nth-of-type(2)':
              {
                paddingTop: "calc(49px + var(--stop-type3-extra) / 2)",
                "&::before": {
                  height: "calc(62px + var(--stop-type3-extra) / 2)",
                },
                "&::after": { top: "calc(62px + var(--stop-type3-extra) / 2)" },
              },
          },
          "@media (min-width: 768px) and (max-width: 1199px)": {
            '[data-stop-row][data-stop-type3="true"]': {
              "--stop-type3-photo-width": "96px",
            },
            '[data-stop-row][data-stop-type3="true"][data-edit-mode="false"] > div:nth-of-type(2)':
              {
                paddingTop: "calc(49.5px + var(--stop-type3-extra) / 2)",
              },
          },
        }}
      />
      <S.SidebarArea>
        <MainSidebar />
      </S.SidebarArea>

      <S.MobileHeaderArea>
        <MobileHeader />
      </S.MobileHeaderArea>

      <S.ScheduleScrollArea ref={scrollRef} role="main">
        {scheduleError && (
          <div
            role="alert"
            style={{
              color: "#B42318",
              padding: "12px",
              overflowWrap: "anywhere",
            }}
          >
            {scheduleError}
          </div>
        )}
        <S.Container
          data-checklist={activeTab === "checklist"}
          data-dynamic-bottom-space={usesDynamicBottomSpace}
        >
          <S.Header>
            <S.BreadcrumbWrapper>
              <Breadcrumb />
            </S.BreadcrumbWrapper>

            {showSaveStatus && (
              <S.SaveStatus>
                <Cloud size={17} />
                현재 화면에 변경사항이 적용됨
              </S.SaveStatus>
            )}

            <S.TripInfo>
              <TripPhoto
                key={JSON.stringify([regionName, coverPhotoCandidates])}
                kind="cover"
                candidates={coverPhotoCandidates}
                candidateCredit={coverPhotoCredit}
                candidateLicense={coverPhotoLicense}
                onImageError={(url) => {
                  if (coverPhotoCandidates.includes(url))
                    onCoverPhotoError(url);
                }}
                alt={`${tripName} 대표 사진`}
              />

              <S.TripDescription>
                <S.TripTitleRow>
                  <>
                    <S.TripTitle>{tripName}</S.TripTitle>
                    {/* <TripRoleBadge permission={selectedTrip.permission} /> */}

                    {(isHost || canLeaveTrip) && (
                      <S.TripNameMenuAnchor ref={tripNameMenuRef}>
                        <S.TripEditButton
                          ref={tripNameEditButtonRef}
                          type="button"
                          aria-label={isHost ? "여행 관리" : "여행 나가기 메뉴"}
                          title={isHost ? "여행 관리" : "여행 나가기 메뉴"}
                          aria-expanded={isTripNameMenuOpen}
                          onClick={() => {
                            setIsTripNameMenuMounted(true);
                            setIsTripNameMenuOpen((previous) => !previous);
                          }}
                        >
                          <Pencil size={20} />
                        </S.TripEditButton>
                        {isTripNameMenuMounted && (
                          <S.TripNamePopoverPosition>
                            <S.TripNamePopover
                              aria-label="여행 관리"
                              aria-hidden={!isTripNameMenuOpen}
                              inert={!isTripNameMenuOpen}
                              data-open={isTripNameMenuOpen}
                              onAnimationEnd={(event) => {
                                if (
                                  event.target === event.currentTarget &&
                                  !isTripNameMenuOpen
                                ) {
                                  setIsTripNameMenuMounted(false);
                                }
                              }}
                            >
                              {isHost ? (
                                <>
                                  <S.TripNameMenuItem
                                    type="button"
                                    onClick={startEditingTripName}
                                  >
                                    <Pencil size={18} />
                                    <span>여행 제목 수정</span>
                                  </S.TripNameMenuItem>
                                  <S.TripNameMenuItem
                                    type="button"
                                    onClick={() => {
                                      setIsTripNameMenuOpen(false);
                                      setShowRegionModal(true);
                                    }}
                                  >
                                    <MapPin size={18} />
                                    <span>여행 지역 수정</span>
                                  </S.TripNameMenuItem>
                                  <S.TripNameMenuItem
                                    type="button"
                                    onClick={() => {
                                      setIsTripNameMenuOpen(false);
                                      setShowDateModal(true);
                                    }}
                                  >
                                    <CalendarDays size={18} />
                                    <span>여행 날짜 수정</span>
                                  </S.TripNameMenuItem>
                                  <S.TripNameMenuItem
                                    type="button"
                                    onClick={() => {
                                      setIsTripNameMenuOpen(false);
                                      openMembersModal();
                                    }}
                                  >
                                    <Users size={18} />
                                    <span>여행 멤버 수정</span>
                                  </S.TripNameMenuItem>
                                  <S.TripNameMenuItem
                                    className="trip-menu-delete"
                                    type="button"
                                    disabled={
                                      selectedTrip.permission !== "owner" ||
                                      isDeletingTrip
                                    }
                                    onClick={openTripDeleteDialog}
                                  >
                                    <Trash2 size={18} />
                                    <span>여행 삭제</span>
                                  </S.TripNameMenuItem>
                                </>
                              ) : (
                                <S.TripNameMenuItem
                                  className="trip-menu-delete"
                                  type="button"
                                  onClick={() => {
                                    setIsTripNameMenuOpen(false);
                                    setLeaveDialogOpen(true);
                                  }}
                                >
                                  <LogOut size={18} />
                                  <span>여행 나가기</span>
                                </S.TripNameMenuItem>
                              )}
                            </S.TripNamePopover>
                          </S.TripNamePopoverPosition>
                        )}
                      </S.TripNameMenuAnchor>
                    )}
                  </>
                </S.TripTitleRow>
                <S.TripDate>
                  {tripDateText.split(" · ").map((part, index) => (
                    <Fragment key={index}>
                      {index > 0 && " · "}
                      <span>{part}</span>
                    </Fragment>
                  ))}
                </S.TripDate>
                <S.MemberList>
                  <TripParticipants
                    key={`${selectedTrip.id}:${membersRevision}`}
                    tripId={String(selectedTrip.id)}
                    totalPeople={tripPeople}
                    currentUserId={user?.id}
                    loadParticipants={loadParticipants}
                    resolveAvatar={(value) => {
                      if (value?.startsWith("default:")) {
                        return DEFAULT_PROFILE_IMAGES[
                          value.slice(8).toUpperCase()
                        ];
                      }
                      return value || undefined;
                    }}
                  />

                  {isHost && (
                    <S.MemberAdd
                      type="button"
                      disabled={selectedTrip.permission !== "owner"}
                      aria-label="여행 참여자 초대"
                      onClick={() => setShowShareModal(true)}
                    >
                      <Plus size={17} />
                    </S.MemberAdd>
                  )}
                </S.MemberList>
              </S.TripDescription>

              <S.HeaderActions>
                {/* 편집 중에는 시간표 보기 자리에 저장하기를 보여주고,
                    저장하면(isEditMode=false) 다시 시간표 보기가 나타납니다. */}
                {isEditMode ? (
                  <S.SaveScheduleButton type="button" onClick={handleSave}>
                    <Check size={16} />
                    저장하기
                  </S.SaveScheduleButton>
                ) : (
                  <S.ScheduleButton type="button" onClick={handleTimetable}>
                    <CalendarDays size={17} />
                    <span>시간표 보기</span>
                  </S.ScheduleButton>
                )}
              </S.HeaderActions>
            </S.TripInfo>

            <S.MainTabs
              $activeIndex={MAIN_TABS.findIndex((tab) => tab.key === activeTab)}
            >
              {MAIN_TABS.map((tab) => {
                const Icon = tab.icon;

                return (
                  <S.MainTab
                    key={tab.key}
                    type="button"
                    $active={activeTab === tab.key}
                    onClick={() => {
                      if (tab.key === activeTab) return;
                      handleCancelEdit();
                      setActiveTab(tab.key);
                    }}
                  >
                    <Icon size={19} />
                    {tab.label}
                  </S.MainTab>
                );
              })}
            </S.MainTabs>
          </S.Header>

          {(activeTab === "schedule" || activeTab === "map") && (
            <S.DayTabs>
              {days.map((day) => {
                // 해당 날짜에 등록된 장소만 일정 순서대로 조회합니다.
                const dayStops = stopsByDay[day.id] ?? [];
                const dayPhotoInputs: TourPhotoInput[] = dayStops.map(
                  (stop) => ({
                    name: stop.title,
                    kakaoId: stop.placeId || stop.sourcePlaceId,
                    address: stop.address,
                    category: stop.category,
                    lat: stop.lat,
                    lng: stop.lng,
                  }),
                );
                const dayPhotos = tripPhotoCandidates;
                return (
                  <S.DayButton
                    key={day.isoDate}
                    type="button"
                    $active={activeDayId === day.id}
                    onClick={() => {
                      if (day.id === activeDayId) return;
                      if (mobileEditMode) {
                        setExpandedStopId(null);
                        setSelectedStopIds([]);
                        setMobileMoveOpen(false);
                        setActiveDayId(day.id);
                        resetDrag();
                        return;
                      }
                      handleCancelEdit();
                      // Resolve by date after restoring the persisted day list.
                      setActiveDayId(
                        savedDaysRef.current.find(
                          (savedDay) => savedDay.isoDate === day.isoDate,
                        )?.id ?? savedDaysRef.current[0]!.id,
                      );
                    }}
                  >
                    <TripPhoto
                      key={`${day.isoDate}:${JSON.stringify(dayPhotoInputs)}`}
                      kind="day"
                      dayPhotoInputs={dayPhotoInputs}
                      candidates={dayPhotos}
                      candidateCredit={regionPhoto.creditFor}
                      candidateLicense={regionPhoto.licenseFor}
                      onImageError={(url) => {
                        if (regionPhoto.candidates.includes(url))
                          regionPhoto.onError(url);
                      }}
                      alt={`Day ${day.id} 대표 사진`}
                    />

                    <S.DayButtonText>
                      <strong>Day {day.id}</strong>
                      <span>
                        {day.date} ({day.weekday})
                      </span>
                    </S.DayButtonText>
                  </S.DayButton>
                );
              })}
            </S.DayTabs>
          )}

          {activeTab === "schedule" || activeTab === "map" ? (
            <S.ContentGrid
              data-edit-mode={activeTab === "schedule" && showMapPanel}
            >
              {activeTab === "schedule" && (
                <S.ScheduleHeading>
                  <S.ScheduleHeadingLeft>
                    <div className="date-wrapper">
                      <h2>Day {activeDay.id}</h2>

                      <span>
                        {Number(activeDay.date.split(".")[0])}월{" "}
                        {Number(activeDay.date.split(".")[1])}일 (
                        {activeDay.weekday})
                      </span>
                    </div>
                    <S.Weather locationName={tripRegion} />
                  </S.ScheduleHeadingLeft>

                  {canEditTrip && (stops.length > 0 || isEditMode) && (
                    <S.DesktopEditAction>
                      {isEditMode ? (
                        <S.BatchActions>
                          <S.BatchMoveDropdown>
                            <Dropdown<string>
                              label="이동"
                              value=""
                              trigger={null}
                              disabled={
                                selectedStopIds.length === 0 || days.length < 2
                              }
                              options={days
                                .filter((day) => day.id !== activeDayId)
                                .map((day) => ({
                                  value: String(day.id),
                                  label: `Day ${day.id} · ${day.date}`,
                                }))}
                              onChange={(value) =>
                                moveSelectedStops(Number(value))
                              }
                            />
                          </S.BatchMoveDropdown>
                          <S.BatchButton
                            type="button"
                            $danger
                            disabled={selectedStopIds.length === 0}
                            onClick={deleteSelectedStops}
                          >
                            삭제
                          </S.BatchButton>
                          <S.CancelEditButton
                            type="button"
                            onClick={handleCancelEdit}
                          >
                            취소
                          </S.CancelEditButton>
                          <S.BatchButton
                            className="add-place-action"
                            type="button"
                            onClick={openPlaceModal}
                          >
                            <Plus size={16} />
                            <S.AddPlaceButtonLabel>
                              <span className="desktop-label">
                                장소 추가하기
                              </span>
                              <span className="compact-label">새 장소</span>
                            </S.AddPlaceButtonLabel>
                          </S.BatchButton>
                        </S.BatchActions>
                      ) : (
                        <S.EditModeButton
                          type="button"
                          $active={false}
                          disabled={!canEditTrip}
                          onClick={toggleEditMode}
                        >
                          <Pencil size={15} />
                          편집하기
                        </S.EditModeButton>
                      )}
                    </S.DesktopEditAction>
                  )}
                  {canEditTrip && (stops.length > 0 || isEditMode) && (
                    <S.MobileEditAction>
                      {isEditMode ? (
                        <S.CancelEditButton
                          type="button"
                          data-cancel-edit="true"
                          onClick={handleCancelEdit}
                        >
                          취소
                        </S.CancelEditButton>
                      ) : (
                        <S.EditModeButton
                          type="button"
                          $active={false}
                          onClick={toggleEditMode}
                        >
                          <Pencil size={15} />
                          편집
                        </S.EditModeButton>
                      )}
                    </S.MobileEditAction>
                  )}
                </S.ScheduleHeading>
              )}

              <S.SchedulePanel data-tablet-hidden={activeTab === "map"}>
                {/* <S.ScheduleListArea> */}
                {isEditMode && stops.length > 0 && (
                  <S.SelectAllRow>
                    <S.StopCheckbox
                      type="checkbox"
                      checked={allStopsSelected}
                      ref={(element) => {
                        if (element) element.indeterminate = someStopsSelected;
                      }}
                      disabled={!canEditTrip}
                      onChange={handleSelectAllStops}
                    />
                    <span>전체선택</span>
                    <small>
                      {selectedStopCount}/{stops.length}
                    </small>
                  </S.SelectAllRow>
                )}
                <S.StopList>
                  {stops.length === 0 && (
                    <S.EmptyState>
                      <S.Illustration src={emptyScheduleImage} alt="" />
                      <S.Title>
                        {canEditTrip
                          ? "첫 장소를 추가해 볼까요?"
                          : "아직 등록된 일정이 없어요."}
                      </S.Title>
                      <S.Description>
                        {canEditTrip
                          ? "가고 싶은 곳을 담아 오늘의 여행을 시작해요."
                          : "여행 멤버가 일정을 추가하면 여기에서 확인할 수 있어요."}
                      </S.Description>
                      {canEditTrip && !mobileEditMode && (
                        <S.AddButton type="button" onClick={openPlaceModal}>
                          <Plus size={22} aria-hidden="true" />
                          장소 추가
                        </S.AddButton>
                      )}
                    </S.EmptyState>
                  )}
                  {stops.map((stop, index) => (
                    <ScheduleStopCard
                      key={`${activeDayId}-${isEditMode}-${stop.id}`}
                      stop={stop}
                      index={index}
                      isEditMode={isEditMode}
                      mobileEditMode={mobileEditMode}
                      previewOffset={getDragPreviewOffset(index)}
                      defaultTransport={modalDefaultTransport}
                      leg={routeLegs[index]}
                      canChangeTransport={canEditTrip}
                      onSwitchToWalking={() => {
                        if (!canEditTrip || scheduleSaveLock.current) return;
                        // Use the same save/cancel lifecycle as other schedule edits.
                        if (!isEditMode) toggleEditMode();
                        updateStops((previous) =>
                          previous.map((item) =>
                            item.id === stop.id
                              ? { ...item, transport: "도보" }
                              : item,
                          ),
                        );
                      }}
                      expanded={expandedStopId === stop.id}
                      onToggleExpanded={() =>
                        setExpandedStopId((previous) =>
                          previous === stop.id ? null : stop.id,
                        )
                      }
                      onUpdate={(patch) =>
                        updateStops((previous) =>
                          previous.map((item) =>
                            item.id === stop.id ? { ...item, ...patch } : item,
                          ),
                        )
                      }
                      selected={selectedStopIds.includes(stop.id)}
                      onSelect={toggleStopSelection}
                      onConfirmMobileEdit={() => {
                        setExpandedStopId(null);
                        setSelectedStopIds((previous) =>
                          previous.filter((id) => id !== stop.id),
                        );
                      }}
                      draggingId={draggingId}
                      dragOverId={dragOverId}
                      dragOverEdge={dragOverEdge}
                      onDragStart={handleDragStart}
                      onDragOver={handleDragOver}
                      onDrop={handleDrop}
                      onDragEnd={resetDrag}
                      onHandlePointerDown={handleTouchPointerDown}
                      onHandlePointerMove={handleTouchPointerMove}
                      onHandlePointerUp={handleTouchPointerUp}
                    />
                  ))}
                </S.StopList>

                {/* {isEditMode && stops.length > 0 && (
                  <S.AddPlaceButton type="button" onClick={openPlaceModal}>
                    <S.AddPlaceTitle>
                      <Plus size={17} />
                      장소 추가하기
                    </S.AddPlaceTitle>

                    <span>맛집, 카페, 명소 등 원하는 장소를 추가해보세요.</span>
                  </S.AddPlaceButton>
                )} */}
              </S.SchedulePanel>

              {showMapPanel && (
                <S.MapPanel
                  data-edit-route={activeTab === "schedule"}
                  data-tablet-hidden={activeTab === "schedule"}
                >
                  <S.MapCanvas>
                    <ScheduleEditRouteMap
                      key={`${activeTab}-${activeDayId}-${editMapFitVersion}`}
                      stops={kakaoMapStops}
                      category={activeTab === "map" ? activeFilter : "전체"}
                      topPopupOnDesktop={activeTab === "schedule"}
                      showRoute={showRoute}
                      routePaths={routePaths}
                      routeLoading={routeLegs.some(
                        (leg) => leg.status === "loading",
                      )}
                      routeMode={routeMode}
                      zoom={mapZoom}
                      onZoomChange={setMapZoom}
                    />
                  </S.MapCanvas>

                  {!(activeTab === "schedule") && (
                    <S.MapToolbar>
                      <MapCategoryFilters
                        filters={availableMapFilters}
                        value={activeFilter}
                        onSelect={setActiveFilter}
                      />

                      <S.MobileFilterWrapper>
                        <S.MobileFilterTrigger
                          type="button"
                          aria-expanded={isMobileFilterOpen}
                          aria-label="지도 카테고리 선택"
                          onClick={() =>
                            setIsMobileFilterOpen((previous) => !previous)
                          }
                        >
                          <LayoutGrid size={16} />

                          <span>
                            {activeFilter === "전체"
                              ? "전체 카테고리"
                              : activeFilter}
                          </span>

                          <ChevronDown
                            size={16}
                            style={{
                              transform: isMobileFilterOpen
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                              transition: "transform 0.2s ease",
                            }}
                          />
                        </S.MobileFilterTrigger>

                        {isMobileFilterOpen && (
                          <S.MobileFilterMenu>
                            {availableMapFilters.map((filter) => {
                              const Icon = filter.icon;

                              return (
                                <S.MobileFilterOption
                                  key={filter.key}
                                  type="button"
                                  $active={activeFilter === filter.key}
                                  aria-pressed={activeFilter === filter.key}
                                  onClick={() => {
                                    setActiveFilter(filter.key);
                                    setIsMobileFilterOpen(false);
                                  }}
                                >
                                  {activeFilter === filter.key ? (
                                    <Check size={16} />
                                  ) : (
                                    <Icon size={16} />
                                  )}

                                  <span>
                                    {filter.key === "전체"
                                      ? "전체 카테고리"
                                      : filter.label}
                                  </span>
                                </S.MobileFilterOption>
                              );
                            })}
                          </S.MobileFilterMenu>
                        )}
                      </S.MobileFilterWrapper>

                      <S.RouteToggle
                        type="button"
                        $active={showRoute}
                        onClick={() => {
                          setShowRoute(true);
                          setMapZoom(1);
                          setEditMapFitVersion((version) => version + 1);
                        }}
                      >
                        <Route size={17} />

                        <span>전체 경로</span>
                      </S.RouteToggle>
                    </S.MapToolbar>
                  )}

                  {activeTab === "schedule" && (
                    <S.EditRouteFitButton
                      type="button"
                      onClick={() => {
                        setMapZoom(1);
                        setEditMapFitVersion((version) => version + 1);
                      }}
                    >
                      <Route size={17} />
                      전체 경로
                    </S.EditRouteFitButton>
                  )}
                </S.MapPanel>
              )}
            </S.ContentGrid>
          ) : activeTab === "checklist" ? (
            <S.ChecklistArea>
              <TripChecklist
                key={String(selectedTrip.id)}
                tripId={String(selectedTrip.id)}
                canEdit={canEditTrip}
              />
            </S.ChecklistArea>
          ) : activeTab === "budget" ? (
            <BudgetTabWithPermission canEdit={canEditTrip} />
          ) : null}
          {usesDynamicBottomSpace && (
            <S.MobileBottomSpace ref={bottomSpaceRef} aria-hidden="true" />
          )}
        </S.Container>
      </S.ScheduleScrollArea>

      {showSaveStatus && (
        <S.MobileSaveToast role="status" aria-live="polite">
          <S.MobileSaveToastIcon>
            <Check size={18} strokeWidth={2.5} />
          </S.MobileSaveToastIcon>
          <span>현재 화면에 변경사항이 적용됨</span>
        </S.MobileSaveToast>
      )}

      <S.MobileNavArea ref={setMobileNav} data-routy-mobile-nav>
        {mobileEditMode ? (
          <MobileUpdate
            selectedMode={
              mobileMoveOpen
                ? "move"
                : expandedStopId !== null
                  ? "edit"
                  : isStopDeleteOpen
                    ? "delete"
                    : null
            }
            editDisabled={selectedStopCount !== 1}
            moveDisabled={selectedStopCount === 0 || days.length < 2}
            deleteDisabled={selectedStopCount === 0}
            saveDisabled={!hasScheduleChanges}
            busy={scheduleSaving}
            onEdit={() => {
              if (selectedStopCount !== 1) return;
              setMobileMoveOpen(false);
              const id = selectedStopIds[0];
              setExpandedStopId((previous) => (previous === id ? null : id));
            }}
            onMove={() => {
              setExpandedStopId(null);
              setMobileMoveOpen((previous) => !previous);
            }}
            onDelete={() => {
              setExpandedStopId(null);
              setMobileMoveOpen(false);
              deleteSelectedStops();
            }}
            onAdd={() => {
              setExpandedStopId(null);
              setMobileMoveOpen(false);
              openPlaceModal();
            }}
            onSave={() => {
              if (hasScheduleChanges) void handleSave();
            }}
          />
        ) : (
          <MobileNav />
        )}
      </S.MobileNavArea>

      <ScrollToTop scrollRef={scrollRef} avoidElement={mobileNav} />

      {mobileEditMode && (
        <ScheduleBottomSheet
          id="mobile-schedule-move-menu"
          open={mobileMoveOpen}
          title="이동할 날짜 선택"
          onClose={() => setMobileMoveOpen(false)}
        >
          <p className="schedule-sheet-caption">
            선택한 일정 {selectedStopCount}개
          </p>
          <div className="schedule-sheet-options">
            {days
              .filter((day) => day.id !== activeDayId)
              .map((day) => (
                <button
                  className="schedule-sheet-option"
                  key={day.id}
                  type="button"
                  onClick={() => {
                    moveSelectedStops(day.id);
                    setMobileMoveOpen(false);
                  }}
                >
                  Day {day.id} · {day.date}
                </button>
              ))}
          </div>
        </ScheduleBottomSheet>
      )}

      {canEditTrip && editingStop && (
        <S.EditOverlay onClick={() => setEditingStop(null)}>
          <S.EditModal
            role="dialog"
            aria-modal="true"
            aria-label="일정 수정"
            onClick={(event) => event.stopPropagation()}
          >
            <S.EditModalHeader>
              <h3>일정 수정</h3>
              <button type="button" onClick={() => setEditingStop(null)}>
                <X size={19} />
              </button>
            </S.EditModalHeader>

            <S.EditField>
              <label>장소 이름</label>
              <S.FormInput
                value={editingStop.title}
                onChange={(event) =>
                  setEditingStop({
                    ...editingStop,
                    title: event.target.value,
                  })
                }
              />
            </S.EditField>

            {editingStop.id === rawStops[0]?.id && (
              <S.EditField>
                <label>방문 시간</label>
                <S.FormInput
                  type="time"
                  value={editingStop.time}
                  onChange={(event) =>
                    setEditingStop({
                      ...editingStop,
                      time: event.target.value,
                    })
                  }
                />
              </S.EditField>
            )}
            <S.EditField>
              <label>장소 설명</label>
              <S.FormInput
                value={editingStop.description}
                onChange={(event) =>
                  setEditingStop({
                    ...editingStop,
                    description: event.target.value,
                  })
                }
              />
            </S.EditField>

            <S.EditField>
              <label>주소</label>
              <S.FormInput
                value={editingStop.address}
                onChange={(event) =>
                  setEditingStop({
                    ...editingStop,
                    address: event.target.value,
                  })
                }
              />
            </S.EditField>

            <S.EditField>
              <label>카테고리</label>
              <S.FormSelect
                value={editingStop.category}
                onChange={(event) =>
                  setEditingStop({
                    ...editingStop,
                    category: event.target.value as Category,
                  })
                }
              >
                {Object.keys(CATEGORY_ICONS).map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </S.FormSelect>
            </S.EditField>

            <S.EditModalActions>
              <S.SecondaryButton
                type="button"
                onClick={() => setEditingStop(null)}
              >
                취소
              </S.SecondaryButton>

              <S.PrimaryButton type="button" onClick={saveEditedStop}>
                <Save size={15} />
                저장하기
              </S.PrimaryButton>
            </S.EditModalActions>
          </S.EditModal>
        </S.EditOverlay>
      )}

      {stopDeleteIds && (
        <SelectedStopsDeleteDialog
          open={isStopDeleteOpen}
          count={stopDeleteIds.length}
          onClose={() => setIsStopDeleteOpen(false)}
          onConfirm={confirmSelectedStopDelete}
          onExited={() => setStopDeleteIds(null)}
        />
      )}

      {isDeleteDialogMounted &&
        createPortal(
          <S.TripDeleteDialog
            ref={deleteDialogRef}
            data-open={isDeleteDialogOpen}
            inert={!isDeleteDialogOpen}
            aria-labelledby={deleteTitleId}
            aria-describedby={`${deleteDescriptionId}${deleteTripError ? ` ${deleteErrorId}` : ""}`}
            aria-busy={isDeletingTrip}
            onCancel={(event) => {
              event.preventDefault();
              closeTripDeleteDialog();
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeTripDeleteDialog();
            }}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget && !isDeleteDialogOpen) {
                setIsDeleteDialogMounted(false);
              }
            }}
          >
            <div
              className="trip-delete-content"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="trip-delete-handle" aria-hidden="true" />
              <button
                className="trip-delete-close"
                type="button"
                aria-label="여행 삭제 창 닫기"
                disabled={isDeletingTrip}
                onClick={closeTripDeleteDialog}
              >
                <X size={20} />
              </button>
              <div className="trip-delete-heading">
                <TriangleAlert
                  className="trip-delete-icon"
                  size={28}
                  aria-hidden="true"
                />
                <h2 id={deleteTitleId}>여행을 삭제할까요?</h2>
              </div>
              <p className="trip-delete-name">{tripName}</p>
              <div id={deleteDescriptionId}>
                <p className="trip-delete-description">
                  여행과 연결된 일정이 함께 삭제됩니다.
                </p>
                <div className="trip-delete-warning">
                  <p>삭제한 여행은 복구할 수 없어요.</p>
                  <p>참여한 사용자도 이 여행에 접근할 수 없게 됩니다.</p>
                </div>
              </div>
              {deleteTripError && (
                <p
                  className="trip-delete-error"
                  id={deleteErrorId}
                  role="alert"
                >
                  {deleteTripError}
                </p>
              )}
              <div className="trip-delete-actions">
                <button
                  ref={deleteCancelRef}
                  className="trip-delete-cancel"
                  type="button"
                  disabled={isDeletingTrip}
                  onClick={closeTripDeleteDialog}
                >
                  취소
                </button>
                <button
                  className="trip-delete-confirm"
                  type="button"
                  disabled={isDeletingTrip}
                  onClick={() => void handleConfirmTripDelete()}
                >
                  <Trash2 size={17} aria-hidden="true" />
                  {isDeletingTrip ? "삭제 중…" : "여행 삭제"}
                </button>
              </div>
            </div>
          </S.TripDeleteDialog>,
          document.body,
        )}

      {canLeaveTrip && leaveDialogOpen && (
        <TripLeaveDialog
          tripName={tripName}
          onClose={() => setLeaveDialogOpen(false)}
          onConfirm={handleLeaveTrip}
        />
      )}

      <ShareModal
        isOpen={isHost && showShareModal}
        onClose={() => setShowShareModal(false)}
        tripId={selectedTrip.id}
        tripName={selectedTrip.name}
      />

      <TripPeopleModal
        key={`members:${memberSession}:${memberData ? "ready" : "loading"}`}
        open={showPeopleModal}
        value={memberData?.editorLimit ?? tripPeople}
        max={2147483647}
        tripName={tripName}
        members={memberData?.participants.map((member) => ({
          id: member.userId,
          name: member.nickname || "참여자",
          permission: member.permission,
          avatarUrl: resolveMemberAvatar(member.avatarUrl),
        }))}
        currentUserId={user?.id ?? ""}
        currentPermission={memberData?.permission ?? selectedTrip.permission}
        loading={!memberData && !memberLoadError}
        loadError={memberLoadError}
        onRetry={() => {
          setMemberLoadError("");
          setMemberRetry((n) => n + 1);
        }}
        onClose={() => setShowPeopleModal(false)}
        onConfirm={(limit) =>
          handleSaveMembers({ editorLimit: limit, permissions: [] })
        }
        onSaveMembers={handleSaveMembers}
        onLeave={handleLeaveTrip}
      />
      <RegionSelectModal
        isOpen={isHost && showRegionModal}
        value={selectedRegion}
        searchRegions={searchTravelRegions}
        onClose={() => setShowRegionModal(false)}
        onConfirm={(region) => {
          void handleSaveTripRegion(region);
        }}
      />
      <MobileTripNameSheet
        open={isHost && isEditingTripName}
        value={draftTripName}
        busy={isSavingTripName}
        error={tripNameError}
        onChange={(value) => {
          setDraftTripName(value);
          setTripNameError("");
        }}
        onSave={() => void handleSaveTripName()}
        onClose={cancelEditingTripName}
      />
      <TripDateModal
        open={isHost && showDateModal}
        dates={days.map((day) => day.isoDate)}
        scheduleCounts={Object.fromEntries(
          days.map((day) => [day.isoDate, stopsByDay[day.id]?.length ?? 0]),
        )}
        onClose={() => setShowDateModal(false)}
        onConfirm={handleApplyDates}
      />
      <PlaceAddModal
        {...placeModalSource}
        defaultTransport={modalDefaultTransport}
        defaultTransportLabel={modalDefaultTransportLabel}
        open={canEditTrip && isPlaceModalOpen}
        onClose={() => setIsPlaceModalOpen(false)}
        dayLabel={`Day ${placeModalDay?.id ?? activeDay.id}`}
        dateLabel={`${(placeModalDay ?? activeDay).date} (${(placeModalDay ?? activeDay).weekday})`}
        region={tripRegion}
        existingPlaceIds={(
          stopsByDay[
            days.find((day) => day.isoDate === placeModalDay?.isoDate)?.id ??
              activeDayId
          ] ?? []
        ).map((stop) => stop.placeId ?? String(stop.id))}
        onConfirm={handleAddPlaces}
      />
    </S.Page>
  );
}

function MobileTripNameSheet({
  open,
  value,
  busy,
  error,
  onChange,
  onSave,
  onClose,
}: {
  open: boolean;
  value: string;
  busy: boolean;
  error: string;
  onChange: (value: string) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  const [previousOpen, setPreviousOpen] = useState(open);
  const [mounted, setMounted] = useState(open);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = React.useId();
  const inputId = React.useId();
  const errorId = React.useId();
  if (open !== previousOpen) {
    setPreviousOpen(open);
    if (open) setMounted(true);
  }
  useEffect(() => {
    if (!mounted) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [mounted]);
  useEffect(() => {
    if (!open && mounted) {
      const timer = window.setTimeout(() => setMounted(false), 300);
      return () => window.clearTimeout(timer);
    }
    if (open && mounted) {
      inputRef.current?.focus({ preventScroll: true });
      inputRef.current?.select();
    }
  }, [open, mounted]);
  if (!mounted || typeof document === "undefined") return null;
  return createPortal(
    <S.MobileNameDialog
      ref={dialogRef}
      data-open={open}
      inert={!open}
      aria-labelledby={titleId}
      aria-busy={busy}
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && !open) setMounted(false);
      }}
    >
      <form
        onClick={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) onSave();
        }}
      >
        <div className="name-sheet-handle" aria-hidden="true" />
        <header>
          <h2 id={titleId}>여행 제목 수정</h2>
          <button
            className="name-sheet-close"
            type="button"
            aria-label="닫기"
            disabled={busy}
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </header>
        <p className="name-sheet-description">
          이번 여행에 어울리는 이름을 지어주세요.
        </p>
        <label htmlFor={inputId}>여행 이름</label>
        <div className="name-sheet-input-wrap">
          <input
            ref={inputRef}
            id={inputId}
            value={value}
            maxLength={50}
            disabled={busy}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && event.nativeEvent.isComposing)
                event.preventDefault();
            }}
          />
          <button
            className="name-sheet-clear"
            type="button"
            aria-label="입력 내용 지우기"
            disabled={busy || !value}
            onClick={() => {
              onChange("");
              inputRef.current?.focus({ preventScroll: true });
            }}
          >
            <CircleX size={18} />
          </button>
        </div>
        <div className="name-sheet-caption">
          <span id={errorId} role={error ? "alert" : undefined}>
            {error || "최대 50자까지 입력할 수 있어요."}
          </span>
          <span>{value.length}/50</span>
        </div>
        <footer>
          <button type="button" disabled={busy} onClick={onClose}>
            취소
          </button>
          <button
            className="name-sheet-save"
            type="submit"
            disabled={busy || !value.trim()}
          >
            {busy ? "저장 중…" : "저장하기"}
          </button>
        </footer>
      </form>
    </S.MobileNameDialog>,
    document.body,
  );
}

const KAKAO_KEY = getKakaoMapKey();

type EditRouteMapProps = {
  stops: KakaoStop[];
  category: string;
  topPopupOnDesktop: boolean;
  showRoute: boolean;
  routePaths: RouteLine[];
  routeLoading: boolean;
  routeMode?: TravelMode;
  zoom: number;
  onZoomChange: React.Dispatch<React.SetStateAction<number>>;
};

function ScheduleEditRouteMap({
  stops,
  category,
  topPopupOnDesktop,
  showRoute,
  routePaths,
  routeLoading,
  routeMode,
  zoom,
  onZoomChange,
}: EditRouteMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapInstance | null>(null);
  const layersRef = useRef<OverlayInstance[]>([]);
  const categoryPinsRef = useRef<
    Array<{
      element: HTMLElement;
      category: KakaoStop["category"];
      overlay: OverlayInstance & { setZIndex?: (index: number) => void };
    }>
  >([]);
  const [locatedPoints, setLocatedPoints] = useState<LocatedStop[]>([]);
  const initialLevelRef = useRef(9);
  const lastWholeFitKeyRef = useRef<string | null>(null);
  const lastAppliedZoomRef = useRef<number | null>(null);
  const [sdk, setSdk] = useState<KakaoMapsSDK | null>(null);
  const [hasMapError, setHasMapError] = useState(false);
  const [unresolved, setUnresolved] = useState(0);
  const [loading, setLoading] = useState(Boolean(KAKAO_KEY));
  const [placePopup, setPlacePopup] = useState<PlaceRouteSelection | null>(
    null,
  );
  const isTouchMap = useTouchMap();
  const isMobileMapViewport = React.useSyncExternalStore(
    subscribeScheduleMobileViewport,
    getScheduleMobileViewport,
    () => false,
  );

  useEffect(() => {
    if (!KAKAO_KEY) return;
    let cancelled = false;
    void loadKakaoMaps()
      .then((maps) => {
        if (cancelled || !containerRef.current) return;
        const map = new maps.Map(containerRef.current, {
          center: new maps.LatLng(
            DEFAULT_MAP_CENTER.latitude,
            DEFAULT_MAP_CENTER.longitude,
          ),
          level: 9,
        });
        mapRef.current = map;
        lastWholeFitKeyRef.current = null;
        lastAppliedZoomRef.current = null;
        setSdk(maps);
      })
      .catch(() => {
        if (!cancelled) {
          setHasMapError(true);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
      layersRef.current.forEach((layer) => {
        layer.setMap(null);
      });
      layersRef.current = [];
      mapRef.current = null;
    };
  }, []);

  // 일정/날짜 변경 시 위치를 다시 찾되, API 응답이 늦게 오면 기존 결과를 표시하지 않습니다.
  useEffect(() => {
    const map = mapRef.current;
    if (!sdk || !map) return;
    let cancelled = false;
    setLoading(true);
    setHasMapError(false);
    const places = new sdk.services.Places();
    void Promise.all(stops.map((stop) => resolveKakaoPlace(sdk, places, stop)))
      .then((found) => {
        if (cancelled) return;
        const coordinates = found.filter(
          (item): item is LocatedStop => item !== null,
        );
        setLocatedPoints(coordinates);
        setUnresolved(found.length - coordinates.length);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setHasMapError(true);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [sdk, stops]);

  // 장소 좌표뿐 아니라 현재 표시하는 실제 이동 경로까지 포함해 전체 범위를 계산합니다.
  const wholeRouteExtent = React.useMemo(() => {
    let south = Infinity;
    let north = -Infinity;
    let west = Infinity;
    let east = -Infinity;

    const include = (lat: number, lng: number) => {
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
      south = Math.min(south, lat);
      north = Math.max(north, lat);
      west = Math.min(west, lng);
      east = Math.max(east, lng);
    };

    locatedPoints.forEach(({ latitude, longitude }) => {
      include(latitude, longitude);
    });

    if (showRoute && locatedPoints.length > 1) {
      routePaths.forEach(({ path }) => {
        if (path.length < 2) return;
        path.forEach(({ lat, lng }) => include(lat, lng));
      });
    }

    return Number.isFinite(south) ? { south, north, west, east } : null;
  }, [locatedPoints, showRoute, routePaths]);

  const fitWholeRoute = React.useCallback(
    (layoutChanged = false) => {
      const map = mapRef.current;
      const element = containerRef.current;
      if (!sdk || !map || !element || loading || hasMapError) return;

      const width = element.clientWidth;
      const height = element.clientHeight;
      if (width <= 0 || height <= 0) return;

      // 모바일에서는 같은 일정의 경로가 표시되는 동안 지도 크기 변화만으로
      // 전체경로 맞춤(setBounds)을 다시 실행하지 않습니다. 바텀시트가 열리고
      // 닫혀도 기존 축척과 사용자가 직접 조정한 확대 수준을 유지합니다.
      // 다른 화면 크기에서는 기존 지도 맞춤 동작을 그대로 사용합니다.
      const fitKey = isMobileMapViewport
        ? JSON.stringify(["mobile", wholeRouteExtent])
        : JSON.stringify([width, height, wholeRouteExtent]);
      if (lastWholeFitKeyRef.current === fitKey) {
        if (isMobileMapViewport && layoutChanged) {
          const currentLevel = map.getLevel();
          map.relayout();
          if (map.getLevel() !== currentLevel) {
            map.setLevel(currentLevel, { animate: false });
          }
        }
        return;
      }

      map.relayout();
      if (!wholeRouteExtent) {
        map.setCenter(
          new sdk.LatLng(
            DEFAULT_MAP_CENTER.latitude,
            DEFAULT_MAP_CENTER.longitude,
          ),
        );
        map.setLevel(9);
      } else {
        const { south, north, west, east } = wholeRouteExtent;
        if (south === north && west === east) {
          map.setCenter(new sdk.LatLng(south, west));
          map.setLevel(4);
        } else {
          const bounds = new sdk.LatLngBounds();
          bounds.extend(new sdk.LatLng(south, west));
          bounds.extend(new sdk.LatLng(north, east));

          // 상단 메뉴와 핀 높이(하단 앵커)를 고려하여 경로의 시각적 중심을 아래로 보정합니다.
          // 작은 지도에서도 여백이 전체 표시 영역을 차지하지 않도록 비율과 상한을 적용합니다.
          const paddingTop = Math.min(160, Math.round(height * 0.25));
          const paddingBottom = Math.min(60, Math.round(height * 0.09));
          // 모바일에서는 스크린샷처럼 양쪽 여백을 줄여 경로가 지도 폭을
          // 충분히 사용하게 합니다. 핀 절반 너비에 해당하는 여백은 확보합니다.
          const paddingSide = isMobileMapViewport
            ? Math.min(36, Math.max(24, Math.round(width * 0.08)))
            : Math.min(70, Math.round(width * 0.14));

          // SDK의 4방향 padding 인자를 기존 사내 타입 선언과 호환되게 사용합니다.
          const mapWithFitPadding = map as MapInstance & {
            setBounds: (
              area: Parameters<MapInstance["setBounds"]>[0],
              top: number,
              right: number,
              bottom: number,
              left: number,
            ) => void;
          };
          mapWithFitPadding.setBounds(
            bounds,
            paddingTop,
            paddingSide,
            paddingBottom,
            paddingSide,
          );
        }
      }

      initialLevelRef.current = map.getLevel();
      lastWholeFitKeyRef.current = fitKey;
      lastAppliedZoomRef.current = zoom;

      const targetLevel = Math.max(
        1,
        Math.min(14, initialLevelRef.current - Math.round((zoom - 1) * 10)),
      );
      if (map.getLevel() !== targetLevel) {
        map.setLevel(targetLevel, { animate: false });
      }
    },
    [sdk, loading, hasMapError, wholeRouteExtent, zoom, isMobileMapViewport],
  );

  useEffect(() => {
    fitWholeRoute();
  }, [fitWholeRoute]);

  // 마커·순서 연결선은 동일 좌표 데이터를 사용합니다.
  useEffect(() => {
    const map = mapRef.current;
    const mapContainer = containerRef.current;
    if (!sdk || !map || loading || !mapContainer) return;
    layersRef.current.forEach((layer) => {
      layer.setMap(null);
    });
    layersRef.current = [];
    // Geocoding may return cached stop metadata. Only reuse its coordinates;
    // popup times and details must come from the current calculated schedule.
    const coordinatePoints = locatedPoints.flatMap((point) => {
      const stop = stops.find(
        (item) => String(item.id) === String(point.stop.id),
      );
      return stop ? [{ ...point, stop }] : [];
    });
    const pinCleanups: Array<() => void> = [];
    const layoutPins: Array<{
      element: HTMLElement;
      lat: number;
      lng: number;
    }> = [];
    let routeLayer: ReturnType<typeof mountRouteOverlapLayer> | null = null;
    const ordered = stops.map((stop) => {
      const found = coordinatePoints.find(
        (point) => String(point.stop.id) === String(stop.id),
      );
      return {
        id: stop.id,
        title: stop.title,
        time: stop.time,
        address: stop.address,
        description:
          "description" in stop && typeof stop.description === "string"
            ? stop.description
            : undefined,
        lat: found?.latitude,
        lng: found?.longitude,
      };
    });
    const displayRoutes = showRoute
      ? buildDisplayRoutes(ordered, routePaths, routeMode)
      : [];
    const popupPoints = [
      ...coordinatePoints.map(({ latitude, longitude }) => ({
        lat: latitude,
        lng: longitude,
      })),
      ...displayRoutes.flatMap((route) => route.path),
    ];

    if (showRoute) {
      routeLayer = mountRouteOverlapLayer({
        sdk,
        map,
        container: mapContainer,
        routes: displayRoutes,
        isTouch: isTouchMap,
        pinDriven: true,
        pinPositions: coordinatePoints.map(({ latitude, longitude }) => ({
          lat: latitude,
          lng: longitude,
        })),
        onHover: () => {},
        onSelect: () => {},
      });
    }

    // Keep every numbered pin on the map; the category changes only its appearance.
    coordinatePoints.forEach(({ stop, latitude, longitude }) => {
      const order = stops.findIndex((item) => item.id === stop.id) + 1;
      let overlay:
        | (OverlayInstance & { setZIndex?: (index: number) => void })
        | null = null;
      const pinStop = {
        id: stop.id,
        title: stop.title,
        time: stop.time,
        address: stop.address,
        category: stop.category,
        description:
          "description" in stop && typeof stop.description === "string"
            ? stop.description
            : undefined,
      };
      const nextRoute = displayRoutes.find((route) => route.order === order);
      const pin = createMapPlacePin({
        sdk,
        map,
        container: mapContainer,
        isTouch: isTouchMap,
        order,
        total: stops.length,
        stop: pinStop,
        managedPopup: true,
        onActiveChange: (active) => {
          overlay?.setZIndex?.(
            active
              ? 20
              : pin.element.dataset.categoryMismatch === "true"
                ? 2
                : 3,
          );
          if (active) {
            routeLayer?.setActiveOrder(nextRoute?.order ?? null);
            setPlacePopup({
              stop: pinStop,
              order,
              total: stops.length,
              route: nextRoute,
              points: popupPoints,
            });
          } else {
            routeLayer?.setActiveOrder(null);
            setPlacePopup((current) =>
              current?.order === order ? null : current,
            );
          }
        },
      });
      pinCleanups.push(pin.destroy);
      layoutPins.push({ element: pin.element, lat: latitude, lng: longitude });
      overlay = new sdk.CustomOverlay({
        map,
        position: new sdk.LatLng(latitude, longitude),
        content: pin.element,
        yAnchor: 1,
        zIndex: 3,
      });
      layersRef.current.push(overlay);
      categoryPinsRef.current.push({
        element: pin.element,
        category: stop.category,
        overlay,
      });
    });
    const disposePinLayout = mountPlacePinLayout({
      sdk,
      map,
      container: mapContainer,
      pins: layoutPins,
    });
    return () => {
      disposePinLayout();
      categoryPinsRef.current = [];
      pinCleanups.forEach((cleanup) => {
        cleanup();
      });
      routeLayer?.setMap(null);
      layersRef.current.forEach((layer) => {
        layer.setMap(null);
      });
      layersRef.current = [];
    };
  }, [
    sdk,
    stops,
    showRoute,
    routePaths,
    routeMode,
    loading,
    locatedPoints,
    isTouchMap,
  ]);

  // Update the existing overlays in place so the selection does not recreate
  // the routes or change the positions, numbering, or camera fit of the pins.
  useEffect(() => {
    if (containerRef.current) closeMapPlacePins(containerRef.current);
    categoryPinsRef.current.forEach(
      ({ element, category: pinCategory, overlay }) => {
        const mismatch = category !== "전체" && pinCategory !== category;
        element.dataset.categoryMismatch = String(mismatch);
        overlay.setZIndex?.(mismatch ? 2 : 3);
      },
    );
  }, [
    sdk,
    stops,
    category,
    showRoute,
    routePaths,
    routeMode,
    loading,
    locatedPoints,
    isTouchMap,
  ]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setPlacePopup(null));
    return () => window.cancelAnimationFrame(frame);
  }, [
    stops,
    routePaths,
    showRoute,
    routeMode,
    category,
    locatedPoints,
    loading,
    isTouchMap,
  ]);

  useEffect(() => {
    const map = mapRef.current;
    if (
      !map ||
      loading ||
      lastWholeFitKeyRef.current === null ||
      lastAppliedZoomRef.current === zoom
    )
      return;
    lastAppliedZoomRef.current = zoom;
    const targetLevel = Math.max(
      1,
      Math.min(14, initialLevelRef.current - Math.round((zoom - 1) * 10)),
    );
    if (map.getLevel() !== targetLevel) {
      map.setLevel(targetLevel, { animate: true });
    }
  }, [zoom, loading]);

  useEffect(() => {
    const map = mapRef.current;
    const element = containerRef.current;
    if (!map || !element || typeof ResizeObserver === "undefined") return;
    let previousWidth = element.clientWidth;
    let previousHeight = element.clientHeight;
    const observer = new ResizeObserver(() => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      if (width === previousWidth && height === previousHeight) return;
      previousWidth = width;
      previousHeight = height;
      if (width <= 0 || height <= 0) return;

      fitWholeRoute(true);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [sdk, fitWholeRoute]);

  const hasUnverifiedRoute =
    showRoute &&
    !routeLoading &&
    locatedPoints.length >= 2 &&
    routePaths.filter((leg) => leg.path.length >= 2).length < stops.length - 1;
  const mapNotes = [
    unresolved > 0 ? `위치를 확인하지 못한 장소가 ${unresolved}개 있어요.` : "",
    hasUnverifiedRoute ? "실제 이동 경로와 다를 수 있어요." : "",
  ].filter(Boolean);

  const notice: {
    tone: S.MapNoticeTone;
    text: string;
    detail?: string;
  } | null = !KAKAO_KEY
    ? { tone: "error", text: "지도를 불러올 수 없어요." }
    : hasMapError
      ? {
          tone: "error",
          text: "지도를 불러오지 못했어요.",
          detail: "잠시 후 다시 시도해 주세요.",
        }
      : loading
        ? { tone: "info", text: "여행 경로를 불러오는 중이에요." }
        : mapNotes.length > 0
          ? { tone: "warning", text: mapNotes.join(" · ") }
          : showRoute && routeLoading && stops.length > 1
            ? { tone: "info", text: "여행 경로를 불러오는 중이에요." }
            : null;

  const NoticeIcon =
    notice?.tone === "error"
      ? CircleAlert
      : notice?.tone === "warning"
        ? TriangleAlert
        : Info;

  const noticeContent = notice ? (
    <S.EditMapNote
      $tone={notice.tone}
      role={notice.tone === "error" ? "alert" : "status"}
    >
      <NoticeIcon size={16} aria-hidden="true" />
      <span>
        {notice.text}
        {notice.detail && (
          <span className="map-notice-detail">{notice.detail}</span>
        )}
      </span>
    </S.EditMapNote>
  ) : null;
  const showBottomNotice = Boolean(sdk && notice);

  return (
    <S.EditMapRoot data-route-map-root>
      <MapViewport
        onPointerLeave={(event) => {
          if (
            !isTouchMap &&
            event.pointerType === "mouse" &&
            containerRef.current
          )
            closeMapPlacePins(containerRef.current);
        }}
      >
        <div
          ref={containerRef}
          style={{ width: "100%", height: "100%" }}
          aria-label="카카오 지도"
        />
        <PlaceRoutePopup
          selection={placePopup}
          mapRef={mapRef}
          sdk={sdk}
          topPopupOnDesktop={topPopupOnDesktop}
          onDismiss={() => {
            if (containerRef.current) closeMapPlacePins(containerRef.current);
            setPlacePopup(null);
          }}
        />
        {!sdk && noticeContent && (
          <S.EditMapMessage>{noticeContent}</S.EditMapMessage>
        )}
      </MapViewport>

      <S.MapBottomControls $hasNotice={showBottomNotice}>
        <S.MapZoomControls>
          <button
            type="button"
            aria-label="확대"
            onClick={() =>
              onZoomChange((previous) => Math.min(previous + 0.1, 1.5))
            }
          >
            <Plus size={18} />
          </button>
          <button
            type="button"
            aria-label="축소"
            onClick={() =>
              onZoomChange((previous) => Math.max(previous - 0.1, 0.7))
            }
          >
            <Minus size={18} />
          </button>
          <button
            type="button"
            aria-label="초기화"
            onClick={() => onZoomChange(1)}
          >
            <LocateFixed size={18} />
          </button>
        </S.MapZoomControls>
        {showBottomNotice && noticeContent}
      </S.MapBottomControls>
    </S.EditMapRoot>
  );
}

function ScheduleBottomSheet({
  id,
  open,
  title,
  onClose,
  children,
}: {
  id?: string;
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!present || !dialog) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [present]);

  useEffect(() => {
    if (open || !present) return;
    const timer = window.setTimeout(() => setPresent(false), 300);
    return () => window.clearTimeout(timer);
  }, [open, present]);

  if (!present) return null;

  return createPortal(
    <S.ScheduleBottomSheetDialog
      id={id}
      ref={dialogRef}
      data-open={open}
      inert={!open}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        event.stopPropagation();
        if (
          event.target === event.currentTarget &&
          event.clientY < event.currentTarget.getBoundingClientRect().top
        ) {
          onClose();
        }
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && !open) setPresent(false);
      }}
    >
      <header className="schedule-sheet-heading">
        <h2 id={titleId}>{title}</h2>
        <button type="button" aria-label="닫기" onClick={onClose}>
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div className="schedule-sheet-content">{children}</div>
    </S.ScheduleBottomSheetDialog>,
    document.body,
  );
}

function SelectedStopsDeleteDialog({
  open,
  count,
  onClose,
  onConfirm,
  onExited,
}: {
  open: boolean;
  count: number;
  onClose: () => void;
  onConfirm: () => void;
  onExited: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const titleId = React.useId();
  const descriptionId = React.useId();
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    cancelRef.current?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    if (open) return;
    const timer = window.setTimeout(onExited, 300);
    return () => window.clearTimeout(timer);
  }, [open, onExited]);
  return createPortal(
    <S.SelectedStopDeleteDialog
      ref={dialogRef}
      data-open={open}
      inert={!open}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            onClose();
        }
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && !open) onExited();
      }}
    >
      <div className="stop-delete-heading">
        <TriangleAlert size={25} aria-hidden="true" />
        <h2 id={titleId}>선택한 일정을 삭제할까요?</h2>
      </div>
      <p id={descriptionId}>선택한 일정 {count}개가 목록에서 삭제됩니다.</p>
      <div className="stop-delete-actions">
        <button ref={cancelRef} type="button" onClick={onClose}>
          취소
        </button>
        <button type="button" className="danger" onClick={onConfirm}>
          삭제
        </button>
      </div>
    </S.SelectedStopDeleteDialog>,
    document.body,
  );
}

function TripLeaveDialog({
  tripName,
  onClose,
  onConfirm,
}: {
  tripName: string;
  onClose: () => void;
  onConfirm: () => Promise<boolean>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const lock = useRef(false);
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);
  const confirm = async () => {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      await onConfirm();
    } catch (cause: unknown) {
      setError(
        cause instanceof Error ? cause.message : "여행에서 나가지 못했습니다.",
      );
      lock.current = false;
      setBusy(false);
    }
  };
  return createPortal(
    <S.TripDeleteDialog
      ref={dialogRef}
      data-open={true}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      aria-busy={busy}
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
    >
      <div className="trip-delete-content">
        <div className="trip-delete-handle" aria-hidden="true" />
        <button
          className="trip-delete-close"
          type="button"
          aria-label="여행 나가기 창 닫기"
          disabled={busy}
          onClick={onClose}
        >
          <X size={20} />
        </button>
        <div className="trip-delete-heading">
          <LogOut className="trip-delete-icon" size={28} aria-hidden="true" />
          <h2 id={titleId}>여행에서 나갈까요?</h2>
        </div>
        <p className="trip-delete-name">{tripName}</p>
        <p id={descriptionId} className="trip-delete-description">
          이 여행의 참여를 종료합니다. 다시 참여하려면 초대와 승인이 필요해요.
        </p>
        {error && (
          <p className="trip-delete-error" role="alert">
            {error}
          </p>
        )}
        <div className="trip-delete-actions">
          <button
            className="trip-delete-cancel"
            type="button"
            disabled={busy}
            onClick={onClose}
          >
            취소
          </button>
          <button
            className="trip-delete-confirm"
            type="button"
            disabled={busy}
            onClick={() => void confirm()}
          >
            {busy ? "나가는 중…" : "여행 나가기"}
          </button>
        </div>
      </div>
    </S.TripDeleteDialog>,
    document.body,
  );
}
