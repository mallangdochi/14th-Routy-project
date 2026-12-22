import type { CSSProperties, ReactNode } from "react";
import type { TourPhotoLicense } from "./useTourPhoto";

// Type3는 카드의 기존 크기 안에서 사진 영역을 최대한 채웁니다.
// 출처 표기(20px)와 필요한 경우 기존 상태 배지 공간만 별도로 확보합니다.
const TYPE3_CREDIT_HEIGHT = 20;

/** Type1에는 기존 스타일을 그대로 적용하고, Type3만 원본 비율을 유지합니다. */
export function tourPhotoImageStyle(licenseType?:TourPhotoLicense|null, hasStatusBadge=false):CSSProperties|undefined {
  return licenseType==="Type3" ? {
    objectFit:"contain",objectPosition:"center",borderRadius:0,boxSizing:"border-box",
    padding:hasStatusBadge?`34px 0 ${TYPE3_CREDIT_HEIGHT}px`:`0 0 ${TYPE3_CREDIT_HEIGHT}px`,
    backgroundColor:"#f4f5f5",filter:"none",transform:"none",clipPath:"none",
  } : undefined;
}
type CreditProps={attribution?:string|null;licenseType?:TourPhotoLicense|null};
/** The Type3 label occupies the padding reserved by tourPhotoImageStyle, not the photo. */
export function TourPhotoCredit({attribution,licenseType}:CreditProps){
  if(!attribution||!licenseType)return null;
  const strict=licenseType==="Type3";
  return (
    <span
      title={attribution}
      style={{
        position: "absolute",
        left: strict ? 0 : 4,
        right: strict ? 0 : 4,
        bottom: strict ? 0 : 4,
        zIndex: 1,
        padding: "2px 4px",
        background: strict ? "#f4f5f5" : "rgba(0,0,0,.72)",
        color: strict ? "#35494a" : "#fff",
        fontSize: 10,
        lineHeight: strict ? "16px" : 1.2,
        borderRadius: strict ? 0 : 3,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        ...(strict ? {
          boxSizing: "border-box",
          height: TYPE3_CREDIT_HEIGHT,
          textAlign: "center",
        } : {}),
      }}
    >
      한국관광공사 · 공공누리 {strict ? 3 : 1}
    </span>
  );
}
export function TourPhotoFrame({attribution,licenseType,children}:CreditProps&{children:ReactNode}){
  return <span style={{position:"relative",display:"inline-grid",maxWidth:"100%",flexShrink:0,verticalAlign:"middle"}}>
    {children}
    <TourPhotoCredit attribution={attribution} licenseType={licenseType}/>
  </span>;
}
