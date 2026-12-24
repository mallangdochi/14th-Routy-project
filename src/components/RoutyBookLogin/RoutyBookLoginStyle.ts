import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

// ====================================
// 공통 색상과 애니메이션
// ====================================

const teal = "var( --color-primary)";
const yellow = "#F5C71D";
const paper = "var(--color-background)";
const border = "#CFE6E6";
const error = "var(--color-status-error)";

const fontColor = "#1C1C1C";

const easing = "cubic-bezier(0.22, 0.62, 0.20, 1)";

// 글자 위로 빛이 지나가는 효과
const hintShine = keyframes({
  "0%, 100%": {
    backgroundPosition: "0% 50%",
  },

  "50%": {
    backgroundPosition: "100% 50%",
  },
});

// 별 반짝임
const hintSparkle = keyframes({
  "0%, 100%": {
    opacity: 0.3,
    transform: "scale(0.7) rotate(0deg)",
  },

  "50%": {
    opacity: 1,
    transform: "scale(1.25) rotate(25deg)",
  },
});

// 호버할 때 빛나는 효과
const hintGlow = keyframes({
  "0%, 100%": {
    filter: "drop-shadow(0 0 2px rgba(245,199,29,0.2))",
  },

  "50%": {
    filter: "drop-shadow(0 0 10px rgba(245,199,29,0.75))",
  },
});

// ====================================
// 전체 배경
// ====================================

export const Stage = styled.main({
  // 실제 스테이지의 가로·세로를 기준으로 한 면 700:870 비율 유지.
  // 스크롤바 예약 공간과 브라우저 높이 변화도 자동 반영합니다.
  "--page-width":
    "min(700px, calc((100cqw - var(--page-padding) * 2) / 2), calc((100cqh - var(--page-padding) * 2) * 70 / 87))",
  "--page-height": "calc(var(--page-width) * 87 / 70)",

  width: "100%",
  minWidth: 0,
  height: "100dvh",
  minHeight: 0,
  containerType: "size",
  position: "relative",
  overflow: "hidden",

  display: "flex",
  justifyContent: "center",
  alignItems: "center",

  backgroundColor: paper,
  color: teal,

  font: "var(--font-body)",

  "&, *, *::before, *::after": {
    boxSizing: "border-box",
  },
  "@media (min-width: 768px) and (max-width: 1199px)": {
    width: "100%",
    minWidth: 0,
  },
});

// ====================================
// 여권 전체
// ====================================

export const Book = styled.div({
  position: "absolute",

  top: "50%",
  left: "50%",

  width: "calc(var(--page-width) * 2)",
  height: "var(--page-height)",

  perspective: "1800px",
  perspectiveOrigin: "center center",

  // 닫힌 상태: 기존보다 왼쪽으로 60px 이동
  transform: "translate(calc(-75% - 60px), -50%)",

  transition: `transform 1800ms ${easing}`,

  // 펼쳐진 상태: 화면 정중앙
  "&[data-open='true']": {
    transform: "translate(-50%, -50%)",
  },
  // 태블릿: 닫힌 여권은 살짝 왼쪽, 펼치면 정확히 정중앙
  "@media (min-width: 768px) and (max-width: 1199px)": {
    transform: "translate(calc(-75% - 22px), -50%)",
    "&[data-open='true']": {
      transform: "translate(-50%, -50%)",
    },
  },
});

// ====================================
// 여권 앞표지 회전
// ====================================

export const CoverLeaf = styled.div({
  position: "absolute",

  top: 0,
  left: "50%",

  width: "50%",
  height: "100%",

  zIndex: 6,

  transformOrigin: "left center",
  transformStyle: "preserve-3d",
  WebkitTransformStyle: "preserve-3d",

  transform: "rotateY(0deg)",

  transition: `transform 1800ms ${easing}`,

  willChange: "transform",

  "&[data-open='true']": {
    transform: "rotateY(-180deg)",
  },

  "&[data-settled='true']": {
    zIndex: 2,
  },
});

// ====================================
// 여권 앞표지 앞면
// ====================================

export const CoverFrontFace = styled.button({
  appearance: "none",

  position: "absolute",
  inset: 0,

  display: "block",

  width: "100%",
  height: "100%",

  padding: 0,
  margin: 0,

  border: "none",
  borderRadius: "6px",

  backgroundColor: teal,

  overflow: "hidden",
  cursor: "pointer",

  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",

  transform: "rotateY(0deg) translateZ(1px)",

  boxShadow: "5px 8px 24px rgba(0,0,0,0.18)",

  "&:disabled": {
    pointerEvents: "none",
  },

  "&:focus-visible": {
    outline: `3px solid ${yellow}`,
  },
});

// ====================================
// 펼쳐진 표지 안쪽
// ====================================

export const CoverInsideFace = styled.button({
  appearance: "none",

  position: "absolute",
  inset: 0,

  display: "flex",
  justifyContent: "center",
  alignItems: "center",

  width: "100%",
  height: "100%",

  padding: "var(--space-6)",
  margin: 0,

  border: "none",
  borderRadius: "6px",

  backgroundColor: teal,

  overflow: "hidden",
  cursor: "pointer",

  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",

  transform: "rotateY(180deg) translateZ(1px)",

  boxShadow: "4px 7px 22px rgba(0,0,0,0.16)",

  "&:disabled": {
    pointerEvents: "none",
  },
  "@media (min-width: 768px) and (max-width: 1199px)": {
    padding: "var(--space-4)",
  },
});

// ====================================
// 여권 안쪽 SVG
// ====================================

export const CoverImage = styled.img({
  display: "block",

  width: "100%",
  height: "100%",

  objectFit: "contain",
  objectPosition: "center",

  userSelect: "none",
  pointerEvents: "none",
});

// ====================================
// 로그인 ↔ 회원가입 책장 회전
// ====================================

export const TurningLeaf = styled.div({
  position: "absolute",

  top: 0,
  left: "50%",

  width: "50%",
  height: "100%",

  zIndex: 4,

  transformOrigin: "left center",
  transformStyle: "preserve-3d",
  WebkitTransformStyle: "preserve-3d",

  transform: "rotateY(0deg)",

  transition: `transform 1450ms ${easing}`,

  willChange: "transform",

  "&[data-signup='true']": {
    transform: "rotateY(-180deg)",
  },
});

// ====================================
// 로그인 페이지 앞면
// ====================================

export const LoginFace = styled.div({
  position: "absolute",
  inset: 0,

  display: "flex",
  flexDirection: "column",
  justifyContent: "center",

  width: "100%",
  height: "100%",

  padding: "var(--space-10) var(--space-8)",

  border: `9px solid ${teal}`,

  borderRadius: "0 7px 7px 0",

  backgroundColor: paper,
  color: teal,

  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",

  transform: "rotateY(0deg) translateZ(1px)",

  boxShadow: "5px 7px 24px rgba(0,0,0,0.13)",

  overflowY: "auto",
  scrollbarWidth: "thin",
  // 태블릿: 좌우 입력창에 충분한 공간 확보
  "@media (min-width: 768px) and (max-width: 1199px)": {
    padding: "var(--space-6) var(--space-5)",
    borderWidth: "7px",
    overflowY: "auto",
  },
});

// ====================================
// 회원가입 왼쪽 페이지
// ====================================

export const SignupLeftFace = styled.div({
  position: "absolute",
  inset: 0,

  width: "100%",
  height: "100%",

  border: `9px solid ${teal}`,

  borderRight: "none",

  borderRadius: "7px 0 0 7px",

  backgroundColor: paper,

  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",

  transform: "rotateY(180deg) translateZ(1px)",

  boxShadow:
    "inset -9px 0 16px -13px rgba(0,0,0,0.3), " +
    "-4px 8px 22px rgba(0,0,0,0.12)",

  overflow: "hidden",
  "@media (min-width: 768px) and (max-width: 1199px)": {
    borderWidth: "7px",
    borderRight: "none",
    // 기존 RoutySignup의 왼쪽 폼에만 적용
    "& > div": {
      padding: "var(--space-4) var(--space-5)",
      minWidth: 0,
    },
    "& header": {
      marginBottom: "var(--space-3)",
      minHeight: "40px",
      gap: "var(--space-2)",
    },
    "& header img": { width: "112px", maxWidth: "45%" },
  },
});

// ====================================
// 회원가입 오른쪽 페이지
// ====================================

export const SignupRightPage = styled.div({
  position: "absolute",

  top: 0,
  left: "50%",

  width: "50%",
  height: "100%",

  zIndex: 1,

  border: `9px solid ${teal}`,

  borderRadius: "0 7px 7px 0",

  backgroundColor: paper,

  overflow: "hidden",

  boxShadow: "4px 8px 22px rgba(0,0,0,0.1)",
  "@media (min-width: 768px) and (max-width: 1199px)": {
    borderWidth: "7px",
    // 기존 RoutySignup의 오른쪽 폼을 압축하고 내부 스크롤 유지
    "& > div": {
      padding: "var(--space-4) var(--space-5)",
      minWidth: 0,
      overflowY: "auto",
    },
  },
});

// ====================================
// 로그인 제목
// ====================================

export const LoginHeading = styled.h1({
  margin: "0 0 var(--space-8)",

  color: teal,

  font: "var(--font-title)",

  textAlign: "center",
  "@media (min-width: 768px) and (max-width: 1199px)": {
    marginBottom: "var(--space-6)",
  },
});

// ====================================
// 로그인 폼
// ====================================

export const LoginForm = styled.form({
  display: "flex",
  flexDirection: "column",

  width: "100%",
});

// ====================================
// 입력창 라벨
// ====================================

export const InputLabel = styled.label({
  display: "block",

  marginBottom: "var(--space-2)",

  color: teal,

  font: "var(--font-minititle)",
});

// ====================================
// 입력창 컨테이너
// ====================================

export const InputBox = styled.div({
  position: "relative",

  width: "100%",
  marginBottom: "var(--space-6)",
  "@media (min-width: 768px) and (max-width: 1199px)": {
    marginBottom: "var(--space-4)",
  },
});

// ====================================
// 입력창 아이콘
// ====================================

export const InputIcon = styled.span({
  position: "absolute",

  top: "50%",
  left: "var(--space-4)",

  transform: "translateY(-50%)",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  color: "#8E9EAD",

  pointerEvents: "none",

  svg: {
    width: "var(--icon-md)",
    height: "var(--icon-md)",
  },
});

// ====================================
// 이메일 / 비밀번호 입력창
// ====================================

export const TextInput = styled.input({
  display: "block",

  width: "100%",
  height: "48px",

  padding: "0 46px",

  border: `1px solid ${border}`,

  borderRadius: "var(--radius-md)",

  backgroundColor: "#FFFFFF",
  color: "#243E46",

  font: "var(--font-body)",
  fontSize: "max(16px, 1rem)",

  outline: "none",

  "&::placeholder": {
    color: "#9CA9B8",
  },

  "&:focus": {
    borderColor: teal,

    boxShadow: "0 0 0 3px rgba(10,65,75,0.1)",
  },

  "&:disabled": {
    cursor: "not-allowed",
  },
});

// ====================================
// 비밀번호 보기 버튼
// ====================================

export const PasswordToggle = styled.button({
  position: "absolute",

  top: "50%",
  right: "var(--space-1)",

  transform: "translateY(-50%)",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  width: "44px",
  height: "44px",

  padding: 0,

  border: "none",
  backgroundColor: "transparent",

  color: "#8E9EAD",
  cursor: "pointer",

  svg: {
    width: "var(--icon-md)",
    height: "var(--icon-md)",
  },

  "&:disabled": {
    cursor: "not-allowed",
  },
});

// ====================================
// 로그인 상태 유지
// ====================================

export const RememberLabel = styled.label({
  display: "flex",
  alignItems: "center",

  gap: "var(--space-2)",
  marginBottom: "var(--space-6)",

  color: teal,

  font: "var(--font-minititle)",

  cursor: "pointer",

  input: {
    width: "18px",
    height: "18px",

    margin: 0,

    accentColor: teal,
    cursor: "pointer",
  },
  "@media (min-width: 768px) and (max-width: 1199px)": {
    marginBottom: "var(--space-4)",
  },
});

// ====================================
// 로그인 버튼
// ====================================

export const SubmitButton = styled.button({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  width: "100%",
  minHeight: "48px",

  border: "none",
  borderRadius: "var(--radius-md)",

  background:
    "linear-gradient(100deg, var(--color-primary), var(--color-primary))",

  color: "#FFFFFF",

  font: "var(--font-button)",

  cursor: "pointer",

  "&:hover:not(:disabled)": {
    filter: "brightness(1.1)",
  },

  "&:disabled": {
    opacity: 0.65,
    cursor: "not-allowed",
  },
});

// ====================================
// 로그인 오류 메시지
// ====================================

export const Feedback = styled.p({
  margin: "14px 0 0",

  color: error,

  font: "var(--font-caption)",
});

// ====================================
// 입력 필드 안내 / 오류 메시지
// ====================================

// 로그인 입력칸 아래 오류 문구: 아이콘과 글을 한 줄에 나란히 표시합니다.
// 기본은 오류 색이며, 일반 안내로 쓸 때만 $error={false}를 넘깁니다.
export const FieldMessage = styled.p<{ $error?: boolean }>(
  ({ $error = true }) => ({
    display: "flex",
    alignItems: "flex-start",
    gap: "6px",
    margin: "6px 0 0",
    color: $error ? "var(--color-status-error)" : "#778D90",
    font: "var(--font-caption)",
    lineHeight: 1.4,
    wordBreak: "keep-all",

    svg: {
      flexShrink: 0,
      width: "16px",
      height: "16px",
      marginTop: "1px",
    },
  }),
);

// ====================================
// 로그인 아래쪽 메뉴
// ====================================

export const AccountLinks = styled.nav({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexWrap: "wrap",

  columnGap: "var(--space-2)",
  rowGap: "var(--space-2)",

  marginTop: "var(--space-8)",

  font: "var(--font-body)",

  span: {
    color: "#8D9B9D",
  },
  "@media (min-width: 768px) and (max-width: 1199px)": {
    marginTop: "var(--space-6)",
    columnGap: "8px",
  },
});

// ====================================
// 아이디 / 비밀번호 찾기
// ====================================

export const TextButton = styled.button({
  padding: 0,

  border: "none",
  backgroundColor: "transparent",

  color: "#243B40",

  font: "var(--font-body)",

  whiteSpace: "nowrap",
  cursor: "pointer",

  "&:hover:not(:disabled)": {
    textDecoration: "underline",
  },

  "&:disabled": {
    opacity: 0.55,
    cursor: "not-allowed",
  },
});

// ====================================
// 화살표 없는 회원가입 버튼
// ====================================

export const SignUpButton = styled(TextButton)({
  display: "inline-flex",
  alignItems: "center",

  gap: "5px",

  color: teal,
  fontWeight: 700,
});

// ====================================
// 여권 클릭 안내
// ====================================

export const Hint = styled.button({
  position: "absolute",

  top: "50%",

  left: "calc(50% + var(--page-width) / 2 + 40px)",

  transform: "translateY(-50%) scale(1)",

  padding: "12px 8px",
  margin: 0,

  border: "none",
  backgroundColor: "transparent",

  fontFamily: "inherit",

  // 글자 크기
  fontSize: "40px",
  fontWeight: 900,
  lineHeight: 1.4,

  whiteSpace: "nowrap",
  textAlign: "left",

  // 노란빛이 지나가는 글자
  backgroundImage: `linear-gradient(
        110deg,
        ${teal} 0%,
        ${teal} 30%,
        ${yellow} 48%,
        ${teal} 65%,
        ${teal} 100%
      )`,

  backgroundSize: "250% 100%",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",

  cursor: "pointer",

  // 기본 상태에서는 숨김
  opacity: 0,
  visibility: "hidden",
  pointerEvents: "none",

  transition:
    "opacity 380ms ease, " +
    "visibility 0s linear 380ms, " +
    "transform 280ms ease",

  animation: `${hintShine} 3.5s ease-in-out infinite`,

  animationPlayState: "paused",

  // 여권을 완전히 닫은 후 표시
  "&[data-visible='true']": {
    opacity: 1,
    visibility: "visible",
    pointerEvents: "auto",

    animationPlayState: "running",

    transition:
      "opacity 380ms ease, " + "visibility 0s, " + "transform 280ms ease",
  },

  // 왼쪽 반짝이는 별
  "&::before": {
    content: '"✦"',

    position: "absolute",

    top: "-10px",
    left: "-25px",

    fontSize: "26px",
    lineHeight: 1,

    color: yellow,
    WebkitTextFillColor: yellow,

    animation: `${hintSparkle} 1.8s ease-in-out infinite`,

    pointerEvents: "none",
  },

  // 오른쪽 반짝이는 별
  "&::after": {
    content: '"✧"',

    position: "absolute",

    right: "-26px",
    bottom: "-5px",

    fontSize: "32px",
    lineHeight: 1,

    color: yellow,
    WebkitTextFillColor: yellow,

    animation: `${hintSparkle} 2.2s ease-in-out infinite 0.5s`,

    pointerEvents: "none",
  },

  // 마우스 올렸을 때
  "&:hover:not(:disabled)": {
    transform: "translateY(-50%) scale(1.08)",

    animation:
      `${hintShine} 1.4s ease-in-out infinite, ` +
      `${hintGlow} 1.5s ease-in-out infinite`,
  },

  "&:hover::before, &:hover::after": {
    animationDuration: "0.8s",
  },

  "&:focus-visible": {
    outline: `2px solid ${yellow}`,

    outlineOffset: "4px",
    borderRadius: "6px",
  },

  "&:disabled": {
    cursor: "default",
  },

  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",

    "&::before, &::after": {
      animation: "none",
    },
  },
  // 태블릿 닫힌 여권 오른쪽에서 글자가 잘리지 않게 조정
  "@media (min-width: 768px) and (max-width: 1199px)": {
    left: "calc(50% + var(--page-width) / 2 + 16px)",
    fontSize: "17px",
    fontWeight: 800,
    maxWidth: "calc(50vw - var(--page-width) / 2 - 28px)",
    whiteSpace: "normal",
    wordBreak: "keep-all",
    padding: "8px 2px",
  },
});

// =========================================================
// 767px 이하 모바일 전용. 데스크톱 여권 스타일은 그대로 둡니다.
// =========================================================

export const DesktopOnly = styled.div({
  display: "block",
  width: "100%",
  height: "100dvh",
  overflow: "hidden",
  "@media (max-width: 767px)": { display: "none" },
});

export const MobileShell = styled.main({
  display: "none",
  "@media (max-width: 767px)": {
    display: "flex",
    position: "relative",
    flexDirection: "column",
    width: "100%",
    height: "100dvh",
    minHeight: "100dvh",
    overflowX: "hidden",
    boxSizing: "border-box",
    backgroundColor: "#FBFAF6",
    color: teal,
    font: "var(--font-body)",
    // 모바일 전체 하위 요소도 padding과 border를 너비에 포함
    "& *, & *::before, & *::after": { boxSizing: "border-box" },
    "& .picker-trigger": {
      minHeight: "48px",
      font: "var(--font-body)",
    },
    "& .picker-popup": { font: "var(--font-body)" },
    "& .picker-day, & .picker-week, & .picker-option, & .picker-heading, & .picker-footer, & .picker-text-button, & .picker-confirm":
      {
        font: "var(--font-body)",
      },
  },
});

export const MobileTopBar = styled.div({
  // 모바일 상단 장식 바 숨김
  display: "none",

  "@media (max-width: 767px)": {
    display: "block",
    width: "100%",
    // height: "30px",
    height: 16,
    flexShrink: 0,
    backgroundColor: teal,
  },
});

export const MobileHeader = styled.header({
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "center",
  flexShrink: 0,
  width: "100%",
  height: "72px",
  padding: "var(--space-2) var(--page-padding)",

  "@media (max-width: 359px)": {
    height: "64px",
    padding: "var(--space-2) var(--page-padding)",
  },
});
export const MobileLogo = styled.img({
  width: "112px",
  height: "44px",
  maxWidth: "calc(100vw - 116px)",
  objectFit: "contain",
  "@media (max-width: 359px)": { width: "104px", height: "40px" },
  filter: "none",
});

export const MobileBack = styled.button({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "44px",
  height: "44px",
  padding: 0,
  border: "none",
  backgroundColor: "transparent",
  color: teal,
  cursor: "pointer",
});

export const MobileContent = styled.section({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minHeight: 0,
  minWidth: 0,
  width: "100%",
  maxWidth: "480px",
  marginInline: "auto",
  padding: "var(--space-6) var(--page-padding)",
  overflowX: "hidden",
  overflowY: "auto",
  scrollbarWidth: "none",

  "&::-webkit-scrollbar": {
    display: "none",
  },
  "&[data-cover='true']": {
    alignItems: "center",
    paddingTop: "var(--space-10)",
  },
  "&[data-step='true']": {
    gap: "var(--space-2)",
    paddingTop: "var(--space-6)",
    overflowY: "auto",
  },
});

// 닫힌 여권의 안내 문구. 표지가 커지기 시작하면 자연스럽게 사라집니다.
export const MobileCoverPrompt = styled.h1({
  order: 2,
  width: "100%",
  margin: "0",
  color: teal,
  font: "var(--font-title)",
  textAlign: "center",
  opacity: 1,
  transition: "opacity 250ms ease, transform 250ms ease",
  "&[data-opening='true']": {
    opacity: 0,
    transform: "translateY(8px)",
  },
});

// 모바일에서는 펼쳐지지 않고 닫힌 여권이 중앙에서 확대되며 사라집니다.
export const MobileCoverScene = styled.div({
  order: 1,
  position: "relative",
  flexShrink: 0,
  width: "min(65vw, 254px)",
  height: "min(90vw, 352px)",
  margin: "0 auto",
  transformOrigin: "center center",
});

// 여권 확대 중 배경은 끝까지 불투명하게 유지합니다.
// 따라서 로그인 폼이 표지 뒤로 비치는 현상이 없습니다.
export const MobileCoverOverlay = styled.section({
  position: "absolute",
  inset: 0,
  zIndex: 30,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--space-6)",
  width: "100%",
  maxWidth: "100%",
  padding: "var(--space-6) var(--page-padding)",
  boxSizing: "border-box",
  backgroundColor: "#FBFAF6",
  // 여권을 크게 확대해도 모바일 화면 밖으로 삐져나오지 않도록 합니다.
  overflow: "hidden",
  "&[data-opening='true']": {
    pointerEvents: "none",
  },
});

// 여권 확대가 시작되면 표지 내부 SVG와 테두리는 처음 0.3초 안에 빠르게 투명해집니다.
// 청록색 여권 바탕은 마지막에 페이드아웃합니다.
// 로그인 화면은 전환이 끝난 다음 렌더링되므로 서로 비치지 않습니다.
export const MobileCoverButton = styled.button({
  appearance: "none",
  position: "absolute",
  inset: 0,
  display: "block",
  width: "100%",
  height: "100%",
  padding: 0,
  margin: 0,
  border: "none",
  borderRadius: "4px",
  overflow: "hidden",
  backgroundColor: teal,
  boxShadow: "0 14px 18px rgba(10, 65, 75, 0.2)",
  transformOrigin: "center center",
  transform: "scale(1)",
  opacity: 1,
  transition:
    // 확대는 0.7초, 페이드는 마지막 0.26초에 진행합니다.
    "transform 700ms cubic-bezier(0.18, 0.7, 0.18, 1), " +
    "opacity 260ms ease-in 440ms",
  willChange: "transform, opacity",
  backfaceVisibility: "hidden",
  cursor: "pointer",
  "&[data-opening='true']": {
    transform: "scale(5.2)",
    opacity: 0,
  },
  "& > *": {
    opacity: 1,
    transition: "opacity 300ms ease-in",
    pointerEvents: "none",
  },
  "&[data-opening='true'] > *": {
    opacity: 0,
  },
  "&:focus-visible": { outline: "3px solid #F5C71D", outlineOffset: "5px" },
  "&:disabled": { cursor: "default" },
  "@media (prefers-reduced-motion: reduce)": {
    transitionDuration: "1ms",
  },
});

export const MobileTitle = styled.h1({
  color: teal,
  font: "var(--font-title)",
  margin: "0 0 var(--space-6)",
  "&[data-login='true']": {
    textAlign: "center",
    margin: "var(--space-6) 0 var(--space-6)",
  },
});

export const MobileProgress = styled.div({
  display: "flex",
  flexShrink: 0,
  gap: "var(--space-2)",
  width: "100%",
  maxWidth: "480px",
  marginInline: "auto",
  padding: "var(--space-1) var(--page-padding) 0",
});

export const MobileProgressPart = styled.span({
  width: 49,
  height: 6,
  flex: 1,
  borderRadius: "4px",
  backgroundColor: "#D9E3E2",
  "&[data-active='true']": { backgroundColor: teal },
});

export const MobileForm = styled.form({
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-6)",
  width: "100%",
  minWidth: 0,
  maxWidth: "100%",

  "&[data-signup='true']": { flex: 1, minHeight: 0, gap: 0 },
});

export const MobileField = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-2)",
  width: "100%",
  minWidth: 0,

  "@media (max-width: 767px)": {
    "&.email-field": {
      marginBottom: "var(--space-4)",
    },

    "&.password-field": {
      marginBottom: "var(--space-8)",
    },
  },
});

export const MobileLabel = styled.label({
  color: teal,
  font: "var(--font-minititle)",
});

export const MobileInput = styled.input({
  display: "block",
  flex: "none",
  width: "100%",
  minWidth: 0,
  maxWidth: "100%",
  height: "48px",
  minHeight: "48px",
  padding: "0 14px",
  border: "1px solid #DCE5E6",
  borderRadius: "var(--radius-md)",
  outline: "none",
  backgroundColor: "#FFFFFF",
  color: teal,
  font: "var(--font-body)",
  fontSize: "16px",
  "&::placeholder": { color: "#A1AAAC" },
  "&:focus": { borderColor: teal, boxShadow: "0 0 0 2px rgba(10,65,75,0.08)" },
  "&:disabled": { backgroundColor: "#EFF1F0", cursor: "not-allowed" },
});

export const MobileInputRow = styled.div({
  display: "flex",
  alignItems: "stretch",
  gap: "8px",
  paddingTop: 4,
  width: "100%",
  minWidth: 0,
  "& input": {
    flex: "1 1 0%",
    width: 239,
    // minWidth: 0,
    height: 52,
    padding: "18px 16px",
    fontSize: 16,
    fontWeight: 500,
  },
});

// 입력칸 아래 안내 문구: 아이콘과 글을 한 줄에 나란히 두고,
// 글이 길어지면 높이가 늘어나 아래 칸과 겹치지 않게 합니다.
// 색은 global.css의 --color-status-success / --color-status-error를 사용합니다.
export const MobileStatus = styled.div({
  display: "flex",
  alignItems: "flex-start",
  gap: "6px",
  width: "100%",
  minHeight: "16px",
  margin: 0,
  color: "var(--color-status-error)",
  font: "var(--font-caption)",
  lineHeight: 1.4,
  wordBreak: "keep-all",
  overflowWrap: "anywhere",

  "&[data-valid='true']": { color: "var(--color-status-success)" },

  svg: {
    flexShrink: 0,
    width: "16px",
    height: "16px",
    marginTop: "1px",
  },
});

export const MobileMiniButton = styled.button({
  flexShrink: 0,
  minWidth: "88px",
  minHeight: "48px",
  padding: "0 12px",
  border: "none",
  borderRadius: "var(--radius-md)",
  backgroundColor: teal,
  color: "white",
  font: "var(--font-button)",
  cursor: "pointer",
  "&:disabled": { opacity: 0.55, cursor: "not-allowed" },
});

// 휴대전화 인증 단계 전용 스타일
export const MobileCarrierBox = styled.div({
  position: "relative",
  flex: "0 0 auto",
  // minWidth: 84,
  // maxWidth: "48%",
  width: 84,
  height: 52,
  "& > div": { width: "100%", minWidth: 0 },
  "& .sort-trigger": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 4,
    width: "100%",
    minWidth: 84,
    height: 52,
    padding: "16px 14px",
    border: `1px solid ${border}`,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    color: fontColor,
    fontFamily: "inherit",
    fontSize: 16,
    fontWeight: 500,
    "& > span:first-of-type": {
      minWidth: 0,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
    "& .dropdown-trigger-icon": {
      display: "flex",
      flexShrink: 0,
      color: "#A1AAAC",
      "& svg": { width: 8, height: 13 },
    },
    "&:focus-visible": {
      borderColor: teal,
      boxShadow: "0 0 0 2px rgba(10,65,75,0.08)",
    },
    "&:disabled": { cursor: "not-allowed" },
  },
});

export const MobilePhoneButton = styled(MobileMiniButton)({
  width: 335,
  height: 52,
  // width: "100%",
  minWidth: 0,
  fontSize: 16,
  fontWeight: 600,
});

export const MobilePhoneOverlay = styled.div({
  position: "fixed",
  inset: 0,
  zIndex: 1000,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "24px 28px",
  backgroundColor: "rgba(0,0,0,0.36)",
});

export const MobilePhoneDialog = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
  width: "100%",
  maxWidth: 319,
  padding: 24,
  borderRadius: 24,
  backgroundColor: "#FFFFFF",
  textAlign: "center",
  "& button": { width: 271, height: 48, fontSize: 16, fontWeight: 600 },
});

export const MobilePhoneSuccessIcon = styled.div({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 56,
  height: 56,
  borderRadius: "50%",
  backgroundColor: "#D9E3E2",
  color: teal,
  marginBottom: 4,
});

export const MobilePhoneDialogTitle = styled.h2({
  color: teal,
  fontSize: 22,
  fontWeight: 700,
  lineHeight: 1.4,
});

export const MobilePhoneDialogText = styled.p({
  paddingBottom: 16,
  fontSize: 14,
  fontWeight: 500,
  lineHeight: 1.5,
  color: fontColor,
});

export const MobilePasswordBox = styled.div({
  position: "relative",
  width: "100%",
  minWidth: 0,
  maxWidth: "100%",
  font: "var(--font-body)",
  input: { width: "100%", paddingRight: "54px" },
});

export const MobileEyeButton = styled.button({
  position: "absolute",
  top: "50%",
  right: "9px",
  transform: "translateY(-50%)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "44px",
  height: "44px",
  border: "none",
  backgroundColor: "transparent",
  color: "#778D90",
  cursor: "pointer",
});

export const MobileHelp = styled.p({
  margin: 0,
  color: "#718588",
  font: "var(--font-body)",
});
export const MobileGuide = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "6px",
  margin: 0,
  color: "#C55252",
  font: "var(--font-caption)",
  "&[data-valid='true']": { color: "#2B9876" },
});

export const MobileCheck = styled.label({
  display: "flex",
  alignItems: "flex-start",
  gap: "10px",
  color: teal,
  font: "var(--font-body)",
  cursor: "pointer",
  input: {
    width: "18px",
    height: "18px",
    flexShrink: 0,
    margin: "2px 0 0",
    accentColor: teal,
  },
  "&[data-all='true']": {
    font: "var(--font-minititle)",
    marginBottom: "var(--space-2)",
  },

  "@media (max-width: 767px)": {
    marginBottom: "8px",
  },
});

export const MobileAction = styled.div({
  position: "sticky",
  bottom: 0,
  display: "flex",
  alignItems: "center",
  gap: "var(--space-2)",
  flexShrink: 0,
  width: "100%",
  maxWidth: "480px",
  marginInline: "auto",
  padding:
    "var(--space-4) var(--page-padding) calc(var(--space-4) + env(safe-area-inset-bottom, 0px))",
  backgroundColor: "#FBFAF6",
});

export const MobilePrevious = styled.button({
  flex: "1",
  minWidth: 0,
  minHeight: "48px",
  padding: "0 16px",
  border: `1px solid ${teal}`,
  borderRadius: "var(--radius-md)",
  backgroundColor: "transparent",
  color: teal,
  font: "var(--font-button)",
  cursor: "pointer",

  "&:disabled": {
    opacity: 0.6,
    cursor: "not-allowed",
  },
});

export const MobilePrimary = styled.button({
  flex: "2",
  width: "100%",
  maxWidth: "100%",
  minWidth: 0,
  minHeight: "48px",
  padding: "12px 20px",
  border: "none",
  borderRadius: "var(--radius-md)",
  backgroundColor: teal,
  color: "#FFFFFF",
  font: "var(--font-button)",
  cursor: "pointer",

  "&:disabled": {
    opacity: 0.6,
    cursor: "not-allowed",
  },
});

export const MobileLinks = styled.nav({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "var(--space-2)",
  marginTop: "var(--space-3)",
  color: "#7A8A8B",
  font: "var(--font-body)",

  "@media (max-width: 767px)": {
    "& .signup-link": {
      fontWeight: 700,
    },
  },
});

export const MobileTextButton = styled.button({
  border: "none",
  padding: 0,
  backgroundColor: "transparent",
  color: teal,
  font: "var(--font-body)",
  cursor: "pointer",
  "&:disabled": { opacity: 0.4, cursor: "not-allowed" },
});

export const MobileFooterStripe = styled.div({
  // 모바일 하단 장식 바 숨김
  display: "none",

  "@media (max-width: 767px)": {
    display: "block",
    width: "100%",
    // height: "30px",
    height: 16,
    flexShrink: 0,
    backgroundColor: teal,
  },
});
