import type { PlaceAddresses, MatchMetadata } from "./tourPlaceMatchService.js";
/** Server only. General search images are deliberately disabled. */
import { lookupTourImage as lookupFromTourAPI, safePhotoURL, isTourKeyConfigured, normalizePhotoLicense, type TourPhotoLicense } from "./tourApiPhotoService.js";
export type PhotoSource = "한국관광공사 TourAPI" | "다음 이미지 검색" | null;
export type PhotoCandidate = { image:string; sourceUrl:string|null; title:string|null; licenseType?:TourPhotoLicense; attribution?:string };
export type PhotoResult = Partial<MatchMetadata> & { photoStatus?:"PROVIDED"|"NO_LICENSED_IMAGE"|"NOT_FOUND"|"AMBIGUOUS"|"CLIENT_LICENSE_UNSUPPORTED"; image:string|null; source:PhotoSource; sourceUrl:string|null; title:string|null;
  candidates?:PhotoCandidate[]; contentId?:string; contentTypeId?:string; licenseType?:TourPhotoLicense; attribution?:string };
export type TourPhotoResult=PhotoResult;
export type DaumImageResult=PhotoResult;
export type DaumDocument={thumbnail_url?:string;image_url?:string;doc_url?:string;display_sitename?:string;width?:number;height?:number};
export type ImageSearchContext={name:string;address?:string;kind?:"place"|"region"};
export const EMPTY_PHOTO:PhotoResult={image:null,source:null,sourceUrl:null,title:null};
export const isPhotoKeyConfigured=isTourKeyConfigured;
export {isTourKeyConfigured};
export const safeImageUrl=safePhotoURL;
// Legacy exports are intentionally inert to avoid a build failure in older callers.
export function selectDaumImage(_documents:DaumDocument[],_context?:ImageSearchContext):PhotoResult{return EMPTY_PHOTO;}
export async function lookupDaumImage(_query:string,_context?:ImageSearchContext):Promise<PhotoResult>{return EMPTY_PHOTO;}
export async function lookupDaumImageForPlace(_name:string,_address:string,_category?:string):Promise<PhotoResult>{return EMPTY_PHOTO;}
export async function lookupTourImage(name:string,address:string,lat?:number,lng?:number,preferDaum=false,category?:string,kakaoId?:string,addresses?:PlaceAddresses):Promise<PhotoResult>{
  if(preferDaum || !name.trim()) return EMPTY_PHOTO;
  const result=await lookupFromTourAPI(name,address,lat,lng,category,kakaoId,addresses);
  const image=safePhotoURL(result.image);
  const meta:Partial<MatchMetadata>={matchStatus:result.matchStatus,matchedName:result.matchedName,matchSource:result.matchSource,
    parentName:result.parentName,parentContentId:result.parentContentId,parentContentTypeId:result.parentContentTypeId,parentEvidence:result.parentEvidence,diagnostics:result.diagnostics};
  if(!image || !normalizePhotoLicense(result.licenseType) || result.source!=="한국관광공사 TourAPI")
    return {...EMPTY_PHOTO,...meta,photoStatus:result.photoStatus,contentId:result.contentId,contentTypeId:result.contentTypeId};
  return { ...meta,photoStatus:result.photoStatus,image,source:result.source,sourceUrl:result.sourceUrl??null,title:result.matchStatus==="PARENT_MATCH"?name:result.contentTitle??name,
    licenseType:result.licenseType,attribution:result.attribution,contentId:result.contentId,contentTypeId:result.contentTypeId,
    candidates:(result.images??[image]).flatMap(raw=>{
      const u=safePhotoURL(raw), licenseType=normalizePhotoLicense(result.photoLicenses?.[raw]);
      return u&&licenseType?[{image:u,sourceUrl:result.sourceUrl??null,title:result.matchStatus==="PARENT_MATCH"?name:result.contentTitle??name,licenseType,attribution:result.photoCredits?.[raw]}]:[];
    })};
}

/** Older deployed clients may crop images. Send Type3 only to the renderer that declares v2. */
export function photoForClientVersion(photo:PhotoResult, version:unknown):PhotoResult {
  if(version==="tour-licensed-v2" || !photo.image)return photo;
  const candidates=(photo.candidates??[]).filter(c=>c.licenseType==="Type1");
  if(photo.licenseType==="Type1")return {...photo,candidates};
  const first=candidates[0];
  return first?{...photo,...first,candidates}:{...photo,image:null,source:null,sourceUrl:null,licenseType:undefined,attribution:undefined,candidates:[],photoStatus:"CLIENT_LICENSE_UNSUPPORTED"};
}
