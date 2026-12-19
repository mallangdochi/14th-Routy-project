import styled from "@emotion/styled";
import { Link } from "react-router";
import { menuAnimation } from "../../styles/animation";

interface MenuButtonProps {
  $active: boolean;
}

export const SidebarContainer = styled.aside({
  position: "sticky",
  top: 0,
  alignSelf: "flex-start",
  display: "flex",
  flexDirection: "column",
  flexShrink: 0,
  width: "100%",
  minWidth: 0,
  height: "100dvh",
  minHeight: 0,
  padding: "var(--sidebar-padding-y, 20px) var(--sidebar-padding-x, 16px)",
  backgroundColor: "#005044",
  color: "#FFFFFF",
  overflowX: "hidden",
  overflowY: "auto",
  scrollbarWidth: "none",
  zIndex: 10,

  "&::-webkit-scrollbar": {
    display: "none",
  },

  "& .guest-avatar": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "calc(var(--sidebar-avatar-size, 40px) * 2)",
    height: "calc(var(--sidebar-avatar-size, 40px) * 2)",
    flexShrink: 0,
    borderRadius: "var(--radius-full, 9999px)",
    backgroundColor: "#E8F6F2",
    color: "#8FBDBB",
    "& svg": {
      width: "var(--sidebar-icon-size, 20px)",
      height: "var(--sidebar-icon-size, 20px)",
    },
  },

  "@media (max-width: 767px)": {
    position: "relative",
    alignSelf: "stretch",
    height: "100%",
    '&[data-logged-in="false"]': {
      display: "none",
    },
  },
});

export const LogoArea = styled(Link)({
  display: "flex",
  alignItems: "center",
  alignSelf: "flex-start",
  // width: "100%",
  width: 110,
  height: 40,
  minHeight: 40,
  // height: "var(--sidebar-header-height, 72px)",
  // minHeight: "var(--sidebar-header-height, 72px)",
  flexShrink: 0,
  "&:focus-visible": {
    outline: "2px solid #FFFFFF",
    outlineOffset: "var(--space-1, 4px)",
    borderRadius: "var(--radius-sm, 4px)",
  },
});

export const Logo = styled.img({
  width: "var(--sidebar-logo-width, 120px)",
  maxHeight: "var(--sidebar-logo-max-height, 44px)",
  objectFit: "contain",
  flexShrink: 0,
  filter: "brightness(0) invert(1)",
});

export const UserSection = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "var(--space-2, 8px)",
  width: "100%",
  // paddingTop: "var(--space-2, 8px)",
  paddingTop: 32,
  flexShrink: 0,
});

export const Avatar = styled.img({
  width: "calc(var(--sidebar-avatar-size, 40px) * 2)",
  height: "calc(var(--sidebar-avatar-size, 40px) * 2)",
  borderRadius: "var(--radius-full, 9999px)",
  objectFit: "cover",
  flexShrink: 0,
});

export const UserName = styled.span({
  maxWidth: "100%",
  color: "#FFFFFF",
  font: "var(--font-minititle)",
  fontWeight: 700,
  lineHeight: 1.4,
  textAlign: "center",
  overflowWrap: "anywhere",
});

export const Navigation = styled.nav({
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "var(--sidebar-main-nav-gap, 4px)",
  marginTop: "var(--sidebar-section-gap, 24px)",
  flexShrink: 0,
});

export const MenuIndicator = styled.div<{ $index: number }>(({ $index }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "var(--sidebar-main-nav-height, 44px)",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: "#ECF8F5",
  pointerEvents: "none",
  transform: `translateY(calc(${$index} * (var(--sidebar-main-nav-height, 44px) + var(--sidebar-main-nav-gap, 4px))))`,
  ...menuAnimation.indicator,
}));

export const MenuButton = styled.button<MenuButtonProps>(({ $active }) => ({
  position: "relative",
  zIndex: 1,
  display: "flex",
  alignItems: "center",
  width: "100%",
  height: "var(--sidebar-main-nav-height, 44px)",
  minHeight: "var(--sidebar-main-nav-height, 44px)",
  padding: "0 var(--space-3, 12px)",
  gap: "var(--sidebar-icon-text-gap, 12px)",
  flexShrink: 0,
  borderRadius: "var(--radius-md, 8px)",
  color: $active ? "var(--color-primary, var(--color-primary))" : "#FFFFFF",
  font: "var(--font-nav)",
  fontWeight: $active ? 700 : 500,
  textAlign: "left",
  whiteSpace: "nowrap",
  ...menuAnimation.button,

  "& svg": {
    width: "var(--sidebar-icon-size, 20px)",
    height: "var(--sidebar-icon-size, 20px)",
    flexShrink: 0,
  },

  "&:hover": {
    backgroundColor: $active ? "transparent" : "rgba(255, 255, 255, 0.12)",
  },

  "&:focus-visible": {
    outline: "2px solid #FFFFFF",
    outlineOffset: "2px",
  },
}));

export const Footer = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "var(--sidebar-main-nav-gap, 4px)",
  width: "100%",
  marginTop: "auto",
  paddingTop: "var(--sidebar-section-gap, 24px)",
  flexShrink: 0,

  "@media (max-height: 620px)": {
    paddingTop: "var(--space-3, 12px)",
  },
});

export const Divider = styled.div({
  width: "100%",
  height: "1px",
  marginBottom: "var(--space-3, 12px)",
  backgroundColor: "rgba(255, 255, 255, 0.35)",
  flexShrink: 0,
});

export const FooterButton = styled.button({
  display: "flex",
  alignItems: "center",
  width: "100%",
  minHeight: "var(--sidebar-main-nav-height, 44px)",
  padding: "0 var(--space-3, 12px)",
  gap: "var(--sidebar-icon-text-gap, 12px)",
  flexShrink: 0,
  borderRadius: "var(--radius-md, 8px)",
  font: "var(--font-nav)",
  fontWeight: 500,
  textAlign: "left",
  whiteSpace: "nowrap",
  ...menuAnimation.button,

  "& svg": {
    width: "var(--sidebar-icon-size, 20px)",
    height: "var(--sidebar-icon-size, 20px)",
    flexShrink: 0,
  },

  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.12)",
  },

  "&:focus-visible": {
    outline: "2px solid #FFFFFF",
    outlineOffset: "2px",
  },
});
