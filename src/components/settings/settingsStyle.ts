import styled from "@emotion/styled";

const green = "var(--color-primary, var(--color-primary))";
const navy = "#172C40";
const muted = "#75899C";
const greenHover = "var(--color-primary)";
const greenSoft = "#edf8f5";

const media = {
  mobile: "@media (max-width: 760px)",
  tablet: "@media (min-width: 761px) and (max-width: 1199px)",
  narrowMobile: "@media (max-width: 360px)",
  dialogMobile: "@media (max-width: 600px)",
  compactContent: "@media (max-width: 880px)",
  titleTablet: "@media (max-width: 1100px)",
} as const;

const centeredFlex = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;

export const SettingsContent = styled.div<{
  $hasChanges: boolean;
}>(({ $hasChanges }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  maxWidth: "960px",
  marginInline: "auto",
  gap: "var(--space-4, 16px)",
  paddingBottom: $hasChanges ? 110 : 0,

  [media.mobile]: {
    paddingBottom: $hasChanges ? 116 : 0,
    gap: "var(--space-3, 12px)",
  },
  [media.tablet]: {
    gap: "var(--space-4, 16px)",
  },
}));

export const SettingsPageHeader = styled.header({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-6, 24px)",
  marginBottom: "var(--space-2, 8px)",
  paddingTop: "calc(var(--space-6, 24px) * 2)",

  [media.mobile]: {
    alignItems: "flex-start",
    flexDirection: "column",
    gap: 10,
    marginBottom: 0,
    paddingTop: 0,
  },
  [media.tablet]: {
    marginBottom: 7,
  },
});

export const SettingsHeading = styled.div({
  minWidth: 0,
});

export const SettingsBreadcrumb = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "var(--space-2, 8px)",
  minHeight: "24px",
  marginBottom: "var(--space-6, 24px)",
  color: green,
  font: "var(--font-nav)",

  "& svg": {
    width: "var(--icon-sm, 18px)",
    height: "var(--icon-sm, 18px)",
    flexShrink: 0,
  },

  "@media (max-width: 767px)": {
    display: "none",
  },
});

export const SettingsPageTitle = styled.h1({
  margin: 0,
  color: navy,
  font: "var(--font-title)",
  letterSpacing: "var(--letter-spacing-title, 0.04em)",
});

export const SettingsPageDescription = styled.p({
  marginTop: "var(--space-2, 8px)",
  color: muted,
  font: "var(--font-body)",
});

export const SettingsCard = styled.section({
  width: "100%",
  padding: "var(--mypage-card-padding, var(--space-6, 24px))",
  border: "1px solid var(--mypage-card-border, #E1E6EB)",
  borderRadius: "var(--mypage-card-radius, var(--radius-lg, 12px))",
  backgroundColor: "#FFFFFF",

  [media.mobile]: {
    padding: "var(--mypage-card-padding, var(--space-4, 16px))",
  },
  [media.tablet]: {
    padding: "var(--mypage-card-padding, var(--space-5, 20px))",
  },
});

export const SettingsCardTitle = styled.h2({
  marginBottom: "var(--mypage-card-gap, var(--space-4, 16px))",
  color: navy,
  font: "var(--font-subtitle)",
});

export const SettingRow = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "var(--space-3, 12px)",
  minHeight: "var(--mypage-row-height, 64px)",
  padding: "var(--space-2, 8px) 0",

  [media.mobile]: {
    gap: "var(--space-2, 8px)",
    flexWrap: "nowrap",
    minHeight: "var(--mypage-row-height, 64px)",
  },
  [media.narrowMobile]: {
    flexWrap: "wrap",
  },
});

export const TempDataRow = styled(SettingRow)({
  [media.mobile]: {
    display: "grid",
    gridTemplateColumns: "32px minmax(0, 1fr)",
    columnGap: 9,
    rowGap: 0,
    alignItems: "center",
    "& > button": {
      gridColumn: "1 / -1",
      width: "100%",
      minWidth: 0,
      marginTop: 12,
      justifySelf: "stretch",
    },
  },
});

export const RowIcon = styled.span({
  ...centeredFlex,
  flexShrink: 0,
  width: "32px",
  height: "32px",
  color: green,

  "& svg": {
    width: "var(--icon-md, 24px)",
    height: "var(--icon-md, 24px)",
    strokeWidth: 1.8,
  },

  [media.mobile]: {
    width: 32,
    height: 32,
    backgroundColor: "#e7f6ef",
    borderRadius: "50%",

    "& svg": {
      width: 19,
      height: 19,
    },
  },
  [media.tablet]: {
    width: 32,
    height: 32,
    "& svg": { width: 24, height: 24 },
  },
});

export const SettingText = styled.div({
  flex: 1,
  minWidth: 0,
});

export const SettingName = styled.h3({
  color: navy,
  font: "var(--font-minititle)",
});

export const SettingDescription = styled.p({
  marginTop: "var(--space-1, 4px)",
  color: muted,
  font: "var(--font-caption)",
});

export const SettingDivider = styled.div({
  height: 1,
  backgroundColor: "var(--mypage-divider, #E7EBE9)",
});

export const ToggleButton = styled.button<{ $checked: boolean }>(
  ({ $checked }) => ({
    position: "relative",
    flexShrink: 0,
    width: "52px",
    height: "30px",
    borderRadius: "var(--radius-full, 9999px)",
    backgroundColor: $checked ? green : "#d6d7d9",
    transition: "background-color 0.2s",

    "&::after": {
      content: '""',
      position: "absolute",
      top: "3px",
      left: "3px",
      width: "24px",
      height: "24px",
      borderRadius: "50%",
      backgroundColor: "#ffffff",
      boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
      transform: $checked ? "translateX(22px)" : "translateX(0)",
      transition: "transform 0.2s",
    },

    [media.mobile]: {
      width: 48,
      height: 28,
      "&::after": {
        width: 22,
        height: 22,
        top: 3,
        left: 3,
        transform: $checked ? "translateX(20px)" : "translateX(0)",
      },
    },
    "&:focus-visible": {
      outline: `2px solid ${green}`,
      outlineOffset: 3,
    },
  }),
);

export const ServiceToggleButton = styled(ToggleButton)(({ $checked }) => ({
  display: "none",

  [media.mobile]: {
    display: "block",
    width: 44,
    height: 44,
    backgroundColor: "transparent",

    "&::before": {
      content: '""',
      position: "absolute",
      inset: "9px 0 10px",
      borderRadius: "var(--radius-full, 9999px)",
      backgroundColor: $checked ? green : "#dce3e5",
      transition: "background-color 0.2s",
    },

    "&::after": {
      top: 12,
      width: 19,
      height: 19,
      transform: $checked ? "translateX(19px)" : "translateX(0)",
      boxShadow: "none",
    },

    "&:disabled": {
      opacity: 0.55,
      cursor: "wait",
    },
  },
}));

export const PermissionPanel = styled.div({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  marginTop: 10,
  padding: "12px 16px",
  borderRadius: 10,
  backgroundColor: "#f2f3f6",

  [media.mobile]: {
    gap: 8,
    flexWrap: "wrap",
    padding: "9px 10px",
    marginTop: 8,
  },
  [media.tablet]: {
    padding: "10px 12px",
  },
});

export const PermissionInfo = styled.div({
  display: "flex",
  alignItems: "center",
  gap: 15,
  minWidth: 0,
  color: "#596782",
  [media.mobile]: {
    gap: 7,
    "& svg": { width: 18, height: 18, flexShrink: 0 },
  },
});

export const PermissionText = styled.p({
  font: "var(--font-caption)",
  fontWeight: 600,
});

export const PermissionStatus = styled.strong<{ $allowed: boolean }>(
  ({ $allowed }) => ({
    marginLeft: 8,
    color: $allowed ? green : "#e63b35",
    fontWeight: 700,
  }),
);

export const PermissionButton = styled.button({
  flexShrink: 0,
  minWidth: "144px",
  minHeight: "var(--mypage-control-height, 44px)",
  padding: "0 var(--space-4, 16px)",
  borderRadius: "var(--radius-md, 8px)",
  color: "#FFFFFF",
  backgroundColor: green,
  font: "var(--font-button)",

  "&:hover:not(:disabled)": {
    backgroundColor: greenHover,
  },

  "&:disabled": {
    opacity: 0.55,
  },

  [media.mobile]: {
    minWidth: 112,
    minHeight: "var(--mypage-control-height, 44px)",

    padding: "0 10px",
  },
  [media.tablet]: {
    minHeight: "var(--mypage-control-height, 44px)",
    minWidth: 125,
  },
});

export const ChoiceGroup = styled.div({
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexShrink: 0,
  width: "240px",
  minHeight: "var(--mypage-control-height, 44px)",
  overflow: "hidden",
  border: "1px solid #d1daea",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: "#ffffff",

  // 선택 배경: 버튼마다 색을 바꾸는 대신 하나의 배경이 좌우로 미끄러집니다.
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: "50%",
    borderRadius: 8,
    backgroundColor: green,
    zIndex: -1,
    transform: "translateX(0)",
    transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
  },
  '&:has(> button:nth-of-type(2)[aria-pressed="true"])::before': {
    transform: "translateX(100%)",
  },
  "@media (prefers-reduced-motion: reduce)": {
    "&::before": { transition: "none" },
  },

  [media.compactContent]: {
    width: 190,
  },

  [media.mobile]: {
    width: 132,
    minHeight: "var(--mypage-control-height, 44px)",
    marginLeft: 0,
  },
  [media.narrowMobile]: {
    width: "calc(100% - 41px)",
    marginLeft: 41,
  },
  [media.tablet]: {
    width: 220,
    minHeight: "var(--mypage-control-height, 44px)",
  },
});

export const ServiceChoiceGroup = styled(ChoiceGroup)({
  [media.mobile]: {
    display: "none",
  },
});

export const ChoiceButton = styled.button<{ $selected: boolean }>(
  ({ $selected }) => ({
    flex: 1,
    minWidth: 0,
    padding: "0 8px",
    borderRadius: 8,
    color: $selected ? "#ffffff" : navy,
    // 선택 배경은 ChoiceGroup::before가 그립니다.
    backgroundColor: "transparent",
    font: "var(--font-button)",
    transition: "background-color 0.2s, color 0.24s ease",

    "&:hover": {
      backgroundColor: $selected ? "transparent" : greenSoft,
    },

    "&:focus-visible": {
      outline: `2px solid ${green}`,
      outlineOffset: -3,
    },
  }),
);

export const ClearDataButton = styled.button({
  flexShrink: 0,
  minHeight: "var(--mypage-control-height, 44px)",
  minWidth: "160px",
  padding: "0 var(--space-4, 16px)",
  border: `1px solid ${green}`,
  borderRadius: "var(--radius-md, 8px)",
  color: green,
  backgroundColor: "#FFFFFF",
  font: "var(--font-button)",

  "&:hover": {
    backgroundColor: greenSoft,
  },

  [media.dialogMobile]: {
    marginLeft: 0,
    minWidth: 116,
    minHeight: "var(--mypage-control-height, 44px)",
    padding: "0 8px",

    borderWidth: 1,
  },
});

export const Feedback = styled.p({
  font: "var(--font-caption)",
  marginTop: 10,
  color: muted,
});

export const FloatingActionBar = styled.div<{ $visible: boolean }>(
  ({ $visible }) => ({
    position: "fixed",
    left: "var(--sidebar-width, 256px)",
    right: 0,
    bottom: 24,
    zIndex: 100,
    display: "flex",
    justifyContent: "center",
    padding: "0 24px",
    pointerEvents: "none",
    opacity: $visible ? 1 : 0,
    visibility: $visible ? "visible" : "hidden",
    transform: $visible ? "translateY(0)" : "translateY(calc(100% + 48px))",
    transition: $visible
      ? "transform 440ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms ease-out, visibility 0s"
      : "transform 400ms cubic-bezier(0.4, 0, 0.7, 1), opacity 340ms ease-in, visibility 0s linear 400ms",

    [media.tablet]: {
      left: "var(--sidebar-width, 240px)",
    },

    [media.mobile]: {
      left: 0,
      right: 0,
      bottom: "calc(48px + env(safe-area-inset-bottom, 0px))",
      padding: "0 16px",
    },
  }),
);

export const FloatingActionPanel = styled.div<{ $visible: boolean }>(
  ({ $visible }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 20,
    width: "100%",
    maxWidth: 760,
    minHeight: 72,
    padding: "12px 14px 12px 24px",
    border: "1px solid #dbe5e9",
    borderRadius: 22,
    backgroundColor: "#ffffff",
    boxShadow: "0 8px 32px rgba(9, 24, 77, 0.18)",
    pointerEvents: $visible ? "auto" : "none",

    [media.tablet]: {
      maxWidth: 620,
      minHeight: 64,
      padding: "10px 12px 10px 20px",
    },

    [media.dialogMobile]: {
      gap: 8,
      flexWrap: "nowrap",
      minHeight: 62,
      padding: "8px 12px",
    },
  }),
);

// (이전에는 태블릿 여백이 패널이 아닌 이 글자에 잘못 들어가 위아래가 벌어졌음)
export const FloatingActionText = styled.p({
  margin: 0,
  font: "var(--font-body)",
  fontWeight: 600,
  color: navy,

  [media.dialogMobile]: {
    display: "none",
  },
});

export const FloatingActionButtons = styled.div({
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "center",
  gap: 10,
  flexShrink: 0,

  [media.dialogMobile]: {
    width: "100%",
    flexShrink: 1,
  },
});

export const FloatingResetButton = styled.button({
  font: "var(--font-button)",
  minWidth: 110,
  minHeight: 46,
  padding: "0 18px",
  border: "1px solid #cbd7e8",
  borderRadius: 8,
  color: navy,
  backgroundColor: "#ffffff",

  "&:hover": {
    backgroundColor: greenSoft,
  },

  [media.dialogMobile]: {
    flex: 1,
    minWidth: 0,
    minHeight: 42,
  },
  [media.tablet]: {
    minHeight: 42,
  },
});

export const FloatingSaveButton = styled.button({
  font: "var(--font-button)",
  minWidth: 150,
  minHeight: 46,
  padding: "0 20px",
  borderRadius: 8,
  color: "#ffffff",
  backgroundColor: green,

  "&:hover": {
    backgroundColor: greenHover,
  },

  [media.dialogMobile]: {
    flex: 1,
    minWidth: 0,
    minHeight: 42,
  },
  [media.tablet]: {
    minHeight: 42,
  },
});

export const DialogBackdrop = styled.div({
  position: "fixed",
  inset: 0,
  zIndex: 1200,
  ...centeredFlex,
  padding: 20,
  backgroundColor: "rgba(8, 24, 40, 0.55)",
});

export const DialogBox = styled.div({
  width: "100%",
  maxWidth: 460,
  padding: "30px 28px",
  borderRadius: 16,
  backgroundColor: "#ffffff",
  boxShadow: "0 18px 60px rgba(0, 0, 0, 0.16)",
  [media.mobile]: {
    padding: "22px 18px",
  },
});

export const DialogTitle = styled.h2({
  font: "var(--font-subtitle)",
  color: navy,

  textAlign: "center",
});

export const DialogDescription = styled.p({
  font: "var(--font-body)",
  marginTop: 12,
  color: muted,

  textAlign: "center",
});

export const DialogActions = styled.div({
  display: "flex",
  gap: 12,
  marginTop: 28,
});

export const DialogCancelButton = styled.button({
  font: "var(--font-button)",
  flex: 1,
  minHeight: 50,
  border: "1px solid #cbd7e8",
  borderRadius: 8,
  color: navy,
  backgroundColor: "#ffffff",

  "&:hover": {
    backgroundColor: "#f5f8fa",
  },
});

export const DialogConfirmButton = styled.button({
  font: "var(--font-button)",
  flex: 1,
  minHeight: 50,
  borderRadius: 8,
  color: "#ffffff",
  backgroundColor: green,

  "&:hover": {
    backgroundColor: greenHover,
  },
});
