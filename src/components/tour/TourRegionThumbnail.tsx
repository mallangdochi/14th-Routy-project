import { useTourPhoto } from "../../api/useTourPhoto";
import { MapPin } from "lucide-react";
import type { TravelRegion } from "../../data/regions";

/** 지역 사진 및 대체 이미지 조회는 공통 훅에서 처리합니다. */
export default function TourRegionThumbnail({
  region,
  size = 48,
}: {
  region: TravelRegion | null;
  size?: number;
}) {
  const photo = useTourPhoto(
    region
      ? {
          name: region.name,
          lat: region.latitude,
          lng: region.longitude,
          kind: "region",
        }
      : null,
  );
  const image = photo.image;
  const title = photo.title ?? region?.name ?? "여행 지역";

  return (
    <span
      className="routy-region-thumbnail"
      title={
        image
          ? `${title} · ${photo.source ?? "외부 이미지"}${photo.source === "다음 이미지 검색" ? " (실제 장소와 다를 수 있음)" : ""}`
          : "해당 지역 사진이 없어 기본 아이콘을 표시합니다."
      }
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "0 0 auto",
        width: size,
        height: size,
        borderRadius: 9,
        backgroundColor: "#E8F1EF",
        overflow: "hidden",
      }}
    >
      {image ? (
        <img
          src={image}
          alt={`${title} 관련 사진`}
          loading="lazy"
          onError={() => photo.onError()}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <MapPin aria-hidden="true" size={Math.min(24, size / 2)} color="#0A414B" />
      )}
    </span>
  );
}
