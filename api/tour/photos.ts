import type { VercelRequest, VercelResponse } from "@vercel/node";
import {
  isPhotoKeyConfigured,
  lookupTourImage,
} from "../../server/tourPhotoService.js";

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
  const address =
    typeof req.query.address === "string" ? req.query.address.trim() : "";
  const rawLat = numeric(req.query.lat);
  const rawLng = numeric(req.query.lng);
  const validCoords = rawLat !== undefined && rawLng !== undefined &&
    Number.isFinite(rawLat) && Number.isFinite(rawLng) &&
    rawLat >= 33 && rawLat <= 43 && rawLng >= 124 && rawLng <= 132;
  const lat = validCoords ? rawLat : undefined;
  const lng = validCoords ? rawLng : undefined;
  const category = typeof req.query.category === "string" &&
    ["관광", "음식점", "카페", "숙소"].includes(req.query.category) ? req.query.category : undefined;
  const preferDaum = req.query.prefer === "daum";
  if (
    !name ||
    name.length > 80 ||
    address.length > 180
  ) {
    return res
      .status(400)
      .json({ message: "장소 이름, 주소 또는 좌표가 올바르지 않습니다." });
  }
  if (!isPhotoKeyConfigured()) {
    return res
      .status(503)
      .json({
        message:
          "사진 조회용 API 키(TOUR_API_SERVICE_KEY 또는 KAKAO_REST_API_KEY)가 서버에 없습니다.",
      });
  }
  try {
    const result = await lookupTourImage(name, address, lat, lng, preferDaum, category);
    res.setHeader(
      "Cache-Control",
      result.image && result.source === "한국관광공사 TourAPI" ? "public, s-maxage=300" : "no-store",
    );
    return res.status(200).json(result);
  } catch (error) {
    const reason = error instanceof Error ? error.message : "";
    const safeReason = /^(?:DAUM_IMAGE_HTTP_\d{3}|PHOTO_SERVICE_NOT_CONFIGURED|REGION_IMAGE_SERVICE_NOT_CONFIGURED|KAKAO_REST_API_KEY_MISSING)$/.test(reason)
      ? reason : error instanceof Error ? error.name : "UnknownError";
    console.error("[tour photo lookup]", safeReason);
    res.setHeader("Cache-Control", "no-store");
    if (reason === "DAUM_IMAGE_HTTP_429") {
      return res.status(429).json({ message: "이미지 조회 요청이 많습니다. 잠시 후 다시 시도해 주세요." });
    }
    return res
      .status(502)
      .json({ message: "관광공사/다음 이미지 조회에 실패했습니다." });
  }
}
