import styled from "@emotion/styled";

export const Page = styled.div({
  position: "fixed",
  inset: 0,
  width: "100%",
  height: "100dvh",
  overflow: "hidden",
  backgroundColor: "#ffffff",
  color: "#172C40",
  font: "var(--font-body)",
  "--notification-sidebar-width": "var(--sidebar-width, 256px)",
  "--notification-header-height": "64px",
  "--notification-nav-height": "80px",
});

export const DesktopNavigation = styled.div({
  position: "absolute",
  inset: "0 auto 0 0",
  display: "flex",
  alignItems: "stretch",
  height: "100dvh",
  backgroundColor: "#ffffff",
  borderRight: "1px solid #E7EBE9",
  "@media (max-width: 767px)": { display: "none" },
});

export const MobileTop = styled.div({
  position: "fixed",
  top: 0,
  insetInline: 0,
  zIndex: 100,
  backgroundColor: "#ffffff",
});

export const MobileBottom = styled.div({
  position: "fixed",
  bottom: 0,
  insetInline: 0,
  zIndex: 100,
  backgroundColor: "#ffffff",
});

export const Main = styled.main({
  position: "absolute",
  inset: 0,
  marginLeft: "var(--notification-sidebar-width)",
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
  minHeight: 0,
  overflowY: "auto",
  overflowX: "hidden",
  overscrollBehaviorY: "contain",
  scrollbarGutter: "stable",
  backgroundColor: "#ffffff",

  "& > section": {
    display: "flex",
    flexDirection: "column",
    flex: "1 0 auto",
    alignSelf: "stretch",
    width: "100%",
    maxWidth: "var(--content-max-width, 1440px)",
    minWidth: 0,
    minHeight: "100%",
    marginInline: "auto",
    padding: "var(--page-padding, 32px)",
    boxSizing: "border-box",
    backgroundColor: "#ffffff",
    color: "#172C40",
    font: "var(--font-body)",
    "--notification-empty-image-size": "clamp(184px, 29dvh, 260px)",
  },

  "& > section > div:first-of-type": {
    display: "flex",
    alignItems: "center",
    minHeight: "24px",
    marginBottom: "var(--space-6, 24px)",
    font: "var(--font-nav)",
  },

  "& > section > h1": {
    margin: "0 0 var(--space-6, 24px)",
    color: "#172C40",
    font: "var(--font-title)",
    letterSpacing: "var(--letter-spacing-title, 0.04em)",
  },

  "& > section > h1 + div": {
    flexShrink: 0,
    width: "100%",
    margin: 0,
    borderBottom: "1px solid #E5EBEF",
  },

  "& [role='tablist']": {
    position: "relative",
    display: "flex",
    alignItems: "stretch",
    justifyContent: "flex-start",
    flexWrap: "nowrap",
    gap: "var(--space-1, 4px)",
    width: "max-content",
    maxWidth: "100%",
    minWidth: 0,
    margin: 0,
    padding: 0,
    gridTemplateColumns: "none",
  },

  "& [role='tablist'] > [role='tab']": {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "0 0 auto",
    width: "auto",
    minWidth: 0,
    minHeight: "52px",
    margin: 0,
    padding: "0 var(--space-4, 16px)",
    border: 0,
    borderRadius: 0,
    background: "transparent",
    color: "#718596",
    font: "var(--font-tab)",
    letterSpacing: "var(--letter-spacing-default, 0)",
    whiteSpace: "nowrap",
    boxSizing: "border-box",
  },

  "& [role='tablist'] > [role='tab'][aria-selected='true']": {
    color: "var(--color-primary, var(--color-primary))",
    font: "var(--font-tab)",
  },

  "& [role='tablist'] > span[aria-hidden='true']": {
    display: "none",
  },

  "& [role='tablist']::after": {
    content: '""',
    position: "absolute",
    left: 0,
    bottom: "-1px",
    width: "var(--notification-indicator-width, 0px)",
    height: "3px",
    borderRadius: "3px 3px 0 0",
    backgroundColor: "var(--color-primary, var(--color-primary))",
    transform: "translateX(var(--notification-indicator-left, 0px))",
    pointerEvents: "none",
    zIndex: 2,
    transition: "none",
  },

  "& [role='tablist'][data-indicator-ready='true']::after": {
    transition:
      "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), width 260ms cubic-bezier(0.22, 1, 0.36, 1)",
  },

  "& [role='tabpanel']": {
    flex: "1 1 auto",
    display: "flex",
    flexDirection: "column",
    width: "100%",
    minHeight: 0,
  },

  "& [role='tabpanel'] > div:has(> p[aria-live='polite'])": {
    display: "flex",
    flex: "0 0 44px",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "nowrap",
    gap: "var(--space-4, 16px)",
    width: "100%",
    minHeight: "44px",
    height: "44px",
    margin: "var(--space-4, 16px) 0 var(--space-3, 12px)",
    padding: 0,
    boxSizing: "border-box",
  },

  "& p[aria-live='polite']": {
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
    margin: 0,
    color: "#596D75",
    font: "var(--font-caption)",
  },

  "& p[aria-live='polite'] strong": {
    fontWeight: 700,
    color: "var(--color-primary, var(--color-primary))",
  },

  "& [role='group'][aria-label='초대 요청 처리 상태']": {
    flexShrink: 0,
    height: "40px",
    marginLeft: "auto",
  },

  "& [role='group'][aria-label='초대 요청 처리 상태'] > button": {
    minHeight: "32px",
    padding: "0 var(--space-3, 12px)",
    font: "var(--font-caption)",
    fontWeight: 600,
  },

  "& [role='tabpanel'] ul > li[data-deletable]": {
    border: "1px solid #E2E6E9",
    borderRadius: "var(--radius-lg, 12px)",
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
  },

  "& [role='tabpanel'] ul > li[data-deletable] > div[data-deletable]": {
    border: 0,
    borderRadius: 0,
  },

  "& [role='tabpanel'] > div > img[aria-hidden='true']": {
    display: "block",
    flex: "0 1 auto",
    width: "var(--notification-empty-image-size)",
    height: "var(--notification-empty-image-size)",
    maxWidth: "100%",
    objectFit: "contain",
    marginBottom: "var(--space-4, 16px)",
  },

  "& li > div[data-deletable]": {
    position: "relative",
    width: "100%",
    paddingRight: "var(--space-4, 16px)",
    borderRadius: "var(--radius-lg, 12px)",
  },

  "& li[data-deletable] > div[data-deletable='true']": {
    paddingRight: "var(--space-4, 16px)",
  },

  "& li > div[data-deletable] > h2": {
    font: "var(--font-minititle)",
  },

  "& li > div[data-deletable] > div > strong": {
    font: "var(--font-body)",
    fontWeight: 600,
  },

  "& li > div[data-deletable] > div:has(> p)": {
    font: "var(--font-caption)",
  },

  "& li > div[data-deletable] > div:has(> button[data-primary='true'])": {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    width: "100%",
    marginTop: "auto",
    marginRight: 0,
    paddingRight: 0,
  },

  "& li > div[data-deletable] > div:has(> button[data-primary='true']) > button":
    {
      minHeight: "40px",
      paddingInline: "var(--space-3, 12px)",
      borderRadius: "var(--radius-md, 8px)",
      font: "var(--font-caption)",
      fontWeight: 600,
    },

  "& li > div[data-deletable] > time": {
    marginRight: 0,
    font: "var(--font-caption)",
  },

  "& li > div[data-deletable] > button[data-desktop-delete]": {
    position: "absolute",
    top: "auto",
    right: "var(--space-4, 16px)",
    bottom: "20px",
    left: "auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    height: "40px",
    borderRadius: "var(--radius-md, 8px)",
    padding: 0,
    opacity: 1,
    visibility: "visible",
    pointerEvents: "auto",
    transform: "none",
    zIndex: 3,
  },

  "@media (min-width: 768px)": {
    "& li > div[data-deletable='true']:has(> [data-expired-invite]) > div:has(> strong)":
      {
        gridColumn: "2 / -1",
      },
    "& li > div[data-deletable='true']:has(> [data-expired-invite]) > [data-expired-invite]":
      {
        gridColumn: 2,
        gridRow: 3,
      },
    "& li > div[data-deletable='true']:has(> [data-expired-invite]) > button[data-desktop-delete]":
      {
        gridRow: 3,
        alignSelf: "end",
      },
    "& li > div[data-deletable='true'] > div:has(> button[data-primary='true'])":
      {
        paddingRight: "calc(40px + var(--space-2, 8px))",
        boxSizing: "border-box",
      },

    "& li > div[data-deletable='true']:not(:has(> div > button[data-primary='true'])) > div:first-of-type":
      {
        gridRow: "1 / span 2",
      },

    "& li > div[data-deletable='true']:not(:has(> div > button[data-primary='true'])) > div:has(> strong)":
      {
        gridColumn: "2",
      },

    // "& li > div[data-deletable='true']:not(:has(> div > button[data-primary='true'])) > button[data-desktop-delete]": {
    //   position: "static",
    //   gridColumn: 3,
    //   gridRow: 2,
    //   justifySelf: "end",
    //   alignSelf: "end",
    // },
    "& li > div[data-deletable='true']:not(:has(> div > button[data-primary='true'])) > button[data-desktop-delete]":
      {
        position: "absolute",
        top: "auto",
        right: 16,
        bottom: 16,
        gridColumn: "auto",
        gridRow: "auto",
        transform: "none",
      },

    // 승인/거절 완료: 시간 아래 최소 간격을 확보하고 내용에 따라 자연스럽게 확장.
    "& li > div[data-deletable='true']:not(:has(> div > button[data-primary='true'])):not(:has(> [data-expired-invite])) > div:has(> strong)":
      {
        gridRow: 2,
        alignSelf: "start",
      },
    "& li > div[data-deletable='true']:not(:has(> div > button[data-primary='true'])):not(:has(> [data-expired-invite])) > button[data-desktop-delete]":
      {
        position: "static",
        gridColumn: 3,
        gridRow: 2,
        justifySelf: "end",
        alignSelf: "end",
        marginTop: "var(--space-4, 16px)",
      },
  },

  "@media (min-width: 768px) and (max-width: 1023px)": {
    "& li > div[data-deletable] > button[data-desktop-delete]": {
      bottom: "18px",
    },
  },

  "@media (max-width: 767px)": {
    marginLeft: 0,
    top: "var(--notification-header-height)",
    bottom: "var(--notification-nav-height)",
    scrollbarGutter: "auto",

    "& > section": {
      padding: "var(--space-6, 24px) var(--page-padding, 16px)",
      "--notification-empty-image-size": "clamp(150px, 24dvh, 208px)",
    },

    "& [role='tablist']": {
      overflowX: "auto",
      scrollbarWidth: "none",
      "&::-webkit-scrollbar": { display: "none" },
    },

    "& [role='tablist'] > [role='tab']": {
      minHeight: "48px",
      paddingInline: "var(--space-3, 12px)",
    },

    "& li > div[data-deletable] > button[data-desktop-delete]": {
      display: "none",
    },
    "& li > div[data-deletable] > time": { marginRight: 0 },
    "& li > div[data-deletable] > div:has(> button[data-primary='true'])": {
      display: "grid",
      gridColumn: "1 / -1",
      marginTop: "var(--space-2, 8px)",
      paddingRight: 0,
    },
  },

  "@media (max-height: 720px)": {
    "& > section": {
      "--notification-empty-image-size": "clamp(132px, 22dvh, 192px)",
    },
  },

  "@media (prefers-reduced-motion: reduce)": {
    "& [role='tablist']::after": { transition: "none" },
  },
});
