import styled from "@emotion/styled";
import { dropdownAnimation, modalAnimation } from "../../styles/animation";
import { Link } from "react-router";

export const MENU_SELECTION_DURATION_MS = 180;
const menuSelectionTransition = `${MENU_SELECTION_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;

export const SidebarShell = styled.div({
  position: "relative",
  display: "flex",
  flexShrink: 0,
  width: "var(--sidebar-width, 256px)",
  minWidth: "var(--sidebar-width, 256px)",
  height: "100dvh",
  minHeight: "100dvh",
  transition: "width 0.28s ease, min-width 0.28s ease",

  '&[data-collapsed="true"]': {
    width: "var(--sidebar-collapsed-width, 72px)",
    minWidth: "var(--sidebar-collapsed-width, 72px)",
  },

  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
  },
});

export const SidebarContainer = styled.aside({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  width: "100%",
  minWidth: 0,
  minHeight: 0,
  height: "100%",
  boxSizing: "border-box",
  padding: "var(--sidebar-padding-y, 20px) var(--sidebar-padding-x, 16px)",
  backgroundColor: "#FFFFFF",
  overflowX: "hidden",
  overflowY: "hidden",

  "@media (max-height: 620px)": {
    "& [data-sidebar-banner]": { display: "none" },
  },

  '&[data-collapsed="true"]': {
    paddingInline: "var(--sidebar-collapsed-padding-x, 12px)",
    paddingBlock: "var(--space-3, 12px)",

    "& [data-sidebar-header]": {
      height:
        "calc(var(--sidebar-header-height, 72px) + var(--space-12, 48px) + var(--space-2, 8px))",
      minHeight:
        "calc(var(--sidebar-header-height, 72px) + var(--space-12, 48px) + var(--space-2, 8px))",
      padding: "0 0 var(--sidebar-section-gap, 24px)",
      alignItems: "flex-end",
      justifyContent: "center",
    },
    "& [data-sidebar-logo]": {
      width: "var(--sidebar-collapsed-logo-size, 40px)",
      height: "var(--sidebar-collapsed-logo-size, 40px)",
      flex: "0 0 auto",
      padding: 0,
      margin: 0,
      "& img": {
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "contain",
      },
    },
    "& [data-profile-wrapper]": {
      marginBottom: "var(--sidebar-section-gap, 24px)",
    },
    "& [data-profile-button]": {
      width: "var(--sidebar-collapsed-nav-size, 48px)",
      height: "var(--sidebar-collapsed-nav-size, 48px)",
      padding: 0,
      gap: 0,
      justifyContent: "center",
      marginInline: "auto",
      borderRadius: "var(--radius-full, 9999px)",
      backgroundColor: "transparent",
    },
    "& [data-profile-image]": {
      width: "var(--sidebar-collapsed-nav-size, 48px)",
      height: "var(--sidebar-collapsed-nav-size, 48px)",
      borderRadius: "var(--radius-full, 9999px)",
      objectFit: "cover",
    },
    "& [data-profile-arrow]": { display: "none" },
    "& [data-profile-name], & [data-menu-label], & [data-create-label], & [data-sidebar-banner]":
      {
        display: "none",
      },
    "& [data-create-button]": {
      width: "var(--sidebar-collapsed-nav-size, 48px)",
      height: "var(--sidebar-collapsed-nav-size, 48px)",
      alignSelf: "center",
      padding: 0,
      gap: 0,
      borderRadius: "var(--radius-lg, 12px)",
      marginBottom: "var(--sidebar-section-gap, 24px)",
      "& svg": {
        width: "var(--sidebar-collapsed-icon-size, 20px)",
        height: "var(--sidebar-collapsed-icon-size, 20px)",
        strokeWidth: 2,
      },
    },
    "& [data-guest-card]": {
      marginBottom: "var(--sidebar-section-gap, 24px)",
    },
    "& [data-menu-button]": {
      width: "var(--sidebar-collapsed-nav-size, 48px)",
      height: "var(--sidebar-collapsed-nav-size, 48px)",
      minHeight: "var(--sidebar-collapsed-nav-size, 48px)",
      justifyContent: "center",
      padding: 0,
      gap: 0,
    },
    "& [data-menu-icon]": {
      width: "var(--sidebar-collapsed-icon-size, 20px)",
      height: "var(--sidebar-collapsed-icon-size, 20px)",
      "& svg": {
        width: "var(--sidebar-collapsed-icon-size, 20px)",
        height: "var(--sidebar-collapsed-icon-size, 20px)",
      },
    },
    "& [data-active-menu-rail]": { display: "none" },
    "& [data-active-menu-highlight]": {
      height: "var(--sidebar-collapsed-nav-size, 48px)",
    },
    "& [data-main-navigation]": {
      alignItems: "center",
      gap: "var(--sidebar-collapsed-nav-gap, 8px)",
      "--sidebar-nav-step":
        "calc(var(--sidebar-collapsed-nav-size, 48px) + var(--sidebar-collapsed-nav-gap, 8px))",
    },
    "& [data-bottom-section]": {
      flex: "0 0 auto",
      marginTop: 0,
      paddingTop: "var(--sidebar-collapsed-nav-gap, 8px)",
    },
    "& [data-bottom-navigation]": {
      alignItems: "center",
      gap: "var(--sidebar-collapsed-nav-gap, 8px)",
      marginTop: 0,
      marginBottom: 0,
    },
  },

  "@media (max-height: 580px)": {
    '&[data-collapsed="true"]': {
      paddingBlock: "var(--space-2, 8px)",
      "--sidebar-collapsed-nav-gap": "var(--space-1, 4px)",
      "& [data-sidebar-header]": {
        height: "96px",
        minHeight: "96px",
        paddingTop: "var(--space-12, 48px)",
        paddingBottom: "var(--space-2, 8px)",
      },
      "& [data-profile-wrapper]": { marginBottom: "var(--space-2, 8px)" },
      "& [data-create-button]": { marginBottom: "var(--space-2, 8px)" },
      "& [data-guest-card]": { marginBottom: "var(--space-2, 8px)" },
      "& [data-bottom-section]": {
        marginTop: 0,
        paddingTop: "var(--sidebar-collapsed-nav-gap, 8px)",
      },
    },
  },
});

export const HeaderStyle = styled.div({
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "center",
  width: "100%",
  minWidth: 0,
  height: "var(--sidebar-header-height, 72px)",
  minHeight: "var(--sidebar-header-height, 72px)",
  flexShrink: 0,
});

export const LogoWrapper = styled(Link)({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
  width: "var(--sidebar-logo-width, 120px)",
  height: "var(--sidebar-logo-max-height, 44px)",
  flex: "0 0 auto",
  minWidth: 0,

  "& svg": {
    display: "block",
    width: "100%",
    height: "100%",
    flexShrink: 0,
  },
});

export const ProfileWrapper = styled.div({
  position: "relative",
  width: "100%",
  marginBottom: "var(--space-5, 20px)",
  flexShrink: 0,
});

export const ProfileButton = styled.button({
  display: "flex",
  alignItems: "center",
  width: "100%",
  height: "var(--sidebar-profile-height, 72px)",
  padding: "var(--space-3, 12px)",
  gap: "var(--sidebar-icon-text-gap, 12px)",
  borderRadius: "var(--sidebar-card-radius, 12px)",
  backgroundColor: "#ECF8F5",
});

export const ProfileImage = styled.img({
  width: "var(--sidebar-avatar-size, 40px)",
  height: "var(--sidebar-avatar-size, 40px)",
  borderRadius: "var(--radius-full, 9999px)",
  objectFit: "cover",
  flexShrink: 0,
});

export const ProfileName = styled.span({
  color: "#183B40",
  font: "var(--font-minititle)",
  fontWeight: 700,
  whiteSpace: "nowrap",
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
});

interface ProfileArrowProps {
  $isOpen: boolean;
}

export const ProfileArrow = styled.span<ProfileArrowProps>(({ $isOpen }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginLeft: "auto",
  color: "#172F32",
  transform: $isOpen ? "rotate(180deg)" : "rotate(0deg)",
  transition: "transform 0.2s ease",
}));

export const ProfileDropdown = styled.div({
  ...dropdownAnimation,
  position: "absolute",
  top: "calc(100% + 6px)",
  left: 0,
  width: "100%",
  padding: "8px",
  display: "flex",
  flexDirection: "column",
  gap: "3px",
  borderRadius: "12px",
  backgroundColor: "#FFFFFF",
  boxShadow: "0 5px 18px rgba(0, 0, 0, 0.12)",
  zIndex: 10,
});

export const DropdownItem = styled.button({
  display: "flex",
  alignItems: "center",
  width: "100%",
  minHeight: "38px",
  padding: "9px 10px",
  gap: "12px",
  borderRadius: "8px",
  color: "#172F32",
  fontSize: "16px",
  fontWeight: 500,
  textAlign: "left",
  whiteSpace: "nowrap",
  transition: "background-color 0.2s ease, color 0.2s ease",

  "& svg": {
    flexShrink: 0,
  },

  "&:hover": {
    backgroundColor: "#ECF8F5",
    color: "#005259",
  },
});

export const DropdownDivider = styled.div({
  width: "100%",
  height: "1px",
  margin: "5px 0",
  backgroundColor: "#E5E9E8",
  flexShrink: 0,
});

export const CreateTripButton = styled.button({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  height: "var(--sidebar-button-height, 44px)",
  gap: "var(--space-2, 8px)",
  marginBottom: "var(--space-3, 12px)",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: "#005259",
  color: "#FFFFFF",
  font: "var(--font-button)",
  whiteSpace: "nowrap",
  flexShrink: 0,
  transition: "background-color 0.2s ease",

  "& svg": {
    width: "var(--sidebar-icon-size, 20px)",
    height: "var(--sidebar-icon-size, 20px)",
    flexShrink: 0,
  },
  "&:hover": {
    backgroundColor: "#003E43",
  },
});

export const MainNavigation = styled.nav({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "var(--sidebar-main-nav-gap, 4px)",
  "--sidebar-nav-step":
    "calc(var(--sidebar-main-nav-height, 44px) + var(--sidebar-main-nav-gap, 4px))",
  isolation: "isolate",
});

export const ActiveMenuHighlight = styled.span({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "var(--sidebar-main-nav-height, 44px)",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: "#ECF8F5",
  zIndex: 0,
  pointerEvents: "none",
  willChange: "transform",
  transition: `transform ${menuSelectionTransition}, opacity 0.12s ease`,
});

export const ActiveMenuRail = styled.span({
  position: "absolute",
  top: "var(--space-1, 4px)",
  left: "calc(var(--sidebar-active-border-inset, 8px) - var(--sidebar-padding-x, 16px))",
  width: "var(--sidebar-active-border-width, 3px)",
  height: "calc(var(--sidebar-main-nav-height, 44px) - 8px)",
  borderRadius: "var(--radius-sm, 4px)",
  backgroundColor: "#005259",
  zIndex: 2,
  pointerEvents: "none",
  willChange: "transform",
  transition: `transform ${menuSelectionTransition}, opacity 0.12s ease`,
});

interface MenuButtonProps {
  $active: boolean;
  $sharedHighlight?: boolean;
}

export const MenuButton = styled.button<MenuButtonProps>(
  ({ $active, $sharedHighlight }) => ({
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    width: "100%",
    height: "var(--sidebar-main-nav-height, 44px)",
    padding: "0 var(--space-3, 12px)",
    gap: "var(--sidebar-icon-text-gap, 12px)",
    borderRadius: "var(--radius-md, 8px)",

    color: $active ? "#005259" : "#333333",
    font: "var(--font-nav)",
    fontWeight: $active ? 700 : undefined,
    textAlign: "left",
    isolation: "isolate",
    transition: "color 0.25s ease",

    "&::after": {
      display: $sharedHighlight ? "none" : "block",
      content: '""',
      position: "absolute",
      inset: 0,
      borderRadius: "var(--radius-md, 8px)",
      backgroundColor: "#ECF8F5",
      zIndex: -1,
      clipPath: $active
        ? "inset(0 0 0 0 round 8px)"
        : "inset(0 0 100% 0 round 8px)",
      transition: "clip-path 0.24s cubic-bezier(0.22, 1, 0.36, 1)",
    },

    "&::before": {
      display: $sharedHighlight ? "none" : "block",
      content: '""',
      position: "absolute",
      left: "calc(var(--sidebar-active-border-inset, 8px) - var(--sidebar-padding-x, 16px))",
      top: "var(--space-1, 4px)",
      width: "var(--sidebar-active-border-width, 3px)",
      height: "calc(var(--sidebar-main-nav-height, 44px) - 8px)",
      borderRadius: "var(--radius-sm, 4px)",
      backgroundColor: "#005259",
      clipPath: $active ? "inset(0 0 0 0)" : "inset(50% 0 50% 0)",
      transition: `clip-path ${menuSelectionTransition}`,
    },

    "&:hover": {
      color: "#005259",
    },
  }),
);

export const MenuIcon = styled.span({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "var(--sidebar-icon-size, 20px)",
  height: "var(--sidebar-icon-size, 20px)",
  flexShrink: 0,
  "& svg": {
    width: "var(--sidebar-icon-size, 20px)",
    height: "var(--sidebar-icon-size, 20px)",
  },
});

export const MenuLabel = styled.span({
  whiteSpace: "nowrap",
});

export const BottomSection = styled.div({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  marginTop: "auto",
  minHeight: 0,
  flex: "0 1 auto",
});

export const BottomNavigation = styled.nav({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "var(--sidebar-main-nav-gap, 4px)",
  marginBottom: "var(--space-3, 12px)",
  flexShrink: 0,
});

export const BannerWrapper = styled.div({
  width: "100%",
  marginTop: 0,
  height:
    "calc(var(--sidebar-width, 256px) - var(--sidebar-padding-x, 16px) - var(--sidebar-padding-x, 16px))",
  maxHeight:
    "calc(var(--sidebar-width, 256px) - var(--sidebar-padding-x, 16px) - var(--sidebar-padding-x, 16px))",
  minHeight: 0,
  overflow: "hidden",
  borderRadius: "var(--sidebar-banner-radius, 20px)",
  backgroundColor: "#C7F2F1",
  flex: "0 1 auto",
});

export const BannerImage = styled.img({
  display: "block",
  width: "100%",
  height: "100%",
  objectFit: "cover",
});

export const CollapseButton = styled.button({
  position: "absolute",
  top: 0,
  right: 0,
  left: "auto",
  zIndex: 20,
  transform: "none",

  display: "flex",
  alignItems: "flex-start",
  justifyContent: "flex-end",
  width: "48px",
  height: "52px",
  padding: "7px 5px 0 0",

  borderRadius: 0,
  color: "#FFFFFF",
  isolation: "isolate",
  filter: "drop-shadow(-3px 5px 4px rgba(13, 62, 65, 0.2))",

  "&::before": {
    display: "block",
    content: '""',
    position: "absolute",
    inset: 0,
    zIndex: -1,
    background: "linear-gradient(135deg, #D6E6E2 0%, #F7FCFA 48%, #FFFFFF 75%)",
    clipPath: "polygon(0 0, 100% 100%, 20% 62%, 16% 30%)",
    pointerEvents: "none",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    zIndex: -1,

    backgroundColor: "#00666b",
    clipPath: "polygon(0 0, 100% 0, 100% 100%)",
    transition: "filter 0.2s ease",
    pointerEvents: "none",
  },

  "& svg": {
    width: "20px",
    height: "20px",
    flexShrink: 0,
    transition: "transform 0.28s ease",
  },

  '&[aria-expanded="true"] svg': {
    transform: "rotate(180deg)",
  },

  "&:hover::after": {
    filter: "brightness(1.12)",
  },

  "&:focus-visible": {
    outline: "3px solid #EB654B",
    outlineOffset: "3px",
  },

  "@media (prefers-reduced-motion: reduce)": {
    "&::after, & svg": {
      transition: "none",
    },
  },
});

export const Tooltip = styled.div({
  position: "fixed",
  zIndex: 1000,
  transform: "translateY(-50%)",
  maxWidth: "calc(100vw - 16px)",
  padding: "8px 12px",
  borderRadius: "8px",
  backgroundColor: "#005259",
  color: "#FFFFFF",
  font: "var(--font-nav)",
  overflowWrap: "anywhere",
  pointerEvents: "none",
});

export const LogoutBackdrop = styled.div({
  position: "fixed",
  inset: 0,
  zIndex: 1500,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 20,
  backgroundColor: "rgba(8, 24, 40, 0.55)",
});

export const LogoutDialog = styled.div({
  ...modalAnimation,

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

export const LogoutDialogTitle = styled.h2({
  color: "#09184d",
  fontSize: 24,
  fontWeight: 700,
  lineHeight: 1.5,
  textAlign: "center",
  "@media (max-width: 600px)": {
    fontSize: 20,
  },
});

export const LogoutDialogDescription = styled.p({
  marginTop: 12,
  color: "#60769e",
  fontSize: 16,
  lineHeight: 1.6,
  textAlign: "center",
});

export const LogoutDialogActions = styled.div({
  display: "flex",
  justifyContent: "center",
  gap: 12,
  marginTop: 32,
});

const logoutButtonBase = {
  flex: 1,
  minHeight: 52,
  borderRadius: 9,
  fontSize: 17,
  fontWeight: 700,
  transition: "background-color 0.2s, border-color 0.2s",
};

export const LogoutCancelButton = styled.button({
  ...logoutButtonBase,
  border: "2px solid #005044",
  backgroundColor: "#005044",
  color: "#ffffff",
  "&:hover": {
    backgroundColor: "#006c5b",
    borderColor: "#006c5b",
  },
  "&:focus-visible": {
    outline: "2px solid #005044",
    outlineOffset: 3,
  },
});

export const LogoutConfirmButton = styled.button({
  ...logoutButtonBase,
  border: "2px solid #ef4444",
  backgroundColor: "#ffffff",
  color: "#dc2626",
  "&:hover": {
    backgroundColor: "#fff1f1",
  },
  "&:focus-visible": {
    outline: "2px solid #dc2626",
    outlineOffset: 3,
  },
});

interface GuestStyleProps {
  $collapsed: boolean;
}

export const GuestCard = styled.div<GuestStyleProps>(({ $collapsed }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: $collapsed ? "center" : "stretch",
  width: "100%",
  minWidth: 0,
  padding: $collapsed ? 0 : "var(--space-4, 16px) var(--space-3, 12px)",
  gap: $collapsed ? 0 : "var(--space-4, 16px)",
  marginBottom: "var(--sidebar-section-gap, 24px)",
  borderRadius: "var(--sidebar-card-radius, 12px)",
  backgroundColor: $collapsed ? "transparent" : "#ECF8F5",
  flexShrink: 0,
}));

export const GuestMessage = styled.p<GuestStyleProps>(({ $collapsed }) => ({
  display: $collapsed ? "none" : "block",
  margin: 0,
  color: "#0D3E41",
  font: "var(--font-minititle)",
  wordBreak: "keep-all",
  overflowWrap: "anywhere",
}));

export const GuestLoginButton = styled.button<GuestStyleProps>(
  ({ $collapsed }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: $collapsed ? "var(--sidebar-collapsed-nav-size, 48px)" : "100%",
    height: $collapsed
      ? "var(--sidebar-collapsed-nav-size, 48px)"
      : "var(--sidebar-button-height, 44px)",
    minWidth: 0,
    padding: $collapsed ? 0 : "0 var(--space-3, 12px)",
    gap: $collapsed ? 0 : "var(--space-2, 8px)",
    border: 0,
    borderRadius: "var(--radius-md, 8px)",
    backgroundColor: "#005259",
    color: "#FFFFFF",
    font: "var(--font-button)",
    whiteSpace: "nowrap",
    cursor: "pointer",
    flexShrink: 0,
    transition: "background-color 0.2s ease",
    "& svg": {
      display: $collapsed ? "block" : "none",
      width: "var(--sidebar-collapsed-icon-size, 20px)",
      height: "var(--sidebar-collapsed-icon-size, 20px)",
      flexShrink: 0,
    },
    "&:hover:not(:disabled)": { backgroundColor: "#003E43" },
    "&:focus-visible": {
      outline: "3px solid #527F79",
      outlineOffset: "3px",
    },
    "&:disabled": { cursor: "wait" },
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  }),
);
