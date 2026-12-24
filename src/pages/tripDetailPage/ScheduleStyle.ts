import styled from "@emotion/styled";
import Scrollbar from "../../components/scrollbar/Scrollbar";
import {
  dropdownAnimation,
  modalAnimation,
  menuAnimation,
} from "../../styles/animation";
import WeatherPopover from "../../components/modal/weather/WeatherPopover";

const CENTERED_FLEX = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;
// 전체 페이지 레이아웃
export const Page = styled.div({
  display: "flex",
  width: "100%",
  minHeight: "100vh",
  backgroundColor: "#FAFAF7",
  color: "#182426",

  "@media (max-width: 767px)": {
    flexDirection: "column",
    minWidth: "320px",
    "&[data-schedule-scroll]": {
      height: "100dvh",
      minHeight: 0,
    },
  },
});
// 왼쪽 사이드바
export const SidebarArea = styled.aside({
  position: "sticky",
  top: 0,
  width: "fit-content",
  minWidth: 0,
  height: "100vh",
  flexShrink: 0,
  backgroundColor: "var(--color-white)",
  borderRight: "1px solid #E8EEEE",

  "@media (max-width: 767px)": {
    display: "none",
  },
});
// 오른쪽 메인 콘텐츠
export const MainContent = styled.main({
  flex: 1,
  minWidth: 0,
  minHeight: "100vh",

  "@media (max-width: 767px)": {
    width: "100%",
    minWidth: 0,
    minHeight: 0,
    paddingBottom: 0,
  },
});
export const ScheduleScrollArea = styled(Scrollbar)({
  flex: 1,
  minWidth: 0,
  minHeight: 0,
  height: "100dvh",
  overflowY: "auto",

  "@media (max-width: 767px)": {
    width: "100%",
    height: "auto",
  },
});

// 콘텐츠 내부 여백
export const Container = styled.div({
  width: "100%",
  maxWidth: "var(--content-max-width)",
  margin: "0 auto",
  padding: "var(--space-6) var(--space-6) var(--space-10)",
  minWidth: 0,

  display: "flex",
  flexDirection: "column",
  minHeight: "100dvh",

  "& > header": {
    flexShrink: 0,
    marginBottom: "var(--space-3)",
  },

  "@media (max-width: 1199px)": {
    padding: "var(--space-2) var(--space-2) var(--space-6)",
  },

  "@media (max-width: 767px)": {
    width: "100%",
    minWidth: 0,
    minHeight: 0,
    padding:
      "var(--space-2) var(--page-padding, 16px) var(--mobile-footer-height, 0px)",
    '&[data-dynamic-bottom-space="true"]': {
      "--schedule-tab-bottom-padding": "0px",
      paddingBottom: 0,
    },
  },
});

export const MobileBottomSpace = styled.div({
  display: "none",
  "@media (max-width: 767px)": {
    display: "block",
    flexShrink: 0,
    overflowAnchor: "none",
    "&[data-expanded]": {
      height: "calc(var(--mobile-footer-height, 0px) + 12px)",
    },
  },
});
// 여행 정보 헤더
export const Header = styled.header({
  display: "flex",
  flexDirection: "column",
  padding: "18px var(--space-5) 0",
  backgroundColor: "var(--color-white)",
  border: "1px solid #E8EEEE",
  borderRadius: "var(--radius-lg)",
  gap: "18px",

  "@media (max-width: 1199px)": {
    padding: "var(--space-3) var(--space-3) 0",
    gap: "var(--space-3)",
  },

  "@media (max-width: 767px)": {
    padding: "var(--space-3) 10px 0",
    gap: "var(--space-3)",
    borderRadius: "0 0 var(--radius-lg) var(--radius-lg)",
  },
});

export const BreadcrumbWrapper = styled.div({
  display: "flex",
  alignItems: "center",
  width: "100%",
  minWidth: 0,

  "@media (max-width: 767px)": {
    display: "none",
  },
});

export const SaveStatus = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "7px",
  alignSelf: "flex-end",
  marginTop: "-32px",
  color: "var(--color-primary-accent)",
  fontSize: "var(--font-size-caption)",

  "@media (max-width: 767px)": {
    display: "none",
  },
});
// 모바일 저장 완료 토스트
export const MobileSaveToast = styled.div({
  display: "none",

  "@media (max-width: 767px)": {
    position: "fixed",
    bottom: "calc(var(--mobile-footer-height, 0px) + 20px)",
    left: "50%",
    transform: "translateX(-50%)",

    ...CENTERED_FLEX,
    gap: "var(--space-3)",

    width: "max-content",
    maxWidth: "calc(100vw - 32px)",
    minHeight: "52px",
    padding: "9px 18px",

    backgroundColor: "var(--color-white)",
    borderRadius: "var(--radius-full)",
    boxShadow: "0 6px 24px rgba(0, 0, 0, 0.16)",

    color: "var(--color-primary-strong)",
    fontSize: "clamp(11px, 3.2vw, 14px)",
    fontWeight: 700,
    whiteSpace: "nowrap",

    zIndex: 101,
    pointerEvents: "none",

    animation: "mobileSaveToastIn 0.3s ease-out both",

    "@keyframes mobileSaveToastIn": {
      "0%": {
        opacity: 0,
        transform: "translate(-50%, 16px)",
      },
      "100%": {
        opacity: 1,
        transform: "translate(-50%, 0)",
      },
    },

    "@media (prefers-reduced-motion: reduce)": {
      animation: "none",
    },
  },
});

export const MobileSaveToastIcon = styled.div({
  ...CENTERED_FLEX,

  width: "32px",
  height: "32px",
  flexShrink: 0,

  borderRadius: "50%",
  backgroundColor: "var(--color-primary-strong)",
  color: "var(--color-white)",
});

export const TripInfo = styled.div({
  display: "flex",
  // 사진 윗선과 여행 제목 윗선을 맞춥니다. (시간표 버튼만 세로 가운데)
  alignItems: "flex-start",
  gap: "var(--space-4)",
  width: "100%",

  "@media (max-width: 1199px)": {
    gap: "14px",
  },

  "@media (max-width: 767px)": {
    display: "grid",
    gridTemplateColumns: "72px minmax(0, 1fr) 36px",
    // 제목 윗선과 사진 윗선을 맞춥니다.
    alignItems: "start",
    columnGap: "var(--space-2)",
    rowGap: 0,
    width: "100%",
    minWidth: 0,
  },
});

// 사진 높이 = 오른쪽 글 영역(제목·날짜·참여자) 높이 → 위아래 선이 맞습니다.
export const TripThumbnail = styled.img({
  width: "170px",
  height: "116px",
  objectFit: "cover",
  borderRadius: "var(--radius-md)",
  flexShrink: 0,

  "@media (max-width: 1199px)": {
    width: "150px",
    height: "112px",
  },

  "@media (max-width: 767px)": {
    width: "72px",
    height: "88px",
    objectFit: "cover",
  },
});

export const TripDescription = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "7px",
  flex: 1,
  minWidth: 0,

  "@media (max-width: 767px)": {
    width: "100%",
    minWidth: 0,
    gap: "6px",
    alignSelf: "center",
  },
});

export const TripTitleRow = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "var(--space-2)",

  "@media (max-width: 767px)": {
    minWidth: 0,
    gap: "3px",

    "& > button": {
      flexShrink: 0,
      padding: "2px",
    },

    "& > button svg": {
      width: "13px",
      height: "13px",
    },
  },
});

export const TripTitle = styled.h1({
  fontSize: "22px",
  fontWeight: 800,
  lineHeight: 1.3,
  letterSpacing: "-0.6px",

  "@media (max-width: 1199px)": {
    fontSize: "var(--font-size-subtitle)",
    lineHeight: 1.3,
  },

  // 모바일: 화면 폭에 따라 작아지지 않도록 고정 크기 사용
  "@media (max-width: 767px)": {
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 700,
    lineHeight: 1.35,
    letterSpacing: "-0.3px",
    wordBreak: "keep-all",
    overflowWrap: "break-word",
  },
});

export const IconButton = styled.button({
  ...CENTERED_FLEX,
  padding: "var(--space-1)",
  color: "#222222",
});

export const TripDate = styled.p({
  fontSize: "var(--font-size-subtitle)",
  color: "#444444",

  "@media (max-width: 767px)": {
    fontSize: "var(--font-size-caption)",
    lineHeight: 1.4,
  },

  // 날짜와 '3박 4일'은 각각 한 덩어리로 유지하고, 필요하면 그 사이에서만 줄바꿈
  "& > span": { whiteSpace: "nowrap" },
});

export const MemberList = styled.div({
  display: "flex",
  alignItems: "center",
  paddingLeft: "var(--space-1)",

  // 아바타는 한 줄로 겹쳐 놓아 세로로 쌓이거나 잘리지 않게 합니다.
  "& > button > .avatars": {
    gap: 0,
    flexWrap: "nowrap",
  },
  "& > button > .avatars > span": {
    border: "2px solid #fff",
    boxSizing: "border-box",
  },
  "& > button > .avatars > span + span": {
    marginInlineStart: "-9px",
  },
  // '외 N명'은 여행 제목보다 작게 (본문 크기)
  "& > button > .remaining": {
    padding: "6px 12px",
    fontSize: "var(--font-size-body)",
    fontWeight: 600,
    lineHeight: 1.3,
  },

  "@media (max-width: 767px)": {
    paddingLeft: 0,
    "& > button > .avatars > span": { width: "30px", height: "30px" },
    "& > button > .avatars > span + span": { marginInlineStart: "-8px" },
    "& > button > .remaining": { padding: "5px 10px" },
  },
});

export const MemberAvatar = styled.div({
  ...CENTERED_FLEX,
  width: "38px",
  height: "38px",
  marginLeft: "-4px",
  borderRadius: "50%",
  border: "2px solid white",
  backgroundColor: "var(--color-surface-mint)",
  fontSize: "var(--font-size-subtitle)",
  overflow: "hidden",
  flexShrink: 0,

  "@media (max-width: 767px)": { width: "30px", height: "30px" },

  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "inherit",
  },
});

export const MemberRemaining = styled.button({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  minHeight: "38px",
  marginLeft: "-4px",
  padding: "7px 17px",
  borderRadius: "var(--radius-full)",
  backgroundColor: "#E3F7E9",
  color: "#414B45",
  fontSize: "var(--font-size-subtitle)",
  fontWeight: 500,
  lineHeight: 1.4,
  whiteSpace: "nowrap",
  transition: "background-color 160ms ease",
  "&:focus-visible": { outline: "2px solid #527F79", outlineOffset: "3px" },
  "@media (hover: hover)": {
    "&:hover": { backgroundColor: "#D2EFDB" },
  },
  "@media (max-width: 767px)": {
    minHeight: "32px",
    padding: "6px 13px",
    fontSize: "var(--font-size-body)",
  },
});

export const MemberAdd = styled.button({
  ...CENTERED_FLEX,
  width: "36px",
  height: "36px",
  marginLeft: "var(--space-1)",
  borderRadius: "50%",
  backgroundColor: "var(--color-surface-mint)",
  color: "var(--color-primary-strong)",

  "@media (max-width: 767px)": {
    width: "30px",
    height: "30px",
    flexShrink: 0,
    "& svg": { width: "16px", height: "16px" },
  },
});

export const HeaderActions = styled.div({
  display: "flex",
  alignItems: "center",
  alignSelf: "center",
  gap: "10px",

  "@media (max-width: 1199px)": {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "15px",
    flexShrink: 0,

    "& > button": {
      minHeight: "36px",
      whiteSpace: "nowrap",
    },
  },

  "@media (max-width: 767px)": {
    gridColumn: "3",
    gridRow: "1",
    width: "36px",
    marginLeft: 0,
    justifyContent: "center",
    alignSelf: "start",
    flexDirection: "column",
    gap: "5px",

    // 시간표 버튼: 다른 아이콘 버튼과 비슷한 크기로 키움
    "& > button": {
      width: "36px",
      minWidth: "36px",
      minHeight: "36px",
      padding: 0,
    },

    "& > button svg": {
      width: "20px",
      height: "20px",
    },

    // 레퍼런스의 일반 상태에서는 더보기 버튼 숨김
    "& > button[aria-label='더보기']": {
      display: "none",
    },
  },
});

export const PrimaryButton = styled.button({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--space-2)",
  minWidth: 40,
  minHeight: "40px",
  padding: "0 var(--space-4)",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-primary-strong)",
  color: "var(--color-white)",
  font: "var(--font-button)",
  whiteSpace: "nowrap",

  "& svg": {
    width: "var(--icon-sm)",
    height: "var(--icon-sm)",
    flexShrink: 0,
  },
  transition: "background-color 0.2s",

  "&:hover": {
    backgroundColor: "var(--color-primary-accent)",
  },

  "@media (max-width: 767px)": {
    display: "none",
  },
});

// 편집 중 헤더의 저장하기 버튼 (시간표 보기 자리에 붉은색으로 표시)
export const SaveScheduleButton = styled(PrimaryButton)({
  backgroundColor: "var(--color-danger)",

  "&:hover": {
    backgroundColor: "#C24141",
  },
});

export const SecondaryButton = styled.button({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "7px",
  minHeight: "38px",
  padding: "0 13px",
  border: "1px solid #E7EBED",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  color: "#222222",
  fontSize: "var(--font-size-caption)",
  fontWeight: 600,

  "&:hover": {
    backgroundColor: "var(--color-surface-mint)",
  },
});

export const ScheduleButton = styled.button({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--space-2)",
  minHeight: "40px",
  padding: "0 var(--space-4)",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-primary-strong)",
  color: "var(--color-white)",
  font: "var(--font-button)",
  whiteSpace: "nowrap",

  "& svg": {
    width: "var(--icon-sm)",
    height: "var(--icon-sm)",
    flexShrink: 0,
  },

  order: -1,

  "&:hover": {
    backgroundColor: "var(--color-primary)",
  },

  "@media (max-width: 767px)": {
    span: { display: "none" },
  },
});

// 메인 탭
// 메인 탭 - 슬라이딩 밑줄 모션
export const MainTabs = styled.nav<{
  $activeIndex: number;
}>(({ $activeIndex }) => ({
  position: "relative",

  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",

  width: "100%",
  borderTop: "1px solid #EDF0F1",

  // 움직이는 밑줄
  "&::after": {
    content: '""',
    position: "absolute",

    bottom: 0,
    left: 0,

    width: "25%",
    height: "3px",

    backgroundColor: "var(--color-primary-accent)",
    borderRadius: "var(--radius-sm) var(--radius-sm) 0 0",

    transform: `translateX(${$activeIndex * 100}%)`,

    transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",

    pointerEvents: "none",
  },

  "@media (prefers-reduced-motion: reduce)": {
    "&::after": {
      transition: "none",
    },
  },

  "@media (max-width: 767px)": {
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    width: "100%",
    minWidth: 0,
  },
}));

export const MainTab = styled.button<{
  $active: boolean;
}>(({ $active }) => ({
  ...CENTERED_FLEX,

  gap: "10px",
  height: "48px",

  color: $active ? "var(--color-primary)" : "#30383A",
  fontSize: "var(--font-size-subtitle)",
  fontWeight: $active ? 700 : 500,

  transition: "color 0.25s ease, background-color 0.25s ease",

  "&:hover": {
    color: "var(--color-primary-accent)",
    backgroundColor: "var(--color-surface-mint)",
  },

  "@media (max-width: 1199px)": {
    height: "40px",
    gap: "var(--space-2)",
  },

  "@media (max-width: 767px)": {
    minWidth: 0,
    height: "42px",
    gap: "3px",
    padding: 0,
    // 실제 폰트 기준: 390px 이상 14px, 그보다 좁은 폰 13px, 넓은 모바일 15px
    fontSize: "var(--font-size-body)",
    whiteSpace: "nowrap",

    "& svg": {
      width: "14px",
      height: "14px",
      flexShrink: 0,
    },
  },
  "@media (max-width: 389px)": {
    fontSize: "13px",
  },
  "@media (min-width: 480px) and (max-width: 767px)": {
    gap: "var(--space-1)",
    fontSize: "15px",
    "& svg": { width: "16px", height: "16px" },
  },
}));
// 날짜 선택 카드
export const DayTabs = styled.div({
  display: "flex",
  alignItems: "stretch",
  gap: "10px",
  width: "100%",
  padding: "0 0 var(--space-3)",
  overflowX: "auto",

  "&::-webkit-scrollbar": {
    height: "4px",
  },

  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "#9BC8C8",
    borderRadius: "var(--radius-sm)",
  },

  "@media (max-width: 1199px)": {
    gap: "var(--space-2)",
    padding: "var(--space-2) 0",
  },

  "@media (max-width: 767px)": {
    display: "flex",
    gap: "6px",
    width: "100%",
    minWidth: 0,
    overflowX: "auto",
    overflowY: "hidden",
    scrollbarWidth: "none",

    "&::-webkit-scrollbar": {
      display: "none",
    },
  },
});

export const DayButton = styled.button<{
  $active: boolean;
}>(({ $active }) => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  width: "155px",
  minWidth: "145px",
  height: "58px",
  padding: "6px var(--space-2)",
  border: $active ? "1.5px solid #008A8A" : "1px solid #E6EAED",
  borderRadius: "var(--radius-md)",
  backgroundColor: $active ? "#EFFAFA" : "#FFFFFF",
  textAlign: "left",
  transition: "all 0.2s",

  "&:hover": {
    borderColor: "#008A8A",
  },

  "@media (max-width: 1199px)": {
    width: "145px",
    height: "55px",
    gap: "var(--space-2)",
  },

  "@media (max-width: 767px)": {
    flex: "0 0 120px",
    width: "120px",
    minWidth: "120px",
    height: "46px",
    gap: "5px",
    padding: "5px",
  },
}));

export const DayThumbnail = styled.img({
  width: "46px",
  height: "44px",
  objectFit: "cover",
  borderRadius: "var(--radius-sm)",
  flexShrink: 0,

  "@media (max-width: 1199px)": {
    width: "45px",
    height: "43px",
  },

  "@media (max-width: 767px)": {
    width: "38px",
    height: "36px",
  },
});

export const DayButtonText = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  whiteSpace: "nowrap",

  strong: {
    fontSize: "var(--font-size-body)",
    fontWeight: 700,
  },

  span: {
    fontSize: "var(--font-size-caption)",
    color: "#535B5D",
  },

  "@media (max-width: 767px)": {
    minWidth: 0,
    gap: "2px",

    strong: {
      fontSize: "var(--font-size-caption)",
      lineHeight: 1.3,
    },

    span: {
      fontSize: "var(--font-size-caption)",
      lineHeight: 1.3,
    },
  },
});

// 일정 / 지도 2열 레이아웃
export const ContentGrid = styled.div({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  alignItems: "start",
  gap: "var(--space-5)",
  width: "100%",
  minWidth: 0,
  padding: "var(--space-6)",
  border: "1px solid #E2E6E9",
  borderRadius: "var(--radius-xl)",
  backgroundColor: "var(--color-white)",
  boxShadow: "0 3px 14px rgba(13,62,65,.025)",
  "& > section": { width: "100%", minWidth: 0 },
  "& > div:first-of-type": { gridColumn: "1 / -1", marginBottom: 0 },
  "@media (min-width: 1200px)": {
    '&[data-edit-mode="true"]': {
      gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
      gridTemplateRows: "auto minmax(0, 1fr)",
      columnGap: "22px",
      // Keep selection and the whole stop list inside one left-column panel.
      "& > section:first-of-type": {
        gridColumn: "1",
        gridRow: "2",
        display: "flex",
      },
      "& > section:last-of-type": {
        gridColumn: "2",
        gridRow: "2",
        display: "flex",
        alignSelf: "stretch",
        height: "auto",
        minHeight: "650px",
        maxHeight: "none",
        borderRadius: "var(--radius-lg)",
      },
    },
  },
  "@media (max-width: 1199px)": {
    padding: "18px",
    borderRadius: "var(--radius-xl)",
  },
  "@media (max-width: 767px)": {
    padding: "var(--space-3)",
    gap: "14px",
    borderRadius: "var(--radius-lg)",
  },
});
// 일정 패널
export const SchedulePanel = styled.section({
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
  border: "none",
  backgroundColor: "transparent",
  '&[data-tablet-hidden="true"]': { display: "none" },
});

export const ScheduleHeading = styled.div({
  flexWrap: "wrap",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "10px",
  minHeight: "32px",
  marginBottom: "var(--space-3)",

  "@media (max-width: 1199px)": {
    gap: "13px",
  },

  "@media (max-width: 767px)": {
    alignItems: "flex-start",
    gap: "6px",
    marginBottom: "var(--space-3)",
  },
});

export const ScheduleHeadingLeft = styled.div({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "var(--space-2)",
  minWidth: 0,
  // Day가 바뀌어도 날짜·날씨 위치가 흔들리지 않도록 숫자 폭 고정 + 최소 폭 확보
  fontVariantNumeric: "tabular-nums",
  "& .date-wrapper": {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "var(--space-2)",
  },
  h2: {
    minWidth: "3.2em", // "Day 12"까지 같은 폭
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 800,
    whiteSpace: "nowrap",
  },

  "& .date-wrapper > span": {
    minWidth: "6.8em", // "12월 31일 (수)"까지 같은 폭
    fontSize: "var(--font-size-body)",
    color: "#343434",
    whiteSpace: "nowrap",
  },

  "@media (max-width: 1199px)": {
    gap: "7px",
    flex: "1 1 200px",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
  },

  "@media (min-width: 768px) and (max-width: 1199px)": {
    // Use the actual date/weather width when deciding whether to wrap.
    flex: "0 1 auto",
    minWidth: "min-content",
  },

  "@media (max-width: 767px)": {
    flex: "1 1 0",
    flexDirection: "column",
    flexWrap: "nowrap",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    gap: "6px",
    minWidth: 0,

    "& .date-wrapper": {
      flexWrap: "wrap",
      columnGap: "var(--space-2)",
      rowGap: "2px",
      "& > span": {
        fontSize: "var(--font-size-caption)",
        whiteSpace: "nowrap",
      },
    },
  },
});

// 날씨는 날짜와 같은 글자 크기(body)
export const Weather = styled(WeatherPopover)({
  display: "flex",
  alignItems: "center",
  gap: "var(--space-1)",
  marginLeft: "var(--space-2)",
  fontSize: "var(--font-size-body)",
  whiteSpace: "nowrap",
  flexShrink: 0,

  "& svg": {
    width: "var(--icon-sm)",
    height: "var(--icon-sm)",
  },

  "@media (max-width: 1199px)": {
    marginLeft: "var(--space-1)",
  },

  "@media (max-width: 767px)": {
    width: "100%",
    marginLeft: 0,
    fontSize: "var(--font-size-caption)",
  },
});

export const EditModeButton = styled.button<{
  $active: boolean;
}>(({ $active }) => ({
  ...CENTERED_FLEX,
  gap: "6px",
  flexShrink: 0,
  height: "32px",
  padding: "0 10px",
  border: $active ? "1px solid var(--color-primary)" : "1px solid #DDE7E7",
  borderRadius: "var(--radius-md)",
  backgroundColor: $active ? "var(--color-primary)" : "#FFFFFF",
  color: $active ? "#FFFFFF" : "var(--color-primary)",
  // 편집 모드의 '장소 추가하기'(BatchButton)와 같은 글자 크기·굵기
  fontSize: "var(--font-size-body)",
  fontWeight: 600,
  transition: "all 0.2s ease",

  "&:hover": {
    backgroundColor: $active ? "var(--color-primary)" : "#EFF8F8",
    borderColor: "var(--color-primary)",
  },

  "@media (min-width: 768px) and (max-width: 1199px)": {
    height: "40px",
    padding: "0 var(--space-3)",
    fontSize: "var(--font-size-body)",
    gap: "6px",
    svg: { width: "16px", height: "16px" },
  },
  "@media (max-width: 767px)": {
    height: "29px",
    padding: "0 var(--space-2)",
    fontSize: "var(--font-size-caption)",
    gap: "var(--space-1)",

    svg: {
      width: "13px",
      height: "13px",
    },
  },
}));

export const EditHint = styled.div({
  ...CENTERED_FLEX,
  minHeight: "30px",
  marginBottom: "10px",
  padding: "7px 10px",
  border: "1px dashed #A9D5D2",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-surface-mint)",
  color: "var(--color-primary-accent)",
  fontSize: "var(--font-size-caption)",
  fontWeight: 500,

  "@media (max-width: 767px)": {
    padding: "9px var(--space-2)",
    fontSize: "10px",
    lineHeight: 1.5,
    textAlign: "center",
  },
});
// 일정 카드 목록
export const StopList = styled.div({
  "--schedule-row-gap": "10px",
  position: "relative",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  width: "100%",
  minWidth: 0,
  isolation: "isolate",

  "@media (max-width: 1199px)": {
    gap: "var(--space-2)",
    "--schedule-row-gap": "8px",
  },
});
// 일정 카드 행
// 일정 카드 행 - 드래그 모션
export const StopRow = styled.div<{
  $isDragging?: boolean;
  $dropEdge?: "before" | "after" | null;
}>(({ $isDragging }) => ({
  position: "relative",
  display: "flex",
  alignItems: "stretch",
  gap: "6px",
  width: "100%",
  minWidth: 0,
  minHeight: "90px",

  opacity: 1,
  backgroundColor: "transparent",
  borderRadius: "var(--radius-md)",
  transition:
    "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease",
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },

  "& > [data-stop-card]": {
    visibility: $isDragging ? "hidden" : "visible",
  },

  '&[data-editor-present="true"]': { zIndex: 20 },

  // 아래 이동 정보 두 줄(거리 / 시간·요금) + 사진과의 여유 간격
  // 타임라인 점선도 같은 변수를 써서 간격을 바꿔도 끊기지 않습니다.
  '&[data-has-next="true"]': {
    "--schedule-leg-space": "58px",
    paddingBottom: "var(--schedule-leg-space)",
  },
  '&[data-walking-suggestion="true"]': {
    "--schedule-leg-space": "40px",
    flexWrap: "wrap",
    paddingBottom: 0,
    rowGap: "var(--space-3)",
  },

  // 메뉴가 열린 카드
  "&:has([aria-expanded='true'])": {
    zIndex: 20,
  },

  // Each row draws the upper half; the previous row reaches this row's top.
  "&:first-child > div:nth-of-type(2)::before": { display: "none" },

  // 마지막 타임라인 점선 제거
  "&:last-child > div:nth-of-type(2)::after": {
    display: "none",
  },

  "@media (max-width: 1199px)": {
    minHeight: "70px",
    gap: "5px",
  },

  "@media (min-width: 768px) and (max-width: 1199px)": {
    '&[data-edit-mode="true"]': {
      gap: "14px",
    },
  },

  "@media (max-width: 767px)": {
    '&[data-walking-suggestion="true"]': { paddingBottom: 0 },
    minHeight: "130px",
    gap: "6px",
    "& > div:first-of-type, & > div:nth-of-type(2)": {
      alignSelf: "start",
      height: "130px",
    },
    '&[data-edit-mode="false"] > div:nth-of-type(2)': {
      alignSelf: "stretch",
      height: "auto",
    },
    '&[data-edit-mode="true"]': {
      display: "grid",
      gridTemplateColumns: "max-content minmax(0, 1fr) max-content",
      gap: "var(--space-2)",
      padding: 0,
      border: 0,
      backgroundColor: "transparent",
      "& > div:first-of-type": {
        order: 2,
        width: "max-content",
        minWidth: 0,
        justifyContent: "flex-start",
        overflow: "visible",
      },
      "& > div:nth-of-type(2)": {
        order: 0,
        width: "max-content",
        minWidth: 0,
        justifyContent: "flex-end",
      },
      "& > [data-stop-card]": { order: 1 },
      "& > div:first-of-type > button, & > div:nth-of-type(2) > input": {
        transform: "none",
        margin: 0,
        padding: 0,
      },
      "& > div:first-of-type > button": {
        width: "auto",
        minWidth: 0,
        height: "auto",
        minHeight: 0,
        border: 0,
        lineHeight: 0,
        backgroundColor: "transparent",
      },
      "& > div:first-of-type > button > svg": {
        width: "18px",
      },
      "& > div:nth-of-type(2) > input": {
        width: "19.8px",
        height: "19.8px",
        minWidth: 0,
        flexShrink: 0,
      },
    },
  },
}));
// 드래그 핸들 영역
export const DragSlot = styled.div({
  ...CENTERED_FLEX,
  flex: "0 0 18px",
  width: "18px",
  minWidth: "18px",
  alignSelf: "stretch",

  // "@media (max-width: 1199px)": {
  // flex: "0 0 15px",
  // width: "15px",
  // minWidth: "15px",
  // },

  "@media (max-width: 767px)": {
    flex: "0 0 0px",
    width: 0,
    minWidth: 0,
    overflow: "hidden",

    // '&[data-edit-mode="true"]': {
    //   flex: "0 0 12px",
    //   width: "12px",
    //   minWidth: "12px",
    //   overflow: "visible",
    // },
  },
});
// 점 6개 드래그 핸들
export const DragHandle = styled.button({
  touchAction: "none",
  WebkitTouchCallout: "none",
  ...CENTERED_FLEX,

  width: "18px",
  height: "34px",

  borderRadius: "var(--radius-sm)",

  color: "#A8B7BA",

  cursor: "grab",

  userSelect: "none",
  WebkitUserSelect: "none",

  transition: "color 0.2s ease, background-color 0.2s ease",

  "&:hover": {
    color: "var(--color-primary-accent)",
    backgroundColor: "var(--color-surface-mint)",
  },

  "&:active": {
    cursor: "grabbing",
    color: "var(--color-primary-strong)",
  },

  "&:focus-visible": {
    outline: "2px solid #008A8A",
    outlineOffset: "2px",
  },

  // "@media (max-width: 1199px)": {
  //   // width: "15px",
  //   height: "30px",
  // },
});
// 타임라인 숫자 및 점선
export const Timeline = styled.div({
  position: "relative",
  ...CENTERED_FLEX,
  flex: "0 0 28px",
  width: "28px",
  minWidth: "28px",
  alignSelf: "stretch",

  '&[data-edit-mode="true"]::before, &[data-edit-mode="true"]::after': {
    display: "none",
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    bottom: "50%",
    left: "50%",
    transform: "translateX(-50%)",
    borderLeft: "2px dashed #58B6B1",
    zIndex: 0,
    pointerEvents: "none",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    top: "50%",
    // 아래 이동 정보 공간(--schedule-leg-space)만큼 내려가 다음 칸 점선과 이어집니다.
    bottom:
      "calc(-1 * var(--schedule-leg-space, 40px) - var(--schedule-row-gap, 10px))",
    left: "50%",
    transform: "translateX(-50%)",
    borderLeft: "2px dashed #58B6B1",
    zIndex: 0,
    pointerEvents: "none",
  },

  "@media (max-width: 1199px)": {
    flex: "0 0 26px",
    width: "26px",
    minWidth: "26px",
  },

  "@media (max-width: 767px)": {
    flex: "0 0 22px",
    width: "22px",
    minWidth: "22px",
  },
});

export const TimelineDot = styled.span({
  position: "relative",
  zIndex: 1,
  ...CENTERED_FLEX,
  width: "26px",
  height: "26px",
  flexShrink: 0,
  borderRadius: "50%",
  backgroundColor: "var(--color-primary-accent)",
  color: "var(--color-white)",
  fontSize: "var(--font-size-caption)",
  fontWeight: 700,

  "@media (max-width: 1199px)": {
    width: "25px",
    height: "25px",
    fontSize: "var(--font-size-caption)",
  },

  "@media (max-width: 767px)": {
    width: "22px",
    height: "22px",
    fontSize: "var(--font-size-caption)",
    backgroundColor: "var(--color-primary-strong)",
  },
});
// 일정 카드
export const StopCard = styled.div({
  '&[data-expanded="true"]': {
    borderColor: "#00858A",
    borderRadius: "var(--radius-md) var(--radius-md) 0 0",
    backgroundColor: "var(--color-surface-mint)",
  },
  position: "relative",
  display: "flex",
  alignItems: "center",
  flex: 1,
  gap: "10px",
  minWidth: 0,
  minHeight: "104px",
  padding: "10px",
  border: "1px solid #E2E6E9",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  transition: "border-color 160ms ease, box-shadow 160ms ease",
  "@media (hover: hover)": { "&:hover": { borderColor: "#B5D7D5" } },
  "@media (max-width: 1199px)": { gap: "var(--space-2)", padding: "10px" },
  "@media (max-width: 767px)": {
    display: "block",
    gap: 0,
    padding: "130px 0 0",
    minHeight: "130px",
    border: 0,
    borderRadius: "var(--radius-xl)",
    backgroundColor: "#173D3F",
    isolation: "isolate",
    '&[data-expanded="true"]': {
      borderRadius: "var(--radius-xl)",
      backgroundColor: "var(--color-surface-mint)",
    },
    "&::before": {
      content: '""',
      position: "absolute",
      inset: "0 0 auto",
      height: "130px",
      zIndex: 1,
      borderRadius: "var(--radius-xl)",
      pointerEvents: "none",
      background:
        "linear-gradient(180deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,.08) 35%, rgba(0,0,0,.82) 100%)",
    },
    // 사진은 출처 표시용 감싸개(TourPhotoFrame) 안에 있으므로, 감싸개를 카드 상단
    // 130px 영역에 깔고 사진은 그 안을 꽉 채웁니다. (감싸개가 카드 아래로 밀려나지 않게)
    // TourPhotoFrame은 position/display를 인라인 스타일로 지정하므로 !important로 덮어씁니다.
    "& > span:has(> [data-stop-image])": {
      display: "block !important",
      position: "absolute !important" as "absolute",
      top: 0,
      left: 0,
      width: "100%",
      maxWidth: "none !important",
      height: "130px",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
    },
    "& > [data-stop-image], & > span > [data-stop-image]": {
      display: "block",
      position: "absolute",
      top: 0,
      left: 0,
      width: "100% !important",
      height: "130px !important",
      boxSizing: "border-box !important" as "border-box",
      borderRadius: "var(--radius-xl)",
      objectFit: "cover",
      zIndex: 0,
    },
    "& > [data-stop-time]": {
      position: "absolute",
      top: "14px",
      left: "14px",
      zIndex: 2,
      display: "flex",
      alignItems: "center",
      gap: "var(--space-2)",
      width: "auto",
      height: "auto",
      color: "var(--color-white)",
      fontSize: "var(--font-size-body)",
      lineHeight: 1.4,
    },
    "& > [data-stop-time] > span:first-of-type": {
      padding: "5px var(--space-2)",
      borderRadius: "var(--radius-md)",
      backgroundColor: "rgba(0,0,0,.78)",
      color: "var(--color-white)",
      fontWeight: 600,
    },
    "& > [data-stop-details]": {
      position: "absolute",
      bottom: "auto",
      top: "42px",
      left: "16px",
      right: "16px",
      zIndex: 2,
      height: "72px",
      padding: 0,
      justifyContent: "flex-end",
      gap: 0,
      pointerEvents: "none",
    },
    "& > [data-stop-details] strong": {
      color: "var(--color-white)",
      fontSize: "22px",
      fontWeight: 700,
      lineHeight: 1.35,
      textShadow: "0 2px 6px rgba(0,0,0,.65)",
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
    },
    "& > [data-stop-details] > div > span, & > [data-stop-details] > small": {
      display: "none",
    },
    "& > button": {
      top: 0,
      left: 0,
      right: 0,
      bottom: "auto",
      height: "130px",
      zIndex: 3,
      borderRadius: "var(--radius-xl)",
    },
  },
});

export const StopTime = styled.span({
  flex: "0 0 48px",
  fontSize: "var(--font-size-subtitle)",
  color: "#4E5B5C",
  whiteSpace: "nowrap",

  "@media (max-width: 1199px)": {
    flex: "0 0 42px",
    fontSize: "var(--font-size-body)",
  },

  "@media (max-width: 767px)": {
    flex: "0 0 35px",
    width: "35px",
    height: "auto",
    fontSize: "var(--font-size-caption)",
    lineHeight: 1.4,
    whiteSpace: "nowrap",
  },
});

export const StopImage = styled.img({
  width: "108px",
  height: "82px",
  flexShrink: 0,
  borderRadius: "var(--radius-md)",
  objectFit: "cover",
  backgroundColor: "var(--color-surface-mint)",
  "@media (max-width: 1199px)": {
    width: "96px",
    height: "76px",
  },
  "@media (max-width: 767px)": {
    width: "72px",
    height: "64px",
  },
});

export const StopDetails = styled.div({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minWidth: 0,
  gap: "14px",
  padding: "14px 0",
  "& strong": {
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 700,
    lineHeight: 1.4,
    color: "#172324",
    overflowWrap: "anywhere",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  "& > small": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-1)",
    minWidth: 0,
    fontSize: "var(--font-size-subtitle)",
    lineHeight: 1.4,
    color: "var(--color-text-secondary)",
    whiteSpace: "nowrap",
  },
  "& .stop-address-text": {
    display: "block",
    flex: 1,
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  "& > small svg": {
    width: "14px",
    height: "14px",
    flexShrink: 0,
    marginTop: 0,
  },
  "@media (max-width: 1199px)": {
    gap: "var(--space-3)",
    padding: "var(--space-3) 0",
    "& strong": { fontSize: "var(--font-size-subtitle)" },
    "& > small": { fontSize: "var(--font-size-body)" },
  },
  "@media (max-width: 767px)": {
    gap: "10px",
    padding: "10px 0",
    "& strong": { fontSize: "var(--font-size-body)" },
    "& > small": { fontSize: "var(--font-size-body)" },
  },
});
export const StopTitleLine = styled.div({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-2)",
  minWidth: 0,
});
export const StopCategoryBadge = styled.span<{ $category: string }>(
  ({ $category }) => {
    const tones: Record<string, { backgroundColor: string; color: string }> = {
      관광지: { backgroundColor: "#DDF5F0", color: "#087C78" },
      맛집: { backgroundColor: "#FFF0E6", color: "#9A5131" },
      카페: { backgroundColor: "#F8EEDB", color: "#82602B" },
      숙소: { backgroundColor: "#EEE4FA", color: "#73509D" },
      쇼핑: { backgroundColor: "#FBE9EF", color: "#9B526E" },
      교통: { backgroundColor: "var(--color-surface-gray)", color: "#476E96" },
    };
    return {
      display: "inline-flex",
      alignItems: "center",
      flexShrink: 0,
      padding: "3px var(--space-2)",
      borderRadius: "var(--radius-sm)",
      fontSize: "var(--font-size-caption)",
      fontWeight: 600,
      lineHeight: "18px",
      whiteSpace: "nowrap",
      ...(tones[$category] ?? tones.관광지),
    };
  },
);
// 카드 오른쪽 액션
export const StopActions = styled.div({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--space-1)",
  flexShrink: 0,

  "@media (max-width: 767px)": {
    flex: "0 0 25px",
    width: "25px",
    gap: "3px",
  },
});

export const MoreButton = styled.button({
  ...CENTERED_FLEX,
  width: "30px",
  height: "22px",
  color: "#263536",

  "&:hover": {
    color: "var(--color-primary-accent)",
  },
});

export const CategoryCircle = styled.div({
  ...CENTERED_FLEX,
  width: "35px",
  height: "35px",
  border: "1px solid #E1E9E9",
  borderRadius: "50%",
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary-accent)",

  "@media (max-width: 1199px)": {
    width: "32px",
    height: "32px",

    svg: {
      width: "17px",
      height: "17px",
    },
  },

  "@media (max-width: 767px)": {
    width: "25px",
    height: "25px",

    "& svg": {
      width: "13px",
      height: "13px",
    },
  },
});

export const ActionMenu = styled.div({
  position: "absolute",
  top: "25px",
  right: 0,
  zIndex: 30,
  display: "flex",
  flexDirection: "column",
  width: "105px",
  padding: "5px",
  border: "1px solid #E4EAEA",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  boxShadow: "0 4px 15px rgba(0,0,0,0.12)",
});

export const ActionMenuButton = styled.button<{
  $danger?: boolean;
}>(({ $danger }) => ({
  display: "flex",
  alignItems: "center",
  gap: "var(--space-2)",
  width: "100%",
  padding: "9px 10px",
  borderRadius: "var(--radius-sm)",
  color: $danger ? "#D34A4A" : "#263536",
  fontSize: "var(--font-size-caption)",
  textAlign: "left",

  "&:hover": {
    backgroundColor: $danger ? "#FFF2F2" : "#EFF8F8",
  },
}));
// 장소 추가
export const AddPlaceButton = styled.button({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "5px",
  width: "100%",
  minHeight: "58px",
  marginTop: "10px",
  border: "1px dashed #C8DFE4",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary-strong)",

  "& > span": {
    fontSize: "var(--font-size-caption)",
    color: "#899497",
  },

  "&:hover": {
    backgroundColor: "var(--color-surface-mint)",
    borderColor: "#00888A",
  },
});

export const AddPlaceTitle = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "6px",
  fontSize: "var(--font-size-body)",
  fontWeight: 700,
});

export const AddForm = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  width: "100%",
  marginTop: "var(--space-3)",
  padding: "14px",
  border: "1px solid #DCE9E9",
  borderRadius: "var(--radius-md)",
  backgroundColor: "#F9FCFC",
});

export const AddFormHeading = styled.div({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "var(--space-1)",

  strong: {
    fontSize: "var(--font-size-body)",
  },

  button: {
    display: "flex",
  },
});

export const FormInput = styled.input({
  width: "100%",
  minHeight: "38px",
  padding: "var(--space-2) 10px",
  border: "1px solid #DDE6E6",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  fontSize: "var(--font-size-caption)",
  outline: "none",

  "&:focus": {
    borderColor: "#008A8A",
  },
});

export const FormSelect = styled.select({
  width: "100%",
  minHeight: "38px",
  padding: "var(--space-2) 34px var(--space-2) 10px",
  border: "1px solid #DDE6E6",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  color: "#182426",
  fontSize: "var(--font-size-caption)",
  outline: "none",
  appearance: "none",
  WebkitAppearance: "none",

  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23182426' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 12px center",
  backgroundSize: "16px 16px",

  "&:focus": {
    borderColor: "#008A8A",
  },
});
// 지도 패널
export const MapPanel = styled.section({
  position: "relative",
  top: "auto",

  display: "flex",
  flexDirection: "column",
  alignSelf: "start",

  width: "100%",
  minWidth: 0,

  height: "650px",
  minHeight: "650px",
  maxHeight: "650px",
  flexShrink: 0,

  overflow: "hidden",
  borderRadius: "var(--radius-lg)",
  backgroundColor: "#79D9E9",

  "@media (max-width: 1199px)": {
    height: "520px",
    minHeight: "520px",
    maxHeight: "520px",
  },

  '&[data-tablet-hidden="true"]': {
    display: "none",
  },

  "@media (max-width: 767px)": {
    position: "relative",
    width: "100%",
    height: "480px",
    minHeight: "480px",
    maxHeight: "480px",
    overflow: "hidden",
  },
});

export const MapToolbar = styled.div({
  position: "absolute",
  top: "12px",
  left: "10px",
  right: "10px",
  zIndex: 5,
  display: "flex",
  alignItems: "center",
  gap: "var(--space-2)",
  minWidth: 0,

  "@media (max-width: 1199px)": {
    top: "8px",
    left: "8px",
    right: "8px",
    gap: "var(--space-1)",
  },

  "@media (max-width: 767px)": {
    top: "10px",
    left: "8px",
    right: "8px",
    gap: "6px",
    alignItems: "flex-start",
    justifyContent: "space-between",
    minWidth: 0,
    overflow: "visible",
  },
});

export const MapFilters = styled.div({
  position: "relative",
  isolation: "isolate",
  display: "flex",
  alignItems: "center",
  gap: "6px",
  flex: "1 1 auto",
  minWidth: 0,

  overflowX: "auto",
  overflowY: "hidden",
  scrollbarWidth: "thin",
  scrollbarColor: "#9BC8C8 transparent",
  overscrollBehaviorX: "contain",

  "&::-webkit-scrollbar": {
    height: "4px",
  },

  "&::-webkit-scrollbar-track": {
    backgroundColor: "transparent",
  },

  // 선택 배경은 슬라이드 인디케이터에 맡기되, 준비 전에는 기존 배경을 사용합니다.
  '&[data-indicator-ready="true"] > button[aria-pressed="true"]': {
    backgroundColor: "var(--color-white)",
  },

  "@media (max-width: 1199px)": {
    gap: "var(--space-1)",
    minHeight: 0,
  },

  "@media (max-width: 767px)": {
    display: "none",
  },
});

export const MapFilterIndicator = styled.span({
  ...menuAnimation.indicator,
  position: "absolute",
  top: 0,
  left: 0,
  zIndex: 1,
  width: 0,
  height: 0,
  display: "none",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-primary)",
  pointerEvents: "none",
  '&[data-visible="true"]': { display: "block" },
});

export const FilterButton = styled.button<{
  $active: boolean;
}>(({ $active }) => ({
  ...menuAnimation.button,
  ...CENTERED_FLEX,
  gap: "5px",
  height: "38px",
  minHeight: "38px",
  padding: "0 10px",
  border: "1px solid #DDE9E9",
  borderRadius: "var(--radius-md)",

  position: "relative",

  backgroundColor: $active ? "var(--color-primary)" : "#FFFFFF",
  color: $active ? "#FFFFFF" : "#283638",
  borderColor: $active ? "var(--color-primary)" : "#DDE9E9",

  "& .map-filter-content": {
    ...CENTERED_FLEX,
    gap: "inherit",
    position: "relative",
    zIndex: 2,
    pointerEvents: "none",
  },
  fontSize: "var(--font-size-subtitle)",
  fontWeight: 600,
  lineHeight: 1,
  whiteSpace: "nowrap",
  flexShrink: 0,

  "&:hover": {
    backgroundColor: $active ? "var(--color-primary)" : "#EAF7F7",
  },

  "@media (max-width: 1199px)": {
    height: "32px",
    minHeight: "32px",
    padding: "0 7px",
    gap: "3px",
    fontSize: "var(--font-size-caption)",

    svg: {
      width: "14px",
      height: "14px",
    },
  },
}));

export const RouteToggle = styled.button<{ $active: boolean }>(
  ({ $active }) => ({
    ...CENTERED_FLEX,
    gap: "5px",
    height: "38px",
    minHeight: "38px",
    padding: "0 10px",
    flexShrink: 0,
    whiteSpace: "nowrap",

    border: "1px solid var(--color-primary)",
    borderRadius: "var(--radius-md)",

    // 경로 표시 상태에 따른 배경색
    backgroundColor: $active ? "#FFFFFF" : "var(--color-primary)",
    color: $active ? "#000000" : "#FFFFFF",

    fontSize: "var(--font-size-subtitle)",
    fontWeight: 700,
    lineHeight: 1,

    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",

    // 버튼 애니메이션
    transition:
      "background-color 0.3s ease, " +
      "color 0.3s ease, " +
      "transform 0.25s ease, " +
      "box-shadow 0.25s ease",

    // 아이콘 회전
    "& svg": {
      transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
      transform: $active ? "rotate(0deg)" : "rotate(180deg)",
    },

    "&:hover": {
      backgroundColor: $active ? "#EFF8F8" : "var(--color-primary)",
      transform: "translateY(-2px)",
      boxShadow: "0 4px 12px rgba(0,82,89,0.15)",
    },

    "&:active": {
      transform: "scale(0.96)",
    },

    "@media (max-width: 1199px)": {
      height: "32px",
      minHeight: "32px",
      padding: "0 7px",
      fontSize: "var(--font-size-caption)",
      gap: "3px",

      svg: {
        width: "12px",
        height: "12px",
      },
    },

    "@media (max-width: 767px)": {
      flex: "0 0 auto",
      height: "36px",
      minHeight: "36px",
      padding: "0 var(--space-2)",
      gap: "var(--space-1)",
      fontSize: "clamp(10px, 3vw, 12px)",
      borderRadius: "var(--radius-md)",

      "& svg": {
        width: "14px",
        height: "14px",
        flexShrink: 0,
      },
    },

    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",

      "& svg": {
        transition: "none",
      },
    },
  }),
);

// 모바일 지도 카테고리 드롭다운
export const MobileFilterWrapper = styled.div({
  display: "none",

  "@media (max-width: 767px)": {
    position: "relative",
    display: "block",
    flex: "0 1 150px",
    minWidth: 0,
    zIndex: 10,
  },
});

export const MobileFilterTrigger = styled.button({
  ...menuAnimation.button,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "5px",
  width: "100%",
  height: "36px",
  padding: "0 9px",
  border: "1px solid var(--color-primary)",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  color: "#283638",
  fontSize: "var(--font-size-caption)",
  fontWeight: 700,
  whiteSpace: "nowrap",

  "& span": {
    flex: 1,
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    textAlign: "left",
  },

  "& svg": {
    flexShrink: 0,
  },

  "&:hover": {
    backgroundColor: "var(--color-primary)",
  },
});

export const MobileFilterMenu = styled.div({
  position: "absolute",
  top: "calc(100% + 4px)",
  left: 0,
  width: "100%",
  minWidth: "145px",
  padding: "5px 0",
  border: "1px solid #E3EBEC",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  boxShadow: "0 6px 18px rgba(0, 0, 0, 0.15)",
  zIndex: 20,
});

export const MobileFilterOption = styled.button<{
  $active: boolean;
}>(({ $active }) => ({
  ...menuAnimation.button,
  display: "flex",
  alignItems: "center",
  gap: "10px",
  width: "100%",
  minHeight: "38px",
  padding: "0 var(--space-3)",
  backgroundColor: $active ? "#EAF7F6" : "#FFFFFF",
  color: "#000",
  fontSize: "var(--font-size-caption)",
  fontWeight: $active ? 700 : 500,
  textAlign: "left",

  "& svg": {
    flexShrink: 0,
  },

  "&:hover": {
    backgroundColor: "var(--color-surface-mint)",
  },
}));
// 지도 배경
export const MapCanvas = styled.div({
  position: "absolute",
  inset: 0,
  overflow: "hidden",
  backgroundColor: "#76DCEB",
  backgroundImage:
    "radial-gradient(circle at 30% 30%, #A2ECF0 0%, transparent 45%), linear-gradient(135deg, #5FD0E8, #8AE5EF)",
});

export const MapContent = styled.div({
  position: "absolute",
  inset: 0,
  transform: "scale(var(--map-zoom, 1))",
  transformOrigin: "center",
  transition: "transform 0.25s ease",
});

export const IslandShape = styled.div({
  position: "absolute",
  top: "25%",
  left: "4%",
  width: "92%",
  height: "58%",
  backgroundColor: "#C5E8AF",
  border: "9px solid #E3E9B4",
  borderRadius: "49% 51% 45% 55% / 55% 40% 60% 45%",
  transform: "rotate(-12deg)",
  boxShadow: "0 0 0 4px rgba(255,255,255,0.2) inset",
  backgroundImage:
    "repeating-linear-gradient(30deg, transparent 0px, transparent 35px, rgba(255,255,255,0.35) 36px, transparent 38px), radial-gradient(ellipse at center, #A6D68E 0%, #D7EFB8 70%)",
});

export const MapLabel = styled.span<{
  $x: number;
  $y: number;
}>(({ $x, $y }) => ({
  position: "absolute",
  left: `${$x}%`,
  top: `${$y}%`,
  zIndex: 1,
  fontSize: "var(--font-size-caption)",
  fontWeight: 700,
  color: "#345C50",
  textShadow: "0 1px 2px var(--color-white)",
  pointerEvents: "none",
}));

export const RouteSvg = styled.svg({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  zIndex: 2,
  pointerEvents: "none",
});
// 지도 장소 마커
export const MapMarker = styled.div<{
  $x: number;
  $y: number;
}>(({ $x, $y }) => ({
  position: "absolute",
  left: `${$x}%`,
  top: `${$y}%`,
  zIndex: 3,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "5px",
  transform: "translate(-50%, -50%)",
}));

export const MarkerNumber = styled.div({
  ...CENTERED_FLEX,
  width: "27px",
  height: "27px",
  border: "2px solid #FFFFFF",
  borderRadius: "50%",
  backgroundColor: "var(--color-primary-strong)",
  color: "var(--color-white)",
  fontSize: "var(--font-size-caption)",
  fontWeight: 700,
  boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
});

export const MarkerCard = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "3px",
  width: "94px",
  padding: "5px",
  border: "2px solid #FFFFFF",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  boxShadow: "0 3px 10px rgba(0,0,0,0.12)",

  img: {
    width: "100%",
    height: "45px",
    objectFit: "cover",
    borderRadius: "var(--radius-sm)",
  },

  strong: {
    maxWidth: "100%",
    fontSize: "10px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  span: {
    fontSize: "10px",
    color: "var(--color-text-secondary)",
  },

  "@media (max-width: 1199px)": {
    width: "85px",

    img: {
      height: "40px",
    },

    strong: {
      fontSize: "9px",
    },

    span: {
      fontSize: "9px",
    },
  },
});

export const MapZoomControls = styled.div({
  position: "relative",
  flexShrink: 0,
  pointerEvents: "auto",
  display: "flex",
  flexDirection: "column",
  padding: "5px",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",

  button: {
    ...CENTERED_FLEX,
    width: "30px",
    height: "32px",
    color: "#233638",

    "&:hover": {
      backgroundColor: "var(--color-surface-mint)",
    },
  },

  "@media (max-width: 1199px)": {
    button: {
      width: "27px",
      height: "29px",
    },
  },
});
// 일정 수정 모달
export const EditOverlay = styled.div({
  position: "fixed",
  inset: 0,
  zIndex: 1000,
  ...CENTERED_FLEX,
  padding: "var(--space-5)",
  backgroundColor: "rgba(0,0,0,0.4)",
});

export const EditModal = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-4)",
  width: "100%",
  maxWidth: "430px",
  maxHeight: "90vh",
  overflowY: "auto",
  padding: "var(--space-6)",
  borderRadius: "var(--radius-lg)",
  backgroundColor: "var(--color-white)",
  boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
});

export const EditModalHeader = styled.div({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",

  h3: {
    fontSize: "19px",
    fontWeight: 700,
  },

  button: {
    display: "flex",
    padding: "var(--space-1)",
  },
});

export const EditField = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "7px",

  label: {
    fontSize: "var(--font-size-caption)",
    fontWeight: 600,
    color: "#344344",
  },
});

export const EditModalActions = styled.div({
  display: "flex",
  justifyContent: "flex-end",
  gap: "var(--space-2)",
  marginTop: "var(--space-2)",
});
// 예산 / 체크리스트 임시 화면
export const EmptyPanel = styled.section({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--space-3)",
  minHeight: "420px",
  border: "1px solid #E8EEEE",
  borderRadius: "var(--radius-lg)",
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary-accent)",

  h2: {
    fontSize: "20px",
    color: "#202A2C",
  },

  p: {
    fontSize: "var(--font-size-caption)",
    color: "#7A8788",
    textAlign: "center",
  },
});
/* 모바일 전용 헤더 */
export const MobileHeaderArea = styled.div({
  display: "none",

  "@media (max-width: 767px)": {
    display: "block",
    position: "relative",
    width: "100%",
    height: "var(--mobile-header-height, 0px)",
    flexShrink: 0,
    zIndex: 50,
  },
});

/* 모바일 전용 하단 내비게이션 */
export const MobileNavArea = styled.div({
  display: "none",

  "@media (max-width: 767px)": {
    display: "block",
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    width: "100%",
  },
});

export const ShareLabel = styled.span({
  "@media (max-width: 767px)": {
    display: "none",
  },
});

export const EditActionGroup = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "6px",
});

export const CancelEditButton = styled.button({
  ...CENTERED_FLEX,
  minHeight: "40px",
  padding: "var(--space-2) var(--space-4)",
  border: "1px solid #D6E2E4",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  color: "#243437",
  fontSize: "var(--font-size-body)",
  fontWeight: 600,
  whiteSpace: "nowrap",

  "&:hover": {
    backgroundColor: "var(--color-surface-mint)",
  },

  "@media (max-width: 767px)": {
    height: "30px",
    padding: "0 10px",
    borderRadius: "var(--radius-md)",
    fontSize: "var(--font-size-caption)",
  },
});

export const SaveEditButton = styled.button({
  ...CENTERED_FLEX,
  gap: "var(--space-1)",
  height: "30px",
  padding: "0 10px",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-primary-strong)",
  color: "var(--color-white)",
  fontSize: "var(--font-size-caption)",
  fontWeight: 700,
  whiteSpace: "nowrap",
});

export const DesktopEditAction = styled.div({
  "@media (max-width: 1199px)": {
    display: "flex",
    flex: "0 0 auto",
    width: "auto",
    minWidth: 0,
    marginLeft: 0,
    maxWidth: "100%",
    justifyContent: "flex-start",
    // justifyContent: "flex-end",
  },

  "@media (max-width: 767px)": {
    display: "none",
  },
});

export const MobileEditAction = styled.div({
  display: "none",

  "@media (max-width: 767px)": {
    display: "flex",
    flex: "0 0 auto",
    alignSelf: "flex-start",
    marginLeft: "auto",
    "& > button": {
      minWidth: "54px",
      minHeight: "40px",
      height: "40px",
      padding: "0 14px",
      borderRadius: "var(--radius-md)",
      fontSize: "var(--font-size-caption)",
    },
    '& > button[data-cancel-edit="true"]': {
      backgroundColor: "var(--color-background)",
    },
  },
});

export const TripNameEditor = styled.div({
  flex: "1 1 auto",
  minWidth: 0,
  maxWidth: "100%",

  "& .trip-name-controls": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-3)",
    minWidth: 0,
  },

  "& input": {
    flex: "1 1 0",
    width: "100%",
    minWidth: 0,
    maxWidth: "420px",
    padding: "3px 6px",
    border: "1px solid #527F79",
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-white)",
    color: "var(--color-primary)",
    fontSize: "22px",
    fontWeight: 700,
    lineHeight: 1.4,

    "&:focus-visible": {
      outline: "2px solid #527F79",
      outlineOffset: "2px",
    },

    '&[aria-invalid="true"]': {
      borderColor: "#C74435",
    },

    "&:disabled": {
      opacity: 0.65,
    },
  },

  "& button.trip-name-confirm, & button.trip-name-cancel": {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: "34px",
    height: "34px",
    padding: "7px",
    border: "1px solid transparent",
    borderRadius: "var(--radius-md)",
    transition:
      "background-color 180ms ease, color 180ms ease, border-color 180ms ease",

    "& svg": {
      width: "18px",
      height: "18px",
      strokeWidth: 2.2,
    },

    "&:focus-visible": {
      outline: "2px solid currentColor",
      outlineOffset: "3px",
    },

    "&:disabled": {
      cursor: "wait",
      opacity: 0.5,
    },
  },

  "& button.trip-name-confirm": {
    color: "#237348",
    backgroundColor: "#E8F5EC",
    borderColor: "#C6E5D1",
  },

  "& button.trip-name-cancel": {
    color: "#C74435",
    backgroundColor: "#FDEDEB",
    borderColor: "#F3CCC6",
  },

  "@media (hover: hover) and (pointer: fine)": {
    "& button.trip-name-confirm:hover:not(:disabled)": {
      color: "var(--color-white)",
      backgroundColor: "#237348",
      borderColor: "#237348",
    },

    "& button.trip-name-cancel:hover:not(:disabled)": {
      color: "var(--color-white)",
      backgroundColor: "#C74435",
      borderColor: "#C74435",
    },
  },

  "& .trip-name-error": {
    margin: "var(--space-2) 0 0",
    color: "#C74435",
    fontSize: "var(--font-size-subtitle)",
    lineHeight: 1.5,
    overflowWrap: "anywhere",
  },

  "@media (max-width: 1199px)": {
    "& input": {
      fontSize: "20px",
    },

    "& .trip-name-error": {
      fontSize: "var(--font-size-body)",
    },
  },

  "@media (max-width: 767px)": {
    "& input": {
      fontSize: "var(--font-size-subtitle)",
    },

    "& .trip-name-error": {
      fontSize: "var(--font-size-body)",
    },
  },
});

// 일정이 없는 날짜의 빈 상태
export const EmptyState = styled.div`
  grid-column: 1 / -1;
  width: 100%;
  ${CENTERED_FLEX};
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-8) var(--space-4) var(--space-10);
  text-align: center;
  @media (min-width: 768px) {
    padding: var(--space-10) var(--space-6) var(--space-12);
  }
`;
export const Illustration = styled.img`
  display: block;
  width: auto;
  max-width: 100%;
  /* where2.webp: 캐릭터가 이미지 높이의 약 91% */
  height: calc(var(--empty-mascot-size) / 0.91);
  object-fit: contain;
`;
export const Title = styled.h3`
  color: var(--color-primary-strong);
  font-size: 20px;
  font-weight: 700;
  @media (min-width: 768px) {
    font-size: 24px;
  }
  @media (min-width: 1200px) {
    font-size: 28px;
  }
`;
export const Description = styled.p`
  color: #667b84;
  font-size: var(--font-size-subtitle);
  @media (min-width: 768px) {
    font-size: var(--font-size-subtitle);
  }
  @media (min-width: 1200px) {
    font-size: var(--font-size-subtitle);
  }
`;
export const AddButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  min-height: 48px;
  min-width: 220px;
  padding: var(--space-3) var(--space-6);
  margin-top: var(--space-2);
  border-radius: var(--radius-lg);
  background: var(--color-primary-strong);
  color: var(--color-white);
  font-size: var(--font-size-subtitle);
  font-weight: 700;
  transition:
    background-color 160ms ease,
    transform 160ms ease;
  @media (min-width: 1200px) {
    font-size: var(--font-size-subtitle);
  }
  @media (hover: hover) {
    &:hover {
      background: var(--color-primary-accent);
      transform: translateY(-2px);
    }
  }
  &:active {
    transform: translateY(0);
  }
  &:focus-visible {
    outline: 3px solid #67cbd0;
    outline-offset: 4px;
  }
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const TripNameMenuAnchor = styled.div({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0,
});

export const TripEditButton = styled.button({
  ...CENTERED_FLEX,
  gap: "6px",
  minHeight: "34px",
  padding: "0px 6px",
  // padding: "6px 10px",
  // border: "1px dashed #C9DBDF",
  borderRadius: "var(--radius-full)",
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary-strong)",
  fontSize: "var(--font-size-subtitle)",
  fontWeight: 600,
  whiteSpace: "nowrap",
  transition: "background-color 160ms ease, border-color 160ms ease",
  "& svg": { flexShrink: 0 },
  "@media (min-width: 768px) and (hover: hover)": {
    "&:hover": { backgroundColor: "var(--color-surface-mint)" },
  },
  "&:focus-visible": { outline: "2px solid #527F79", outlineOffset: "3px" },
  "@media  (max-width: 1199px)": { fontSize: "var(--font-size-body)" },
  "@media (max-width: 767px)": {
    minHeight: "28px",
    width: "28px",
    padding: "var(--space-1)",
    borderColor: "transparent",
    backgroundColor: "transparent",
  },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
});

export const TripNamePopoverPosition = styled.div({
  position: "absolute",
  zIndex: 100,
  top: 0,
  left: "calc(100% + 12px)",
  transform: "none",
  width: "220px",
  "@media (max-width: 767px)": {
    top: "100%",
    left: "50%",
    right: "auto",
    transform: "translateX(-50%)",
    width: "190px",
  },
});

export const TripNamePopover = styled.div({
  ...dropdownAnimation,
  width: "100%",
  padding: "var(--space-2)",
  borderRadius: "var(--radius-xl)",
  backgroundColor: "var(--color-white)",
  boxShadow: "0 10px 32px rgba(13, 62, 65, 0.16)",
});

export const TripNameMenuItem = styled.button({
  display: "flex",
  alignItems: "center",
  gap: "var(--space-3)",
  width: "100%",
  padding: "14px var(--space-3)",
  borderRadius: "var(--radius-md)",
  color: "#203D40",
  fontSize: "var(--font-size-subtitle)",
  fontWeight: 500,
  textAlign: "left",
  transition: "background-color 160ms ease",
  "& svg": { flexShrink: 0 },
  "&:disabled": { opacity: 0.5 },
  "&.trip-menu-delete": {
    color: "#C54848",
    borderTop: "1px solid #E2E6E9",
    borderRadius: "0 0 var(--radius-md) var(--radius-md)",
    marginTop: "var(--space-1)",
  },
  "&:focus-visible": { outline: "2px solid #527F79", outlineOffset: "2px" },
  "@media (hover: hover)": {
    "&:hover:not(:disabled)": { backgroundColor: "var(--color-surface-mint)" },
  },
  "@media (max-width: 767px)": {
    padding: "var(--space-3) 10px",
    fontSize: "var(--font-size-body)",
  },
});

export const MobileNameDialog = styled.dialog(
  {
    width: "100%",
    maxWidth: "100%",
    maxHeight: "calc(100dvh - 16px)",
    margin: "auto 0 0",
    border: 0,
    borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
    backgroundColor: "var(--color-white)",
    color: "var(--color-primary)",
    overflowY: "auto",
    "&::backdrop": { backgroundColor: "rgba(13, 35, 39, 0.38)" },
    "& form": {
      padding:
        "var(--space-3) var(--space-5) max(24px, env(safe-area-inset-bottom))",
    },
    "& .name-sheet-handle": {
      width: "38px",
      height: "4px",
      margin: "0 auto 18px",
      borderRadius: "var(--radius-sm)",
      backgroundColor: "#D8E3DF",
    },
    "& header": {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-3)",
    },
    "& h2": { fontSize: "21px", fontWeight: 700 },
    "& button": {
      borderRadius: "var(--radius-md)",
      color: "var(--color-primary-strong)",
      backgroundColor: "var(--color-surface-mint)",
    },
    "& .name-sheet-close": {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "44px",
      height: "44px",
    },
    "& .name-sheet-description": {
      margin: "var(--space-2) 0 var(--space-6)",
      fontSize: "var(--font-size-body)",
      color: "var(--color-text-muted)",
      lineHeight: 1.6,
    },
    "& label": {
      display: "block",
      marginBottom: "10px",
      fontSize: "var(--font-size-body)",
      fontWeight: 600,
    },
    "& .name-sheet-input-wrap": {
      display: "flex",
      alignItems: "center",
      border: "1px solid #D4DFE5",
      borderRadius: "var(--radius-md)",
      paddingRight: "3px",
    },
    "& .name-sheet-input-wrap:focus-within": {
      borderColor: "#527F79",
      outline: "2px solid #527F79",
      outlineOffset: "2px",
    },
    "& .name-sheet-clear": {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "44px",
      height: "44px",
      flexShrink: 0,
      color: "var(--color-text-muted)",
    },
    "& input": {
      width: "100%",
      minWidth: 0,
      minHeight: "50px",
      padding: "var(--space-3)",
      border: 0,
      borderRadius: "var(--radius-md)",
      backgroundColor: "var(--color-white)",
      color: "var(--color-primary)",
      fontSize: "var(--font-size-subtitle)",
    },
    '& input[aria-invalid="true"]': { borderColor: "#C54848" },
    "& .name-sheet-caption": {
      display: "flex",
      justifyContent: "space-between",
      gap: "var(--space-3)",
      marginTop: "9px",
      fontSize: "var(--font-size-body)",
      color: "var(--color-text-muted)",
      lineHeight: 1.5,
    },
    '& [role="alert"]': { color: "#C54848" },
    "& footer": { display: "flex", gap: "10px", marginTop: "26px" },
    "& footer button": {
      flex: 1,
      minHeight: "48px",
      padding: "var(--space-3)",
      fontSize: "var(--font-size-subtitle)",
      fontWeight: 600,
    },
    "& footer .name-sheet-save": {
      flex: 2,
      backgroundColor: "var(--color-primary-strong)",
      color: "var(--color-white)",
    },
    "& button:disabled": { opacity: 0.45 },
    "& input:focus-visible": { outline: "none" },
    "& button:focus-visible": {
      outline: "2px solid #527F79",
      outlineOffset: "2px",
    },

    // 데스크톱·태블릿: 모바일 구성은 유지하고 중앙 모달로 배치합니다.
    "@media (min-width: 768px)": {
      position: "fixed",
      inset: 0,
      width: "calc(100% - 48px)",
      maxWidth: "500px",
      maxHeight: "calc(100dvh - 48px)",
      margin: "auto",
      borderRadius: "var(--radius-xl)",
      overscrollBehavior: "contain",
      boxShadow: "0 18px 60px rgba(13, 62, 65, 0.18)",
      "& form": { padding: "28px var(--space-8) var(--space-8)" },
      "& .name-sheet-handle": { display: "none" },
      "& h2": { fontSize: "24px", lineHeight: 1.4 },
      "& .name-sheet-description": {
        margin: "var(--space-3) 0 30px",
        fontSize: "var(--font-size-subtitle)",
      },
      "& label": {
        fontSize: "var(--font-size-subtitle)",
        marginBottom: "var(--space-3)",
      },
      "& input": { minHeight: "56px", padding: "14px var(--space-4)" },
      "& .name-sheet-caption": {
        marginTop: "10px",
        fontSize: "var(--font-size-subtitle)",
      },
      "& footer": { gap: "var(--space-3)", marginTop: "var(--space-8)" },
      "& footer button": {
        minHeight: "56px",
        fontSize: "var(--font-size-subtitle)",
      },
      "& button": { transition: "background-color 160ms ease" },
      "@media (hover: hover)": {
        "& .name-sheet-close:hover:not(:disabled), & .name-sheet-clear:hover:not(:disabled)":
          {
            backgroundColor: "var(--color-surface-mint)",
          },
        "& footer button:hover:not(:disabled)": { backgroundColor: "#DFEDE7" },
        "& footer .name-sheet-save:hover:not(:disabled)": {
          backgroundColor: "var(--color-primary)",
        },
      },
    },
  },
  modalAnimation,
);

// 여행 상세 페이지 전용 삭제 확인창
export const TripDeleteDialog = styled.dialog(modalAnimation, {
  position: "fixed",
  inset: 0,
  width: "calc(100% - 40px)",
  maxWidth: 420,
  maxHeight: "calc(100dvh - 40px)",
  margin: "auto",
  overflowY: "auto",
  overscrollBehavior: "contain",
  border: 0,
  borderRadius: "var(--radius-xl)",
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary)",
  boxShadow: "0 18px 60px rgba(13, 62, 65, .18)",
  "&::backdrop": { backgroundColor: "rgba(13, 62, 65, .35)" },
  "& .trip-delete-content": {
    position: "relative",
    padding: "52px 26px var(--space-6)",
  },
  "& .trip-delete-handle": { display: "none" },
  "& button:disabled": { opacity: 0.5 },
  "& button:focus-visible": { outline: "2px solid #527F79", outlineOffset: 3 },
  "& .trip-delete-close": {
    position: "absolute",
    top: 12,
    right: 12,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 36,
    borderRadius: "var(--radius-md)",
    color: "var(--color-text-muted)",
  },
  "& .trip-delete-heading": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-3)",
  },
  "& .trip-delete-icon": {
    width: 28,
    height: 28,
    flexShrink: 0,
    color: "#E34935",
  },
  "& h2": {
    minWidth: 0,
    fontSize: 24,
    fontWeight: 700,
    lineHeight: 1.3,
  },
  "& .trip-delete-name": {
    margin: "26px 0 var(--space-2)",
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 700,
    lineHeight: 1.5,
    overflowWrap: "anywhere",
  },
  "& .trip-delete-description": {
    fontSize: "var(--font-size-subtitle)",
    lineHeight: 1.6,
    color: "var(--color-text-secondary)",
  },
  "& .trip-delete-warning": {
    marginTop: 22,
    padding: "14px var(--space-4)",
    borderRadius: "var(--radius-md)",
    backgroundColor: "#FFF0F0",
    color: "#D44332",
    fontSize: "var(--font-size-body)",
    lineHeight: 1.7,
  },
  "& .trip-delete-error": {
    margin: "var(--space-3) 0 0",
    color: "#BD3E3E",
    fontSize: "var(--font-size-body)",
    lineHeight: 1.6,
  },
  "& .trip-delete-actions": {
    display: "flex",
    gap: "var(--space-3)",
    marginTop: 18,
  },
  "& .trip-delete-actions button": {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-2)",
    flex: 1,
    minWidth: 0,
    minHeight: 50,
    padding: "var(--space-3) 14px",
    borderRadius: "var(--radius-md)",
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 600,
    transition: "background-color 160ms ease",
  },
  "& .trip-delete-cancel": {
    backgroundColor: "var(--color-surface-mint)",
    color: "var(--color-primary)",
  },
  "& .trip-delete-confirm": {
    backgroundColor: "#E34935",
    color: "var(--color-white)",
  },
  "@media (hover: hover)": {
    "& .trip-delete-close:hover:not(:disabled)": {
      backgroundColor: "var(--color-surface-mint)",
    },
    "& .trip-delete-cancel:hover:not(:disabled)": {
      backgroundColor: "#D8EBE6",
    },
    "& .trip-delete-confirm:hover:not(:disabled)": {
      backgroundColor: "#C83C2A",
    },
  },
  "@media (max-width: 1199px)": {
    "& .trip-delete-description": { fontSize: "var(--font-size-body)" },
  },
  "@media (max-width: 767px)": {
    top: "auto",
    bottom: 0,
    width: "100%",
    maxWidth: "none",
    maxHeight: "calc(100dvh - 24px)",
    margin: 0,
    borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
    "& .trip-delete-content": {
      padding: "56px var(--space-6) calc(28px + env(safe-area-inset-bottom))",
    },
    "& .trip-delete-handle": {
      display: "block",
      position: "absolute",
      top: 12,
      left: "50%",
      transform: "translateX(-50%)",
      width: 40,
      height: 4,
      borderRadius: "var(--radius-sm)",
      backgroundColor: "#D3DADD",
    },
    "& .trip-delete-close": { top: 14, right: 12 },
    "& .trip-delete-heading": { gap: 10 },
    "& h2": { fontSize: 20 },
    "& .trip-delete-icon": { width: 26, height: 26 },
    "& .trip-delete-name": { fontSize: "var(--font-size-subtitle)" },
    "& .trip-delete-description": { fontSize: "var(--font-size-body)" },
    "& .trip-delete-warning": { fontSize: "var(--font-size-body)" },
    "& .trip-delete-actions button": { fontSize: "var(--font-size-body)" },
  },
});

// 편집모드: 일정 목록과 경로 지도만 나란히 배치합니다.
export const StopCheckbox = styled.input({
  appearance: "none",
  width: "22px",
  height: "22px",
  border: "1.5px solid #718596",
  borderRadius: "var(--radius-sm)",
  backgroundColor: "var(--color-white)",
  cursor: "pointer",
  position: "relative",
  zIndex: 1,
  flexShrink: 0,
  "&:checked": { backgroundColor: "#007C80", borderColor: "#007C80" },
  "&:checked::after": {
    content: '""',
    position: "absolute",
    left: "6px",
    top: "2px",
    width: "6px",
    height: "11px",
    border: "solid white",
    borderWidth: "0 2px 2px 0",
    transform: "rotate(45deg)",
  },
  "&:focus-visible": { outline: "3px solid #9ACAC5", outlineOffset: "3px" },
});

export const BatchActions = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  flexWrap: "wrap",
  "& > .add-place-action": { order: -1 },

  // 태블릿도 데스크탑과 같은 한 줄 배치
  "@media (max-width: 1199px)": {
    flexWrap: "nowrap",
    gap: "var(--space-2)",
    "& > *": { flexShrink: 0 },
    "& > div": { padding: 0 },
  },
});

export const BatchButton = styled.button<{ $danger?: boolean }>(
  ({ $danger }) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    minHeight: "40px",
    padding: "var(--space-2) 14px",
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-white)",
    border: `1px solid ${$danger ? "#E78686" : "#00858A"}`,
    color: $danger ? "#D94E4E" : "#007A80",
    fontSize: "var(--font-size-body)",
    whiteSpace: "nowrap",
    fontWeight: 600,
    "&:disabled": { opacity: 0.4, cursor: "default" },
    "&:focus-visible": { outline: "3px solid #9ACAC5", outlineOffset: "2px" },
    "@media (hover: hover)": {
      "&:hover:not(:disabled)": {
        backgroundColor: $danger ? "#FFF5F5" : "#F2FAF8",
      },
    },
    "@media (max-width: 767px)": {
      minHeight: "38px",
      fontSize: "var(--font-size-body)",
      padding: "7px 10px",
    },
  }),
);
export const BatchMoveDropdown = styled.div({
  "&& .sort-trigger": {
    padding: "var(--space-2) 14px",
    minHeight: "40px",
    border: "1px solid #00858A",
    borderRadius: "var(--radius-md)",
    color: "#007A80",
    fontSize: "var(--font-size-body)",
    fontWeight: 600,
    whiteSpace: "nowrap",
    gap: 0,
  },
  "& .sort-trigger:disabled": { opacity: 0.4 },
  "& .sort-trigger:focus-visible": {
    outline: "3px solid #9ACAC5",
    outlineOffset: "2px",
  },
  "& .dropdown-trigger-icon": {
    display: "none",
  },
  "@media (max-width: 767px)": {
    minHeight: "38px",
    fontSize: "var(--font-size-body)",
    padding: "7px 10px",
  },
});

export const EditMapRoot = styled.div({
  position: "relative",
  containerType: "inline-size",
  containerName: "schedule-map",
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100%",
  minHeight: 0,
  overflow: "hidden",
  ".route-map-marker": { position: "relative", width: "44px", height: "54px" },
  ".route-map-pin-number": {
    position: "absolute",
    top: "7px",
    left: 0,
    right: 0,
    textAlign: "center",
    color: "var(--color-white)",
    fontSize: "20px",
    fontWeight: 700,
    lineHeight: "28px",
    pointerEvents: "none",
  },
  ".route-map-pin:focus-visible": {
    outline: "3px solid #00858A",
    outlineOffset: "3px",
    borderRadius: "var(--radius-xl)",
  },
  '.route-map-marker[data-active="true"] .route-map-pin': {
    filter: "drop-shadow(0 2px 4px rgba(13,62,65,.22))",
  },
  ".route-map-pin": {
    position: "relative",
    display: "block",
    width: "44px",
    height: "54px",
    transformOrigin: "50% 100%",
    // transition: "transform 160ms ease",
    filter: "drop-shadow(0 2px 3px rgba(13,62,65,.18))",
    transition: "transform 160ms ease, filter 160ms ease",
  },
  ".route-map-pin path": {
    transition: "fill 160ms ease",
  },
  "@media (hover: hover) and (pointer: fine)": {
    '.route-map-marker:not([data-selected="true"]) .route-map-pin:hover': {
      filter: "drop-shadow(0 3px 5px rgba(0, 124, 128, 0.3))",
    },

    '.route-map-marker:not([data-selected="true"]) .route-map-pin:hover path': {
      fill: "#399C9F",
    },
  },
  '.route-map-marker[data-selected="true"] .route-map-pin': {
    transform: "scale(1.2)",
  },
  '.route-map-marker[data-selected="true"] .route-map-pin path': {
    fill: "#EB654B",
  },
  // Keep the original active/hover popup feedback; only inactive unmatched
  // pins use the common muted color and a bottom-anchored smaller size.
  '.route-map-marker[data-category-mismatch="true"]:not([data-selected="true"]) .route-map-pin':
    {
      transform: "scale(0.58)",
    },
  '.route-map-marker[data-category-mismatch="true"]:not([data-selected="true"]) .route-map-pin path':
    {
      fill: "#7C8277",
    },
  '.route-map-marker[data-selected="true"] .route-map-tooltip': {
    bottom: "calc(120% + 8px)",
  },
  "@media (prefers-reduced-motion: reduce)": {
    ".route-map-pin": { transition: "none" },
    ".route-map-pin path": { transition: "none" },
  },
  ".route-map-tooltip": {
    position: "absolute",
    left: "50%",
    bottom: "calc(100% + 8px)",
    transform: "translateX(-50%)",
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    width: "max-content",
    maxWidth: "220px",
    whiteSpace: "normal",
    padding: "10px 14px",
    border: "1px solid #DCEBE9",
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-white)",
    boxShadow: "0 3px 12px rgba(13,62,65,.16)",
    color: "var(--color-primary)",
    fontSize: "var(--font-size-body)",
    zIndex: 30,
  },
  ".route-map-tooltip[hidden]": { display: "none" },
  ".route-map-tooltip strong": {
    fontSize: "var(--font-size-body)",
    fontWeight: 700,
  },
  ".route-map-tooltip > span": { color: "var(--color-text-secondary)" },
});
const mapMessageColors = {
  info: {
    backgroundColor: "#E8F6F3",
    color: "var(--color-primary-strong)",
    border: "1px solid #91BDB8",
  },
  warning: {
    backgroundColor: "#FFF4D6",
    color: "#694400",
    border: "1px solid #D6AD50",
  },
  error: {
    backgroundColor: "#FFF0EB",
    color: "#922E20",
    border: "1px solid #D89282",
  },
} as const;

export type MapNoticeTone = keyof typeof mapMessageColors;

// 지도 SDK가 아직 준비되지 않았을 때만 중앙에 안내를 표시합니다.
export const EditMapMessage = styled.div({
  position: "absolute",
  inset: 0,
  ...CENTERED_FLEX,
  backgroundColor: "var(--color-white)",
  padding: "var(--space-5)",
  zIndex: 5,
});

export const EditMapNote = styled.div<{ $tone: MapNoticeTone }>(
  ({ $tone }) => ({
    ...mapMessageColors[$tone],
    display: "flex",
    alignItems: "flex-start",
    gap: "6px",
    width: "fit-content",
    maxWidth: "100%",
    minWidth: 0,
    padding: "6px 10px",
    borderRadius: "var(--radius-md)",
    fontSize: "var(--font-size-caption)",
    fontWeight: 500,
    lineHeight: 1.5,
    textAlign: "left",
    wordBreak: "keep-all",
    overflowWrap: "anywhere",
    "& > svg": {
      flexShrink: 0,
      width: "16px",
      height: "16px",
      marginTop: "2px",
    },
    "& > span": { minWidth: 0 },
    "& .map-notice-detail": { display: "block" },
  }),
);

// 안내 영역의 높이에 따라 확대/축소 컨트롤이 함께 위로 이동합니다.
export const MapBottomControls = styled.div<{ $hasNotice: boolean }>(
  ({ $hasNotice }) => ({
    position: "absolute",
    left: "8px",
    right: $hasNotice ? "8px" : "12px",
    bottom: $hasNotice
      ? "var(--routy-tablet-popup-clearance, 8px)"
      : "var(--routy-tablet-popup-clearance, 35px)",
    zIndex: 6,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "8px",
    pointerEvents: "none",
    ...($hasNotice
      ? {
          // 좌측 축척/로고 영역을 남기고 우측에만 안내를 배치합니다.
          "& > :last-child": { maxWidth: "calc(100% - 200px)" },
          // 좁은 지도에서는 로고 위로 이동해 읽을 수 있는 공간을 확보합니다.
          "@container schedule-map (max-width: 460px)": {
            bottom: "var(--routy-tablet-popup-clearance, 36px)",
            "& > :last-child": { maxWidth: "100%" },
          },
        }
      : {}),
    "@media (max-width: 1199px)": {
      right: "8px",
      ...(!$hasNotice ? { bottom: "25px" } : {}),
    },
    "@media (min-width: 768px) and (max-width: 1199px)": {
      bottom: $hasNotice
        ? "var(--routy-tablet-popup-clearance, 8px)"
        : "var(--routy-tablet-popup-clearance, 25px)",
      ...($hasNotice
        ? {
            "@container schedule-map (max-width: 460px)": {
              bottom: "var(--routy-tablet-popup-clearance, 36px)",
            },
          }
        : {}),
    },
  }),
);

export const EditRouteFitButton = styled.button({
  position: "absolute",
  top: "14px",
  right: "14px",
  zIndex: 5,
  display: "flex",
  alignItems: "center",
  gap: "var(--space-2)",
  padding: "10px 14px",
  backgroundColor: "var(--color-white)",
  border: "1px solid #E2E6E9",
  borderRadius: "var(--radius-md)",
  color: "var(--color-primary)",
  fontSize: "var(--font-size-subtitle)",
  fontWeight: 600,
  boxShadow: "0 2px 8px rgba(13,62,65,.1)",
});

// 기본 상태에서는 방문 순서 핀만 표시하고 hover/focus/tap 시 상세를 엽니다.

const fullWidthScheduleSheet = {
  position: "fixed",
  inset: "auto 0 0",
  width: "100%",
  maxWidth: "none",
  maxHeight: "calc(100dvh - 24px)",
  overflowY: "auto",
  overscrollBehavior: "contain",
  borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
  padding:
    "24px max(20px, env(safe-area-inset-right)) calc(24px + env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left))",
} as const;

export const ScheduleBottomSheetDialog = styled.dialog(modalAnimation, {
  ...fullWidthScheduleSheet,
  border: 0,
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary)",
  boxShadow: "0 18px 60px rgba(13,62,65,.18)",
  "&::backdrop": { backgroundColor: "rgba(13,35,39,.38)" },
  "& .schedule-sheet-heading": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--space-3)",
  },
  "& h2": {
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 700,
    overflowWrap: "anywhere",
  },
  "& .schedule-sheet-heading button": {
    display: "grid",
    placeItems: "center",
    width: "44px",
    height: "44px",
    flexShrink: 0,
    borderRadius: "var(--radius-md)",
  },
  "& .schedule-sheet-content": {
    display: "grid",
    gap: "var(--space-4)",
    marginTop: "var(--space-3)",
    fontSize: "var(--font-size-body)",
  },
  "& .schedule-sheet-caption": { color: "var(--color-text-secondary)" },
  "& .schedule-sheet-options": { display: "grid", gap: "var(--space-2)" },
  "& .schedule-sheet-option": {
    minHeight: "44px",
    padding: "var(--space-3)",
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-surface-mint)",
    textAlign: "left",
    fontWeight: 600,
  },
  "& button:focus-visible": { outline: "2px solid #527F79", outlineOffset: 2 },
  "& .schedule-sheet-content .picker-popup": {
    position: "absolute",
    inset: "calc(100% + 6px) 0 auto",
    width: "100%",
    margin: 0,
    zIndex: 40,
  },
  "& .schedule-sheet-content [data-sheet-transport-options]": {
    top: "auto",
    bottom: "calc(100% + 6px)",
    maxHeight: "180px",
  },
});

export const StopEditorConfirmButton = styled.button({
  width: "100%",
  minHeight: "48px",
  borderRadius: "var(--radius-lg)",
  backgroundColor: "var(--color-primary)",
  color: "var(--color-white)",
  fontSize: "var(--font-size-subtitle)",
  fontWeight: 700,
});

export const SelectedStopDeleteDialog = styled.dialog({
  ...modalAnimation,
  position: "fixed",
  inset: 0,
  margin: "auto",
  width: "min(440px, calc(100vw - 32px))",
  maxHeight: "calc(100dvh - 32px)",
  overflowY: "auto",
  padding: "28px",
  border: "1px solid #E2E6E9",
  borderRadius: "var(--radius-xl)",
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary)",
  boxShadow: "0 18px 60px rgba(13,62,65,.18)",
  "&::backdrop": { backgroundColor: "rgba(13,35,39,.38)" },
  "& .stop-delete-heading": {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  "& .stop-delete-heading > svg": {
    color: "var(--color-danger)",
    flexShrink: 0,
  },
  "& h2": { fontSize: "20px", fontWeight: 700, lineHeight: 1.4 },
  "& p": {
    marginTop: "var(--space-4)",
    fontSize: "var(--font-size-subtitle)",
    color: "var(--color-text-secondary)",
  },
  "& .stop-delete-actions": {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "26px",
  },
  "& button": {
    minHeight: "42px",
    padding: "9px var(--space-5)",
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-surface-mint)",
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 600,
  },
  "& button.danger": {
    backgroundColor: "var(--color-danger)",
    color: "var(--color-white)",
  },
  "& button:focus-visible": {
    outline: "3px solid #9ACAC5",
    outlineOffset: "2px",
  },
  "@media (hover: hover)": {
    "& button:hover": { backgroundColor: "#DCEDE7" },
    "& button.danger:hover": { backgroundColor: "#BE3B3B" },
  },
  "@media (max-width: 767px)": {
    ...fullWidthScheduleSheet,
    margin: 0,
    "& h2": { fontSize: "var(--font-size-subtitle)" },
  },
});

// Keeps the list and selection control in the same desktop grid cell.
export const ScheduleListArea = styled.div({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  minWidth: 0,
});

export const SelectAllRow = styled.label({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  width: "100%",
  minHeight: "40px",
  marginBottom: "10px",
  padding: "0 var(--space-6)",
  color: "var(--color-primary)",
  fontSize: "var(--font-size-subtitle)",
  fontWeight: 600,
  cursor: "pointer",
  "& > small": {
    color: "var(--color-text-muted)",
    fontSize: "var(--font-size-body)",
    fontWeight: 500,
  },
  "& > input:indeterminate": {
    backgroundColor: "#007C80",
    borderColor: "#007C80",
  },
  "& > input:indeterminate::after": {
    content: '""',
    position: "absolute",
    left: "4px",
    right: "4px",
    top: "50%",
    height: "2px",
    backgroundColor: "var(--color-white)",
    transform: "translateY(-50%)",
  },
  "@media (min-width: 768px) and (max-width: 1199px)": {
    padding: "0 0 0 29px",
    fontSize: "var(--font-size-body)",
  },
  "@media (max-width: 767px)": {
    padding: "0 0 0 17px",
    fontSize: "var(--font-size-body)",
  },
});

export const AddPlaceButtonLabel = styled.span({
  "& .compact-label": { display: "none" },
  "@media (max-width: 767px)": {
    "& .desktop-label": { display: "none" },
    "& .compact-label": { display: "inline" },
  },
});

// 편집 아코디언: 문서 흐름의 높이는 유지하고 아래 일정 위에 겹칩니다.
export const StopExpandTrigger = styled.button({
  position: "absolute",
  inset: 0,
  zIndex: 1,
  width: "100%",
  height: "100%",
  borderRadius: "inherit",
  "&:focus-visible": { outline: "2px solid #527F79", outlineOffset: 3 },
});
export const StopEditor = styled.div({
  ...dropdownAnimation,
  position: "absolute",
  top: "100%",
  left: -1,
  right: -1,
  zIndex: 2,
  padding: "18px",
  border: "1px solid #00858A",
  borderTop: "1px solid #DCEBE9",
  borderRadius: "0 0 var(--radius-md) var(--radius-md)",
  backgroundColor: "var(--color-surface-mint)",
  boxShadow: "0 10px 18px rgba(13,62,65,.12)",
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-5)",
  color: "var(--color-primary)",
  fontSize: "var(--font-size-subtitle)",
  "& small": {
    display: "block",
    marginTop: "var(--space-2)",
    color: "var(--color-text-muted)",
    fontSize: "var(--font-size-body)",
    lineHeight: 1.5,
  },
  "@media (max-width: 1199px)": { fontSize: "var(--font-size-body)" },
});
export const StopEditorRow = styled.div({
  display: "grid",
  gridTemplateColumns: "112px minmax(0, 1fr)",
  alignItems: "center",
  gap: "var(--space-2)",
  "& > span": { fontWeight: 600 },
  "@media (min-width: 768px)": {
    "&[data-duration-row] > span": {
      alignSelf: "start",
      display: "flex",
      alignItems: "center",
      minHeight: "50px",
    },
  },
  "@media (max-width: 767px)": {
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: "var(--space-2)",
  },
});
export const StopTimePickerField = styled.div({
  width: "100%",
  maxWidth: "100%",
  minWidth: 0,
  "& > div": { width: "100%", minWidth: 0 },
  "&& .picker-trigger": {
    width: "100%",
    minWidth: 0,
    minHeight: "50px",
    padding: "var(--space-3) 14px",
    gap: "10px",
  },
  "&& .picker-time-value": { whiteSpace: "nowrap", flex: 1, minWidth: 0 },
  "&& .picker-chevron": { display: "none" },
  "& .picker-popup": { zIndex: 40 },
});
export const StopDurationControl = styled.div({
  display: "grid",
  gap: "var(--space-2)",
  minWidth: 0,
});

export const StopDurationFields = styled.div({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr) auto",
  alignItems: "center",
  gap: "var(--space-2)",
  "& > span": { whiteSpace: "nowrap" },
  "& input": {
    width: "100%",
    minWidth: 0,
    minHeight: "50px",
    padding: "var(--space-3)",
    border: "1px solid #D4DFE5",
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-white)",
    color: "var(--color-primary)",
  },
  "& input:focus-visible": { outline: "2px solid #527F79", outlineOffset: 2 },
  "@media (max-width: 767px)": { gap: "var(--space-2)" },
});
export const StopDurationPresets = styled.div({
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-1)",
  minWidth: 0,
  "& > button": {
    ...menuAnimation.button,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "1 0 auto",
    minHeight: "34px",
    padding: "4px 8px",
    border: "1px solid #D4DFE5",
    borderRadius: "999px",
    backgroundColor: "var(--color-white)",
    color: "var(--color-primary)",
    fontSize: "var(--font-size-body)",
    fontWeight: 600,
    lineHeight: 1.3,
    whiteSpace: "nowrap",
  },
  "@media (hover: hover)": {
    '& > button[aria-pressed="false"]:hover': {
      backgroundColor: "#E0F2EF",
    },
  },
  '& > button[aria-pressed="true"]': {
    borderColor: "var(--color-primary)",
    backgroundColor: "var(--color-primary)",
    color: "var(--color-white)",
  },
  // 실제 슬라이드 인디케이터가 준비되면 활성 배경을 인디케이터가 담당합니다.
  '&[data-indicator-ready="true"] > button[aria-pressed="true"]': {
    backgroundColor: "var(--color-white)",
  },
  "& > button > span": {
    position: "relative",
    zIndex: 2,
    pointerEvents: "none",
  },
  "& > button:focus-visible": {
    outline: "2px solid #527F79",
    outlineOffset: 2,
  },
  "@media (max-width: 767px)": {
    "& > button": { minHeight: "44px" },
  },
});

export const StopDurationPresetIndicator = styled.span({
  ...menuAnimation.indicator,
  position: "absolute",
  top: 0,
  left: 0,
  zIndex: 1,
  width: 0,
  height: 0,
  display: "none",
  borderRadius: "999px",
  backgroundColor: "var(--color-primary)",
  pointerEvents: "none",
  '&[data-visible="true"]': { display: "block" },
});

export const StopTransportField = styled.div({
  minWidth: 0,
});

// 이동 정보 두 줄 표시: 1줄 교통수단·거리 / 2줄 시간·환승·요금
// 각 줄은 어절 단위로만 줄바꿈해서 '약 34분'처럼 중간에서 끊기지 않게 합니다.
const TRAVEL_LINES = {
  "& .travel-lines": {
    display: "flex",
    flexDirection: "column",
    flex: "1 1 0",
    minWidth: 0,
    lineHeight: 1.4,
  },
  "& .travel-lines > span": {
    wordBreak: "keep-all",
    overflowWrap: "break-word",
  },
} as const;

export const StopTransportNotice = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "var(--space-2)",
  marginTop: "var(--space-2)",
  minHeight: "42px",
  padding: "10px var(--space-3)",
  borderRadius: "var(--radius-md)",
  backgroundColor: "#E0F2EF",
  color: "var(--color-primary-accent)",
  fontSize: "var(--font-size-body)",
  fontWeight: 600,
  lineHeight: 1.5,
  "& > svg": { flexShrink: 0 },
  "& > span": { minWidth: 0, overflowWrap: "anywhere" },
  ...TRAVEL_LINES,
});

export const StopTransportDropdownRoot = styled.div({
  position: "relative",
  width: "100%",
  minWidth: 0,
  "& .transport-trigger": {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "100%",
    minHeight: "50px",
    padding: "var(--space-3) 14px",
    border: "1px solid #D4DFE5",
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-white)",
    color: "var(--color-primary)",
    textAlign: "left",
  },
  "& .transport-trigger > span": { flex: 1, minWidth: 0 },
  "& .transport-trigger > svg": { flexShrink: 0 },
  "& .transport-chevron": { transition: "transform 240ms ease" },
  '& .transport-trigger[aria-expanded="true"] .transport-chevron': {
    transform: "rotate(180deg)",
  },
  "& button:focus-visible": { outline: "2px solid #527F79", outlineOffset: 2 },
});
export const StopTransportOptions = styled.div({
  ...dropdownAnimation,
  position: "absolute",
  top: "calc(100% + 6px)",
  left: 0,
  right: 0,
  zIndex: 45,
  maxHeight: "280px",
  overflowY: "auto",
  overscrollBehavior: "contain",
  padding: "6px",
  border: "1px solid #D4DFE5",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  boxShadow: "0 8px 24px rgba(13,62,65,.14)",
  "& > button": {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "100%",
    minHeight: "44px",
    padding: "10px var(--space-3)",
    borderRadius: "var(--radius-md)",
    color: "var(--color-primary)",
    textAlign: "left",
  },
  "& > button > span": { flex: 1 },
  "& > button > svg": { flexShrink: 0 },
  '& > button[aria-pressed="true"]': {
    backgroundColor: "#E0F2EF",
    color: "var(--color-primary-strong)",
  },
  "@media (hover: hover)": {
    "& > button:hover": { backgroundColor: "var(--color-surface-mint)" },
  },
});

// 모바일 보기·편집 카드의 좌측 상단 카테고리
export const MobileStopCategory = styled(StopCategoryBadge)({
  display: "none",
  "@media (max-width: 767px)": {
    "[data-stop-card] > [data-stop-time] &": {
      display: "inline-flex",
      backgroundColor: "#DDF5F0",
      color: "var(--color-primary-strong)",
      textShadow: "none",
    },
  },
});

// 체크리스트 탭만 상단 여행 정보를 제외한 남은 공간을 채웁니다.
export const ChecklistArea = styled.div({
  minWidth: 0,
  "@media (min-width: 768px)": {
    display: "flex",
    flexDirection: "column",
    flex: "1 0 auto",
    "& > section": {
      display: "flex",
      flexDirection: "column",
      flex: "1 0 auto",
      minWidth: 0,
    },
    // 빈화면 루트는 section이 아닌 div이므로 별도로 높이를 전달합니다.
    "& > div:has(> .checklist-body)": {
      display: "flex",
      flexDirection: "column",
      flex: "1 0 auto",
      minWidth: 0,
    },
    "& .checklist-body": {
      flex: "1 0 auto",
    },
    "& .checklist-header": { flexShrink: 0 },
    "& .checklist-layout": { flex: "1 0 auto", alignItems: "stretch" },
    "& .checklist-main": { display: "flex", flexDirection: "column" },
    "& .category-tabs": { flexShrink: 0 },
    "& .group-card[data-active=true]": {
      display: "flex",
      flexDirection: "column",
      flex: "1 0 auto",
    },
    "& .group-body": { flex: "1 0 auto" },
    "& .add-item": { marginTop: "auto", flexShrink: 0 },
    "& .summary-card": { alignSelf: "start" },
  },
  "@media (min-width: 768px) and (max-width: 1199px)": {
    "& .checklist-layout": { gridTemplateRows: "auto 1fr" },
  },
});

// Outgoing leg belongs to the same draggable row; the card layout stays unchanged.
export const StopLegInfo = styled.div({
  position: "absolute",
  left: "64px",
  right: 0,
  bottom: "5px",
  minHeight: "28px",
  display: "flex",
  // 아이콘은 첫 줄(교통수단·거리) 높이에 맞춥니다.
  alignItems: "flex-start",
  flexWrap: "wrap",
  gap: "6px",
  color: "var(--color-text-secondary)",
  fontSize: "var(--font-size-caption)",
  lineHeight: 1.4,
  "& > svg, & .leg-icons": { flex: "0 0 auto", marginTop: "2px" },
  "& .leg-icons": { display: "inline-flex", alignItems: "center", gap: "2px" },
  ...TRAVEL_LINES,
  "& button": {
    padding: "3px 6px",
    borderRadius: "var(--radius-sm)",
    backgroundColor: "var(--color-white)",
    color: "var(--color-primary)",
    textDecoration: "underline",
  },
  "& button:focus-visible": {
    outline: "2px solid #527F79",
    outlineOffset: "2px",
  },
  "@media (max-width: 767px)": {
    left: "34px",
    fontSize: "var(--font-size-caption)",
  },
});

// Normal flow lets the notice grow without overlapping cards at narrow widths.
export const StopWalkingNotice = styled.div({
  position: "relative",
  flex: "0 0 calc(100% - 64px)",
  width: "calc(100% - 64px)",
  marginLeft: "64px",
  marginBottom: "var(--space-2)",
  gridColumn: "1 / -1",
  order: 3,
  minHeight: "80px",
  display: "grid",
  gridTemplateColumns: "22px minmax(0, 1fr) auto",
  alignItems: "center",
  gap: "var(--space-3)",
  padding: "14px var(--space-4)",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-surface-mint)",
  color: "var(--color-primary)",
  "& .walking-notice-icon": { color: "var(--color-primary)", flexShrink: 0 },
  "& .walking-notice-copy": {
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-1)",
    lineHeight: 1.5,
    overflowWrap: "anywhere",
  },
  "& strong": { fontSize: "var(--font-size-body)", fontWeight: 700 },
  "& .walking-notice-copy > span": {
    fontSize: "var(--font-size-caption)",
    color: "var(--color-text-secondary)",
  },
  "& button": {
    alignSelf: "center",
    flexShrink: 0,
    minHeight: "34px",
    padding: "6px var(--space-3)",
    border: "1px solid #00858A",
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-white)",
    color: "var(--color-primary-accent)",
    fontSize: "var(--font-size-caption)",
    fontWeight: 700,
    lineHeight: 1.4,
    whiteSpace: "nowrap",
  },
  "& button:focus-visible": {
    outline: "2px solid #527F79",
    outlineOffset: "3px",
  },
  "@media (hover: hover)": {
    "& button:hover": { backgroundColor: "var(--color-surface-mint)" },
  },
  "@media (max-width: 767px)": {
    flexBasis: "calc(100% - 34px)",
    width: "calc(100% - 34px)",
    marginLeft: "34px",
    minHeight: "80px",
    gridTemplateColumns: "minmax(0, 1fr) auto",
    gap: "var(--space-2)",
    padding: "10px",
    "& .walking-notice-icon": { display: "none" },
    "& strong": { fontSize: "var(--font-size-caption)" },
    "& .walking-notice-copy > span": { fontSize: "var(--font-size-caption)" },
    "& button": {
      minHeight: "40px",
      fontSize: "var(--font-size-caption)",
      padding: "6px var(--space-2)",
    },
  },
});

// Normal cards use an explicit header row; the information spans the row below.
// Keep the existing edit-mode layout and its floating editor unchanged.
export const InformationStopCard = styled(StopCard)({
  '&[data-edit-mode="false"]': {
    display: "grid",
    gridTemplateColumns: "48px 108px minmax(0, 1fr)",
    gridTemplateRows: "104px",
    gridAutoRows: "auto",
    columnGap: 10,
    rowGap: 0,
    "& > button": { bottom: "auto", height: 124 },
  },
  '&[data-info-open="true"]': {
    backgroundColor: "var(--color-surface-mint)",
    borderColor: "#00A1AA",
    boxShadow: "0 8px 18px rgba(13, 62, 65, 0.08)",
  },
  "@media (min-width: 768px) and (max-width: 1199px)": {
    '&[data-edit-mode="false"]': {
      gridTemplateColumns: "42px 96px minmax(0, 1fr)",
      columnGap: "var(--space-2)",
    },
  },
  "@media (max-width: 767px)": {
    '&[data-edit-mode="false"]': {
      display: "block",
      padding: "130px 0 0",
      "& > button": { height: 130 },
    },
  },
});

export const InformationTimeline = styled(Timeline)({
  '&[data-edit-mode="false"]': {
    alignItems: "flex-start",
    paddingTop: 49,
    "&::before": { bottom: "auto", height: 62 },
    "&::after": { top: 62 },
  },
  "@media (max-width: 1199px)": {
    '&[data-edit-mode="false"]': { paddingTop: 49.5 },
  },
  "@media (max-width: 767px)": {
    '&[data-edit-mode="false"]': {
      paddingTop: 54,
      "&::before": { height: 65 },
      "&::after": { top: 65 },
    },
  },
});

export const StopInformation = styled.div({
  ...dropdownAnimation,
  width: "100%",
  minWidth: 0,
  position: "relative",
  zIndex: 2,
  color: "var(--color-primary)",
  borderTop: "1px solid #DCE9E8",
  cursor: "default",
  "& .place-info-row": {
    display: "grid",
    gridTemplateColumns: "112px minmax(0, 1fr)",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-4) var(--space-1)",
    borderBottom: "1px solid #DCE9E8",
    fontSize: "var(--font-size-body)",
    lineHeight: 1.6,
  },
  "& .place-info-row:last-child": { borderBottom: 0 },
  "& dt": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-3)",
    fontWeight: 600,
  },
  "& dt svg": { flexShrink: 0 },
  "& dd": { textAlign: "right", overflowWrap: "anywhere" },
  "& a:focus-visible": { outline: "2px solid #527F79", outlineOffset: 3 },
  "& .place-info-status": {
    margin: "0 var(--space-1) var(--space-3)",
    fontSize: "var(--font-size-caption)",
    color: "var(--color-text-secondary)",
  },
  "& .place-info-status button": {
    marginLeft: "var(--space-2)",
  },
  "@media (max-width: 767px)": {
    padding: "0 var(--space-4) var(--space-1)",
    borderRadius: "0 0 var(--radius-xl) var(--radius-xl)",
    backgroundColor: "var(--color-surface-mint)",
    "& .place-info-row": {
      gridTemplateColumns: "88px minmax(0, 1fr)",
      gap: 10,
      padding: "var(--space-3) 0",
      fontSize: "var(--font-size-caption)",
    },
    "& dt": { gap: "var(--space-2)" },
  },
});

export const StopInformationCollapse = styled.div({
  gridColumn: "1 / -1",
  display: "grid",
  gridTemplateRows: "0fr",
  minWidth: 0,
  transition: "grid-template-rows 320ms cubic-bezier(0.22, 1, 0.36, 1)",
  '&[data-open="true"]': { gridTemplateRows: "1fr" },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
});

export const StopInformationClip = styled.div({
  minHeight: 0,
  overflow: "hidden",
});
