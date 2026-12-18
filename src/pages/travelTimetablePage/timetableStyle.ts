import styled from "@emotion/styled";
import { dropdownAnimation } from "../../styles/animation";

type PlaceCardStyleProps = {
  startOffsetMinutes: number;
  stayMinutes?: number;
};

export const PlaceCardStyle = styled("article", {
  shouldForwardProp: (prop) =>
    prop !== "startOffsetMinutes" && prop !== "stayMinutes",
})<PlaceCardStyleProps>(({ startOffsetMinutes, stayMinutes }) => {
  const duration =
    typeof stayMinutes === "number" &&
    Number.isFinite(stayMinutes) &&
    stayMinutes > 0
      ? stayMinutes
      : 60;
  return {
    position: "absolute",
    top: `calc(${startOffsetMinutes / 60} * var(--hour-height))`,
    height: `calc(${duration / 60} * var(--hour-height))`,
    boxSizing: "border-box",
    overflow: "hidden",
    left: "8px",
    right: "8px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minWidth: 0,
    minHeight: 0,
    padding: "6px var(--space-3) 6px 15px",
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--card-background)",

    "& .place-content": {
      display: "flex",
      flex: "1 1 0",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "flex-start",
      minWidth: 0,
      gap: 3,

      "& h2": {
        width: "100%",
        minWidth: 0,
        margin: 0,
        overflow: "hidden",
        whiteSpace: "nowrap",
        textOverflow: "ellipsis",
        color: "#304544",
        fontSize: "var(--font-size-subtitle)",
        fontWeight: 700,
        lineHeight: 1.5,
      },
    },

    "& .place-time": {
      minWidth: 0,
      maxWidth: "100%",
      margin: 0,
      "& > span": {
        minWidth: 0,
        overflow: "hidden",
        whiteSpace: "nowrap",
        textOverflow: "ellipsis",
      },
      display: "flex",
      justifyContent: "flex-start",
      alignItems: "center",
      gap: "5px",

      color: "#65766F",
      lineHeight: 1.4,
      fontVariantNumeric: "tabular-nums",
      whiteSpace: "nowrap",

      "& svg": {
        width: "16px",
        height: "16px",
        flexShrink: 0,
      },
    },

    "&.palette-0": {
      "--card-background": "#E6F7EE",
      "--card-accent": "#179565",
    },

    "&.palette-1": {
      "--card-background": "#E7F0FF",
      "--card-accent": "#4B80CC",
    },

    "&.palette-2": {
      "--card-background": "#FFF0F3",
      "--card-accent": "#DA6C8B",
    },

    "&.palette-3": {
      "--card-background": "#FFF2E3",
      "--card-accent": "#DA9145",
    },

    "&.palette-4": {
      "--card-background": "#F0EBFF",
      "--card-accent": "#8B70CE",
    },

    "&.palette-5": {
      "--card-background": "#FFF8DC",
      "--card-accent": "#B99A36",
    },

    "@media (max-width: 767px)": {
      left: "4px",
      right: "4px",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      gap: "6px",
      padding: "6px var(--space-3)",

      "& .place-content": {
        flex: "0 1 auto",
        width: "100%",
        minWidth: 0,
        gap: 0,

        "& h2": {
          fontSize: "var(--font-size-body)",
        },
      },

      "& .place-time": {
        gap: "var(--space-1)",
        marginTop: "var(--space-1)",
        fontSize: "var(--font-size-body)",
      },
    },
  };
});

export const TripDaysPageStyle = styled.div({
  "--page-font-size": "16px",
  "--title-size": "30px",
  "--hour-height": "64px",
  "--time-width": "64px",
  "--visible-days": 5,
  "--mobile-header-height": "72px",

  display: "flex",
  width: "100%",
  height: "100dvh",
  minHeight: 0,
  overflow: "hidden",
  backgroundColor: "var(--color-white)",
  color: "#263E40",
  fontFamily: "Pretendard, sans-serif",
  fontSize: "var(--page-font-size)",

  "& button:focus-visible, & .schedule-scroll:focus-visible": {
    outline: "3px solid #527F79",
    outlineOffset: 3,
  },

  "& .page-sidebar": {
    display: "flex",
    flex: "0 0 auto",
    alignSelf: "stretch",
    minWidth: 0,
  },

  "& .page-mobile-header, & .page-mobile-nav": {
    display: "none",
  },

  "& .page-content": {
    flex: "1 1 0",
    minWidth: 0,
    minHeight: 0,
    overflowY: "auto",
    padding: "var(--space-6) var(--space-10) var(--space-10)",
    scrollbarWidth: "thin",
    scrollbarColor: "#527F79 transparent",
  },

  "& .trip-days-inner": {
    width: "100%",
    maxWidth: "1440px",
    margin: "0 auto",
  },

  "& .trip-days-breadcrumb": {
    marginBottom: "var(--space-6)",
  },

  "& .page-heading": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--space-6)",
    marginBottom: "var(--space-6)",

    "& h1": {
      margin: 0,
      fontSize: "var(--title-size)",
      fontWeight: 800,
      lineHeight: 1.35,
      letterSpacing: "-0.04em",
      color: "#203638",
    },

    "& p": {
      margin: "var(--space-2) 0 0",
      lineHeight: 1.6,
      color: "#697774",
      wordBreak: "keep-all",
    },
  },

  "& .heading-actions": {
    flexWrap: "wrap",
    display: "flex",
    flexShrink: 0,
    gap: "10px",

    "& button": {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "var(--space-2)",
      minHeight: "44px",
      padding: "10px var(--space-4)",
      border: 0,
      borderRadius: "var(--radius-md)",
      color: "var(--color-white)",
      fontWeight: 600,
      whiteSpace: "nowrap",
      transition: "background-color 180ms ease",

      "& svg": {
        width: "18px",
        height: "18px",
        flexShrink: 0,
      },
    },

    "& .share-button": {
      width: 42,
      height: 42,
      color: "var(--color-primary-strong)",
      border: "1px solid #CCDCD2",
      backgroundColor: "var(--color-surface-mint)",

      "&:hover": {
        backgroundColor: "#E0EDE2",
      },
    },

    "& .view-button": {
      backgroundColor: "var(--color-primary-strong)",

      "&:hover": {
        backgroundColor: "var(--color-primary)",
      },
    },

    "& .add-button": {
      backgroundColor: "#347F68",

      "&:hover": {
        backgroundColor: "#286551",
      },
    },
  },

  "& .add-place-anchor": {
    position: "relative",
    minWidth: 0,
    "& > .add-button": { width: "100%" },
  },
  "& .add-date-popover": {
    ...dropdownAnimation,
    position: "absolute",
    top: "calc(100% + 12px)",
    right: 0,
    zIndex: 30,
    width: "320px",
    maxWidth: "calc(100vw - 32px)",
    padding: "var(--space-4)",
    border: "1px solid #DCE5E3",
    borderRadius: "var(--radius-lg)",
    backgroundColor: "var(--color-white)",
    boxShadow: "0 8px 28px rgba(13, 62, 65, 0.16)",
    "& h2": {
      margin: "0 0 var(--space-3)",
      color: "var(--color-primary)",
      fontSize: "var(--font-size-subtitle)",
      fontWeight: 700,
    },
  },
  "& .add-date-options": {
    display: "grid",
    gap: "var(--space-1)",
    maxHeight: "min(300px, 40dvh)",
    overflowY: "auto",
    overscrollBehavior: "contain",
  },
  "& .add-date-option": {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "var(--space-3) 10px",
    minHeight: "68px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    color: "#263E40",
    "&[data-selected='true']": { backgroundColor: "var(--color-surface-mint)" },
    "& input": {
      width: "18px",
      height: "18px",
      margin: 0,
      accentColor: "var(--color-primary-strong)",
      flexShrink: 0,
    },
    "&:focus-within": { outline: "2px solid #527F79", outlineOffset: "-2px" },
    "@media (hover: hover)": {
      "&:hover": { backgroundColor: "var(--color-surface-mint)" },
    },
  },
  "& .add-date-copy": {
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-1)",
    minWidth: 0,
    flex: 1,
    "& strong": {
      fontSize: "var(--font-size-body)",
      fontWeight: 700,
      lineHeight: 1.4,
      overflowWrap: "anywhere",
    },
    "& > span": {
      color: "var(--color-text-muted)",
      fontSize: "var(--font-size-body)",
      lineHeight: 1.4,
    },
  },
  "& .add-date-check": { flexShrink: 0, color: "var(--color-primary-strong)" },
  "& .add-date-popover .date-search-button": {
    width: "100%",
    marginTop: "var(--space-3)",
    minHeight: "44px",
    padding: "10px 14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-2)",
    border: 0,
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-primary-strong)",
    color: "var(--color-white)",
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 700,
    "@media (hover: hover)": {
      "&:hover": { backgroundColor: "var(--color-primary)" },
    },
  },
  "& .day-heading strong": { color: "inherit" },
  "& .share-feedback": {
    margin: "-12px 0 var(--space-4)",
    color: "#347F68",
    lineHeight: 1.5,

    "&:empty": {
      display: "none",
    },
  },

  "& .mobile-schedule-notice": {
    display: "none",
  },

  "& .summary-grid": {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "14px",
    marginBottom: "var(--space-6)",
  },

  "& .summary-card": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-3)",
    minWidth: 0,
    padding: "18px var(--space-4)",
    // 카드는 흰 배경 + 색 테두리로 구분 (색은 아래 카드별 --summary-border)
    border: "1px solid var(--summary-border)",
    borderRadius: "var(--radius-lg)",
    backgroundColor: "var(--color-white)",

    "& p": {
      margin: "0 0 5px",
      color: "#5D706D",
      lineHeight: 1.5,
      wordBreak: "keep-all",
    },

    "& strong": {
      fontSize: "22px",
      fontWeight: 800,
      lineHeight: 1.3,
    },
  },

  "& .summary-icon": {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: "40px",
    height: "40px",
    borderRadius: "50%",

    "& svg": {
      width: "22px",
      height: "22px",
    },
  },

  "& .summary-days": {
    "--summary-border": "#9FD8BF",

    "& .summary-icon": {
      color: "#119264",
      backgroundColor: "#DDF3E7",
    },
  },

  "& .summary-moves": {
    "--summary-border": "#F2B6C7",

    "& .summary-icon": {
      color: "#DA6C8B",
      backgroundColor: "#FCE0E8",
    },
  },

  "& .summary-places": {
    "--summary-border": "#EDC48F",

    "& .summary-icon": {
      color: "#AD702D",
      backgroundColor: "#FBE8CF",
    },
  },

  "& .summary-regions": {
    "--summary-border": "#A7CBF4",

    "& .summary-icon": {
      color: "#1684E8",
      backgroundColor: "#DDEEFF",
    },
  },

  "& .schedule-wrapper": {
    position: "relative",
    width: "100%",
    maxWidth: "100%",
    minWidth: 0,
  },

  "& .schedule-controls": {
    position: "absolute",
    inset: "0 0 auto",
    height: "68px",
    zIndex: 5,
    pointerEvents: "none",

    "& .schedule-previous": {
      left: "calc(var(--time-width) - 22px)",
    },

    "& .schedule-next": {
      right: "-16px",
    },

    "& button": {
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "auto",
      boxShadow: "0 2px 8px rgba(38, 62, 64, 0.08)",
      display: "grid",
      placeItems: "center",
      width: "44px",
      height: "44px",
      padding: 0,
      border: "1px solid #DCE7DF",
      borderRadius: "var(--radius-full)",
      backgroundColor: "var(--color-white)",
      color: "var(--color-primary-strong)",
      transition: "background-color 180ms ease",

      "& svg": {
        width: "22px",
        height: "22px",
      },

      "&:hover:not(:disabled)": {
        backgroundColor: "#E5F1E8",
      },

      "&:disabled": {
        color: "#A9B8AE",
        backgroundColor: "var(--color-surface-mint)",
        borderColor: "#E4EBE4",
        boxShadow: "none",
        cursor: "not-allowed",
      },
    },
  },

  "& .schedule-panel": {
    width: "100%",
    maxWidth: "100%",
    minWidth: 0,
    overflow: "hidden",
    border: "1px solid #DFE7E2",
    borderRadius: "var(--radius-lg)",
    backgroundColor: "var(--color-white)",
  },

  "& .schedule-scroll": {
    display: "block",
    width: "100%",
    maxWidth: "100%",
    minWidth: 0,
    scrollBehavior: "auto",
    overflowX: "auto",
    scrollbarWidth: "none",
    "&::-webkit-scrollbar": {
      display: "none",
      width: 0,
      height: 0,
    },
  },

  "& .schedule-table": {
    display: "grid",
    alignItems: "stretch",
    width: "var(--schedule-table-width, 100%)",
    minWidth: "100%",
  },

  "& .time-heading, & .day-heading": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 0,
    minHeight: "68px",
    borderBottom: "1px solid #E5EBE7",
    backgroundColor: "#FAFCFA",
  },

  "& .time-heading": {
    position: "sticky",
    left: 0,
    zIndex: 3,

    "& svg": {
      width: "20px",
      height: "20px",
      color: "#788883",
    },
  },

  "& .day-heading": {
    flexDirection: "column",
    gap: "5px",
    padding: "10px 6px",
    borderLeft: "1px solid #E5EBE7",
    whiteSpace: "nowrap",

    "& strong": {
      fontSize: "inherit",
      fontWeight: 700,
    },

    "& span": {
      color: "#7B8C85",
      fontWeight: 500,
    },
  },

  "& .time-axis": {
    position: "sticky",
    left: 0,
    zIndex: 2,
    height: "calc(var(--timeline-hours, 24) * var(--hour-height))",
    backgroundColor: "#FAFCFA",

    "& > span": {
      position: "absolute",
      right: "10px",
      transform: "translateY(-50%)",
      color: "#798780",
      fontVariantNumeric: "tabular-nums",
      whiteSpace: "nowrap",

      "&:first-of-type": {
        transform: "translateY(8px)",
      },

      "&:last-of-type": {
        transform: "translateY(-100%)",
      },
    },
  },

  "& .day-column": {
    minHeight: "calc(var(--timeline-hours) * var(--hour-height))",
    borderRight: "1px solid #E4EAEE",
    backgroundColor: "var(--color-white)",
  },

  "& .day-timeline": {
    position: "relative",
    minHeight: "calc(var(--timeline-hours) * var(--hour-height))",
    backgroundImage:
      "linear-gradient(to bottom, var(--color-surface-gray) 1px, transparent 1px)",
    backgroundSize: "100% var(--hour-height)",
  },

  "& .other-places": {
    padding: "var(--space-3)",

    "& > p": {
      margin: "0 0 10px",
      color: "#697774",
    },

    "& article": {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      marginTop: "var(--space-2)",
      padding: "var(--space-3)",
      borderRadius: "var(--radius-md)",
      backgroundColor: "var(--color-surface-mint)",
      overflowWrap: "anywhere",
    },

    "& span": {
      color: "#697774",
    },
  },

  "& .day-list": {
    display: "grid",
    gap: "var(--space-5)",
  },

  "& .list-day": {
    overflow: "hidden",
    border: "1px solid #DFE7E2",
    borderRadius: "var(--radius-lg)",
    backgroundColor: "var(--color-white)",

    "& > header": {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      padding: "18px var(--space-5)",
      borderBottom: "1px solid #E8EDE7",
      backgroundColor: "var(--color-surface-mint)",

      "& > span": {
        color: "#347F68",
        fontWeight: 800,
        whiteSpace: "nowrap",
      },

      "& h2": {
        margin: 0,
        fontSize: "inherit",
        fontWeight: 700,
      },
    },

    "& ol": {
      margin: 0,
      padding: "0 var(--space-5)",
      listStyle: "none",
    },

    "& li": {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      padding: "18px 0",

      "& + li": {
        borderTop: "1px solid #EDF0EB",
      },

      "& > strong": {
        flex: "1 1 0",
        minWidth: 0,
        lineHeight: 1.5,
        overflowWrap: "anywhere",
      },
    },
  },

  "& .place-order": {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    color: "#347F68",
    backgroundColor: "var(--color-surface-mint)",
    fontWeight: 700,
  },

  "& .list-time": {
    flexShrink: 0,
    color: "#697774",
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },

  "& .no-places": {
    margin: 0,
    padding: "var(--space-6) var(--space-5)",
    color: "#697774",
  },

  "& .empty-state": {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-3)",
    minHeight: "360px",
    textAlign: "center",

    "& > svg": {
      width: "44px",
      height: "44px",
      color: "#527F79",
    },

    "& h2": {
      margin: 0,
      fontSize: "22px",
    },

    "& p": {
      margin: 0,
      color: "#697774",
      lineHeight: 1.6,
    },
  },

  "@media (min-width: 768px) and (max-width: 1199px)": {
    "--page-font-size": "15px",
    "--title-size": "26px",
    "--time-width": "60px",
    "--visible-days": 3,

    "& .page-content": {
      padding: "var(--space-6)",
    },

    "& .page-heading": {
      display: "grid",
      gridTemplateColumns: "minmax(0, 1fr) auto",
      alignItems: "center",
      columnGap: "var(--space-5)",
      rowGap: "var(--space-4)",

      "& > div:first-of-type": {
        display: "contents",
      },

      "& h1": {
        gridColumn: "1 / -1",
        gridRow: 1,
      },

      "& p": {
        gridColumn: 1,
        gridRow: 2,
        minWidth: 0,
        margin: 0,
      },
    },

    "& .heading-actions": {
      gridColumn: 2,
      gridRow: 2,
      alignSelf: "center",
      marginLeft: 0,
      gap: "var(--space-2)",

      "& button": {
        padding: "10px var(--space-3)",
      },

      "& .share-button": {
        padding: 0,
        width: "44px",
        height: "44px",
      },
    },

    "& .summary-grid": {
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
      gap: "var(--space-3)",
    },

    "& .summary-card": {
      padding: "var(--space-4)",

      "& strong": {
        fontSize: "20px",
      },
    },
  },

  "@media (max-width: 767px)": {
    "--page-font-size": "14px",
    "--title-size": "24px",
    "--hour-height": "64px",
    "--time-width": "52px",
    "--visible-days": 2,

    flexDirection: "column",

    "& .mobile-schedule-notice": {
      display: "grid",
      gridTemplateColumns: "minmax(0, 1fr) auto",
      alignItems: "center",
      gap: "10px",
      marginBottom: "var(--space-3)",
      padding: "10px var(--space-3)",
      border: "1px solid #D7E4D9",
      borderRadius: "var(--radius-lg)",
      backgroundColor: "var(--color-surface-mint)",
    },

    "& .mobile-notice-text": {
      minWidth: 0,
    },

    "& .mobile-notice-period": {
      display: "block",
      fontSize: "var(--font-size-subtitle)",
      fontWeight: 700,
      lineHeight: 1.4,
      color: "var(--color-primary-strong)",
    },

    "& .mobile-notice-dates": {
      margin: 0,
      fontSize: "var(--font-size-caption)",
      lineHeight: 1.5,
      color: "#000",
      whiteSpace: "nowrap",
      fontVariantNumeric: "tabular-nums",
    },

    "& .mobile-schedule-controls": {
      display: "flex",
      gap: "var(--space-1)",

      "& button": {
        display: "grid",
        placeItems: "center",
        width: "40px",
        height: "40px",
        padding: 0,
        border: "1px solid #DCE7DF",
        borderRadius: "var(--radius-full)",
        backgroundColor: "var(--color-white)",
        color: "var(--color-primary-strong)",
        transition: "background-color 180ms ease",

        "&:hover:not(:disabled)": {
          backgroundColor: "#E5F1E8",
        },

        "&:disabled": {
          color: "#ADBDB5",
          backgroundColor: "var(--color-surface-mint)",
          borderColor: "#DFE7E4",
          cursor: "not-allowed",
        },

        "& svg": {
          width: "20px",
          height: "20px",
        },
      },
    },

    "& .schedule-table": {
      boxSizing: "border-box",
      width: "var(--schedule-table-width, 100%)",
      minWidth: "100%",
      paddingRight: 0,
    },

    "& .day-heading": {
      minHeight: "64px",
      gap: "var(--space-1)",
      padding: "10px var(--space-1)",
      whiteSpace: "nowrap",
    },

    "& .page-sidebar": {
      display: "none",
    },

    "& .page-mobile-header": {
      display: "block",
      flex: "0 0 var(--mobile-header-height)",
      height: "var(--mobile-header-height)",
      position: "relative",
      zIndex: 10,
    },

    "& .page-mobile-nav": {
      display: "block",
      flexShrink: 0,
    },

    "& .page-content": {
      flex: "1 1 0",
      minHeight: 0,
      padding:
        "var(--space-2) var(--space-4) calc(100px + env(safe-area-inset-bottom))",
      scrollPaddingTop: "20px",
    },

    "& .trip-days-breadcrumb": {
      display: "none",
    },

    "& .page-heading": {
      alignItems: "stretch",
      flexDirection: "column",
      gap: "11px",
      marginBottom: "25px",

      "& p": {
        marginTop: "6px",
      },
    },

    "& .heading-actions": {
      display: "grid",
      gridTemplateColumns: "42px repeat(2, minmax(0, 1fr))",
      width: "100%",
      gap: 7,

      "& button": {
        minWidth: 0,
        minHeight: "40px",
        gap: "5px",
        padding: "var(--space-2)",
        fontSize: "var(--font-size-body)",

        "& svg": {
          width: "16px",
          height: "16px",
        },
      },
    },

    "& .summary-grid": {
      display: "none",
    },

    "& .summary-icon": {
      width: "32px",
      height: "32px",

      "& svg": {
        width: "19px",
        height: "19px",
      },
    },

    "& .schedule-controls": {
      display: "none",
      height: "64px",

      "& .schedule-next": {
        right: "-10px",
      },
    },

    "& .time-axis > span": {
      right: "6px",
    },

    "& .list-day": {
      "& > header": {
        padding: "var(--space-4)",
      },

      "& ol": {
        padding: "0 14px",
      },

      "& li": {
        gap: "var(--space-2)",
        padding: "var(--space-4) 0",
      },
    },
  },

  "@media (max-width: 400px)": {
    "--visible-days": 1,
  },

  "@media (prefers-reduced-motion: reduce)": {
    "& .heading-actions button, & .schedule-controls button, & .mobile-schedule-controls button":
      {
        transition: "none",
      },
  },
});
