import styled from "@emotion/styled";

const MOBILE_BUTTON_SIZE = 44;
const MOBILE_BUTTON_GAP = 6;
const MOBILE_BUTTON_SPACE = MOBILE_BUTTON_SIZE + MOBILE_BUTTON_GAP * 2;

// 모바일에서 버튼이 표시될 때만 실제 스크롤 영역의 끝에 렌더링합니다.
export const FloatingSpace = styled.div({
  display: "none",

  "@media (max-width: 767px)": {
    display: "block",
    boxSizing: "border-box",
    width: "100%",
    height: MOBILE_BUTTON_SPACE,
    minHeight: MOBILE_BUTTON_SPACE,
    flex: `0 0 ${MOBILE_BUTTON_SPACE}px`,
    gridColumn: "1 / -1",
    overflowAnchor: "none",
    pointerEvents: "none",
  },
});

export const FloatingButton = styled("button", {
  shouldForwardProp: (prop) => prop !== "visible",
})<{ visible: boolean }>(({ visible }) => ({
  position: "fixed",
  right: 24,
  bottom: 24,
  zIndex: 100,

  width: 48,
  height: 48,

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  backgroundColor: "var(--color-primary)",
  color: "#fff",
  borderRadius: "50%",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.12)",

  opacity: visible ? 1 : 0,
  visibility: visible ? "visible" : "hidden",
  pointerEvents: visible ? "auto" : "none",
  transform: visible ? "translateY(0)" : "translateY(12px)",

  transition: [
    "opacity 320ms ease",
    "visibility 320ms ease",
    "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
    "background-color 320ms ease",
  ].join(", "),

  "@media (hover: hover) and (pointer: fine)": {
    "&:hover": {
      backgroundColor: "color-mix(in srgb, var(--color-primary) 83%, white)",
      transform: "translateY(-4px)",
    },
  },

  "&:active": {
    transform: "scale(0.95)",
  },

  "&:focus-visible": {
    outline: "2px solid var(--color-primary)",
    outlineOffset: 4,
  },

  "@media (max-width: 767px)": {
    right: 16,
    bottom: `max(calc(16px + env(safe-area-inset-bottom, 0px)), calc(var(--mobile-footer-height, 0px) + ${MOBILE_BUTTON_GAP}px))`,
    width: MOBILE_BUTTON_SIZE,
    height: MOBILE_BUTTON_SIZE,
  },
}));
