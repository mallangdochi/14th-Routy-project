import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { dropdownAnimation } from "../../styles/animation";
const focusRing = { outline: "3px solid #77BDB2", outlineOffset: "3px" };

// 가운데 팝업(MonthPicker modalFromTablet) 열림/닫힘 애니메이션
const modalBackdropIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });
const modalBackdropOut = keyframes({
  from: { opacity: 1 },
  to: { opacity: 0 },
});
const modalPopIn = keyframes({
  from: { opacity: 0, transform: "scale(0.96)" },
  to: { opacity: 1, transform: "scale(1)" },
});
const modalPopOut = keyframes({
  from: { opacity: 1, transform: "scale(1)" },
  to: { opacity: 0, transform: "scale(0.96)" },
});

const teal = "var(--color-primary)";
const paper = "var(--color-background)";

export const PickerStyle = styled.div({
  position: "relative",
  width: "100%",
  minWidth: 0,
  color: teal,
  fontSize: "16px",
  "& button": {
    font: "inherit",
    color: "inherit",
    "&:disabled": { cursor: "not-allowed", opacity: 0.35 },
    "&:focus-visible": focusRing,
  },
  '& .picker-trigger:focus, & .picker-trigger:focus-visible, & .picker-trigger[aria-expanded="true"]':
    focusRing,
  "& .picker-time-fields input:focus-visible": focusRing,
  "& .picker-label": { display: "block", marginBottom: "8px" },
  "& .picker-trigger": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    width: "100%",
    minHeight: "48px",
    height: "48px",
    padding: "11px 14px",
    border: "1px solid #c8d5cb",
    borderRadius: "12px",
    backgroundColor: paper,
    "& svg": { flexShrink: 0, width: "20px", height: "20px", color: "#80939E" },
  },
  "& .picker-time-value": {
    flex: 1,
    minWidth: 0,
    textAlign: "left",
  },
  "& .picker-time-value.is-placeholder": { color: "#637484" },
  "& .picker-time-icon": { color: "#80939E" },
  "& .picker-chevron": {
    transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
  },
  '& .picker-chevron[data-open="true"]': { transform: "rotate(180deg)" },
  "& .picker-chevron-desktop": { display: "block" },
  "& .picker-chevron-compact": { display: "none" },
  '&[data-present="true"] .picker-trigger': {
    borderColor: "#D8E3DC",
    backgroundColor: paper,
    borderRadius: "12px 12px 0 0",
  },
  "& .picker-popup": {
    ...dropdownAnimation,
    position: "absolute",
    top: "100%",
    left: 0,
    zIndex: 50,
    width: "100%",
    padding: "14px",
    border: "1px solid #D8E3DC",
    borderTop: 0,
    borderRadius: "0 0 12px 12px",
    backgroundColor: paper,
    boxShadow: "0 8px 18px rgba(24,63,55,0.10)",
  },
  '&[data-placement="top"] .picker-popup': {
    top: "auto",
    bottom: "48px",
    border: "1px solid #D8E3DC",
    borderBottom: 0,
    borderRadius: "12px 12px 0 0",
    boxShadow: "0 -8px 18px rgba(24,63,55,0.10)",
  },
  '&[data-placement="top"][data-present="true"] .picker-trigger': {
    borderRadius: "0 0 12px 12px",
  },
  "& .picker-header": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "4px",
    marginBottom: "14px",
  },
  "& .picker-heading, & .picker-nav, & .picker-text-button": {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "3px",
    padding: "7px 5px",
    borderRadius: "8px",
    backgroundColor: "transparent",
    "&:hover": { backgroundColor: "#edf2e7" },
  },
  "& .picker-nav": { width: "32px", minHeight: "40px", flexShrink: 0 },
  "& .picker-heading svg": { width: "14px", height: "14px" },
  "& .picker-week, & .picker-days": {
    display: "grid",
    gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
    textAlign: "center",
  },
  "& .picker-week": { color: "#697563", marginBottom: "8px" },
  "& .picker-day": {
    minWidth: 0,
    minHeight: "40px",
    borderRadius: "8px",
    backgroundColor: "transparent",
    "&:hover": { backgroundColor: "#edf2e7" },
  },
  "& .is-outside": { color: "#8a9384" },
  "& .is-today": { boxShadow: "inset 0 0 0 1px #9bad96" },
  "& .picker-options": {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "8px",
  },
  "& .picker-option": {
    minHeight: "48px",
    minWidth: 0,
    padding: "8px 2px",
    borderRadius: "10px",
    backgroundColor: paper,
    "&:hover": { backgroundColor: "#e5eddb" },
  },
  '& button[aria-pressed="true"]': {
    backgroundColor: "var(--color-primary)",
    color: "#ffffff",
  },
  "& .picker-range": {
    textAlign: "center",
    color: "#697563",
    marginBottom: "12px",
  },
  "& .picker-footer": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "8px",
    borderTop: "1px solid #e4e7dc",
    marginTop: "14px",
    paddingTop: "10px",
    color: "#697563",
  },
  "& .picker-periods": {
    display: "flex",
    gap: "6px",
    marginBottom: "14px",
    "& button": { flex: 1 },
  },
  "& .picker-time-fields": {
    display: "flex",
    gap: "12px",
    "& label": {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      flex: 1,
      minWidth: 0,
    },
    "& input": {
      font: "inherit",
      width: "100%",
      minWidth: 0,
      padding: "10px",
      border: "1px solid #c8d5cb",
      borderRadius: "8px",
      backgroundColor: paper,
      color: "#264744",
    },
  },
  "& .picker-confirm": {
    width: "100%",
    padding: "11px",
    marginTop: "16px",
    borderRadius: "10px",
    color: "#fff",
    backgroundColor: "var(--color-primary)",
    "&:hover": { backgroundColor: "#183f37" },
  },
  "& .picker-date-heading": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    width: "100%",
  },
  '& .picker-date-heading .picker-heading[aria-expanded="true"]': {
    backgroundColor: paper,
  },
  "& .picker-date-footer": {
    flexWrap: "nowrap",
    "& > span": { minWidth: 0, overflowWrap: "anywhere" },
  },
  "& .picker-date-actions": {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    flexShrink: 0,
  },
  "& .picker-confirm.picker-date-confirm": {
    width: "auto",
    flexShrink: 0,
    marginTop: 0,
    padding: "7px 14px",
    borderRadius: "8px",
  },
  '&[data-picker="month"]': {
    "& .picker-trigger > span": {
      whiteSpace: "nowrap",
      wordBreak: "normal",
      overflowWrap: "normal",
    },

    "& .picker-popup": {
      padding: "14px",
    },

    "& .picker-header": {
      display: "grid",
      gridTemplateColumns: "32px minmax(0, 1fr) 32px",
      alignItems: "center",
      gap: "8px",
    },

    "& .picker-header > .picker-nav": {
      display: "grid",
      placeItems: "center",
      width: "32px",
      minWidth: 0,
      height: "40px",
      minHeight: "40px",
      padding: 0,
      border: 0,
      borderRadius: "8px",
    },

    "& .picker-header > .picker-heading": {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      justifySelf: "center",
      gap: "4px",
      width: "auto",
      minWidth: 0,
      minHeight: "40px",
      padding: "6px 4px",
      border: 0,
      whiteSpace: "nowrap",
      wordBreak: "normal",
      overflowWrap: "normal",

      "& > svg": {
        width: "14px",
        height: "14px",
        flexShrink: 0,
      },
    },

    "& .picker-options": {
      display: "grid",
      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
      gap: "8px",
      width: "100%",
      justifyItems: "stretch",
      alignItems: "stretch",
    },

    "& .picker-options > .picker-option": {
      display: "grid",
      placeItems: "center",
      width: "100%",
      minWidth: 0,
      minHeight: "48px",
      padding: "8px 4px",
      border: 0,
      textAlign: "center",
      whiteSpace: "nowrap",
      wordBreak: "normal",
      overflowWrap: "normal",
    },

    "& .picker-range": {
      whiteSpace: "nowrap",
      wordBreak: "normal",
      overflowWrap: "normal",
    },

    "& .picker-footer": {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "nowrap",
      gap: "8px",

      "& > .picker-text-button": {
        width: "auto",
        minWidth: 0,
        flexShrink: 0,
        padding: "7px 5px",
        border: 0,
        whiteSpace: "nowrap",
        wordBreak: "normal",
        overflowWrap: "normal",
      },

      "& > span": {
        whiteSpace: "nowrap",
        wordBreak: "normal",
        overflowWrap: "normal",
      },
    },
    '& .picker-option[data-current-month="true"]': {
      boxShadow: "inset 0 0 0 1.5px #77A18C",
      fontWeight: 700,
    },

    '& .picker-option[data-current-month="true"][aria-pressed="true"]': {
      boxShadow:
        "inset 0 0 0 2px var(--color-primary), inset 0 0 0 3px #FFFFFF",
    },
  },
  "@media (max-width: 1023px)": {
    fontSize: "15px",
    "& .picker-chevron-desktop": { display: "none" },
    "& .picker-chevron-compact": { display: "block" },
  },
  "@media (max-width: 767px)": {
    fontSize: "14px",
    "& .picker-time-fields input": { fontSize: "16px" },
  },
  // TimePicker 전용: DatePicker/MonthPicker 스타일은 유지합니다.
  '&[data-picker="time"]': {
    color: teal,
    '&[data-present="true"] .picker-trigger': {
      borderColor: "#007F83",
      backgroundColor: "#FFFFFF",
      borderRadius: "12px",
    },
    "& .picker-popup": {
      width: "100%",
      minWidth: "180px",
      padding: "10px",
      top: "calc(100% + 8px)",
      border: "1px solid #E2E6E9",
      borderRadius: "8px",
      backgroundColor: "#FFFFFF",
      boxShadow: "0 6px 18px rgba(13, 62, 65, 0.12)",
    },
    '&[data-placement="top"] .picker-popup': {
      top: "auto",
      bottom: "calc(100% + 8px)",
      border: "1px solid #E2E6E9",
      borderRadius: "8px",
      boxShadow: "0 -6px 18px rgba(13, 62, 65, 0.12)",
    },
    "& .picker-time-title": {
      marginBottom: "8px",
      fontSize: "14px",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    "& .picker-periods": {
      gap: 0,
      marginBottom: "10px",
      padding: "2px",
      borderRadius: "6px",
      backgroundColor: "#F4F7F7",
    },
    "& .picker-periods .picker-option": {
      minHeight: "32px",
      padding: "4px 6px",
      borderRadius: "5px",
      backgroundColor: "transparent",
      color: "#718596",
      fontSize: "15px",
    },
    '& .picker-periods .picker-option[aria-pressed="true"]': {
      backgroundColor: "#E1F3F1",
      color: "var(--color-primary)",
      fontWeight: 700,
    },
    "& .picker-time-fields": {
      gap: "8px",
      "& label": { gap: "4px", color: "#718596", fontSize: "14px" },
      "& input": {
        height: "36px",
        padding: "6px 4px",
        borderColor: "#D6DFE3",
        borderRadius: "6px",
        backgroundColor: "#FFFFFF",
        color: teal,
        textAlign: "center",
        fontSize: "16px",
        MozAppearance: "textfield",
        "&::-webkit-inner-spin-button, &::-webkit-outer-spin-button": {
          WebkitAppearance: "none",
          margin: 0,
        },
        "&:focus": {
          borderColor: "#007F83",
          outline: "2px solid #E1F3F1",
          outlineOffset: "1px",
        },
      },
    },
    "& .picker-confirm": {
      minHeight: "34px",
      padding: "6px 8px",
      marginTop: "10px",
      borderRadius: "6px",
      backgroundColor: teal,
      color: "#FFFFFF",
      fontSize: "14px",
      fontWeight: 600,
    },
    "@media (hover: hover) and (pointer: fine)": {
      '& .picker-periods .picker-option:not([aria-pressed="true"]):hover': {
        backgroundColor: "#EDF6F5",
      },
      "& .picker-confirm:hover:not(:disabled)": {
        backgroundColor: "var(--color-primary)",
      },
    },
  },
  // ===== 태블릿 이상 MonthPicker: 화면 가운데 팝업 =====
  // (MonthPicker modalFromTablet, document.body에 포털로 그려집니다)
  "&.picker-modal-layer": {
    position: "fixed",
    inset: 0,
    zIndex: 1000,
    display: "grid",
    placeItems: "center",
    width: "auto",
    padding: "var(--space-6, 24px)",

    "& .picker-backdrop": {
      position: "absolute",
      inset: 0,
      backgroundColor: "rgba(13, 35, 38, 0.45)",
      animation: `${modalBackdropIn} 200ms ease-out both`,
    },
    '&[data-open="false"] .picker-backdrop': {
      animation: `${modalBackdropOut} 200ms ease-in both`,
    },

    "& .picker-popup": {
      position: "relative",
      top: "auto",
      left: "auto",
      width: "min(360px, 100%)",
      padding: "20px",
      border: "1px solid #D8E3DC",
      borderRadius: "16px",
      boxShadow: "0 24px 48px rgba(13, 35, 38, 0.22)",
      "&:focus": { outline: "none" },
    },
    '& .picker-popup[data-open="true"]': {
      animation: `${modalPopIn} 220ms cubic-bezier(0.22, 1, 0.36, 1) both`,
    },
    '& .picker-popup[data-open="false"]': {
      animation: `${modalPopOut} 200ms ease-in both`,
      pointerEvents: "none",
    },

    "& .picker-option": { minHeight: "52px" },

    "@media (prefers-reduced-motion: reduce)": {
      "& .picker-backdrop, & .picker-popup": {
        animationDuration: "1ms !important",
      },
    },
  },
  "@media (prefers-reduced-motion: reduce)": {
    "& .picker-chevron": { transition: "none" },
  },
});

// ===== 여행 날짜 입력칸 =====
// 글자: --font-size-body(14/15/16) · 여백: --space-* · 모서리: --radius-*
export const DateRangePickerStyle = styled.div({
  width: "100%",
  minWidth: 0,
  color: teal,
  fontSize: "var(--font-size-body)",
  "& .range-label": {
    display: "block",
    fontWeight: 600,
    marginBottom: "var(--space-2)",
  },
  "& .range-trigger": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-3)",
    width: "100%",
    minWidth: 0,
    minHeight: "56px",
    padding: "var(--space-3) var(--space-4)",
    border: "1px solid #C8D5CB",
    borderRadius: "var(--radius-lg)",
    backgroundColor: paper,
    color: "inherit",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    "& svg": {
      width: "var(--icon-md)",
      height: "var(--icon-md)",
      flexShrink: 0,
      color: "#80939E",
    },
    "&:hover, &[data-selected='true']": { backgroundColor: "#F5F8F0" },
    "&:focus-visible, &[aria-expanded='true']": focusRing,
    "&:disabled": { opacity: 0.45, cursor: "not-allowed" },
  },
  "& .range-value": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-1)",
    flex: 1,
    minWidth: 0,
    padding: "0 var(--space-2)",
    lineHeight: 1.5,
    overflowWrap: "anywhere",

    "& .range-end-date": {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-1)",
      "& svg": { color: teal },
    },

    // 아주 좁은 폰에서만 날짜를 두 줄로
    "@media (max-width: 390px)": {
      flexWrap: "wrap",
      "& .range-start-date, & .range-end-date": { whiteSpace: "nowrap" },
    },
  },
  "& .range-trigger-duration": {
    flexShrink: 0,
    padding: "var(--space-1) var(--space-3)",
    borderRadius: "var(--radius-full)",
    color: teal,
    backgroundColor: "#EDF2E7",
    whiteSpace: "nowrap",
  },
  "@media (max-width: 767px)": {
    "& .range-trigger": { gap: "var(--space-2)", padding: "var(--space-3)" },
    "& .range-trigger-duration": { padding: "var(--space-1) var(--space-2)" },
  },
});

const rangeModalEnter = keyframes({
  from: { opacity: 0, transform: "translateY(8px)" },
  to: { opacity: 1, transform: "translateY(0)" },
});

const rangeModalExit = keyframes({
  from: { opacity: 1, transform: "translateY(0)" },
  to: { opacity: 0, transform: "translateY(8px)" },
});

const rangeSheetEnter = keyframes({
  from: { transform: "translateY(100%)" },
  to: { transform: "translateY(0)" },
});

const rangeSheetExit = keyframes({
  from: { transform: "translateY(0)" },
  to: { transform: "translateY(100%)" },
});

const rangeYmEnter = keyframes({
  from: { opacity: 0, transform: "scale(0.97)" },
  to: { opacity: 1, transform: "none" },
});

// ===== 여행 날짜 선택 창 =====
// 데스크탑(≥1200): 680px 창 · 태블릿(768~1199): 580px 창 · 모바일(≤767): 바텀시트
// 글자: h2 subtitle / 본문·월 제목 body / 요일 caption
// 여백: 창 24 → 20 → 16, 구역 사이 16, 버튼·칸 높이 44 (모두 --space-* 4px 단위)
export const DateRangeModalStyle = styled.dialog({
  position: "fixed",
  inset: 0,
  width: "100%",
  maxWidth: "none",
  height: "100dvh",
  maxHeight: "none",
  margin: 0,
  padding: "var(--space-6)",
  border: 0,
  boxSizing: "border-box",
  backgroundColor: "transparent",
  color: teal,
  fontFamily: "inherit",
  fontSize: "var(--font-size-body)",
  overflow: "hidden",
  overscrollBehavior: "contain",
  "&[open]": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  "&::backdrop": { backgroundColor: "rgba(10, 35, 39, 0.52)" },
  "& button": {
    font: "inherit",
    color: "inherit",
    cursor: "pointer",
    "&:focus-visible": focusRing,
    "&:disabled": { cursor: "not-allowed", opacity: 0.45 },
  },
  "& .range-dialog-content": {
    animation: `${rangeModalEnter} 240ms ease-out both`,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    width: "680px",
    maxWidth: "100%",
    maxHeight: "100%",
    minHeight: 0,
    padding: "var(--space-6)",
    border: "1px solid #D8E3DC",
    borderRadius: "var(--radius-xl)",
    backgroundColor: paper,
    boxShadow: "0 16px 48px rgba(18, 43, 38, 0.16)",
  },
  '& .range-dialog-content[data-open="false"]': {
    animation: `${rangeModalExit} 240ms ease-in both`,
  },
  "& .range-handle": { display: "none" },

  // --- 제목 · 안내 ---
  "& .range-heading": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--space-3)",
    flexShrink: 0,
  },
  "& h2": {
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 700,
    lineHeight: 1.4,
    color: "var(--color-primary)",
  },
  "& .range-close": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    height: "40px",
    flexShrink: 0,
    marginRight: "calc(var(--space-2) * -1)",
    borderRadius: "var(--radius-md)",
    "& svg": { width: "var(--icon-md)", height: "var(--icon-md)" },
    "&:hover": { backgroundColor: "#EDF2E7" },
  },
  "& .range-guide": {
    marginTop: "var(--space-1)",
    color: "#687C73",
    flexShrink: 0,
  },

  // --- 시작일 · 종료일 · 기간 (높이 44로 통일) ---
  "& .range-selection": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-3)",
    padding: "var(--space-4) 0",
    flexShrink: 0,
  },
  "& .range-date-summary": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--space-2)",
    flex: 1,
    minWidth: 0,
    minHeight: "44px",
    padding: "var(--space-2) var(--space-3)",
    border: "1px solid #D8E3DC",
    borderRadius: "var(--radius-md)",
    fontWeight: 600,
    "& span": { color: "#687C73", fontWeight: 500 },
    "&[aria-pressed='true']": {
      borderColor: "#77BDB2",
      backgroundColor: "#F5F8F0",
    },
  },
  "& .range-duration": {
    display: "flex",
    alignItems: "center",
    minHeight: "44px",
    padding: "0 var(--space-3)",
    borderRadius: "var(--radius-md)",
    color: teal,
    backgroundColor: "#EDF2E7",
    fontWeight: 600,
    whiteSpace: "nowrap",
    flexShrink: 0,
  },

  // --- 달력 ---
  "& .range-months": {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "var(--space-6)",
    minHeight: 0,
    overflowY: "auto",
    overscrollBehaviorY: "contain",
    padding: "var(--space-1) var(--space-1) var(--space-3)",
  },
  "& .range-months section": { minWidth: 0 },
  // 연·월 선택 화면은 두 달력 자리를 한 칸으로 덮는다 (높이는 달력과 같게)
  '& .range-months:not([data-view="days"])': {
    gridTemplateColumns: "minmax(0, 1fr)",
    minHeight: "336px",
  },
  // [화살표 | 제목 | 화살표] 3칸 → 제목이 항상 달력 가운데
  "& .range-month-header": {
    display: "grid",
    gridTemplateColumns: "36px minmax(0, 1fr) 36px",
    alignItems: "center",
    marginBottom: "var(--space-2)",
  },
  "& .range-month-title": {
    justifySelf: "center",
    display: "inline-flex",
    alignItems: "center",
    gap: "var(--space-1)",
    height: "36px",
    padding: "0 var(--space-2)",
    borderRadius: "var(--radius-md)",
    fontWeight: 700,
    whiteSpace: "nowrap",
    "& svg": { width: "var(--icon-sm)", height: "var(--icon-sm)" },
    "&:hover": { backgroundColor: "#EDF2E7" },
  },
  "& .range-nav, & .range-nav-space": {
    display: "block",
    width: "36px",
    height: "36px",
    flexShrink: 0,
  },
  "& .range-nav": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "var(--radius-md)",
    "&:hover:not(:disabled)": { backgroundColor: "#EDF2E7" },
    "&:disabled": { opacity: 0.3 },
  },
  "& .range-week, & .range-days": {
    display: "grid",
    gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
    textAlign: "center",
  },
  "& .range-week": {
    color: "#687C73",
    fontSize: "var(--font-size-caption)",
    marginBottom: "var(--space-2)",
  },
  "& .range-days": { rowGap: "2px" },
  "& .range-day": {
    position: "relative",
    isolation: "isolate",
    minWidth: 0,
    height: "40px",
    padding: 0,
    "& > span": {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "36px",
      height: "36px",
      maxWidth: "100%",
      margin: "auto",
      borderRadius: "50%",
    },
    "&[data-in-range='true']::before, &[data-range-start='true']::before, &[data-range-end='true']::before":
      {
        content: '""',
        position: "absolute",
        top: "2px",
        bottom: "2px",
        left: 0,
        right: 0,
        backgroundColor: "#EDF2E7",
        zIndex: -1,
      },
    "&[data-range-start='true']::before": { left: "50%" },
    "&[data-range-end='true']::before": { right: "50%" },
    "&[aria-pressed='true'] > span": {
      backgroundColor: teal,
      color: "#FFFFFF",
    },
    "&[data-preview='true'] > span": { boxShadow: "inset 0 0 0 1px #A5B99C" },
    "&:not([aria-pressed='true']):not(:disabled):hover > span": {
      backgroundColor: "#E4EBDA",
    },
    "&:disabled": { color: "#BCC5BC", opacity: 1 },
  },

  // --- 연·월 선택 (달력 → 월 → 연도로 한 단계씩) ---
  "& .range-ym": {
    display: "flex",
    flexDirection: "column",
    animation: `${rangeYmEnter} 180ms ease-out both`,
  },
  // [뒤로 | 연도 | ▲▼] 양옆 칸 폭을 같게 → 연도가 항상 가운데
  "& .range-ym-head": {
    display: "grid",
    gridTemplateColumns: "76px minmax(0, 1fr) 76px",
    alignItems: "center",
    gap: "var(--space-2)",
    marginBottom: "var(--space-4)",
  },
  "& .range-ym-back": {
    justifySelf: "start",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "36px",
    height: "36px",
    borderRadius: "var(--radius-md)",
    "&:hover": { backgroundColor: "#EDF2E7" },
  },
  "& .range-ym-title": {
    justifySelf: "center",
    display: "inline-flex",
    alignItems: "center",
    height: "36px",
    padding: "0 var(--space-3)",
    borderRadius: "var(--radius-md)",
    fontWeight: 700,
    whiteSpace: "nowrap",
  },
  "& button.range-ym-title": {
    backgroundColor: "#F2F6F1",
    "&:hover": { backgroundColor: "#E4EBDA" },
  },
  "& .range-ym-steps": {
    justifySelf: "end",
    display: "flex",
    gap: "var(--space-1)",
  },
  "& .range-ym-grid": {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    rowGap: "var(--space-2)",
  },
  "& .range-ym-cell": {
    display: "grid",
    placeItems: "center",
    height: "64px",
    padding: 0,
    "& > span": {
      display: "grid",
      placeItems: "center",
      width: "60px",
      height: "60px",
      maxWidth: "100%",
      borderRadius: "50%",
      fontWeight: 600,
    },
    "&:not([aria-pressed='true']):not(:disabled):hover > span": {
      backgroundColor: "#E4EBDA",
    },
    "&[aria-pressed='true'] > span": {
      backgroundColor: teal,
      color: "#FFFFFF",
    },
    "&[data-today='true']:not([aria-pressed='true']) > span": {
      boxShadow: `inset 0 0 0 1.5px ${teal}`,
    },
    "&[data-outside='true']": { color: "#9AABA6" },
    "&:disabled": { color: "#C9D1CC", opacity: 1 },
  },

  // --- 하단 버튼 (높이 44로 통일) ---
  "& .range-bottom": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--space-3)",
    flexShrink: 0,
    borderTop: "1px solid #E7E9DF",
    marginTop: "var(--space-2)",
    paddingTop: "var(--space-4)",
  },
  "& .range-reset": {
    minHeight: "44px",
    padding: "0 var(--space-3)",
    marginLeft: "calc(var(--space-3) * -1)",
    borderRadius: "var(--radius-md)",
    color: "#687C73",
    "&:hover": { backgroundColor: "#EDF2E7" },
  },
  "& .range-apply": {
    minHeight: "44px",
    padding: "0 var(--space-5)",
    borderRadius: "var(--radius-md)",
    backgroundColor: teal,
    color: "#FFFFFF",
    fontWeight: 600,
    "&:hover:not(:disabled)": { backgroundColor: "#183F37" },
  },

  // ===== 태블릿 (768~1199px) =====
  "@media (min-width: 768px) and (max-width: 1199px)": {
    "& .range-dialog-content": {
      width: "580px",
      padding: "var(--space-5)",
    },
    "& .range-months": { gap: "var(--space-4)" },
    "& .range-ym-cell": {
      height: "56px",
      "& > span": { width: "52px", height: "52px" },
    },
  },

  // ===== 모바일 (~767px): 바텀시트 + 달력 1개 =====
  "@media (max-width: 767px)": {
    overflow: "clip",
    padding: "var(--space-3) 0 0",
    "&[open]": { alignItems: "flex-end" },
    "& .range-dialog-content": {
      animation: `${rangeSheetEnter} 240ms ease-out both`,
      width: "100%",
      borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
      borderBottom: 0,
      padding:
        "var(--space-3) var(--space-4) max(var(--space-4), env(safe-area-inset-bottom))",
    },
    '& .range-dialog-content[data-open="false"]': {
      animation: `${rangeSheetExit} 240ms ease-in both`,
    },
    "& .range-handle": {
      display: "block",
      width: "36px",
      height: "4px",
      backgroundColor: "#ADB8B2",
      borderRadius: "var(--radius-full)",
      margin: "0 auto var(--space-3)",
      flexShrink: 0,
    },
    "& .range-selection": {
      gap: "var(--space-2)",
      padding: "var(--space-3) 0",
    },
    "& .range-date-summary": {
      flexDirection: "column",
      justifyContent: "center",
      gap: "2px",
      padding: "var(--space-2) var(--space-1)",
    },
    "& .range-duration": { padding: "0 var(--space-2)" },
    "& .range-months": {
      gridTemplateColumns: "minmax(0, 1fr)",
      gap: 0,
      padding: "var(--space-1) var(--space-1) var(--space-2)",
    },
    '& .range-months:not([data-view="days"])': { minHeight: "328px" },
    "& .range-ym-cell": {
      height: "56px",
      "& > span": { width: "52px", height: "52px" },
    },
    "& .range-bottom": { paddingTop: "var(--space-3)" },
  },
  "@media (prefers-reduced-motion: reduce)": {
    "& .range-dialog-content, &[data-open='false'] .range-dialog-content, & .range-ym":
      {
        animationDuration: "1ms",
      },
  },
});
