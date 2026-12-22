import { tourErrorDiagnostic, tourErrorStatus, tourQuotaDiagnostic } from "../../server/tourApiPhotoService.js";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { isPhotoKeyConfigured, photoForClientVersion } from "../../server/tourPhotoService.js";
import { lookupRegionPhoto } from "../../server/tourRegionPhotoService.js";

function numeric(value: unknown): number | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;
  const v = Number(value);
  return Number.isFinite(v) ? v : NaN;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ message: "GET 요청만 허용됩니다." });
  }
  const name = typeof req.query.name === "string" ? req.query.name.trim() : "";
  const rawLat = numeric(req.query.lat);
  const rawLng = numeric(req.query.lng);
  const validCoords = rawLat !== undefined && rawLng !== undefined &&
    Number.isFinite(rawLat) && Number.isFinite(rawLng) &&
    rawLat >= 33 && rawLat <= 43 && rawLng >= 124 && rawLng <= 132;
  const lat = validCoords ? rawLat : undefined;
  const lng = validCoords ? rawLng : undefined;
  const preferDaum = req.query.prefer === "daum";
  // 메인 여행 카드만 명시적으로 요청하는 제1유형 전용 모드.
  const type1Only = req.query.license === "Type1";
  if (
    !name ||
    name.length > 80
  ) {
    return res
      .status(400)
      .json({ message: "지역 이름이나 좌표가 올바르지 않습니다." });
  }
  if (!isPhotoKeyConfigured()) {
    return res.status(503).json({
      message:
        "서버에 TOUR_API_SERVICE_KEY가 없습니다.",
    });
  }
  try {
    const result = photoForClientVersion(await lookupRegionPhoto(name, lat, lng, preferDaum, type1Only), req.query.v);
    res.setHeader(
      "Cache-Control",
      result.image && result.source === "한국관광공사 TourAPI" ? "public, s-maxage=300" : "no-store",
    );
    return res.status(200).json(result);
  } catch (error) {
    const status = tourErrorStatus(error);
    console.error("[tour photo lookup]", tourErrorDiagnostic(error));
    res.setHeader("Cache-Control", "no-store");
    if (status === 429) {
      const quota=tourQuotaDiagnostic(error);
      res.setHeader("Retry-After",String(quota.retryAfterSeconds));
      return res.status(429).json({ matchStatus:"API_LIMIT",...quota,message: "이미지 조회 요청이 많습니다. 잠시 후 다시 시도해 주세요." });
    }
    return res
      .status(status)
      .json({ message: "관광공사 지역 이미지 조회에 실패했습니다." });
  }
}
