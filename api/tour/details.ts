import { tourErrorDiagnostic, tourErrorStatus, tourQuotaDiagnostic } from "../../server/tourApiPhotoService.js";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { lookupTourPlaceDetail } from "../../server/tourPlaceDetailService.js";

function numeric(value: unknown): number | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;
  const v = Number(value);
  return Number.isFinite(v) ? v : NaN;
}

// 검색·저장·상세 화면에서 전달하는 카테고리 이름을 동일하게 처리합니다.
function normalizeCategory(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const category = value.trim();
  switch (category) {
    case "관광지":
    case "attraction":
      return "관광";
    case "맛집":
    case "restaurant":
      return "음식점";
    case "cafe":
      return "카페";
    case "accommodation":
      return "숙소";
    case "shopping":
      return "쇼핑";
    default:
      return category || undefined;
  }
}

function isTouristCategoryName(value: string): boolean {
  return /(?:^|>)\s*(?:관광\s*,\s*명소|관광명소|관광지|테마거리|카페거리|음식문화거리|도보여행|문화유적|유적지)\s*(?:>|$)/u.test(value);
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
  const category = normalizeCategory(req.query.category);
  const categoryName = typeof req.query.categoryName === "string"
    ? req.query.categoryName.trim().slice(0, 300)
    : "";
  if (req.query.category !== undefined && (!category || !["관광", "음식점", "카페", "숙소", "쇼핑"].includes(category))) {
    return res.status(400).json({ message: "장소 카테고리가 올바르지 않습니다." });
  }
  const contentTypeId = typeof req.query.contentTypeId === "string" ? req.query.contentTypeId : undefined;
  if (contentTypeId !== undefined && !["12", "14", "15", "25", "28", "32", "38", "39"].includes(contentTypeId)) {
    return res.status(400).json({ message: "관광 유형이 올바르지 않습니다." });
  }
  const lat = numeric(req.query.lat);
  const lng = numeric(req.query.lng);
  // 주소가 없더라도 정상적인 좌표 쌍으로 상세정보를 조회할 수 있습니다.
  const hasValidCoords =
    lat !== undefined && lng !== undefined &&
    Number.isFinite(lat) && Number.isFinite(lng) &&
    lat >= 33 && lat <= 43 && lng >= 124 && lng <= 132;
  if (
    !name ||
    name.length > 80 ||
    (!address && !hasValidCoords) ||
    address.length > 180 ||
    (lat !== undefined && (!Number.isFinite(lat) || lat < 33 || lat > 43)) ||
    (lng !== undefined && (!Number.isFinite(lng) || lng < 124 || lng > 132))
  ) {
    return res
      .status(400)
      .json({ message: "장소 이름, 주소 또는 좌표가 올바르지 않습니다." });
  }
  if (!process.env.TOUR_API_SERVICE_KEY?.trim()) {
    return res
      .status(503)
      .json({
        message:
          "TOUR_API_SERVICE_KEY가 서버에 없습니다.",
          matchStatus:"API_ERROR",
      });
  }
  try {
    // A theme street is an attraction even if the last taxonomy label has
    // the word cafe. Keep original validation and apply the semantic hint only.
    const expectedType = contentTypeId ??
      (isTouristCategoryName(categoryName) ? "관광" : category);
    const kakaoId = typeof req.query.kakaoId === "string" && /^\d{1,20}$/u.test(req.query.kakaoId) ? req.query.kakaoId : undefined;
    const result = await lookupTourPlaceDetail(name, address, lat, lng, expectedType, kakaoId, addresses);
    res.setHeader(
      "Cache-Control",
      result.overview && !result.partial && !result.stale
        ? "public, s-maxage=300, stale-while-revalidate=1800"
        : "no-store",
    );
    return res.status(200).json(result);
  } catch (error) {
    console.error("[tour detail lookup]", tourErrorDiagnostic(error));
    res.setHeader("Cache-Control", "no-store");
    const status = tourErrorStatus(error);
    if(status===429){
      const quota=tourQuotaDiagnostic(error);
      res.setHeader("Retry-After",String(quota.retryAfterSeconds));
      return res.status(429).json({matchStatus:"API_LIMIT",...quota,message:"관광공사 조회가 호출량 제한으로 대기 중입니다."});
    }
    return res
      .status(status)
      .json({ matchStatus:"API_ERROR", message: "장소 상세정보를 불러오지 못했습니다." });
  }
}
