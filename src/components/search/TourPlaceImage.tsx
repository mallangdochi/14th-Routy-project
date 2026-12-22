import SearchMascot from "../../assets/z2.webp";
import { TourPhotoFrame, tourPhotoImageStyle } from "../../api/TourPhotoCredit";
import type { SavedPlace } from "../../data/saved";
import { useTourPhoto } from "../../api/useTourPhoto";
import * as S from "./SearchStyle";

export type SearchPlace = SavedPlace & { lat?: number; lng?: number };

export default function TourPlaceImage({ place }: { place: SearchPlace }) {
  const photo = useTourPhoto(
    {
      name: place.name,
      kakaoId: place.id,
      address: place.address,
      category: place.category,
      lat: place.lat,
      lng: place.lng,
    },
    { lazy: true },
  );
  return (
    <TourPhotoFrame attribution={photo.attribution} licenseType={photo.licenseType}>
    <S.PlaceImage
      ref={photo.ref}
      src={photo.image ?? SearchMascot}
      alt={
        photo.image ? `${place.name} 관련 사진` : `${place.name} 기본 이미지`
      }
      title={photo.attribution ?? undefined}
          style={tourPhotoImageStyle(photo.licenseType)}
      loading="lazy"
      onError={() => photo.onError()}
    />
    </TourPhotoFrame>
  );
}
