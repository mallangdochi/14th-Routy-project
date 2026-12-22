import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import tourPhotos from "./api/tour/photos.js";
import tourDetails from "./api/tour/details.js";
import tourRegionPhoto from "./api/tour/region-photo.js";
import {
  lookupTravelRoute,
  validMode,
  validPoint,
} from "./server/travelRouteService.js";

/** 기존 /api 프록시와 경로 API 유지. 관광 API는 배포 핸들러를 그대로 재사용합니다. */
function localTourPhotoApi(): Plugin {
  const handlers = new Map([
    ["/api/tour/photos", tourPhotos],
    ["/api/tour/details", tourDetails],
    ["/api/tour/region-photo", tourRegionPhoto],
  ]);
  return {
    name: "routy-local-tour-photos",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url ?? "/", "http://localhost");
        const handler = handlers.get(url.pathname);
        if (!handler && url.pathname !== "/api/travel/route") return next();
        res.setHeader("Content-Type", "application/json; charset=utf-8");

        if (handler) {
          // Vercel's query/status/json interface, backed by the local Node response.
          // Handlers use only these methods and setHeader; no browser keys are exposed.
          const query: Record<string, string | string[]> = Object.create(null);
          for (const [key, value] of url.searchParams) {
            const previous = query[key];
            query[key] = previous === undefined ? value :
              Array.isArray(previous) ? [...previous, value] : [previous, value];
          }
          const localRequest = { method: req.method, query } as unknown as VercelRequest;
          const localResponse = {
            setHeader: (name: string, value: string) => res.setHeader(name, value),
            status(code: number) {
              res.statusCode = code;
              return this;
            },
            json(data: unknown) {
              res.end(JSON.stringify(data));
              return this;
            },
          } as unknown as VercelResponse;
          try {
            await handler(localRequest, localResponse);
          } catch {
            // Defensive guard for unexpected middleware failures; handler logs safe API diagnostics.
            console.error("[local tour API]", url.pathname, "unexpected_handler_error");
            if (!res.headersSent) {
              res.setHeader("Cache-Control", "no-store");
              res.statusCode = 502;
            }
            if (!res.writableEnded) res.end(JSON.stringify({ message: "관광정보 조회에 실패했습니다." }));
          }
          return;
        }

        // Original route logic and proxy behavior retained.
        if (req.method !== "GET") {
          res.statusCode = 405;
          res.end(JSON.stringify({ message: "GET 요청만 허용됩니다." }));
          return;
        }
        const mode = url.searchParams.get("mode") ?? "";
        const from = {
          lat: Number(url.searchParams.get("fromLat")),
          lng: Number(url.searchParams.get("fromLng")),
        };
        const to = {
          lat: Number(url.searchParams.get("toLat")),
          lng: Number(url.searchParams.get("toLng")),
        };
        if (!validMode(mode) || !validPoint(from) || !validPoint(to)) {
          res.statusCode = 400;
          res.end(JSON.stringify({ message: "교통수단이나 국내 장소 좌표가 올바르지 않습니다." }));
          return;
        }
        if (!process.env.KAKAO_REST_API_KEY?.trim()) {
          res.statusCode = 503;
          res.end(JSON.stringify({ message: "서버에 KAKAO_REST_API_KEY를 설정해 주세요." }));
          return;
        }
        try {
          const route = await lookupTravelRoute(mode, from, to);
          res.setHeader("Cache-Control", "private, max-age=120");
          res.end(JSON.stringify(route));
        } catch (error) {
          res.statusCode = 502;
          res.end(JSON.stringify({
            message: error instanceof Error ? error.message : "경로 조회에 실패했습니다.",
          }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Vite의 클라이언트 import.meta.env로는 노출하지 않는 서버 전용 변수입니다.
  const env = loadEnv(mode, process.cwd(), "");
  if (env.TOUR_API_SERVICE_KEY)
    process.env.TOUR_API_SERVICE_KEY = env.TOUR_API_SERVICE_KEY;
  if (env.KAKAO_REST_API_KEY)
    process.env.KAKAO_REST_API_KEY = env.KAKAO_REST_API_KEY;

  for (const key of ["TOUR_CACHE_DATABASE_URL", "TOUR_CACHE_ENABLED", "TOUR_API_DAILY_LIMIT", "TOUR_API_MINUTE_LIMIT"]) {
    if (env[key] !== undefined) process.env[key] = env[key];
  }
  return {
    plugins: [react(), localTourPhotoApi()],
    envPrefix: ["VITE_"],
    define: {
      "import.meta.env.KAKAO_MAP_KEY": JSON.stringify(env.KAKAO_MAP_KEY || ""),
      "import.meta.env.KAKAO_SHARE_KEY": JSON.stringify(env.KAKAO_SHARE_KEY || ""),
    },
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        "/api": {
          target: "https://14th-routy-project.vercel.app/",
          changeOrigin: true,
          cookieDomainRewrite: "",
        },
      },
    },
  };
});
