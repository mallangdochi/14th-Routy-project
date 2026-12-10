import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";

const green = "var(--color-primary, #0b444e)";
const navy = "#172C40";
const muted = "#75899C";

export const MobileTopBar = styled.header({
  display: "none",

  "@media (max-width: 760px)": {
    position: "sticky",
    top: 0,
    zIndex: 50,
    display: "grid",
    gridTemplateColumns: "48px 1fr 48px",
    alignItems: "center",
    height: 68,
    padding: "0 14px",
    backgroundColor: "#fcfbf8",
  },
});

export const MobileTopBack = styled.button({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 44,
  height: 44,
  color: "#111827",
});

export const MobileTopLogo = styled.img({
  width: 96,
  maxHeight: 42,
  objectFit: "contain",
  justifySelf: "center",
});

export const MobileMenuToggle = styled.button({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 44,
  height: 44,
  justifySelf: "end",
  color: "#111827",
});

// export const MobileDrawerBackdrop = styled.div<{
//   $open: boolean;
//   $animate?: boolean;
// }>(({ $open, $animate = false }) => ({
//   display: "none",

//     "@media (max-width: 760px)": {
//       display: "block",
//       position: "fixed",
//       inset: 0,
//       zIndex: 89,
//       backgroundColor: "rgba(9, 24, 35, 0.42)",
//       opacity: $open ? 1 : 0,
//       visibility: $open ? "visible" : "hidden",
//       pointerEvents: $open ? "auto" : "none",
//       transition: $open
//         ? "opacity 220ms ease, visibility 0s"
//         : "opacity 220ms ease, visibility 0s linear 220ms",
//     },
//   }),
// );

// export const SidebarShell = styled.div<{ $open: boolean }>(({ $open }) => ({
//   width: 230,
//   flexShrink: 0,

//   "@media (min-width: 761px) and (max-width: 1199px)": {
//     width: 200,
//     "& > aside": {
//       width: 200,
//       minWidth: 200,
//       paddingLeft: 12,
//       paddingRight: 12,
//     },
//   },

//   "@media (max-width: 760px)": {
//     position: "fixed",
//     inset: "0 0 0 auto",
//     zIndex: 90,
//     width: 250,
//     maxWidth: "84vw",
//     height: "100dvh",
//     visibility: $open ? "visible" : "hidden",
//     transform: $open ? "translateX(0)" : "translateX(100%)",
//     transition: $open
//       ? "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s"
//       : "transform 230ms ease-in, visibility 0s linear 230ms",
//     boxShadow: $open ? "-4px 0 18px rgba(0, 0, 0, 0.16)" : "none",

//     "& > aside": {
//       width: "100%",
//       minWidth: 0,
//       height: "100dvh",
//     },
//   },
// }));

export const MobileDrawerBackdrop = styled.div<{
  $open: boolean;
  $animate?: boolean;
}>(({ $open, $animate = false }) => ({
  display: "none",

  "@media (max-width: 767px)": {
    display: "block",
    position: "fixed",
    inset: 0,
    zIndex: 89,
    backgroundColor: "rgba(9, 24, 35, 0.42)",

    opacity: $open ? 1 : 0,
    visibility: $open ? "visible" : "hidden",
    pointerEvents: $open ? "auto" : "none",

    transition: !$animate
      ? "none"
      : $open
        ? "opacity 220ms ease, visibility 0s"
        : "opacity 220ms ease, visibility 0s linear 220ms",
  },
}));

export const SidebarShell = styled.div<{
  $open: boolean;
  $animate?: boolean;
}>(({ $open, $animate = false }) => ({
  width: "var(--sidebar-width, 256px)",
  minWidth: "var(--sidebar-width, 256px)",
  flexShrink: 0,
  height: "100dvh",

  "@media (max-width: 767px)": {
    position: "fixed",
    inset: "0 0 0 auto",
    zIndex: 90,
    width: "var(--sidebar-width, 280px)",
    minWidth: 0,
    maxWidth: "84vw",
    height: "100dvh",
    visibility: $open ? "visible" : "hidden",
    transform: $open ? "translateX(0)" : "translateX(100%)",
    pointerEvents: $open ? "auto" : "none",
    transition: !$animate
      ? "none"
      : $open
        ? "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s"
        : "transform 230ms ease-in, visibility 0s linear 230ms",
    boxShadow: $open ? "-4px 0 18px rgba(0, 0, 0, 0.16)" : "none",
    "& > aside": {
      width: "100%",
      minWidth: 0,
      height: "100dvh",
    },
  },
}));

export const PageLayout = styled.div({
  "--mypage-card-border": "#E1E6EB",
  "--mypage-card-radius": "var(--radius-lg, 12px)",
  "--mypage-card-padding": "var(--space-6, 24px)",
  "--mypage-card-gap": "var(--space-4, 16px)",
  "--mypage-row-height": "64px",
  "--mypage-control-height": "44px",
  "--mypage-input-height": "48px",
  "--mypage-divider": "#E7EBE9",
  display: "flex",
  minHeight: "100dvh",
  backgroundColor: "#fcfbf8",

  '&[data-page="settings"]': {
    backgroundColor: "#FFFFFF",
    "& > header": { backgroundColor: "#FFFFFF" },
  },

  "@media (min-width: 768px)": {
    '&[data-page="profile"], &[data-page="security"], &[data-page="support"]': {
      backgroundColor: "#FFFFFF",
    },
  },

  "@media (min-width: 761px) and (max-width: 1199px)": {
    "--mypage-card-padding": "var(--space-5, 20px)",
  },

  "@media (max-width: 760px)": {
    "--mypage-card-padding": "var(--space-4, 16px)",
    flexDirection: "column",
    width: "100%",
    maxWidth: "100%",
    minWidth: 0,
    overflowX: "clip",
  },
});

export const PageMain = styled.main({
  width: "100%",
  flex: 1,
  minWidth: 0,
  padding: "72px clamp(26px, 5vw, 86px) 64px",

  '&[data-page="settings"]': {
    display: "block",
    height: "100dvh",
    minHeight: 0,
    padding: "var(--page-padding, 32px)",
    overflowX: "hidden",
    overflowY: "auto",
    scrollbarGutter: "stable",
    backgroundColor: "#FFFFFF",

    "& > div": {
      width: "100%",
      maxWidth: "960px",
      minHeight: 0,
      marginInline: "auto",
      padding: 0,
    },

    "@media (max-width: 767px)": {
      height: "auto",
      minHeight: "calc(100dvh - 68px)",
      padding: 0,
      overflowY: "visible",
      scrollbarGutter: "auto",
      "& > div": {
        minHeight: 0,
        padding: "var(--space-6, 24px) var(--page-padding, 16px) 96px",
      },
    },
  },

  "@media (min-width: 768px)": {
    '&[data-page="profile"], &[data-page="security"], &[data-page="support"]': {
      display: "block",
      height: "100dvh",
      minHeight: 0,
      padding: "var(--page-padding, 32px)",
      overflowX: "hidden",
      overflowY: "auto",
      backgroundColor: "#FFFFFF",

      "& > div": {
        width: "100%",
        maxWidth: "960px",
        minHeight: 0,
        marginInline: "auto",
        padding: 0,
      },
    },
  },

  "@media (max-width: 760px)": {
    width: "100%",
    maxWidth: "100%",
    minWidth: 0,
    boxSizing: "border-box",
    padding: "26px 16px 96px",
    margin: 0,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    padding: "var(--page-padding)",
  },
});

export const MainInner = styled.div({
  width: "100%",
  minWidth: 0,
  maxWidth: "960px",
  margin: "0 auto",

  "& > fieldset": {
    width: "100%",
  },
});

export const PageHeader = styled.header({
  paddingTop: "calc(var(--space-6, 24px) * 2)",
  marginBottom: "var(--space-6, 24px)",

  "@media (max-width: 767px)": {
    paddingTop: 0,
    marginBottom: "var(--space-4, 16px)",
  },
});

export const PageTitle = styled.h1({
  margin: 0,
  color: "#172C40",
  font: "var(--font-title)",
  letterSpacing: "var(--letter-spacing-title)",
});

export const PageDescription = styled.p({
  marginTop: "var(--space-2, 8px)",
  color: "#75899C",
  font: "var(--font-body)",
});

export const ProfileCard = styled.section({
  width: "100%",
  minHeight: 0,
  padding: "var(--mypage-card-padding)",
  border: "1px solid var(--mypage-card-border)",
  borderRadius: "var(--mypage-card-radius)",
  backgroundColor: "#ffffff",

  "@media (max-width: 760px)": {
    minHeight: 0,
    padding: "var(--mypage-card-padding)",
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minHeight: 0,
    padding: "var(--mypage-card-padding)",
  },
});

export const CardTitle = styled.h2({
  font: "var(--font-subtitle)",
  color: navy,

  letterSpacing: "-0.03em",
});

export const ProfileContent = styled.div({
  display: "grid",
  gridTemplateColumns: "minmax(225px, 32%) minmax(0, 1fr)",
  minHeight: 0,
  columnGap: "var(--space-6, 24px)",
  marginTop: "var(--mypage-card-gap)",

  "@media (max-width: 920px)": {
    minHeight: 0,
    marginTop: "var(--mypage-card-gap)",
    gridTemplateColumns: "1fr",
    gap: 22,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    marginTop: "var(--mypage-card-gap)",
    minHeight: 0,
  },
});

export const ImageColumn = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "4px var(--space-6, 24px) 0 0",
  borderRight: "1px solid var(--mypage-divider)",

  "@media (max-width: 920px)": {
    padding: "0 0 22px",
    borderRight: 0,
    borderBottom: "1px solid var(--mypage-divider)",
  },
});

export const AvatarControlRow = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",

  "@media (max-width: 760px)": {
    display: "grid",
    gridTemplateColumns: "104px minmax(0, 1fr)",
    alignItems: "center",
    columnGap: 14,
  },

  "@media (max-width: 350px)": {
    gridTemplateColumns: "92px minmax(0, 1fr)",
    columnGap: 10,
  },
});

export const ImageControls = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",

  "@media (max-width: 760px)": {
    minWidth: 0,
    alignItems: "stretch",
  },
});

export const ProfileImage = styled.img({
  width: 164,
  height: 164,
  marginBottom: 10,
  borderRadius: "50%",
  objectFit: "cover",

  "@media (max-width: 760px)": {
    width: 104,
    height: 104,
    marginBottom: 0,
  },

  "@media (max-width: 350px)": {
    width: 92,
    height: 92,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    width: 152,
    height: 152,
  },
});

const imageButtonBase = {
  width: "100%",
  maxWidth: 290,
  minHeight: 44,
  borderRadius: 8,
  font: "var(--font-button)",

  "@media (max-width: 760px)": {
    minHeight: 39,
    padding: "0 5px",
  },
};

export const ImageChangeButton = styled.button({
  ...imageButtonBase,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: 10,
  border: "1px solid var(--mypage-card-border)",
  backgroundColor: "#ffffff",
  color: green,
  transition: "background-color 0.2s, border-color 0.2s",

  "&:hover": {
    backgroundColor: "#def7ee",
    borderColor: "#149c89",
    color: green,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minHeight: 42,
  },
});

export const DefaultImageButton = styled.button({
  ...imageButtonBase,
  marginTop: 10,
  border: "1px solid var(--mypage-card-border)",
  backgroundColor: "#ffffff",
  color: navy,
  transition: "background-color 0.2s, border-color 0.2s, color 0.2s",

  "&:hover": {
    backgroundColor: "#def7ee",
    borderColor: "#149c89",
    color: green,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minHeight: 42,
  },
});

export const ImageHelp = styled.p({
  font: "var(--font-caption)",
  marginTop: 14,

  color: "#8598b6",
  textAlign: "center",

  "@media (max-width: 760px)": {
    marginTop: 8,
    whiteSpace: "normal",
  },
});

export const ImageError = styled.p({
  font: "var(--font-caption)",
  marginTop: 9,
  color: "#dc2626",

  textAlign: "center",
});

export const InputColumn = styled.div({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "0 0 var(--space-8, 32px) 0",

  "@media (max-width: 920px)": {
    padding: 0,
    justifyContent: "flex-start",
  },
});

export const FieldLabel = styled.label({
  font: "var(--font-minititle)",
  display: "block",
  marginBottom: "var(--space-2, 8px)",

  color: navy,
});

export const InputBox = styled.div({
  display: "flex",
  alignItems: "center",
  width: "100%",
  height: "var(--mypage-input-height)",
  padding: "0 var(--space-4, 16px)",
  border: "1px solid var(--mypage-card-border)",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: "#ffffff",

  "&:focus-within": {
    borderColor: "#159e90",
  },

  "@media (max-width: 760px)": {
    height: "var(--mypage-input-height)",
    padding: "0 12px",
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    height: "var(--mypage-input-height)",
  },
});

export const NameInput = styled.input({
  font: "var(--font-body)",
  width: "100%",
  minWidth: 0,
  border: "none",
  outline: "none",
  backgroundColor: "transparent",
  color: navy,
});

export const CharacterCount = styled.span({
  font: "var(--font-caption)",
  flexShrink: 0,
  paddingLeft: 10,
  color: "#8b9fbd",
});

export const InputHelp = styled.p({
  font: "var(--font-caption)",
  marginTop: 11,
  color: "#8598b6",
});

export const NameError = styled.p({
  font: "var(--font-caption)",
  marginTop: 8,
  color: "#dc2626",
});

export const ActionRow = styled.div({
  display: "flex",
  justifyContent: "flex-end",
  gap: 14,
  marginTop: 19,

  "@media (max-width: 760px)": {
    marginTop: 20,
    gap: 9,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    marginTop: 12,
  },
});

const actionButtonBase = {
  minHeight: 44,
  borderRadius: 9,
  padding: "0 20px",
  font: "var(--font-button)",

  "@media (max-width: 760px)": {
    minHeight: 47,
  },
};

export const CancelButton = styled.button({
  ...actionButtonBase,
  minWidth: 145,
  border: "2px solid #d4deeb",
  backgroundColor: "#ffffff",
  color: navy,

  "&:hover": {
    backgroundColor: "#f5f8fa",
  },

  "@media (max-width: 760px)": {
    minWidth: 96,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minHeight: 48,
    minWidth: 112,
  },
});

export const SaveButton = styled.button({
  ...actionButtonBase,
  minWidth: 182,
  backgroundColor: green,
  color: "#ffffff",

  "&:hover": {
    backgroundColor: "#006c5b",
  },

  "@media (max-width: 760px)": {
    minWidth: 124,
    minHeight: 42,
    padding: "0 12px",
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minHeight: 48,
    minWidth: 148,
  },
});

export const AvatarModalBackdrop = styled.div({
  position: "fixed",
  inset: 0,
  zIndex: 1000,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 20,
  backgroundColor: "rgba(8, 24, 40, 0.55)",
});

export const AvatarModal = styled.div({
  width: "100%",
  maxWidth: 680,
  maxHeight: "85dvh",
  overflowY: "auto",
  padding: 28,
  borderRadius: 18,
  backgroundColor: "#ffffff",
  boxShadow: "0 18px 70px rgba(0, 0, 0, 0.17)",

  "@media (max-width: 600px)": {
    padding: 18,
    maxHeight: "80dvh",
  },
});

export const AvatarModalHeader = styled.div({
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "center",
  gap: 12,
});

export const AvatarModalTitle = styled.h2({
  font: "var(--font-subtitle)",

  color: navy,
});

export const AvatarModalHelp = styled.p({
  font: "var(--font-caption)",
  marginTop: 7,
  color: muted,
});

export const AvatarGrid = styled.div({
  display: "grid",
  gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
  gap: 15,
  marginTop: 25,

  "@media (max-width: 600px)": {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 10,
  },
});

export const AvatarOption = styled.button<{
  $selected: boolean;
}>(({ $selected }) => ({
  overflow: "hidden",
  aspectRatio: "1 / 1",
  width: "100%",
  padding: 2,
  borderRadius: "50%",
  border: $selected ? "3px solid #008977" : "3px solid transparent",
  backgroundColor: "#ffffff",

  "&:hover": {
    borderColor: "#52bbaa",
  },

  "&:focus-visible": {
    outline: "2px solid #005044",
    outlineOffset: 3,
  },

  "& img": {
    height: "100%",
    objectFit: "cover",
    borderRadius: "50%",
  },
}));

export const AvatarModalFooter = styled.div({
  display: "flex",
  justifyContent: "flex-end",
  marginTop: 24,
});

export const ModalConfirmButton = styled.button({
  font: "var(--font-button)",
  minWidth: 180,
  minHeight: 44,
  padding: "0 var(--space-5, 20px)",
  border: "2px solid #d4deeb",
  borderRadius: 9,
  backgroundColor: "#ffffff",
  color: navy,

  transition: "background-color 0.2s, color 0.2s, border-color 0.2s",

  "&:hover": {
    backgroundColor: green,
    borderColor: green,
    color: "#ffffff",
  },

  "@media (max-width: 760px)": {
    minWidth: 134,
    minHeight: 47,
  },
});

export const SaveToast = styled.div({
  font: "var(--font-body)",
  position: "fixed",
  top: 24,
  left: "50%",
  transform: "translateX(-50%)",
  zIndex: 1100,
  minWidth: 220,
  padding: "14px 26px",
  borderRadius: 12,
  backgroundColor: green,
  color: "#ffffff",

  textAlign: "center",
  boxShadow: "0 6px 24px rgba(0, 0, 0, 0.15)",
  pointerEvents: "none",

  "@media (max-width: 760px)": {
    top: 78,
    minWidth: 190,

    padding: "12px 20px",
  },
});

export const EmptyCard = styled.div({
  font: "var(--font-body)",
  padding: "55px 32px",
  minHeight: 260,
  border: "1px solid #d9e3ee",
  borderRadius: 16,
  backgroundColor: "#ffffff",
  color: muted,

  textAlign: "center",
});

export const SecurityContent = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "var(--mypage-card-gap)",
  "@media (max-width: 760px)": {
    gap: "var(--mypage-card-gap)",
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    gap: "var(--mypage-card-gap)",
  },
});

export const SecurityCard = styled.section({
  width: "100%",
  padding: "var(--mypage-card-padding)",
  border: "1px solid var(--mypage-card-border)",
  borderRadius: "var(--mypage-card-radius)",
  backgroundColor: "#ffffff",

  "@media (max-width: 760px)": {
    padding: "var(--mypage-card-padding)",
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    padding: "var(--mypage-card-padding)",
  },
});

export const SecurityCardHeader = styled.div({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  minHeight: "var(--mypage-control-height)",
  gap: "var(--space-4, 16px)",

  "@media (max-width: 760px)": {
    minHeight: "var(--mypage-control-height)",
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minHeight: "var(--mypage-control-height)",
  },
});

export const SecurityCardTitle = styled.h2({
  font: "var(--font-subtitle)",
  color: navy,

  letterSpacing: "-0.035em",
});

export const SecurityActionButton = styled.button({
  font: "var(--font-button)",
  minWidth: 144,
  minHeight: "var(--mypage-control-height)",
  padding: "0 var(--space-4, 16px)",
  flexShrink: 0,
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: green,
  color: "#ffffff",

  transition: "background-color 0.2s",

  "&:hover": {
    backgroundColor: "#006c5b",
  },

  "@media (max-width: 760px)": {
    minWidth: 72,
    minHeight: "var(--mypage-control-height)",
    padding: "0 12px",

    borderRadius: 7,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minWidth: 108,
    minHeight: "var(--mypage-control-height)",

    padding: "0 16px",
  },
});

export const SecurityInfoList = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: 0,
  marginTop: "var(--mypage-card-gap)",

  "@media (max-width: 760px)": {
    gap: 0,
    marginTop: "var(--mypage-card-gap)",
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    gap: 0,
    marginTop: "var(--mypage-card-gap)",
  },
});

export const SecurityInfoRow = styled.div<{ $editing: boolean }>(
  ({ $editing }) => ({
    display: "grid",
    gridTemplateColumns: "minmax(160px, 24%) minmax(0, 1fr)",
    alignItems: "center",
    gap: 20,
    minHeight: "var(--mypage-row-height)",
    borderBottom: "1px solid var(--mypage-divider)",
    "&:last-child": { borderBottom: 0 },

    "@media (max-width: 760px)": {
      minHeight: "var(--mypage-row-height)",
      gridTemplateColumns: $editing ? "1fr" : "112px minmax(0, 1fr)",
      gap: $editing ? 5 : 8,
      padding: $editing ? "10px 0" : "6px 0",
    },

    "@media (max-width: 420px)": {
      gridTemplateColumns: $editing ? "1fr" : "105px minmax(0, 1fr)",
      gap: $editing ? 5 : 6,
    },
    "@media (min-width: 761px) and (max-width: 1199px)": {
      minHeight: "var(--mypage-row-height)",
      gap: 14,
    },
  }),
);

export const SecurityInfoLabel = styled.label({
  font: "var(--font-minititle)",
  color: navy,
});

export const SecurityInfoValue = styled.span({
  font: "var(--font-body)",
  display: "flex",
  alignItems: "center",
  width: "100%",
  minWidth: 0,
  minHeight: 44,
  padding: 0,
  color: navy,

  overflowWrap: "anywhere",

  "@media (max-width: 760px)": {
    minHeight: 38,
    padding: 0,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minHeight: 50,
    padding: 0,
  },
});

export const SecurityCardActions = styled.div({
  display: "flex",
  justifyContent: "flex-end",
  minHeight: 44,
  marginTop: "var(--space-5, 20px)",

  "@media (max-width: 760px)": {
    minHeight: 48,
    marginTop: 20,
  },
});

export const SecuritySimpleCard = styled.section({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "var(--mypage-card-gap)",
  minHeight: 112,
  padding: "var(--mypage-card-padding)",
  border: "1px solid var(--mypage-card-border)",
  borderRadius: "var(--mypage-card-radius)",
  backgroundColor: "#ffffff",

  "@media (max-width: 760px)": {
    padding: "var(--mypage-card-padding)",
    gap: 12,
    minHeight: 108,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minHeight: 112,
    padding: "var(--mypage-card-padding)",
    gap: 14,
  },
});

export const SecuritySimpleText = styled.div({
  minWidth: 0,
});

export const SecurityCardDescription = styled.p({
  font: "var(--font-body)",
  marginTop: 8,
  color: muted,

  "@media (min-width: 761px) and (max-width: 1199px)": {
    marginTop: 7,
  },
});

export const WithdrawButton = styled.button({
  font: "var(--font-button)",
  minWidth: 214,
  minHeight: "var(--mypage-control-height)",
  padding: "0 var(--space-4, 16px)",
  flexShrink: 0,
  border: "1px solid #ff2f37",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: "#ffffff",
  color: "#ff202c",

  transition: "background-color 0.2s",

  "&:hover": {
    backgroundColor: "#fff2f2",
  },

  "@media (max-width: 760px)": {
    minWidth: 88,
    minHeight: "var(--mypage-control-height)",
    padding: "0 10px",

    borderRadius: 7,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minWidth: 140,
    minHeight: "var(--mypage-control-height)",
  },
});

export const SecurityInput = styled.input({
  font: "var(--font-body)",
  width: "100%",
  minWidth: 0,
  height: "var(--mypage-input-height)",
  padding: "0 var(--space-4, 16px)",
  border: "1px solid var(--mypage-card-border)",
  borderRadius: "var(--radius-md, 8px)",
  outline: "none",
  backgroundColor: "#ffffff",
  color: navy,

  "&:focus": {
    borderColor: "#159e90",
  },

  "@media (max-width: 760px)": {
    height: "var(--mypage-input-height)",
    padding: "0 10px",

    borderWidth: 1,
    borderRadius: 6,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    height: "var(--mypage-input-height)",

    padding: "0 14px",
  },
});

export const PasswordDescription = styled.p({
  font: "var(--font-body)",
  marginTop: 12,
  color: muted,
});

export const PasswordForm = styled.form({
  display: "flex",
  flexDirection: "column",
  gap: "var(--mypage-card-gap)",
  marginTop: "var(--space-6, 24px)",

  "@media (max-width: 760px)": {
    gap: "var(--mypage-card-gap)",
    marginTop: "var(--space-6, 24px)",
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    marginTop: "var(--space-6, 24px)",
    gap: "var(--mypage-card-gap)",
  },
});

export const PasswordRow = styled.div({
  display: "grid",
  gridTemplateColumns: "minmax(160px, 24%) minmax(0, 1fr)",
  alignItems: "center",
  gap: 20,
  minHeight: "var(--mypage-row-height)",

  "@media (max-width: 760px)": {
    minHeight: 0,
    gridTemplateColumns: "1fr",
    gap: 7,
  },

  "@media (min-width: 761px) and (max-width: 1199px)": {
    minHeight: "var(--mypage-row-height)",
    gap: 14,
  },
});

export const PasswordLabel = styled.label({
  font: "var(--font-minititle)",
  color: "#4e638b",
});

export const PasswordInputWrapper = styled.div({
  display: "flex",
  alignItems: "center",
  width: "100%",
  minWidth: 0,
  height: "var(--mypage-input-height)",
  padding: "0 12px 0 16px",
  border: "1px solid var(--mypage-card-border)",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: "#ffffff",

  "&:focus-within": {
    borderColor: "#159e90",
  },

  "@media (max-width: 760px)": {
    height: "var(--mypage-input-height)",
    padding: "0 10px 0 12px",
    borderWidth: 1,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    height: "var(--mypage-input-height)",
  },
});

export const PasswordInput = styled.input({
  font: "var(--font-body)",
  flex: 1,
  width: "100%",
  minWidth: 0,
  height: "100%",
  border: "none",
  outline: "none",
  backgroundColor: "transparent",
  color: navy,

  "&::placeholder": {
    color: "#9aa9bf",
  },
});

export const PasswordVisibilityButton = styled.button({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: 36,
  height: 36,
  borderRadius: 7,
  color: "#8598b6",

  "&:hover": {
    backgroundColor: "#edf8f5",
    color: green,
  },
});

export const PasswordNotice = styled.p({
  font: "var(--font-caption)",
  padding: "13px 16px",
  borderRadius: 8,
  backgroundColor: "#edf8f5",
  color: green,
});

export const PasswordActionRow = styled.div({
  display: "flex",
  justifyContent: "flex-end",
  gap: 14,
  marginTop: 18,

  "@media (max-width: 760px)": {
    gap: 10,
    marginTop: 8,
  },
});

export const PasswordCancelButton = styled.button({
  font: "var(--font-button)",
  minWidth: 145,
  minHeight: 44,
  padding: "0 var(--space-5, 20px)",
  border: "2px solid #d4deeb",
  borderRadius: 9,
  backgroundColor: "#ffffff",
  color: navy,

  transition: "background-color 0.2s, border-color 0.2s, color 0.2s",

  "&:hover": {
    backgroundColor: green,
    borderColor: green,
    color: "#ffffff",
  },

  "@media (max-width: 760px)": {
    minWidth: 96,
    minHeight: 47,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minWidth: 110,
    minHeight: 48,
  },
});

export const PasswordSubmitButton = styled.button({
  font: "var(--font-button)",
  minWidth: 182,
  minHeight: 44,
  padding: "0 var(--space-5, 20px)",
  border: `2px solid ${green}`,
  borderRadius: 9,
  backgroundColor: green,
  color: "#ffffff",

  transition: "background-color 0.2s, border-color 0.2s",

  "&:hover": {
    backgroundColor: "#006c5b",
    borderColor: "#006c5b",
  },

  "@media (max-width: 760px)": {
    minWidth: 134,
    minHeight: 47,
  },
  "@media (min-width: 761px) and (max-width: 1199px)": {
    minWidth: 140,
    minHeight: 48,
  },
});

export const WithdrawConfirmDialog = styled.div({
  width: "100%",
  maxWidth: 480,
  padding: "36px 32px 30px",
  borderRadius: 16,
  backgroundColor: "#ffffff",
  boxShadow: "0 16px 48px rgba(0, 0, 0, 0.16)",

  "@media (max-width: 600px)": {
    padding: "28px 20px 24px",
  },
});

export const WithdrawConfirmTitle = styled.h2({
  font: "var(--font-subtitle)",
  color: navy,

  textAlign: "center",
});

export const WithdrawConfirmDescription = styled.p({
  font: "var(--font-body)",
  marginTop: 12,
  color: muted,

  textAlign: "center",
});

export const WithdrawConfirmActions = styled.div({
  display: "flex",
  justifyContent: "center",
  gap: 12,
  marginTop: 32,
});

export const WithdrawYesButton = styled.button({
  font: "var(--font-button)",
  flex: 1,
  minHeight: 52,
  border: "2px solid #ef4444",
  borderRadius: 9,
  backgroundColor: "#ffffff",
  color: "#dc2626",

  transition: "background-color 0.2s",

  "&:hover": {
    backgroundColor: "#fff1f1",
  },
});

export const WithdrawNoButton = styled.button({
  font: "var(--font-button)",
  flex: 1,
  minHeight: 52,
  border: `2px solid ${green}`,
  borderRadius: 9,
  backgroundColor: green,
  color: "#ffffff",

  transition: "background-color 0.2s",

  "&:hover": {
    backgroundColor: "#006c5b",
    borderColor: "#006c5b",
  },
});

const greenBlinkFrames = {
  "0%, 100%": {
    borderColor: "#159e90",
    boxShadow: "0 0 0 0 rgba(21, 158, 144, 0)",
  },
  "25%, 72%": {
    borderColor: "#00a58c",
    boxShadow: "0 0 0 4px rgba(21, 158, 144, 0.19)",
  },
  "48%": {
    borderColor: "#159e90",
    boxShadow: "0 0 0 0 rgba(21, 158, 144, 0)",
  },
};

const greenBlinkFirst = keyframes(greenBlinkFrames);
const greenBlinkSecond = keyframes({
  ...greenBlinkFrames,
  "49%": {
    borderColor: "#159e90",
    boxShadow: "0 0 0 0 rgba(21, 158, 144, 0)",
  },
});

export const ValidationRow = styled(PasswordRow)<{ $hasError: boolean }>(
  ({ $hasError }) => ({
    marginBottom: $hasError ? 44 : 0,
    transition: "margin-bottom 160ms ease",

    "@media (max-width: 760px)": {
      marginBottom: $hasError ? 39 : 0,
    },
  }),
);

export const ValidatedInputWrapper = styled(PasswordInputWrapper)<{
  $hasError: boolean;
  $attempt: number;
}>(({ $hasError, $attempt }) => ({
  position: "relative",
  borderColor: $hasError ? "#159e90" : undefined,
  animation: $hasError
    ? `${$attempt % 2 === 0 ? greenBlinkSecond : greenBlinkFirst} 950ms ease-in-out 1`
    : "none",
}));

export const ValidationMessage = styled.div({
  font: "var(--font-caption)",
  position: "absolute",
  top: "calc(100% + 8px)",
  left: 0,
  zIndex: 2,
  display: "flex",
  alignItems: "center",
  gap: 8,
  width: "max-content",
  maxWidth: "100%",
  padding: "9px 12px",
  border: `1px solid ${green}`,
  borderRadius: 8,
  backgroundColor: green,
  boxShadow: "0 4px 12px rgba(9, 24, 77, 0.12)",
  color: "#ffffff",

  whiteSpace: "normal",

  "&::before": {
    content: '""',
    position: "absolute",
    top: -6,
    left: 18,
    width: 10,
    height: 10,
    borderTop: `1px solid ${green}`,
    borderLeft: `1px solid ${green}`,
    backgroundColor: green,
    transform: "rotate(45deg)",
  },

  "& svg": {
    flexShrink: 0,
    color: "#ffffff",
  },

  "@media (max-width: 760px)": {
    padding: "8px 10px",
  },
});
export const SettingsSaveBoundary = styled.fieldset({
  display: "block",

  width: "100%",
  minWidth: 0,

  margin: 0,
  padding: 0,
  border: 0,

  "&:disabled": {
    cursor: "progress",
  },
});

export const SaveFeedback = styled.p({
  font: "var(--font-body)",
  marginTop: "12px",
  color: "#596D75",
});

export const SaveErrorMessage = styled.p({
  font: "var(--font-body)",
  marginTop: "12px",
  color: "#D9523A",

  overflowWrap: "anywhere",
});
