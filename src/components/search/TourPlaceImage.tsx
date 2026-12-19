import { useState } from "react";
import type { SavedPlace } from "../../data/saved";
import { useTourPhoto } from "../../api/useTourPhoto";
import * as S from "./SearchStyle";

export type SearchPlace = SavedPlace & { lat?: number; lng?: number };

export default function TourPlaceImage({ place }: { place: SearchPlace }) {
  const [imageNode, setImageNode] = useState<HTMLImageElement | null>(null);
  const photo = useTourPhoto(
    {
      name: place.name,
      address: place.address,
      category: place.category,
      lat: place.lat,
      lng: place.lng,
    },
    { lazy: true, target: imageNode },
  );
  return (
    <S.PlaceImage
      ref={setImageNode}
      src={photo.image ?? place.image}
      alt={
        photo.image ? `${place.name} 관련 사진` : `${place.name} 기본 이미지`
      }
      title={
        photo.source
          ? `${photo.source} · ${photo.source === "다음 이미지 검색" ? "장소 일치 및 사용 권한을 확인해 주세요" : "관광지 사진"}`
          : undefined
      }
      loading="lazy"
      onError={() => photo.onError()}
    />
  );
}
