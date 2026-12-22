/* eslint-disable react-refresh/only-export-components -- 기존 import 호환을 위해 지도 컴포넌트와 공용 유틸을 한 파일에서 내보냅니다. */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type TouchEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Global } from "@emotion/react";
import { CarFront, BusFront, TramFront, Bike, Footprints, MapPin, Clock3, X } from "lucide-react";
import * as S from "./RouteMapInfoStyle";

export type TravelMode = "walk" | "bike" | "car" | "bus" | "subway" | "transit";
export type RoutePoint = { lat: number; lng: number };
export type RouteLine = {
  path: RoutePoint[];
  /** 직선 안내 경로 여부 (실제 경로 API 조회 실패·누락 시 true). */
  isFallback?: boolean;
  /** From/to fields are optional for compatibility with older callers. */
  order?: number;
  fromId?: string | number;
  toId?: string | number;
  fromName?: string;
  toName?: string;
  fromAddress?: string;
  toAddress?: string;
  fromDescription?: string;
  toDescription?: string;
  fromTime?: string;
  toTime?: string;
  mode?: TravelMode;
  transportLabel?: string;
  error?: string;
  distanceMeters?: number;
  durationSeconds?: number;
  transfers?: number;
  fareWon?: number;
  taxiFareWon?: number;
  transitSteps?: string[];
  link?: string | null;
};
export type MapStopInfo = {
  id: string | number;
  title: string;
  time?: string;
  address?: string;
  description?: string;
  category?: string;
  externalUrl?: string;
};
/** 일정에 저장된 방문 순서를 보존하며 API 누락 구간만 직선으로 표시합니다. */
export function buildDisplayRoutes(
  stops: Array<{
    id: number | string;
    title: string;
    time?: string;
    address?: string;
    description?: string;
    lat?: number;
    lng?: number;
  }>,
  routes: RouteLine[] = [],
  mode?: TravelMode,
): RouteLine[] {
  return stops.slice(1).flatMap((to, index) => {
    const from = stops[index];
    const order = index + 1;
    const matched = routes.find(
      (route) =>
        route.order === order &&
        (route.fromId == null || String(route.fromId) === String(from.id)) &&
        (route.toId == null || String(route.toId) === String(to.id)),
    );
    const actual = matched && !matched.isFallback && matched.path.length >= 2 &&
      matched.path.every(point => Number.isFinite(point.lat) && Number.isFinite(point.lng));
    const valid = (stop: typeof from) =>
      typeof stop.lat === "number" &&
      Number.isFinite(stop.lat) &&
      typeof stop.lng === "number" &&
      Number.isFinite(stop.lng);
    if (!actual && (!valid(from) || !valid(to))) return [];
    const path = actual
      ? matched.path
      : [
          { lat: from.lat!, lng: from.lng! },
          { lat: to.lat!, lng: to.lng! },
        ];
    return [
      {
        ...matched,
        path,
        order,
        fromId: from.id,
        toId: to.id,
        fromName: from.title,
        toName: to.title,
        fromTime: from.time,
        toTime: to.time,
        fromAddress: from.address,
        toAddress: to.address,
        fromDescription: from.description,
        toDescription: to.description,
        mode: matched?.mode ?? mode,
        isFallback: !actual,
      },
    ];
  });
}

export type RouteSelection =
  | { kind: "route"; route: RouteLine; order: number }
  | { kind: "stop"; stop: MapStopInfo; order: number; total: number };

const modes: { id: TravelMode; name: string }[] = [
  { id: "walk", name: "도보" },
  { id: "bike", name: "자전거" },
  { id: "car", name: "자동차" },
  { id: "bus", name: "버스" },
  { id: "subway", name: "지하철" },
  { id: "transit", name: "대중교통(혼합)" },
];

export const modeName = (mode?: TravelMode) =>
  modes.find((m) => m.id === mode)?.name ?? "이동수단 미설정";

export const distanceLabel = (meters?: number) =>
  typeof meters === "number" && Number.isFinite(meters) && meters >= 0
    ? meters >= 1000
      ? `${(meters / 1000).toFixed(1)}km`
      : `${Math.round(meters)}m`
    : "거리 조회 안 됨";

export const durationLabel = (seconds?: number) => {
  if (typeof seconds !== "number" || (!Number.isFinite(seconds) || seconds < 0))
    return "시간 조회 안 됨";
  const min = Math.max(1, Math.ceil(seconds / 60));
  return min >= 60 ? `${Math.floor(min / 60)}시간 ${min % 60}분` : `${min}분`;
};

// Preserve the existing call signature while using one color for every transport mode.
export const routeColor = (mode?: TravelMode) => {
  void mode;
  return "#00565B";
};

/** PC 경로선 호버 강조: 색상과 두께만 변경하고 실제 경로 데이터는 유지합니다. */
export function setRouteLineHoverStyle(
  polyline: unknown,
  route: Pick<RouteLine, "mode" | "isFallback">,
  active: boolean,
) {
  // Kakao Maps Polyline.setOptions() is supported by the Web SDK.
  const target = polyline as {
    setOptions(options: {
      strokeColor: string;
      strokeWeight: number;
      strokeOpacity: number;
    }): void;
  };
  if (!target || typeof target.setOptions !== "function") return;
  target.setOptions({
    strokeColor: active ? "#EB654B" : routeColor(route.mode),
    strokeWeight: active ? (route.isFallback ? 8 : 12) : route.isFallback ? 5 : 9,
    strokeOpacity: active ? 1 : route.isFallback ? 0.7 : 0.92,
  });
}

/** 호버 지원 여부에 따라 지도 팝업의 마우스/터치 동작을 구분합니다. */
export function useTouchMap() {
  const [isTouch, setIsTouch] = useState(() => typeof window !== "undefined" && !window.matchMedia("(hover: hover)").matches);
  useEffect(() => {
    const query = window.matchMedia("(hover: hover)");
    const update = () => setIsTouch(!query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);
  return isTouch;
}

export function RouteModePicker({
  mode,
  onChange,
}: {
  mode?: TravelMode;
  onChange?: (mode: TravelMode) => void;
}) {
  if (!onChange || !mode) return null;
  return (
    <S.ModePicker role="group" aria-label="교통수단별 경로 조회">
      {modes
        .map((item) => (
          <S.ModeButton
            type="button"
            key={item.id}
            aria-pressed={mode === item.id}
            $active={mode === item.id}
            onClick={() => onChange(item.id)}
          >
            {item.name}
          </S.ModeButton>
        ))}
    </S.ModePicker>
  );
}

function safeKakaoLink(value?: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "map.kakao.com"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

/** Content shared by mouse hover and accessible route details. No guessed fare values. */
export function getRouteHoverRows(route: RouteLine): Array<{ label: string; value: string }> {
  if (route.isFallback) return [{ label: "경로 정보", value: "실제 경로 조회 안 됨" }];
  const rows = [
    { label: "이동거리", value: typeof route.distanceMeters === "number" && route.distanceMeters >= 0 ? distanceLabel(route.distanceMeters) : "거리 조회 안 됨" },
    { label: "예상 이동시간", value: typeof route.durationSeconds === "number" && Number.isFinite(route.durationSeconds) && route.durationSeconds >= 0 ? `약 ${durationLabel(route.durationSeconds)}` : "시간 조회 안 됨" },
  ];
  const money = (n: number | undefined) => typeof n === "number" && Number.isFinite(n) && n >= 0;
  if (route.mode === "transit" || route.mode === "bus" || route.mode === "subway") {
    rows.push({ label: "환승", value: typeof route.transfers === "number" && Number.isFinite(route.transfers) && route.transfers >= 0 ? `${route.transfers}회` : "조회 정보 없음" });
    if (money(route.fareWon)) rows.push({ label: "예상 교통요금", value: `약 ${route.fareWon!.toLocaleString("ko-KR")}원` });
  } else if (route.mode === "car") {
    rows.push({ label: "예상 택시비", value: money(route.taxiFareWon) ? `약 ${route.taxiFareWon!.toLocaleString("ko-KR")}원` : "조회 정보 없음" });
  }
  return rows;
}

function placeRouteHint(element: HTMLDivElement, pointer: { x: number; y: number } | null) {
  const viewport = element.parentElement;
  if (!viewport) return;
  const bounds = viewport.getBoundingClientRect();
  const width = element.offsetWidth || 300, height = element.offsetHeight || 230;
  let x = pointer ? pointer.x - bounds.left + 18 : 12;
  let y = pointer ? pointer.y - bounds.top + 18 : 12;
  if (x + width > bounds.width - 8 && pointer) x = pointer.x - bounds.left - width - 18;
  if (y + height > bounds.height - 8 && pointer) y = pointer.y - bounds.top - height - 18;
  element.style.left = `${Math.max(8, Math.min(x, bounds.width - width - 8))}px`;
  element.style.top = `${Math.max(8, Math.min(y, bounds.height - height - 8))}px`;
  element.style.visibility = "visible";
}

/** A single-route tooltip. Leg badges and direction arrows stay on the map. */
export function RouteHoverHint({ selection, onDismiss }: { selection: RouteSelection | null; onDismiss?: () => void }) {
  const hintRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.target instanceof window.Node && hintRef.current?.contains(event.target)) return;
      pointerRef.current = { x: event.clientX, y: event.clientY };
      if (hintRef.current) placeRouteHint(hintRef.current, pointerRef.current);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true, capture: true });
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", move, true); };
  }, []);
  useLayoutEffect(() => {
    if (hintRef.current) placeRouteHint(hintRef.current, pointerRef.current);
  }, [selection]);
  if (!selection) return null;
  if (selection.kind === "stop") return null;
  const route = selection.route;
  const rows = getRouteHoverRows(route);
  const transport = route.transportLabel || modeName(route.mode);
  const taxi = route.mode === "car";
  const steps = !route.isFallback && (route.mode === "transit" || route.mode === "bus" || route.mode === "subway") ? (Array.isArray(route.transitSteps) ? route.transitSteps : []).filter(step => step === "버스" || step === "지하철").join(" → ") : "";
  return (
    <S.HoverHint
      ref={hintRef}
      role={onDismiss ? "dialog" : "tooltip"}
      onKeyDown={(event: ReactKeyboardEvent<HTMLDivElement>) => { if (event.key === "Escape") onDismiss?.(); }}
      aria-label={`${route.fromName || "출발"}에서 ${route.toName || "도착"}까지 이동 정보`}
      style={{ position: "absolute", width: 300, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 10, padding: 16, border: "1px solid #DCE6E3", borderRadius: 12, background: "#FFFFFF", color: "#0D3E41", boxShadow: "0 4px 18px rgba(13,62,65,.16)", whiteSpace: "normal", overflowWrap: "anywhere", pointerEvents: onDismiss ? "auto" : "none", visibility: "hidden", zIndex: 30 }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
        <strong style={{ flex: 1, fontSize: 16, lineHeight: 1.5 }}>{route.fromName || "출발"} → {route.toName || "도착"}</strong>
        {onDismiss && <button type="button" onClick={onDismiss} aria-label="이동 정보 닫기" style={{ border: 0, background: "transparent", color: "#0D3E41", fontSize: 20, padding: "0 4px", minWidth: 28, minHeight: 28, cursor: "pointer" }}>×</button>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 14 }}>
        <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", gap: 3, flex: "0 0 auto" }}>
          {route.mode === "bus" ? <BusFront size={18} /> : route.mode === "subway" ? <TramFront size={18} /> : route.mode === "transit" ? transport === "버스" ? <BusFront size={18} /> : transport === "지하철" ? <TramFront size={18} /> : <><TramFront size={18} /><BusFront size={18} /></> : route.mode === "car" ? <CarFront size={18} /> : route.mode === "bike" ? <Bike size={18} /> : route.mode === "walk" ? <Footprints size={18} /> : <MapPin size={18} />}
        </span>
        {transport}
      </div>
      <dl style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", alignItems: "start", columnGap: 12, rowGap: 8, borderTop: "1px solid #E2E6E9", paddingTop: 10, margin: 0, fontSize: 14, lineHeight: 1.5 }}>
        {rows.map(row => <div key={row.label} style={{ display: "contents" }}><dt style={{ margin: 0 }}>{row.label}</dt><dd style={{ margin: 0, textAlign: "right", fontWeight: 600 }}>{row.value}</dd></div>)}
      </dl>
      {(steps || taxi || route.isFallback) && <div style={{ borderTop: "1px solid #E2E6E9", paddingTop: 8, color: "#596D75", fontSize: 12, lineHeight: 1.5 }}>
        {route.isFallback ? route.error || "방문 순서만 나타내는 직선 연결선입니다." : taxi ? "교통 상황과 요금제에 따라 달라질 수 있어요." : steps}
      </div>}
    </S.HoverHint>
  );
}

/** Render as a flex sibling BELOW the map viewport, never over its route. */
export function RouteMapDetails({
  selection,
  isTouch,
  onClose,
}: {
  selection: RouteSelection | null;
  isTouch: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState(!isTouch);
  const touchStartY = useRef<number | null>(null);
  // 기존 호출부 호환용 패널입니다. 데스크톱은 RouteHoverHint를 사용합니다.
  if (!selection || !isTouch) return null;

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartY.current = event.touches[0]?.clientY ?? null;
  };
  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartY.current === null) return;
    const delta = event.changedTouches[0]?.clientY - touchStartY.current;
    touchStartY.current = null;
    if (delta === undefined) return;
    if (delta < -35) setExpanded(true);
    else if (delta > 35) setExpanded(false);
  };

  const stop = selection.kind === "stop" ? selection.stop : null;
  const route = selection.kind === "route" ? selection.route : null;
  const role =
    selection.kind === "stop"
      ? selection.total === 1
        ? "출발·도착"
        : selection.order === 1
          ? "출발지"
          : selection.order === selection.total
            ? "도착지"
            : "경유지"
      : "";
  const headline = stop
    ? `${selection.order}번 ${role} · ${stop.title}`
    : `${selection.order}구간 · ${route?.fromName || "출발"} → ${route?.toName || "도착"}`;
  const link = safeKakaoLink(stop?.externalUrl ?? route?.link);

  return (
    <S.DetailPanel
      $touch={isTouch}
      $expanded={expanded}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-label={stop ? "선택한 일정 장소 상세" : "선택한 이동 구간 상세"}
    >
      <S.DetailHeader>
        <S.TitleButton
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
        >
          <span>{headline}</span>
          {isTouch ? (
            <span aria-hidden="true">{expanded ? "⌄" : "⌃"}</span>
          ) : null}
        </S.TitleButton>
        <S.CloseButton type="button" onClick={onClose} aria-label="상세 닫기">
          ×
        </S.CloseButton>
      </S.DetailHeader>
      {expanded && (
        <S.DetailBody>
          {stop ? (
            <>
              {stop.time && (
                <div>
                  <strong>방문 예정</strong>
                  <span>{stop.time}</span>
                </div>
              )}
              {stop.category && (
                <div>
                  <strong>분류</strong>
                  <span>{stop.category}</span>
                </div>
              )}
              {stop.address && (
                <div>
                  <strong>주소</strong>
                  <span>{stop.address}</span>
                </div>
              )}
              <S.Description>
                {stop.description || "등록된 장소 설명이 없습니다."}
              </S.Description>
            </>
          ) : route ? (
            <>
              <div>
                <strong>이동 방식</strong>
                <span>{route.transportLabel || modeName(route.mode)}</span>
              </div>
              {route.isFallback ? (
                <S.Description>
                  방문 순서만 나타낸 직선 연결선입니다. 실제 도로
                  경로·거리·시간은 조회되지 않았습니다.
                </S.Description>
              ) : (
                <div>
                  <strong>거리 · 예상 시간</strong>
                  <span>
                    {distanceLabel(route.distanceMeters)} ·{" "}
                    {durationLabel(route.durationSeconds)}
                  </span>
                </div>
              )}
              {route.fromTime && (
                <div>
                  <strong>출발 예정</strong>
                  <span>{route.fromTime}</span>
                </div>
              )}
              {route.fromAddress && (
                <div>
                  <strong>출발지 주소</strong>
                  <span>{route.fromAddress}</span>
                </div>
              )}
              {route.fromDescription && (
                <S.Description>
                  <strong>출발 장소 설명</strong> · {route.fromDescription}
                </S.Description>
              )}
              {route.toTime && (
                <div>
                  <strong>도착 예정</strong>
                  <span>{route.toTime}</span>
                </div>
              )}
              {route.toAddress && (
                <div>
                  <strong>도착지 주소</strong>
                  <span>{route.toAddress}</span>
                </div>
              )}
              {route.toDescription && (
                <S.Description>
                  <strong>도착 장소 설명</strong> · {route.toDescription}
                </S.Description>
              )}
              {getRouteHoverRows(route).filter(row => row.label !== "이동거리" && row.label !== "예상 이동시간" && row.label !== "경로 정보").map(row => <div key={row.label}><strong>{row.label}</strong><span>{row.value}</span></div>)}
              {!route.isFallback && <S.Disclaimer>예상 이동 시간은 API 조회값이며 교통 상황에 따라 달라질 수 있습니다.</S.Disclaimer>}
            </>
          ) : null}
          {link && (
            <S.ExternalLink
              href={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              카카오맵에서 상세 보기
            </S.ExternalLink>
          )}
        </S.DetailBody>
      )}
    </S.DetailPanel>
  );
}

// ROUTY_COMPAT_EXPORTS_V2
/** Schedule 내부의 지도 SDK가 100% 크기를 갖도록 하는 뷰포트 */
export function MapViewport({
  children,
  onPointerLeave,
}: {
  children: import("react").ReactNode;
  onPointerLeave?: import("react").PointerEventHandler<HTMLDivElement>;
}) {
  return (
    <div
      onPointerLeave={(event) => {
        // Keep the popover open while moving onto sibling map controls.
        if (event.relatedTarget instanceof Node &&
            event.currentTarget.parentElement?.contains(event.relatedTarget)) return;
        onPointerLeave?.(event);
      }}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: 0,
      }}
    >
      {children}
    </div>
  );
}

// END_ROUTY_COMPAT_EXPORTS_V2

/**
 * 여러 지도에서 사용하는 제어 UI 래퍼입니다.
 * 내부 교통수단 선택기와 상세 패널은 자체적으로 absolute 위치를 사용하므로
 * 부모의 지도 크기나 클릭 처리에 영향을 주지 않도록 display: contents로 둡니다.
 */
export function MapDock({
  children,
  style,
  ...rest
}: import("react").HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...rest} style={{ ...style, display: "contents" }}>
      {children}
    </div>
  );
}

/** The numbered pin is the single entry point for the place and its following leg. */
export type PlaceRouteSelection = {
  stop: MapStopInfo;
  order: number;
  total: number;
  route?: RouteLine;
  points: RoutePoint[];
};

type PopupMapCoord = { getLat(): number; getLng(): number };
type PopupMap = {
  getCenter(): PopupMapCoord;
  getLevel(): number;
  getProjection(): {
    containerPointFromCoords(coord: PopupMapCoord): { x: number; y: number };
    coordsFromContainerPoint(point: { x: number; y: number }): PopupMapCoord;
  };
  setCenter(center: PopupMapCoord): void;
  panTo?(center: PopupMapCoord): void;
  setLevel(level: number, options?: { animate: boolean }): void;
  setBounds(bounds: { extend(point: PopupMapCoord): void }, top: number, right: number, bottom: number, left: number): void;
};
type PopupSDK = {
  LatLng: new (lat: number, lng: number) => PopupMapCoord;
  Point: new (x: number, y: number) => { x: number; y: number };
  LatLngBounds: new () => { extend(point: PopupMapCoord): void };
  event?: {
    addListener(target: object, name: string, callback: () => void): void;
    removeListener(target: object, name: string, callback: () => void): void;
  };
};
type PopupCamera = {
  map: PopupMap; before: PopupMapCoord; beforeLevel: number;
  after?: PopupMapCoord; afterLevel?: number; viewport: HTMLElement; placement: "top" | "bottom" | "right";
  moving?: boolean;
  cancelMotion?: () => void;
};

function sameCoordinate(a: PopupMapCoord, b: PopupMapCoord) {
  return Math.abs(a.getLat() - b.getLat()) < 1e-7 &&
    Math.abs(a.getLng() - b.getLng()) < 1e-7;
}

function cameraReachedTarget(map: PopupMap, snapshot: PopupCamera) {
  if (!snapshot.after || snapshot.afterLevel !== map.getLevel()) return false;
  const center = map.getCenter();
  if (sameCoordinate(center, snapshot.after)) return true;
  // The SDK may round the destination to a screen pixel.
  const projection = map.getProjection();
  const current = projection.containerPointFromCoords(center);
  const target = projection.containerPointFromCoords(snapshot.after);
  return Math.hypot(current.x - target.x, current.y - target.y) <= 1.5;
}

function sameCamera(map: PopupMap, snapshot: PopupCamera) {
  return cameraReachedTarget(map, snapshot) ||
    (snapshot.moving === true && snapshot.afterLevel === map.getLevel());
}

function prefersReducedPopupMotion() {
  return typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Native Kakao pan keeps tiles, pins and routes synchronized during motion. */
function movePopupCamera(snapshot: PopupCamera, maps: PopupSDK, target: PopupMapCoord) {
  const map = snapshot.map;
  const wasMoving = snapshot.moving === true;
  snapshot.cancelMotion?.();
  snapshot.after = target;
  snapshot.afterLevel = map.getLevel();

  if (sameCoordinate(map.getCenter(), target)) {
    if (wasMoving) map.setCenter(target);
    return;
  }
  if (prefersReducedPopupMotion() || typeof map.panTo !== "function") {
    map.setCenter(target);
    snapshot.after = map.getCenter();
    return;
  }

  // While panTo is in progress, remember its intended destination rather than
  // mistaking intermediate camera positions for a user drag or zoom.
  snapshot.moving = true;
  snapshot.viewport.dataset.routyPopupMovingUntil = String(Date.now() + 900);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const events = maps.event;
  const canListen = typeof events?.addListener === "function" &&
    typeof events?.removeListener === "function";
  const finish = () => {
    if (snapshot.cancelMotion !== finish) return;
    if (timer !== undefined) clearTimeout(timer);
    if (canListen && events) {
      events.removeListener(map, "idle", onIdle);
      events.removeListener(map, "dragstart", finish);
      events.removeListener(map, "zoom_start", finish);
    }
    snapshot.moving = false;
    snapshot.cancelMotion = undefined;
    snapshot.viewport.dataset.routyPopupMovingUntil = String(Date.now() + 100);
  };
  const onIdle = () => {
    if (cameraReachedTarget(map, snapshot)) {
      snapshot.after = map.getCenter();
      finish();
    }
  };
  snapshot.cancelMotion = finish;
  if (canListen && events) {
    events.addListener(map, "idle", onIdle);
    events.addListener(map, "dragstart", finish);
    events.addListener(map, "zoom_start", finish);
  }
  timer = setTimeout(finish, 900);
  map.panTo(target);
  if (cameraReachedTarget(map, snapshot)) finish();
}

function restorePopupCamera(snapshot: PopupCamera | null) {
  if (!snapshot) return;
  const shouldRestore = sameCamera(snapshot.map, snapshot);
  const wasMoving = snapshot.moving === true;
  snapshot.cancelMotion?.();
  if (!shouldRestore) return;
  snapshot.viewport.dataset.routyPopupMovingUntil = String(Date.now() + 900);
  if (snapshot.placement === "right" && snapshot.map.getLevel() !== snapshot.beforeLevel) {
    snapshot.map.setLevel(snapshot.beforeLevel, { animate: false });
  }
  if (sameCoordinate(snapshot.map.getCenter(), snapshot.before)) {
    if (wasMoving) snapshot.map.setCenter(snapshot.before);
  } else if (!prefersReducedPopupMotion() && typeof snapshot.map.panTo === "function") {
    snapshot.map.panTo(snapshot.before);
  } else {
    snapshot.map.setCenter(snapshot.before);
  }
}

/**
 * Shift the existing map camera upward only for bottom popups. Never call setLevel or setBounds.
 * If a route is taller than the free area, keep the selected pin visible where
 * possible instead of zooming out to force every stop into the smaller space.
 */
function panBottomPopupCamera(
  map: PopupMap,
  maps: PopupSDK,
  points: RoutePoint[],
  upper: number,
  lower: number,
  selectedPinY?: number,
) {
  const projection = map.getProjection();
  if (typeof projection?.containerPointFromCoords !== "function") return;
  if (lower <= 0 || !points.length) return;

  let minY = Infinity, maxY = -Infinity;
  for (const point of points) {
    const screenPoint = projection.containerPointFromCoords(new maps.LatLng(point.lat, point.lng));
    if (!Number.isFinite(screenPoint.y)) continue;
    minY = Math.min(minY, screenPoint.y);
    maxY = Math.max(maxY, screenPoint.y);
  }
  if (!Number.isFinite(maxY)) return;

  // Keep the current horizontal position and move only as far upward as necessary.
  let dy = Math.min(0, lower - maxY);
  if (maxY - minY > lower - upper &&
      selectedPinY !== undefined && Number.isFinite(selectedPinY)) {
    // There is insufficient vertical space at the current scale: give the
    // selected pin priority without ever moving the map downward or zooming.
    dy = Math.min(0, Math.max(dy, upper - selectedPinY));
  }
  if (dy >= 0) return;
  const center = projection.containerPointFromCoords(map.getCenter());
  const target = new maps.Point(center.x, center.y - dy);
  return projection.coordsFromContainerPoint(target);
}

/** Desktop schedule only: place the popup about 50 CSS pixels above the
 * uppermost route point. Pan down only if the toolbar leaves too little room. */
function positionTopPopup(
  map: PopupMap,
  maps: PopupSDK,
  points: RoutePoint[],
  panelHeight: number,
  lower: number,
  pinTop?: number,
  selectedPinY?: number,
): { panelTop: number; target?: PopupMapCoord } {
  const minTop = 64; // Keep the existing map toolbar clear.
  const gap = 50;
  const projection = map.getProjection();
  if (typeof projection?.containerPointFromCoords !== "function" || !points.length) {
    return { panelTop: minTop };
  }

  let minY = Infinity, maxY = -Infinity;
  for (const point of points) {
    const screenPoint = projection.containerPointFromCoords(new maps.LatLng(point.lat, point.lng));
    if (!Number.isFinite(screenPoint.y)) continue;
    minY = Math.min(minY, screenPoint.y);
    maxY = Math.max(maxY, screenPoint.y);
  }
  if (!Number.isFinite(minY)) return { panelTop: minTop };

  // Prefer an exact 50px gap from the route; increase it slightly only when
  // necessary to avoid covering a numbered pin which extends above its anchor.
  const routeTop = pinTop !== undefined && Number.isFinite(pinTop) ? Math.min(minY, pinTop + gap - 4) : minY;
  const maxTop = Math.max(minTop, lower - panelHeight - gap);
  const panelTop = Math.max(minTop, Math.min(maxTop, routeTop - panelHeight - gap));
  const upper = Math.min(lower - 1, panelTop + panelHeight + gap);
  if (lower <= upper) return { panelTop };

  let dy = Math.max(0, upper - routeTop);
  if (maxY - routeTop > lower - upper &&
      selectedPinY !== undefined && Number.isFinite(selectedPinY)) {
    // If the full route cannot fit at the existing zoom, prioritize the active
    // pin rather than zooming out or moving it past the bottom of the viewport.
    dy = Math.max(0, Math.min(dy, lower - selectedPinY));
  }
  if (dy <= 0) return { panelTop };
  const center = projection.containerPointFromCoords(map.getCenter());
  return {
    panelTop,
    target: projection.coordsFromContainerPoint(new maps.Point(center.x, center.y - dy)),
  };
}

function destinationLabel(name = "다음 장소") {
  const title = name.trim() || "다음 장소";
  const last = title.charCodeAt(title.length - 1);
  const final = last >= 0xac00 && last <= 0xd7a3 ? (last - 0xac00) % 28 : 0;
  return `${title}${final && final !== 8 ? "으로" : "로"} 이동`;
}

function PlaceTransport({ route, inline = false }: { route: RouteLine; inline?: boolean }) {
  const label = route.transportLabel || modeName(route.mode);
  return <span className={`place-route-transport place-route-transport-${inline ? "inline" : "below"}`}>
    <span className="place-route-transport-icons" aria-hidden="true">
      {route.mode === "bus" ? <BusFront /> : route.mode === "subway" ? <TramFront /> : route.mode === "transit" ? label === "버스" ? <BusFront /> : label === "지하철" ? <TramFront /> : <><TramFront /><BusFront /></> : route.mode === "car" ? <CarFront /> : route.mode === "bike" ? <Bike /> : route.mode === "walk" ? <Footprints /> : <MapPin />}
    </span>
    <span>{label}</span>
  </span>;
}

const PLACE_SHEET_MOBILE_QUERY = "(max-width: 767px)";
const getMobilePlaceSheet = () =>
  typeof window !== "undefined" && window.matchMedia(PLACE_SHEET_MOBILE_QUERY).matches;
const getServerMobilePlaceSheet = () => false;
function subscribeMobilePlaceSheet(onChange: () => void) {
  const media = window.matchMedia(PLACE_SHEET_MOBILE_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const PLACE_POPUP_TABLET_QUERY = "(min-width: 768px) and (max-width: 1199px)";
const getTabletPlacePopup = () =>
  typeof window !== "undefined" && window.matchMedia(PLACE_POPUP_TABLET_QUERY).matches;
const getServerTabletPlacePopup = () => false;
function subscribeTabletPlacePopup(onChange: () => void) {
  const media = window.matchMedia(PLACE_POPUP_TABLET_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function PlaceRoutePopup({
  selection, onDismiss, mapRef, sdk, sdkRef, topPopupOnDesktop = false,
}: {
  selection: PlaceRouteSelection | null;
  onDismiss: () => void;
  mapRef: { current: unknown };
  sdk?: unknown;
  sdkRef?: { current: unknown };
  topPopupOnDesktop?: boolean;
}) {
  const panelRef = useRef<HTMLElement>(null);
  const cameraRef = useRef<PopupCamera | null>(null);
  const open = selection != null;
  const [presentSelection, setPresentSelection] = useState(selection);
  if (selection && selection !== presentSelection) setPresentSelection(selection);
  const shownSelection = selection ?? presentSelection;

  useEffect(() => {
    if (open || !presentSelection) return;
    const timer = window.setTimeout(() => setPresentSelection(null), 330);
    return () => window.clearTimeout(timer);
  }, [open, presentSelection]);
  const isMobile = useSyncExternalStore(
    subscribeMobilePlaceSheet,
    getMobilePlaceSheet,
    getServerMobilePlaceSheet,
  );
  const isTablet = useSyncExternalStore(
    subscribeTabletPlacePopup,
    getTabletPlacePopup,
    getServerTabletPlacePopup,
  );
  // Tablet keeps its bottom popup. Only the desktop schedule map uses the top.
  // The desktop map tab and mobile portal keep their own layouts.
  const bottomPlacement = !isMobile && isTablet;
  const topPlacement = !isMobile && !isTablet && topPopupOnDesktop;
  const placement = topPlacement ? "top" : bottomPlacement ? "bottom" : "right";

  // Keep the original camera while switching between pins. Restore only if the
  // camera is still the popup's camera (never undo a manual zoom or a new fit).
  useLayoutEffect(() => {
    if (!open) return;
    return () => {
      if (cameraRef.current?.map === mapRef.current) restorePopupCamera(cameraRef.current);
      else cameraRef.current?.cancelMotion?.();
      cameraRef.current = null;
    };
  }, [open, mapRef]);

  useLayoutEffect(() => {
    if (isMobile) {
      // The mobile sheet is outside the map: leave its camera untouched.
      if (cameraRef.current?.map === mapRef.current) restorePopupCamera(cameraRef.current);
      else cameraRef.current?.cancelMotion?.();
      cameraRef.current = null;
      return;
    }
    if (!selection || !panelRef.current) return;
    const panel = panelRef.current;
    const viewport = panel.parentElement;
    const map = mapRef.current as PopupMap | null;
    const maps = (sdk ?? sdkRef?.current) as PopupSDK | null;
    if (!map || !maps || !viewport || typeof map.getCenter !== "function") return;
    const points = selection.points.filter(p => Number.isFinite(p.lat) && Number.isFinite(p.lng));
    const controlRoot = viewport.parentElement ?? viewport;
    const clearanceProperty = "--routy-tablet-popup-clearance";
    const previousClearance = controlRoot.style.getPropertyValue(clearanceProperty);
    const previousPriority = controlRoot.style.getPropertyPriority(clearanceProperty);
    let previousSize = "";
    const fit = () => {
      const width = viewport.clientWidth, height = viewport.clientHeight;
      const key = `${width}:${height}:${panel.offsetWidth}:${placement}:${bottomPlacement ? panel.offsetTop : topPlacement ? panel.offsetHeight : 0}`;
      if (previousSize === key || width < 200 || height < 160) return;
      previousSize = key;

      // Position sibling controls above the actual bottom popup, without resizing
      // the map canvas or adding a second map or scale.
      const popupBottom = Math.max(0, height - panel.offsetTop + 14);
      if (bottomPlacement) controlRoot.style.setProperty(clearanceProperty, `${popupBottom}px`);
      if (!points.length) return;
      if (!cameraRef.current || cameraRef.current.map !== map ||
          cameraRef.current.placement !== placement || !sameCamera(map, cameraRef.current)) {
        cameraRef.current?.cancelMotion?.();
        cameraRef.current = {
          map, before: map.getCenter(), beforeLevel: map.getLevel(), viewport,
          placement,
        };
      }
      // Ignore synthetic pointer-enter events while the SDK is repositioning the pins.
      viewport.dataset.routyPopupMovingUntil = String(Date.now() + 250);
      const snapshot = cameraRef.current;
      if (!snapshot) return;
      if (bottomPlacement || topPlacement) {
        let target: PopupMapCoord | undefined;
        const activePin = viewport.querySelector<HTMLElement>(`[data-routy-pin-order="${selection.order}"]`);
        const selectedPinY = activePin
          ? activePin.getBoundingClientRect().bottom - viewport.getBoundingClientRect().top
          : undefined;
        if (bottomPlacement) {
          // Tablet: keep the entire canvas and move the route above the popup.
          const lower = Math.max(0, height - popupBottom);
          const upper = Math.min(110, Math.round(height * .20), Math.max(0, lower - 54));
          target = panBottomPopupCamera(map, maps, points, upper, lower, selectedPinY);
        } else {
          // Desktop schedule: anchor the popup above the route instead of
          // always pinning it to the top of the map.
          const lower = height - Math.min(52, Math.round(height * .10));
          const viewportTop = viewport.getBoundingClientRect().top;
          const pinTops = Array.from(viewport.querySelectorAll<HTMLElement>("[data-routy-pin-order]"))
            .filter(pin => pin.getClientRects().length > 0)
            .map(pin => pin.getBoundingClientRect().top - viewportTop);
          const pinTop = pinTops.length ? Math.min(...pinTops) : undefined;
          const positioned = positionTopPopup(map, maps, points, panel.offsetHeight, lower, pinTop, selectedPinY);
          panel.style.setProperty("--routy-schedule-popup-top", `${positioned.panelTop}px`);
          target = positioned.target;
        }
        if (target) movePopupCamera(snapshot, maps, target);
        else if (!snapshot.moving) {
          snapshot.after = map.getCenter();
          snapshot.afterLevel = map.getLevel();
        }
      } else {
        // Keep the exact existing right-popup fit and use a native pan to arrive
        // at its calculated center. Kakao setBounds still decides the target level.
        snapshot.cancelMotion?.();
        const startCenter = map.getCenter();
        const bounds = new maps.LatLngBounds();
        points.forEach(p => bounds.extend(new maps.LatLng(p.lat, p.lng)));
        const side = Math.min(38, Math.round(width * .08));
        const top = Math.min(110, Math.round(height * .20));
        const bottom = Math.min(52, Math.round(height * .10));
        const right = Math.min(width - side - 60, panel.offsetWidth + 28);
        if (points.every(point => point.lat === points[0].lat && point.lng === points[0].lng)) {
          // setBounds on a zero-area extent may zoom in excessively.
          map.setCenter(new maps.LatLng(points[0].lat, points[0].lng));
          map.setCenter(map.getProjection().coordsFromContainerPoint(
            new maps.Point(width / 2 + (right - side) / 2, height / 2 + (bottom - top) / 2),
          ));
        } else {
          map.setBounds(bounds, top, Math.max(side, right), bottom, side);
        }
        const targetCenter = map.getCenter();
        if (!prefersReducedPopupMotion() && typeof map.panTo === "function" &&
            !sameCoordinate(startCenter, targetCenter)) {
          // Return to the original center at the already-fitted zoom, then pan.
          map.setCenter(startCenter);
          movePopupCamera(snapshot, maps, targetCenter);
        } else {
          snapshot.after = targetCenter;
          snapshot.afterLevel = map.getLevel();
        }
      }
    };
    fit();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(fit);
    observer?.observe(viewport);
    observer?.observe(panel);
    return () => {
      observer?.disconnect();
      if (bottomPlacement) {
        if (previousClearance) controlRoot.style.setProperty(clearanceProperty, previousClearance, previousPriority);
        else controlRoot.style.removeProperty(clearanceProperty);
      }
    };
  }, [selection, mapRef, sdk, sdkRef, isMobile, bottomPlacement, topPlacement, placement]);

  if (!shownSelection) return null;
  const { stop, order, route } = shownSelection;
  const rows = route ? getRouteHoverRows(route) : [];
  const steps = route && !route.isFallback && (route.mode === "transit" || route.mode === "bus" || route.mode === "subway")
    ? (Array.isArray(route.transitSteps) ? route.transitSteps : []).filter(step => step === "버스" || step === "지하철").join(" → ") : "";
  const note = route?.isFallback ? route.error || "방문 순서만 나타내는 직선 연결선입니다." : route?.mode === "car" ? "교통 상황과 요금제에 따라 달라질 수 있어요." : steps;
  const popup = <S.PlaceRoutePopup
    ref={panelRef}
    data-open={open}
    inert={!open}
    aria-hidden={!open}
    onAnimationEnd={event => {
      if (event.target === event.currentTarget && !open) setPresentSelection(null);
    }}
    data-bottom-placement={bottomPlacement ? "true" : undefined}
    data-top-placement={topPlacement ? "true" : undefined}
    role="dialog"
    aria-label={`${order}번 ${stop.title} 장소 및 다음 이동 정보`}
    onKeyDown={event => { if (event.key === "Escape") onDismiss(); }}
  >
    <span className="place-route-handle" aria-hidden="true" />
    <div className="place-route-heading">
      <span className="place-route-order">{order}</span>
      <strong className="place-route-title">{stop.title}</strong>
      <button type="button" className="place-route-close" aria-label="장소 및 이동 정보 닫기" onClick={onDismiss}><X size={18} /></button>
    </div>
    <div className="place-route-meta">
      <div><Clock3 aria-hidden="true" /><span>일정 시간 <strong>{stop.time || "미정"}</strong></span></div>
      {stop.address?.trim() && <div><MapPin aria-hidden="true" /><span>{stop.address}</span></div>}
      {stop.description?.trim() && <span className="place-route-description" title={stop.description}>{stop.description}</span>}
    </div>
    {route && <div className="place-route-leg">
      <div className="place-route-leg-head">
        <span className="place-route-leg-number">{order} → {order + 1}</span>
        <strong className="place-route-destination">{destinationLabel(route.toName)}</strong>
        <PlaceTransport route={route} inline />
      </div>
      <PlaceTransport route={route} />
      <dl className="place-route-rows">
        {rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}
      </dl>
      {note && <div className="place-route-note">{note}</div>}
    </div>}
  </S.PlaceRoutePopup>;

  // Only mobile uses a body portal so the map card cannot clip the sheet.
  // Keep the footer mounted and measured; the temporary styles disappear on close.
  return isMobile ? createPortal(
    <>
      <Global styles={{
        "@media (max-width: 767px)": {
          '[data-routy-mobile-nav], [aria-label="주 메뉴"][data-compact]': {
            visibility: "hidden",
            pointerEvents: "none",
          },
        },
      }} />
      {popup}
    </>,
    document.body,
  ) : popup;
}
