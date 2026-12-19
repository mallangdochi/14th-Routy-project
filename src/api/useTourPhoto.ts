import { useEffect, useState } from "react";

export type TourPhotoInput = {
  name: string;
  address?: string;
  category?: string;
  lat?: number | null;
  lng?: number | null;
  kind?: "place" | "region";
  fallback?: string | null;
};
type Photo = { source: string | null; title: string | null; urls: string[] };
const EMPTY: Photo = { source: null, title: null, urls: [] };
const VERSION = "common-photos-6";
const cache = new Map<string, { photo: Photo; expires: number }>();
const pending = new Map<string, Promise<Photo>>();
const failed = new Map<string, number>();
const waiters: (() => void)[] = [];
let running = 0;

async function withSlot<T>(task: () => Promise<T>): Promise<T> {
  if (running < 4) running += 1;
  else await new Promise<void>(resolve => waiters.push(resolve));
  try { return await task(); }
  finally {
    const next = waiters.shift();
    if (next) next();
    else running -= 1;
  }
}

function categoryName(category?: string): string {
  if (category === "attraction" || category === "관광지" || category === "관광") return "관광";
  if (category === "restaurant" || category === "맛집" || category === "음식점") return "음식점";
  if (category === "cafe" || category === "카페") return "카페";
  if (category === "accommodation" || category === "숙소") return "숙소";
  return "";
}

function paramsFor(input: TourPhotoInput, preferDaum = false) {
  const params = new URLSearchParams({ name: input.name.trim(), v: VERSION });
  if (input.kind !== "region") {
    params.set("address", (input.address ?? "").trim());
    const category = categoryName(input.category);
    if (category) params.set("category", category);
  }
  if (typeof input.lat === "number" && typeof input.lng === "number" &&
      Number.isFinite(input.lat) && Number.isFinite(input.lng) &&
      input.lat >= 33 && input.lat <= 43 && input.lng >= 124 && input.lng <= 132) {
    params.set("lat", String(input.lat)); params.set("lng", String(input.lng));
  }
  if (preferDaum) params.set("prefer", "daum");
  return params;
}

function requestUrl(input: TourPhotoInput, preferDaum = false) {
  const route = input.kind === "region" ? "region-photo" : "photos";
  return `/api/tour/${route}?${paramsFor(input, preferDaum)}`;
}

function httpsImage(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try { const url = new URL(value); return url.protocol === "https:" ? url.toString() : null; }
  catch { return null; }
}

function parsePhoto(body: unknown): Photo {
  if (!body || typeof body !== "object") return EMPTY;
  const data = body as { image?: unknown; source?: unknown; title?: unknown; candidates?: unknown[] };
  const urls = [data.image, ...(Array.isArray(data.candidates) ? data.candidates.slice(0, 10).map(candidate =>
    candidate && typeof candidate === "object" ? (candidate as { image?: unknown }).image : null) : [])]
    .map(httpsImage).filter((url): url is string => Boolean(url));
  return { urls: [...new Set(urls)], source: typeof data.source === "string" ? data.source : null,
    title: typeof data.title === "string" ? data.title : null };
}

async function request(url: string): Promise<Photo> {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    let res: Response;
    try { res = await fetch(url); }
    catch (error) {
      if (attempt === 1) throw error;
      await new Promise<void>(resolve => setTimeout(resolve, 700));
      continue;
    }
    if (res.ok) return parsePhoto(await res.json());
    if (attempt === 0 && [500, 502, 504].includes(res.status)) {
      await new Promise<void>(resolve => setTimeout(resolve, 700));
      continue;
    }
    throw new Error(`PHOTO_HTTP_${res.status}`);
  }
  return EMPTY;
}

function loadPhoto(input: TourPhotoInput, preferDaum = false): Promise<Photo> {
  const url = requestUrl(input, preferDaum);
  const cached = cache.get(url);
  if (cached && cached.expires > Date.now()) return Promise.resolve(cached.photo);
  const active = pending.get(url);
  if (active) return active;
  const task = withSlot(() => request(url)).then(photo => {
    if (cache.size >= 500) cache.delete(cache.keys().next().value ?? "");
    cache.set(url, { photo, expires: Date.now() +
      (photo.urls.length && photo.source === "한국관광공사 TourAPI" ? 30 * 60 * 1000 : 15 * 1000) });
    return photo;
  }).catch(() => EMPTY).finally(() => pending.delete(url));
  pending.set(url, task);
  return task;
}

function knownFailed(key: string, url: string) {
  return (failed.get(JSON.stringify([key, url])) ?? 0) > Date.now();
}

function markFailed(key: string, url: string) {
  if (failed.size >= 800) failed.delete(failed.keys().next().value ?? "");
  failed.set(JSON.stringify([key, url]), Date.now() + 5 * 60 * 1000);
}

type State = { key: string; first: Photo; second?: Photo; broken: string[]; loadingFallback: boolean };

/** Shared image loading only: never modifies saved place data, coordinates or itinerary state. */
export function useTourPhoto(
  input: TourPhotoInput | null,
  options: { lazy?: boolean; target?: HTMLImageElement | null } = {},
) {
  const key = input ? requestUrl(input) : "";
  // The component owns its callback ref. This hook only receives the DOM
  // target as effect input and returns image data/handlers, never a ref.
  const { target: imageNode = null } = options;
  const lazy = options.lazy === true;
  const [state, setState] = useState<State | null>(null);
  const first = state?.key === key ? state.first : EMPTY;
  const second = state?.key === key ? state.second : undefined;
  const broken = state?.key === key ? state.broken : [];
  const active = second ?? first;
  const failedHere = (url: string) => broken.includes(url);
  const resolved = active.urls.find(url => !failedHere(url)) ?? null;
  const stored = input?.fallback && !/^http:\/\//i.test(input.fallback) && !failedHere(input.fallback) ? input.fallback : null;
  const image = resolved ?? stored;
  const source = resolved ? active.source : null;

  useEffect(() => {
    if (!input?.name.trim()) return;
    // Lazy callers attach the callback to a real img during commit.
    if (lazy && !imageNode) return;
    let live = true;
    let observer: IntersectionObserver | undefined;
    const load = () => {
      void loadPhoto(input).then(async photo => {
        if (!live) return;
        const previouslyFailed = photo.urls.filter(url => knownFailed(key, url));
        const allFailed = photo.urls.length > 0 && previouslyFailed.length === photo.urls.length;
        setState(previous => ({
          key, first: photo, broken: [...new Set([
            ...(previous?.key === key ? previous.broken : []),
            ...previouslyFailed,
          ])],
          loadingFallback: allFailed && photo.source === "한국관광공사 TourAPI",
        }));
        if (allFailed && photo.source === "한국관광공사 TourAPI") {
          const alternative = await loadPhoto(input, true);
          if (live) setState(previous => previous?.key === key
            ? { ...previous, second: alternative, loadingFallback: false } : previous);
        }
      });
    };
    if (lazy && imageNode && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) { observer?.disconnect(); load(); }
      }, { rootMargin: "250px 0px" });
      observer.observe(imageNode);
    } else load();
    return () => { live = false; observer?.disconnect(); };
    // All request fields are encoded in the key; fallback changes do not require a fetch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, lazy, imageNode]);

  const hasSecondary = Boolean(second);
  // An initially cached Daum result receives one bounded TourAPI recheck.
  useEffect(() => {
    if (!input || first.source !== "다음 이미지 검색" || second) return;
    let live = true;
    const timer = setTimeout(() => {
      cache.delete(key);
      void loadPhoto(input).then(photo => {
        if (live && photo.source === "한국관광공사 TourAPI" && photo.urls.length) {
          const usable = photo.urls.filter(url => !knownFailed(key, url));
          if (usable.length) {
            setState(previous => previous?.key === key
              ? { ...previous, first: { ...photo, urls: usable } }
              : previous);
          }
        }
      });
    }, 30000);
    return () => { live = false; clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, first.source, hasSecondary]);

  const onError = (url = image) => {
    if (!input || !url || failedHere(url)) return;
    markFailed(key, url);
    const remaining = active.urls.some(candidate => candidate !== url && !failedHere(candidate));
    const retryDaum = !remaining && !second && active.source === "한국관광공사 TourAPI" &&
      !(state?.key === key && state.loadingFallback);
    setState(previous => {
      const current = previous?.key === key ? previous : { key, first: EMPTY, broken: [], loadingFallback: false };
      return { ...current, broken: [...new Set([...current.broken, url])], loadingFallback: current.loadingFallback || retryDaum };
    });
    if (retryDaum) {
      void loadPhoto(input, true).then(photo => {
        setState(previous => previous?.key === key ? { ...previous, second: photo, loadingFallback: false } : previous);
      });
    }
  };
  return { image, resolved, source, title: active.title, onError, candidates: active.urls.filter(url => !failedHere(url)) };
}
