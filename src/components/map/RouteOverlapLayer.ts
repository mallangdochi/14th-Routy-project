import type { RouteLine, RouteSelection } from "./RouteMapInfo";
import {
  distanceToSegment,
  separateRouteLanes,
  rectsOverlap,
  type ScreenRect,
  type ScreenPoint,
  type RoutedLane,
} from "./routeOverlapGeometry";

type Coord = { getLat(): number; getLng(): number };
type Projection = {
  containerPointFromCoords(coord: Coord): ScreenPoint;
  coordsFromContainerPoint(point: ScreenPoint): Coord;
};
type MapSurface = { getProjection(): Projection };
type Layer = {
  setMap(map: unknown): void;
  setOptions?(options: Record<string, unknown>): void;
};
type MapEvent = { latLng?: Coord };
type Listener = (event?: MapEvent) => void;
type SDK = {
  LatLng: new (lat: number, lng: number) => Coord;
  Point: new (x: number, y: number) => ScreenPoint;
  Polyline: new (options: Record<string, unknown>) => Layer;
  CustomOverlay: new (options: Record<string, unknown>) => Layer;
  event: {
    addListener(target: object, event: string, listener: Listener): void;
    removeListener(target: object, event: string, listener: Listener): void;
    preventMap?(): void;
  };
};
type Options = {
  sdk: unknown;
  map: unknown;
  container: HTMLElement;
  routes: RouteLine[];
  isTouch: boolean;
  /** Route information is opened exclusively by its originating numbered pin. */
  pinDriven?: boolean;
  onHover: (selection: RouteSelection | null) => void;
  onSelect: (selection: RouteSelection) => void;
  onClear?: () => void;
  pinPositions?: Array<{ lat: number; lng: number }>;
};
const GREEN = "#00565B",
  CORAL = "#EB654B";

/** Owns only route display overlays. All API coordinates, distances and durations remain untouched. */
export function mountRouteOverlapLayer(options: Options): {
  setMap: (map: unknown) => void;
  clearSelection: () => void;
  setActiveOrder: (order: number | null) => void;
} {
  const sdk = options.sdk as SDK,
    map = options.map as MapSurface;
  const routes = options.routes.filter((r) => r.path.length > 1);
  const layers: Layer[] = [];
  let lines = new Map<number, Layer>();
  let lanes: RoutedLane[] = [];
  let selected: number | null = null,
    hovered: number | null = null;
  let disposed = false,
    frame = 0;
  let ignoreMapClickUntil = 0;
  let removeLayerListeners: Array<() => void> = [];
  const info = (index: number): RouteSelection => ({
    kind: "route",
    route: routes[index],
    order: routes[index].order ?? index + 1,
  });
  const listen = (target: object, name: string, fn: Listener) => {
    sdk.event.addListener(target, name, fn);
    removeLayerListeners.push(() => sdk.event.removeListener(target, name, fn));
  };
  const project = (coord: Coord) =>
    map.getProjection().containerPointFromCoords(coord);
  const unproject = (p: ScreenPoint) =>
    map.getProjection().coordsFromContainerPoint(new sdk.Point(p.x, p.y));
  const color = (index: number) =>
    (hovered ?? selected) === index ? CORAL : GREEN;
  const paint = () => {
    lines.forEach((line, index) => {
      line.setOptions?.({
        strokeColor: color(index),
        strokeWeight: routes[index].isFallback ? 4 : 4.5,
        zIndex: (hovered ?? selected) === index ? 2 : 1,
      });
    });
  };
  const choose = (index: number) => {
    selected = index;
    hovered = null;
    paint();
    options.onHover(null);
    options.onSelect(info(index));
  };
  const clearLayers = () => {
    removeLayerListeners.forEach((remove) => {
      remove();
    });
    removeLayerListeners = [];
    layers.forEach((layer) => {
      layer.setMap(null);
    });
    layers.length = 0;
    lines = new Map();
  };
  const makeOverlay = (content: HTMLElement, position: Coord, zIndex = 5) => {
    const overlay = new sdk.CustomOverlay({
      map,
      position,
      content,
      xAnchor: 0.5,
      yAnchor: 0.5,
      zIndex,
    });
    layers.push(overlay);
    return overlay;
  };
  const openAt = (index: number) => {
    ignoreMapClickUntil = Date.now() + 180;
    choose(index);
  };
  const redraw = () => {
    if (disposed) return;
    clearLayers();
    lanes = separateRouteLanes(
      routes.map((route, index) => ({
        index,
        points: route.path.map((p) => project(new sdk.LatLng(p.lat, p.lng))),
      })),
    );
    const pinPoints =
      options.pinPositions ??
      routes.flatMap((route) => [
        route.path[0],
        route.path[route.path.length - 1],
      ]);
    let pinBoxes: ScreenRect[] = pinPoints.map((point) => {
      const p = project(new sdk.LatLng(point.lat, point.lng));
      return { x: p.x - 34, y: p.y - 72, width: 68, height: 84 };
    });
    const bounds = options.container.getBoundingClientRect();
    const displayedBoxes: ScreenRect[] = [];
    options.container
      .querySelectorAll<HTMLElement>("[data-routy-place-pin]")
      .forEach((pin) => {
        const rect = pin.getBoundingClientRect();
        if (rect.width && rect.height)
          displayedBoxes.push({
            x: rect.left - bounds.left - 8,
            y: rect.top - bounds.top - 8,
            width: rect.width + 16,
            height: rect.height + 16,
          });
      });
    if (displayedBoxes.length) pinBoxes = displayedBoxes;
    // White casings first; then all colored strokes so casings cannot hide another leg.
    lanes.forEach((lane) => {
      layers.push(
        new sdk.Polyline({
          map,
          path: lane.points.map(unproject),
          strokeColor: "#FFFFFF",
          strokeWeight: routes[lane.index].isFallback ? 7 : 7,
          strokeOpacity: 0.95,
          strokeStyle: routes[lane.index].isFallback ? "shortdash" : "solid",
          zIndex: 0,
        }),
      );
    });
    lanes.forEach((lane) => {
      const index = lane.index,
        route = routes[index];
      const line = new sdk.Polyline({
        map,
        path: lane.points.map(unproject),
        strokeColor: color(index),
        strokeWeight: route.isFallback ? 4 : 6,
        strokeOpacity: route.isFallback ? 0.65 : 0.96,
        strokeStyle: route.isFallback ? "shortdash" : "solid",
        zIndex: 1,
      });
      layers.push(line);
      lines.set(index, line);
      if (!options.pinDriven) listen(line, "click", () => {
        if (options.isTouch) {
          sdk.event.preventMap?.();
          openAt(index);
        }
      });
      // Direction markers follow the geometry, including reverse trips; no arrows on unqueried straight fallback lines.
      let walked = 0,
        count = 0;
      for (let i = 1; i < lane.points.length && !route.isFallback; i++) {
        const a = lane.points[i - 1],
          b = lane.points[i];
        walked += Math.hypot(b.x - a.x, b.y - a.y);
        if (walked < 85 || count >= 18) continue;
        walked = 0;
        const x = (a.x + b.x) / 2,
          y = (a.y + b.y) / 2;
        if (
          x < 12 ||
          y < 12 ||
          x > options.container.clientWidth - 12 ||
          y > options.container.clientHeight - 12
        )
          continue;
        if (
          pinBoxes.some((box) =>
            rectsOverlap({ x: x - 8, y: y - 8, width: 16, height: 16 }, box),
          )
        )
          continue;
        count++;
        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "›";
        arrow.style.cssText = `display:block;color:#fff;font:bold 24px/14px sans-serif;pointer-events:none;transform:rotate(${Math.atan2(b.y - a.y, b.x - a.x)}rad);text-shadow:0 0 1px ${GREEN};`;
        makeOverlay(arrow, unproject({ x, y }), 1);
      }
    });
    // Segment number badges and their callout connectors are intentionally
    // omitted. Route strokes, direction markers and pin-driven popups remain.
    paint();
  };
  // One hover owner tracks the nearest route segment.
  const setHovered = (index: number | null) => {
    if (hovered === index) return;
    hovered = index;
    paint();
    options.onHover(index === null ? null : info(index));
  };
  const trackPointer = (event: PointerEvent) => {
    if (options.isTouch || event.pointerType === "touch") return;
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("[data-routy-place-pin]")) {
      setHovered(null);
      return;
    }
    const bounds = options.container.getBoundingClientRect();
    const point = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    };
    let closest: number | null = null,
      nearest = 12;
    for (const lane of lanes) {
      for (let i = 1; i < lane.points.length; i++) {
        const distance = distanceToSegment(
          point,
          lane.points[i - 1],
          lane.points[i],
        );
        if (distance < nearest) {
          nearest = distance;
          closest = lane.index;
        }
      }
    }
    setHovered(closest);
  };
  const leaveMap = () => {
    if (!options.isTouch) setHovered(null);
  };
  if (!options.pinDriven) {
    options.container.addEventListener("pointermove", trackPointer, true);
    options.container.addEventListener("pointerleave", leaveMap);
  }
  const refresh = () => {
    if (!disposed && !frame)
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        redraw();
      });
  };
  const clearSelection = () => {
    selected = null;
    hovered = null;
    options.onHover(null);
    options.onClear?.();
    paint();
  };
  const closeOnMap = () => {
    if (Date.now() < ignoreMapClickUntil) return;
    clearSelection();
  };
  options.container.addEventListener("routy-pin-layout", refresh);
  sdk.event.addListener(map, "idle", refresh);
  if (!options.pinDriven) sdk.event.addListener(map, "click", closeOnMap);
  const observer =
    typeof ResizeObserver === "undefined" ? null : new ResizeObserver(refresh);
  observer?.observe(options.container);
  redraw();
  return {
    clearSelection,
    setActiveOrder: (order) => {
      const index = order == null ? -1 : routes.findIndex(route => route.order === order);
      selected = index < 0 ? null : index;
      hovered = null;
      paint();
    },
    setMap: (target) => {
      if (target !== null || disposed) return;
      disposed = true;
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      options.container.removeEventListener("pointermove", trackPointer, true);
      options.container.removeEventListener("pointerleave", leaveMap);
      options.container.removeEventListener("routy-pin-layout", refresh);
      sdk.event.removeListener(map, "idle", refresh);
      if (!options.pinDriven) sdk.event.removeListener(map, "click", closeOnMap);
      clearLayers();
    },
  };
}
