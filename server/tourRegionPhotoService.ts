import { normalizePhotoLicense } from "./tourApiPhotoService.js";
import { lookupRegionPhoto as lookupFromTourAPI } from "./tourApiRegionPhotoService.js";
import { EMPTY_PHOTO, safeImageUrl, type PhotoResult } from "./tourPhotoService.js";
export type TourRegionPhoto=PhotoResult;
export async function lookupRegionPhoto(name:string,lat?:number,lng?:number,preferDaum=false,type1Only=false):Promise<TourRegionPhoto>{
  if(preferDaum||!name.trim())return EMPTY_PHOTO;
  const tour=await lookupFromTourAPI(name.trim(),lat,lng,type1Only);
  const image=safeImageUrl(tour.image);
  if(!image||!normalizePhotoLicense(tour.licenseType)||(type1Only&&tour.licenseType!=="Type1")||tour.source!=="한국관광공사 TourAPI")return EMPTY_PHOTO;
  return {image,source:tour.source,title:tour.title,sourceUrl:tour.sourceUrl??null,licenseType:tour.licenseType,attribution:tour.attribution,
    candidates:(tour.images??[image]).flatMap(raw=>{
      const url=safeImageUrl(raw),licenseType=normalizePhotoLicense(tour.photoLicenses?.[raw]);
      return url&&licenseType&&(!type1Only||licenseType==="Type1")?[{image:url,sourceUrl:tour.sourceUrl??null,title:tour.title,licenseType,attribution:tour.photoCredits?.[raw]}]:[];
    })};
}
