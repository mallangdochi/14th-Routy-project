import { useCallback, useEffect, useState } from "react";
import {createTourPhotoRequestQueue,readPhotoLimit} from "./tourPhotoRequestQueue";
export type TourPhotoInput = { name:string; address?:string; roadAddress?:string; jibunAddress?:string; category?:string; lat?:number|null; lng?:number|null;
  kind?:"place"|"region"; requiredLicense?:"Type1"; fallback?:string|null; kakaoId?:string|null };
export type TourPhotoLicense = "Type1" | "Type3";
type Candidate = {image:string; attribution:string; sourceUrl:string;licenseType:TourPhotoLicense};
export type TourMatchStatus = "EXACT_MATCH"|"NORMALIZED_MATCH"|"ADDRESS_MATCH"|"LOCATION_MATCH"|"PARENT_MATCH"|"AMBIGUOUS"|"NOT_FOUND"|"API_LIMIT"|"API_ERROR";
type Photo = {matchStatus?:TourMatchStatus;photoStatus?:string;parentName?:string;parentContentId?:string;source:string|null;title:string|null; candidates:Candidate[];contentId?:string;contentTypeId?:string};
const EMPTY:Photo={source:null,title:null,candidates:[]};
const VERSION="tour-licensed-v2";
const cache=new Map<string,{photo:Photo;expires:number}>();
type Attempt={photo:Photo;localMinute?:boolean};
type Consumer=()=>boolean;
type PendingPhoto={promise:Promise<Photo>;consumers:Set<Consumer>};
const pending=new Map<string,PendingPhoto>();
const failed=new Map<string,{until:number;status:"API_LIMIT"|"API_ERROR";reason?:string}>();
const queue=createTourPhotoRequestQueue<Attempt>();
const MAX_LOCAL_RETRIES=2;
export function safeLocalTourFallback(value?:string|null):string|null{
  // Old saved arbitrary remote image URLs have no verified license. Never redisplay them.
  return typeof value==="string" && /^\/(?:src\/)?assets\/[\w./%~-]+(?:\?[^#]*)?$/u.test(value) &&
    !value.includes("..") && !/%(?:2e|2f|5c)/i.test(value) ? value : null;
}
function categoryName(category?:string):string{
  if(["attraction","관광지","관광"].includes(category??""))return "관광";
  if(["restaurant","맛집","음식점"].includes(category??""))return "음식점";
  if(["cafe","카페"].includes(category??""))return "카페";
  if(["accommodation","숙소"].includes(category??""))return "숙소";
  if(["shopping","쇼핑"].includes(category??""))return "쇼핑";
  return "";
}
function requestUrl(input:TourPhotoInput):string{
  const params=new URLSearchParams({name:input.name.trim(),v:VERSION});
  if(input.kind==="region"&&input.requiredLicense==="Type1")params.set("license","Type1");
  if(input.kind!=="region"){
    params.set("match","priority-v3");
    params.set("address",(input.address??input.roadAddress??input.jibunAddress??"").trim());
    if(input.roadAddress?.trim())params.set("roadAddress",input.roadAddress.trim());
    if(input.jibunAddress?.trim())params.set("jibunAddress",input.jibunAddress.trim());
    const category=categoryName(input.category);
    if(category)params.set("category",category);
    const kakaoId=input.kakaoId?.replace(/^kakao-/u,"");
    if(kakaoId&&/^\d{1,20}$/u.test(kakaoId))params.set("kakaoId",kakaoId);
  }
  if(typeof input.lat==="number"&&typeof input.lng==="number"&&Number.isFinite(input.lat)&&Number.isFinite(input.lng)&&
      input.lat>=33&&input.lat<=43&&input.lng>=124&&input.lng<=132){
    params.set("lat",String(input.lat));params.set("lng",String(input.lng));
  }
  return `/api/tour/${input.kind==="region"?"region-photo":"photos"}?${params}`;
}
function officialUrl(value:unknown):string|null{
  if(typeof value!=="string")return null;
  try{const u=new URL(value);return u.protocol==="https:"&&!u.username&&!u.password&&!u.port&&
    (u.hostname==="visitkorea.or.kr"||u.hostname.endsWith(".visitkorea.or.kr")||u.hostname==="knto.or.kr"||u.hostname.endsWith(".knto.or.kr"))?u.href:null;
  }catch{return null;}
}
export function parsePhoto(body:unknown):Photo{
  if(!body||typeof body!=="object")return EMPTY;
  const data=body as Record<string,unknown>;
  const allowedStatuses:TourMatchStatus[]=["EXACT_MATCH","NORMALIZED_MATCH","ADDRESS_MATCH","LOCATION_MATCH","PARENT_MATCH","AMBIGUOUS","NOT_FOUND","API_LIMIT","API_ERROR"];
  const meta={matchStatus:allowedStatuses.includes(data.matchStatus as TourMatchStatus)?data.matchStatus as TourMatchStatus:undefined,
    photoStatus:typeof data.photoStatus==="string"?data.photoStatus:undefined,
    parentName:typeof data.parentName==="string"?data.parentName:undefined,
    parentContentId:typeof data.parentContentId==="string"?data.parentContentId:undefined,
    contentId:typeof data.contentId==="string"?data.contentId:undefined,contentTypeId:typeof data.contentTypeId==="string"?data.contentTypeId:undefined};
  if(data.source!=="한국관광공사 TourAPI"||(data.licenseType!=="Type1"&&data.licenseType!=="Type3"))return {...EMPTY,...meta};
  const candidates:Candidate[]=[];
  for(const row of [data,...(Array.isArray(data.candidates)?data.candidates.slice(0,10):[])]){
    if(!row||typeof row!=="object")continue;
    const item=row as Record<string,unknown>,image=officialUrl(item.image);
    const licenseType=item.licenseType;
    if((licenseType!=="Type1"&&licenseType!=="Type3")||!image)continue;
    const index=candidates.findIndex(c=>c.image===image);
    if(index>=0 && (licenseType!=="Type3"||candidates[index].licenseType==="Type3"))continue;
    const candidate:Candidate={image,licenseType,attribution:typeof item.attribution==="string"&&item.attribution.trim()?item.attribution:`사진: 한국관광공사 · 공공누리 제${licenseType==="Type3"?3:1}유형`,
      sourceUrl:officialUrl(item.sourceUrl)??"https://api.visitkorea.or.kr/"};
    if(index>=0)candidates[index]=candidate;else candidates.push(candidate);
  }
  return {...meta,source:candidates.length?"한국관광공사 TourAPI":null,title:typeof data.title==="string"?data.title:null,candidates,
    contentId:typeof data.contentId==="string"?data.contentId:undefined,contentTypeId:typeof data.contentTypeId==="string"?data.contentTypeId:undefined};
}
function loadPhoto(url:string,isActive:Consumer=()=>true):Promise<Photo>{
  const saved=cache.get(url);
  if(saved&&saved.expires>Date.now())return Promise.resolve(saved.photo);
  if(!isActive())return Promise.resolve(EMPTY);
  const existing=pending.get(url);
  if(existing){existing.consumers.add(isActive);return existing.promise;}
  const consumers=new Set<Consumer>([isActive]);
  const needed=()=>[...consumers].some(consumer=>consumer());
  const stale=saved?.photo.candidates.length && saved.expires+30*60_000>Date.now()?saved.photo:EMPTY;
  const blocked=()=>{
    const entry=failed.get(url);
    if(!entry||entry.until<=Date.now())return undefined;
    // Local-minute jobs can wait for the shared queue, not return an
    // irreversible empty result. Other quota errors never auto-retry.
    if(entry.reason==="LOCAL_MINUTE_LIMIT"&&!stale.candidates.length)return undefined;
    return stale.candidates.length?stale:{...EMPTY,matchStatus:entry.status};
  };
  const backoff=blocked();if(backoff)return Promise.resolve(backoff);
  const task=(async():Promise<Photo>=>{
    let last:Photo=EMPTY;
    for(let attempt=0;attempt<=MAX_LOCAL_RETRIES;attempt++){
      if(!needed())return last;
      const result=await queue.run(async()=>{
        const backoff=blocked();if(backoff)return {photo:backoff};
        const cached=cache.get(url);
        if(cached&&cached.expires>Date.now())return {photo:cached.photo};
        const response=await fetch(url,{signal:AbortSignal.timeout(18000)});
        if(response.status===429){
          const limit=await readPhotoLimit(response);
          if(failed.size>=500)failed.delete(failed.keys().next().value??"");
          const localMinute=limit.reason==="LOCAL_MINUTE_LIMIT"&&limit.waitMs<=65_000;
          failed.set(url,{until:Date.now()+limit.waitMs,status:"API_LIMIT",reason:localMinute?limit.reason:undefined});
          if(localMinute)queue.pauseForLocalMinute(limit.waitMs);
          return {photo:stale.candidates.length?stale:{...EMPTY,matchStatus:"API_LIMIT" as const},localMinute};
        }
        if(!response.ok)throw new Error(`PHOTO_HTTP_${response.status}`);
        const photo=parsePhoto(await response.json());
        if(cache.size>=500)cache.delete(cache.keys().next().value??"");
        cache.set(url,{photo,expires:Date.now()+(photo.candidates.length?30*60_000:60_000)});
        failed.delete(url);
        return {photo};
      },needed,{photo:last});
      last=result.photo;
      if(!result.localMinute||last.candidates.length||!needed())return last;
      // Bounded retries: only the explicitly local one-minute bucket.
      // Retry joins the back of the shared queue after its cooldown.
      if(attempt===MAX_LOCAL_RETRIES){
        const entry=failed.get(url);
        if(entry)failed.set(url,{...entry,reason:undefined});
        return last;
      }
    }
    return last;
  })().catch(()=>{
    // Transient errors and other quota limits never trigger a retry loop.
    if(failed.size>=500)failed.delete(failed.keys().next().value??"");
    failed.set(url,{until:Date.now()+30000,status:"API_ERROR"});
    return stale.candidates.length?stale:{...EMPTY,matchStatus:"API_ERROR" as const};
  }).finally(()=>pending.delete(url));
  pending.set(url,{promise:task,consumers});return task;
}
type State={key:string;photo:Photo;broken:string[]};
export function useTourPhoto(input:TourPhotoInput|null,options:{lazy?:boolean;target?:HTMLImageElement|null}={}){
  const key=input?requestUrl(input):"";
  const [node,setNode]=useState<HTMLImageElement|null>(null);
  const ref=useCallback((value:HTMLImageElement|null)=>setNode(value),[]);
  const target=options.target??node;
  const lazy=options.lazy===true;
  const [state,setState]=useState<State|null>(null);
  const active=state?.key===key?state.photo:EMPTY;
  const broken=state?.key===key?state.broken:[];
  const candidates=input?.kind==="region"&&input.requiredLicense==="Type1"
    ? active.candidates.filter(c=>c.licenseType==="Type1")
    : active.candidates;
  const current=candidates.find(c=>!broken.includes(c.image));
  const fallback=safeLocalTourFallback(input?.fallback);
  const image=current?.image??(fallback&&!broken.includes(fallback)?fallback:null);
  useEffect(()=>{
    if(!input?.name.trim()||!key||(lazy&&!target))return;
    let live=true,visible=!lazy,inFlight=false;
    let observer:IntersectionObserver|undefined;
    const needed=()=>live&&visible;
    const load=()=>{
      if(inFlight||!needed())return;
      inFlight=true;
      void loadPhoto(key,needed).then(photo=>{
        if(needed())setState(prev=>({key,photo,broken:prev?.key===key?prev.broken:[]}));
      }).finally(()=>{inFlight=false;});
    };
    if(lazy&&target&&typeof IntersectionObserver!=="undefined"){
      observer=new IntersectionObserver(entries=>{
        visible=entries.some(e=>e.isIntersecting);
        if(visible)load();else queue.prune();
      },{rootMargin:"150px 0px"});
      observer.observe(target);
    }else{visible=true;load();}
    return()=>{live=false;observer?.disconnect();queue.prune();};
    // key encodes all request inputs; fallback changes do not require a fetch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[key,lazy,target]);
  const onError=(url=image)=>{
    if(!url||broken.includes(url))return;
    setState(prev=>{
      const old=prev?.key===key?prev:{key,photo:EMPTY,broken:[]};
      return {...old,broken:[...new Set([...old.broken,url])]};
    });
  };
  return {image,resolved:current?.image??null,source:current?active.source:null,title:active.title,ref,onError,
    licenseType:current?.licenseType??null,attribution:current?.attribution??null,sourceUrl:current?.sourceUrl??null,
    contentId:active.contentId,contentTypeId:active.contentTypeId,matchStatus:active.matchStatus,photoStatus:active.photoStatus,parentName:active.parentName,parentContentId:active.parentContentId,
    candidates:candidates.filter(c=>!broken.includes(c.image)).map(c=>c.image),
    licenseFor:(url:string)=>candidates.find(c=>c.image===url)?.licenseType??null,
    creditFor:(url:string)=>candidates.find(c=>c.image===url)?.attribution??null};
}

// 날짜별 썸네일: 일정 순서대로 검증된 장소 사진을 조회하되,
// 표시 가능한 제1유형이 발견되면 이후 장소 조회를 멈춥니다.
async function collectDayPhotoCandidates(
  urls: readonly string[],
  excludedType1Urls: ReadonlySet<string>,
  isActive: () => boolean,
): Promise<Candidate[]> {
  const collected = new Map<string, Candidate>();
  for (const url of urls) {
    if (!isActive()) break;
    // loadPhoto can return a still-valid cached photograph during a backoff.
    const photo = await loadPhoto(url,isActive);
    if (!isActive()) break;
    for (const candidate of photo.candidates) {
      const existing = collected.get(candidate.image);
      // 같은 URL의 권리 정보가 다르면 더 엄격한 제3유형을 유지합니다.
      if (!existing || (existing.licenseType === "Type1" && candidate.licenseType === "Type3")) {
        collected.set(candidate.image, candidate);
      }
    }
    if ([...collected.values()].some(candidate =>
      candidate.licenseType === "Type1" && !excludedType1Urls.has(candidate.image),
    )) break;
  }
  return [...collected.values()];
}

export function useDayTourPhotos(
  inputs: readonly TourPhotoInput[],
  target: HTMLImageElement | null,
  excludedType1Urls: readonly string[] = [],
) {
  const key = JSON.stringify([...new Set(inputs.filter(input => input.name.trim()).map(requestUrl))]);
  const excludedKey = JSON.stringify([...new Set(excludedType1Urls)].sort());
  const [result, setResult] = useState<{ key: string; candidates: Candidate[] } | null>(null);
  useEffect(() => {
    if (!target || key === "[]") return;
    let live = true,visible=false,inFlight=false;
    let observer: IntersectionObserver | undefined;
    const needed=()=>live&&visible;
    const load = () => {
      if(!needed()||inFlight)return;
      inFlight=true;
      const urls = JSON.parse(key) as string[];
      const excluded = new Set(JSON.parse(excludedKey) as string[]);
      void collectDayPhotoCandidates(urls, excluded, needed).then(candidates => {
        if(needed())setResult({key,candidates});
      }).finally(()=>{inFlight=false;});
    };
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(entries => {
        visible=entries.some(entry=>entry.isIntersecting);
        if(visible)load();else queue.prune();
      }, { rootMargin: "150px 0px" });
      observer.observe(target);
    } else {visible=true;load();}
    return () => { live = false; observer?.disconnect(); queue.prune(); };
  }, [key, excludedKey, target]);
  return result?.key === key ? result.candidates : [];
}
