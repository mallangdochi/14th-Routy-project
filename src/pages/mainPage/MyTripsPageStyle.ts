import styled from "@emotion/styled";
import { css } from "@emotion/react";
import { menuAnimation } from "../../styles/animation";
import { scrollbarStyle } from "../../components/scrollbar/ScrollbarStyle";

export const MyTripsPageStyle = styled.div(
  {
    "--trips-surface": "#ffffff",
    "--trips-text-primary": "#172c3d",
    "--trips-text-muted": "#75899c",
    "--trips-text-secondary": "#718596",
    "--trips-divider": "#e5ebef",
    "--trips-soft-surface": "#f0f3f5",
    "--trips-tabs-height": "52px",
    "--trips-header-bottom-gap": "var(--space-8, 32px)",
    "--trips-empty-image-size": "clamp(180px, 30dvh, 280px)",
    "--trips-empty-max-width": "460px",
    "--trips-card-min-height": "250px",
    "--trips-mobile-create-min-height": "180px",
    "--trips-mobile-header-offset": "80px",
    "--trips-mobile-footer-offset": "84px",

    display: "flex",
    alignItems: "stretch",
    width: "100%",
    height: "100dvh",
    minHeight: 0,
    overflow: "hidden",
    backgroundColor: "var(--color-background, #fdfcf8)",

    "& .page-sidebar": {
      display: "flex",
      flex: "0 0 auto",
      minWidth: 0,
      alignSelf: "stretch",
    },

    "& .page-content": {
      display: "flex",
      flexDirection: "column",
      flex: "1 1 0",
      minWidth: 0,
      minHeight: 0,
      overflowX: "hidden",
      overflowY: "auto",
      backgroundColor: "var(--trips-surface)",

      '&[data-empty="true"]': {
        overflowY: "hidden",
      },
    },

    "& .page-mobile-header, & .page-mobile-footer": {
      display: "none",
    },

    "& .trips-page-inner": {
      display: "flex",
      flexDirection: "column",
      flex: "1 1 auto",
      width: "100%",
      maxWidth: "var(--content-max-width, 1440px)",
      minWidth: 0,
      minHeight: 0,
      marginInline: "auto",
      // padding:
      // "var(--page-padding, 32px) var(--page-padding, 32px) var(--space-8, 32px)",
      padding: "var(--page-padding, 32px) ",
    },

    "& .trips-breadcrumb": {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-2, 8px)",
      marginBottom: "var(--space-6, 24px)",
      color: "var(--trips-text-primary)",
      font: "var(--font-nav)",
    },

    "& .trips-header": {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3, 12px)",
      marginBottom: "var(--trips-header-bottom-gap)",
    },

    "& .trips-header-top": {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-4, 16px)",
      width: "100%",
      minWidth: 0,
    },

    "& .trips-header h1": {
      color: "var(--trips-text-primary)",
      font: "var(--font-title)",
      letterSpacing: "var(--letter-spacing-title, 0.04em)",
    },

    "& .trips-header p": {
      maxWidth: "660px",
      color: "var(--trips-text-muted)",
      font: "var(--font-body)",
      lineHeight: 1.7,
      letterSpacing: "var(--letter-spacing-default, 0)",
      overflowWrap: "break-word",
    },

    "& .schedule-button": {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      minHeight: "44px",
      minWidth: "44px",
      padding: "0 var(--space-5, 20px)",
      gap: "var(--space-2, 8px)",
      borderRadius: "var(--radius-md, 8px)",
      backgroundColor: "var(--color-primary, var(--color-primary))",
      color: "#ffffff",
      boxShadow: "none",
      font: "var(--font-button)",
      whiteSpace: "nowrap",
      transition: "background-color 0.2s ease, box-shadow 0.2s ease",

      "& svg": {
        width: "var(--icon-md, 24px)",
        height: "var(--icon-md, 24px)",
        flexShrink: 0,
        stroke: "currentColor",
      },

      "&:focus-visible": {
        outline: "2px solid var(--color-primary, var(--color-primary))",
        outlineOffset: "3px",
      },
    },

    "& .trips-toolbar": {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      minHeight: "var(--trips-tabs-height)",
      gap: "var(--space-4, 16px)",
      minWidth: 0,
      borderBottom: "1px solid var(--trips-divider)",
    },

    "& .trips-tabs": {
      position: "relative",
      display: "flex",
      alignItems: "stretch",
      flexShrink: 0,
      gap: "var(--space-1, 4px)",
      minWidth: 0,

      "& button": {
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-2, 8px)",
        minHeight: "var(--trips-tabs-height)",
        padding: "0 var(--space-4, 16px)",
        borderBottom: "3px solid transparent",
        borderRadius: 0,
        color: "var(--trips-text-secondary)",
        font: "var(--font-tab)",
        letterSpacing: "var(--letter-spacing-default, 0)",
        whiteSpace: "nowrap",
        ...menuAnimation.button,

        "&.active": {
          color: "var(--color-primary, var(--color-primary))",
          borderBottomColor: "var(--color-primary, var(--color-primary))",
        },

        "&:focus-visible": {
          outline: "2px solid var(--color-primary, var(--color-primary))",
          outlineOffset: "-4px",
        },
      },

      // 활성 버튼의 기존 밑줄은 인디케이터가 준비되면 숨깁니다.
      '&[data-indicator-ready="true"] button.active': {
        borderBottomColor: "transparent",
      },

      "& .trips-tab-indicator": {
        ...menuAnimation.indicator,
        position: "absolute",
        left: 0,
        bottom: 0,
        width: 0,
        height: "3px",
        borderRadius: "4px 4px 0 0",
        backgroundColor: "var(--color-primary, var(--color-primary))",
        pointerEvents: "none",
        zIndex: 1,
      },
    },

    "& .tab-count": {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      minWidth: "var(--space-6, 24px)",
      height: "var(--space-6, 24px)",
      padding: "0 var(--space-1, 4px)",
      borderRadius: "var(--radius-full, 9999px)",
      backgroundColor: "#edf1f4",
      color: "#536b7c",
      font: "var(--font-caption)",
    },

    "& .trips-controls": {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3, 12px)",
      marginLeft: "auto",
      flexShrink: 0,
    },

    "& .view-switch": {
      "--view-switch-spacing": "var(--space-1, 4px)",
      "--view-switch-button-size": "var(--space-10, 40px)",

      position: "relative",
      isolation: "isolate",
      display: "flex",
      gap: "var(--view-switch-spacing)",
      padding: "var(--view-switch-spacing)",
      borderRadius: "var(--radius-md, 8px)",
      backgroundColor: "var(--trips-soft-surface)",

      "&::before": {
        ...menuAnimation.indicator,
        content: '""',
        position: "absolute",
        top: "var(--view-switch-spacing)",
        left: "var(--view-switch-spacing)",
        width: "var(--view-switch-button-size)",
        height: "var(--view-switch-button-size)",
        borderRadius: "var(--radius-sm, 4px)",
        backgroundColor: "var(--trips-surface)",
        boxShadow: "0 1px 5px rgba(0, 0, 0, 0.07)",
        transform: "translateX(0)",
        pointerEvents: "none",
        zIndex: -1,
      },

      '&:has(> button:nth-of-type(2)[aria-pressed="true"])::before': {
        transform: "translateX(calc(100% + var(--view-switch-spacing)))",
      },

      "& > button": {
        ...menuAnimation.button,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "var(--view-switch-button-size)",
        height: "var(--view-switch-button-size)",
        borderRadius: "var(--radius-sm, 4px)",
        color: "#8293a0",

        '&[aria-pressed="true"]': {
          color: "var(--color-primary, var(--color-primary))",
        },
      },

      "& svg": {
        width: "var(--icon-md, 24px)",
        height: "var(--icon-md, 24px)",
      },
    },

    "& .trips-content-region": {
      display: "flex",
      flexDirection: "column",
      alignItems: "stretch",
      justifyContent: "flex-start",
      flex: "1 1 auto",
      minWidth: 0,
      minHeight: 0,
      padding: "var(--space-6, 24px) 0 var(--space-8, 32px)",

      '&[data-empty="true"]': {
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(8px, 1.8dvh, 24px) 0",
      },
    },

    "& .trips-grid": {
      display: "grid",
      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
      alignItems: "stretch",
      gap: "var(--space-6, 24px)",

      "&.view-list": {
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3, 12px)",
      },
    },

    "& .create-trip-card": {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "var(--space-3, 12px)",
      minHeight: "var(--trips-card-min-height)",
      padding: "var(--space-6, 24px)",
      border: "1px dashed #c9dce0",
      borderRadius: "var(--radius-lg, 12px)",
      backgroundColor: "var(--trips-surface)",
      color: "var(--color-primary, var(--color-primary))",

      "& strong": {
        font: "var(--font-minititle)",
      },
    },

    "& .create-icon": {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "var(--space-12, 48px)",
      height: "var(--space-12, 48px)",
      border: "2px solid currentColor",
      borderRadius: "var(--radius-full, 9999px)",

      "& svg": {
        width: "var(--icon-lg, 32px)",
        height: "var(--icon-lg, 32px)",
      },
    },

    "& .create-description": {
      color: "var(--trips-text-muted)",
      font: "var(--font-body)",
      textAlign: "center",
    },

    "& .view-list .create-trip-card": {
      flexDirection: "row",
      minHeight: "100px",
    },

    "& .trips-empty-state": {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      maxWidth: "var(--trips-empty-max-width)",
      maxHeight: "100%",
      minHeight: 0,
      margin: "0 auto",
      flexShrink: 1,
      textAlign: "center",

      "& > *": {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        flex: "0 1 auto",
        width: "100%",
        maxWidth: "100%",
        minHeight: 0,
        height: "auto",
        margin: "0 auto",
        padding: 0,
      },

      "& img": {
        width: "100%",
        maxWidth: "var(--trips-empty-image-size)",
        maxHeight: "min(var(--trips-empty-image-size), 36dvh)",
        objectFit: "contain",
        marginInline: "auto",
      },

      "& h1, & h2, & h3": {
        margin: "var(--space-4, 16px) 0 var(--space-2, 8px)",
        color: "var(--trips-text-primary)",
        font: "var(--font-subtitle)",
      },

      "& p": {
        color: "var(--trips-text-muted)",
        font: "var(--font-body)",
        lineHeight: 1.6,
      },

      "& button, & a": {
        maxWidth: "240px",
      },
    },

    "& .trips-empty-state h1, & .trips-empty-state h2, & .trips-empty-state h3":
      {
        marginTop: "clamp(8px, 1.6dvh, 16px)",
      },

    "& .trips-empty-state button, & .trips-empty-state a": {
      maxHeight: "48px",
    },

    // 등록된 여행은 있지만 선택한 탭에만 일정이 없는 경우.
    '& .page-content[data-filtered-empty="true"]': {
      overflowY: "auto",

      "& .trips-page-inner": {
        flex: "1 0 auto",
        minHeight: "100%",
        paddingBottom: 0,
      },

      "& .trips-breadcrumb, & .trips-header, & .trips-toolbar": {
        flexShrink: 0,
      },

      "& .trips-content-region": {
        flex: "1 0 auto",
        minHeight: 0,
        padding: "clamp(8px, 1.8dvh, 24px) 0",
      },
    },

    "& .trips-empty-state.is-filtered-empty": {
      flexDirection: "column",
      flexShrink: 0,
      maxHeight: "none",

      // 기존 EmptyTravel의 마스코트 이미지만 재사용합니다.
      "& .trips-filtered-empty-image, & .trips-filtered-empty-image :has(img)":
        {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          flex: "0 0 auto",
          width: "100%",
          maxWidth: "100%",
          height: "auto",
          minHeight: 0,
          maxHeight: "none",
          gap: 0,
          margin: 0,
          padding: 0,
        },

      // 이미지가 아닌 기존 문구, 설명 및 버튼은 해당 탭에서만 숨깁니다.
      "& .trips-filtered-empty-image :not(img):not(:has(img))": {
        display: "none !important",
      },

      "& > h2": {
        flex: "0 0 auto",
        margin: "clamp(8px, 1.6dvh, 16px) 0 0",
        color: "var(--color-primary)",
        font: "var(--font-subtitle)",
        textAlign: "center",
        overflowWrap: "break-word",
      },
    },

    "& .trips-empty": {
      padding: "var(--space-6, 24px)",
      color: "var(--trips-text-secondary)",
      font: "var(--font-body)",
      textAlign: "center",
    },

    "@media (hover: hover) and (pointer: fine)": {
      "& .schedule-button:hover": {
        backgroundColor: "#08363d",
      },

      "& .trips-tabs button:hover": {
        color: "var(--color-primary, var(--color-primary))",
      },

      "& .create-trip-card:hover": {
        backgroundColor: "#f4faf9",
        borderColor: "var(--color-primary, var(--color-primary))",
      },
    },

    "@media (max-height: 720px)": {
      "--trips-header-bottom-gap": "var(--space-4, 16px)",
      "--trips-empty-image-size": "clamp(128px, 24dvh, 184px)",

      "& .trips-page-inner": {
        paddingTop: "var(--space-4, 16px)",
        paddingBottom: "var(--space-4, 16px)",
      },

      "& .trips-breadcrumb": {
        marginBottom: "var(--space-3, 12px)",
      },

      "& .trips-header": {
        gap: "var(--space-2, 8px)",
      },

      "& .trips-empty-state h1, & .trips-empty-state h2, & .trips-empty-state h3":
        {
          marginTop: "var(--space-2, 8px)",
          marginBottom: "var(--space-1, 4px)",
        },
    },

    "@media (max-height: 540px)": {
      "& .page-content[data-empty='true']": {
        overflowY: "auto",
      },
      "& .trips-content-region[data-empty='true']": {
        minHeight: "260px",
      },
    },

    "@media (max-width: 1199px)": {
      "--trips-header-bottom-gap": "var(--space-6, 24px)",
      "--trips-empty-image-size": "clamp(152px, 28dvh, 240px)",

      "& .trips-toolbar": {
        flexWrap: "wrap",
      },

      "& .trips-grid": {
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "var(--space-4, 16px)",
      },
    },

    "@media (max-width: 800px)": {
      "& .trips-toolbar": {
        flexDirection: "column",
        alignItems: "stretch",
        gap: "var(--space-2, 8px)",
        borderBottom: "none",
      },

      "& .trips-tabs": {
        gap: 0,
        width: "100%",
        borderBottom: "1px solid var(--trips-divider)",

        "& button": {
          flex: "1 1 0",
          minWidth: 0,
          padding: "0 var(--space-1, 4px)",
          gap: "var(--space-1, 4px)",
        },
      },

      "& .tab-count": {
        minWidth: 0,
        height: "auto",
        padding: 0,
        borderRadius: 0,
        backgroundColor: "transparent",
        color: "inherit",
      },

      "& .trips-controls": {
        marginLeft: 0,
        justifyContent: "flex-end",
        paddingBottom: "var(--space-1, 4px)",
      },
    },

    "@media (max-width: 767px)": {
      "--trips-empty-image-size": "clamp(120px, 24dvh, 190px)",
      "--trips-header-bottom-gap": "var(--space-4, 16px)",

      flexDirection: "column",

      "& .trips-breadcrumb, & .page-sidebar": {
        display: "none",
      },

      "& .page-mobile-header, & .page-mobile-footer": {
        display: "block",
      },

      "& .page-content": {
        width: "100%",
        minHeight: 0,
      },

      "& .page-content[data-empty='true']": {
        overflowY: "auto",
      },

      "& .trips-content-region[data-empty='true']": {
        minHeight: "clamp(230px, 43dvh, 380px)",
      },

      "& .trips-page-inner": {
        padding:
          "var(--trips-mobile-header-offset) var(--page-padding, 16px) calc(var(--trips-mobile-footer-offset) + env(safe-area-inset-bottom))",
      },

      // 모바일 하단 고정 내비게이션 높이를 제외한 영역을 중앙 정렬 기준으로 사용합니다.
      '& .page-content[data-filtered-empty="true"] .trips-page-inner': {
        paddingBottom:
          "calc(var(--trips-mobile-footer-offset) + env(safe-area-inset-bottom))",
      },

      "& .trips-header": {
        gap: "var(--space-2, 8px)",
      },

      "& .trips-header-top": {
        gap: "var(--space-2, 8px)",
        minHeight: "44px",
      },

      "& .trips-header h1": {
        whiteSpace: "nowrap",
      },

      "& .description-desktop-break": {
        display: "none",
      },

      "& .schedule-button": {
        width: "44px",
        height: "44px",
        padding: 0,
        borderRadius: "var(--radius-md, 8px)",
      },

      "& .schedule-button-label": {
        display: "none",
      },

      "& .trips-content-region": {
        padding: "var(--space-4, 16px) 0",
      },

      "& .trips-grid": {
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-3, 12px)",

        "&.view-list": {
          gap: "var(--space-3, 12px)",
        },
      },

      "& .create-trip-card": {
        minHeight: "var(--trips-mobile-create-min-height)",
        padding: "var(--space-3, 12px)",
        gap: "var(--space-2, 8px)",
      },

      "& .create-icon": {
        width: "var(--space-8, 32px)",
        height: "var(--space-8, 32px)",

        "& svg": {
          width: "var(--icon-md, 20px)",
          height: "var(--icon-md, 20px)",
        },
      },

      "& .view-list .create-trip-card": {
        flexWrap: "wrap",
      },

      "& .view-switch": {
        display: "none",
      },

      "& .trips-controls": {
        padding: 0,
        minHeight: "var(--space-8, 32px)",
        justifyContent: "flex-end",

        "& button": {
          font: "var(--font-caption)",
        },

        "& button svg": {
          width: "var(--icon-sm, 16px)",
          height: "var(--icon-sm, 16px)",
        },
      },
    },

    '& .page-content[data-empty="false"]': {
      "& .trips-page-inner": {
        flex: "1 0 auto",
      },

      "& .trips-content-region": {
        flex: "1 0 auto",
      },

      "& .trips-breadcrumb, & .trips-header, & .trips-toolbar": {
        flexShrink: 0,
      },
    },
  },
  css`
    & .page-content {
      ${scrollbarStyle}
    }
  `,
);
