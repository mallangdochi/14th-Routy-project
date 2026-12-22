import { tourErrorDiagnostic, tourErrorStatus, tourQuotaDiagnostic } from "../../server/tourApiPhotoService.js";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import {
  isPhotoKeyConfigured,
  lookupTourImage,
  photoForClientVersion,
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
  const roadAddress = typeof req.query.roadAddress === "string" ? req.query.roadAddress.trim() : "";
  const jibunAddress = typeof req.query.jibunAddress === "string" ? req.query.jibunAddress.trim() : "";
  if ([req.query.roadAddress,req.query.jibunAddress].some(v=>v!==undefined&&(typeof v!=="string"||v.length>180))) {
    return res.status(400).json({message:"장소 주소가 올바르지 않습니다."});
  }
  const address = (typeof req.query.address === "string" ? req.query.address.trim() : "") || roadAddress || jibunAddress;
  const addresses={roadAddress:roadAddress||undefined,jibunAddress:jibunAddress||undefined};
  const rawLat = numeric(req.query.lat);
  const rawLng = numeric(req.query.lng);
  const validCoords = rawLat !== undefined && rawLng !== undefined &&
    Number.isFinite(rawLat) && Number.isFinite(rawLng) &&
    rawLat >= 33 && rawLat <= 43 && rawLng >= 124 && rawLng <= 132;
  const lat = validCoords ? rawLat : undefined;
  const lng = validCoords ? rawLng : undefined;
  const category = typeof req.query.category === "string" &&
    ["관광", "음식점", "카페", "숙소", "쇼핑"].includes(req.query.category) ? req.query.category : undefined;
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
          "서버에 TOUR_API_SERVICE_KEY가 없습니다.",
        matchStatus:"API_ERROR",
      });
  }
  try {
    const kakaoId = typeof req.query.kakaoId === "string" && /^\d{1,20}$/u.test(req.query.kakaoId) ? req.query.kakaoId : undefined;
    const result = photoForClientVersion(await lookupTourImage(name, address, lat, lng, preferDaum, category, kakaoId, addresses), req.query.v);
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
      return res.status(429).json({ matchStatus:"API_LIMIT",...quota, message: "이미지 조회 요청이 많습니다. 잠시 후 다시 시도해 주세요." });
    }
    return res
      .status(status)
      .json({ matchStatus:"API_ERROR", message: "관광공사 이미지 조회에 실패했습니다." });
  }
}
