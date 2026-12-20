import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { menuAnimation } from "../../styles/animation";
const budgetBarX = keyframes({
  from: { transform: "scaleX(0)" },
  to: { transform: "scaleX(1)" },
});
const budgetBarY = keyframes({
  from: { transform: "scaleY(0)" },
  to: { transform: "scaleY(1)" },
});

export const TravelBudgetStatsPageStyle = styled.div({
  display: "flex",
  height: "100dvh",
  minHeight: "100dvh",
  overflow: "hidden",
  minWidth: 0,
  background: "#fafaf8",
  color: "#0c1d4d",
  "& button:focus-visible, & input:focus-visible": {
    outline: "2px solid var(--color-primary)",
    outlineOffset: 2,
  },
  "& .stats-sidebar": {
    position: "sticky",
    top: 0,
    alignSelf: "flex-start",
    flexShrink: 0,
    height: "100dvh",
    zIndex: 3,
  },
  "& .stats-scroll": {
    flex: "1 1 0",
    minWidth: 0,
    minHeight: 0,
    overflowY: "auto",
  },
  "& .stats-main": {
    width: "100%",
    maxWidth: 1420,
    marginInline: "auto",
    minWidth: 0,
    padding: "28px 28px 42px",
  },
  "& .stats-mobile-header, & .stats-mobile-nav": {
    display: "none",
  },
  "& .stats-topline": {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "var(--space-4)",
    minHeight: 38,
  },
  "& .stats-topline h1": {
    fontSize: 23,
    fontWeight: 800,
  },
  "& .back-arrow": {
    position: "absolute",
    left: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 6,
    color: "#122a62",
  },
  "& .trip-banner, & .stats-card": {
    background: "var(--color-white)",
    border: "1px solid #edf0f5",
    borderRadius: "var(--radius-lg)",
    boxShadow: "0 2px 17px #15385208",
  },
  "& .trip-banner": {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "var(--space-4)",
    marginBottom: 14,
    minWidth: 0,
  },
  "& .trip-cover": {
    width: 80,
    height: 75,
    flexShrink: 0,
    objectFit: "cover",
    borderRadius: "var(--radius-md)",
    background: "var(--color-surface-gray)",
  },
  "& .trip-cover-placeholder": {
    display: "grid",
    placeItems: "center",
    color: "#8295a5",
  },
  "& .trip-details": {
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-2)",
    minWidth: 0,
    flex: 1,
  },
  "& .trip-details strong": {
    fontSize: 23,
    fontWeight: 800,
    lineHeight: 1.15,
    overflowWrap: "anywhere",
  },
  "& .trip-details span": {
    fontSize: "var(--font-size-body)",
    color: "#8092b9",
  },
  "& .back-budget": {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    background: "#007b76",
    color: "var(--color-white)",
    padding: "var(--space-3) 22px",
    borderRadius: "var(--radius-md)",
    fontSize: "var(--font-size-body)",
    fontWeight: 750,
    whiteSpace: "nowrap",
  },
  "& .back-budget:hover": {
    background: "var(--color-primary)",
  },
  "& .stats-layout": {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
    gap: 13,
    alignItems: "stretch",
  },
  "& .stats-left, & .stats-right": {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    gap: "var(--space-3)",
  },
  "& .stats-card": {
    minWidth: 0,
    padding: 19,
  },
  "& .stats-card h2": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-2)",
    marginBottom: 18,
    color: "#0a2856",
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 800,
  },
  "& .stats-card h2 svg, & .teal-icon": {
    color: "#008378",
    flexShrink: 0,
  },
  "& .total-card": {
    minHeight: 188,
  },
  "& .total-card h2": {
    color: "#008378",
  },
  "& .total-card > strong": {
    display: "block",
    marginTop: "var(--space-5)",
    fontSize: "clamp(30px, 4vw, 54px)",
    letterSpacing: "-.045em",
    fontWeight: 850,
    lineHeight: 1.1,
  },
  "& .total-card > p": {
    marginTop: 7,
    color: "#7890b3",
    fontSize: "var(--font-size-body)",
  },
  "& .card-heading": {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "var(--space-2)",
    marginBottom: 14,
    flexWrap: "wrap",
  },
  "& .funds-numbers": {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 15,
    marginBottom: "var(--space-3)",
  },
  "& .funds-numbers > div": {
    display: "flex",
    flexWrap: "wrap",
    columnGap: 5,
    alignItems: "baseline",
    flexDirection: "row",
  },
  "& .funds-numbers > div:first-child": {
    borderRight: "1px solid #dce4ee",
  },
  "& .funds-numbers span": {
    width: "100%",
    color: "#8799b9",
    fontSize: "var(--font-size-caption)",
    marginBottom: 2,
  },
  "& .funds-numbers strong": {
    fontWeight: 800,
    fontSize: 24,
    whiteSpace: "nowrap",
    overflowWrap: "anywhere",
  },
  "& .funds-numbers .remaining": {
    color: "#008f80",
  },
  "& .funds-numbers .over": {
    color: "#db5966",
  },
  "& .funds-numbers small": {
    color: "#8699ba",
    fontSize: "var(--font-size-caption)",
  },
  "& .progress-track": {
    height: 12,
    background: "var(--color-surface-gray)",
    borderRadius: "var(--radius-full)",
    overflow: "hidden",
  },
  "& .progress-track > div": {
    height: "100%",
    background: "linear-gradient(90deg,#17b69b,#00a68f)",
    borderRadius: "var(--radius-full)",
    transition: "width .3s ease",
    transformOrigin: "left",
    animation: `${budgetBarX} 850ms cubic-bezier(0.22, 1, 0.36, 1) both`,
  },
  "& .funds-label": {
    display: "flex",
    justifyContent: "space-between",
    color: "#8095b6",
    fontSize: "var(--font-size-caption)",
    marginTop: 7,
  },
  "& .members-card": {
    paddingBottom: "var(--space-4)",
    flex: 1,
  },
  "& .categories-card": {
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },
  "& .member-line": {
    display: "grid",
    gridTemplateColumns: "27px 70px minmax(40px,1fr) 92px 44px",
    gap: "var(--space-2)",
    alignItems: "center",
    marginBlock: 10,
    fontSize: "var(--font-size-caption)",
  },
  "& .member-line img": {
    width: 25,
    height: 25,
    borderRadius: "50%",
    objectFit: "cover",
  },
  "& .member-line span": {
    whiteSpace: "nowrap",
  },
  "& .member-line strong": {
    fontSize: "var(--font-size-caption)",
    textAlign: "right",
    whiteSpace: "nowrap",
  },
  "& .member-line small": {
    color: "#91a1bd",
    textAlign: "right",
    fontSize: "var(--font-size-caption)",
  },
  "& .mini-track": {
    height: 11,
    borderRadius: "var(--radius-lg)",
    background: "var(--color-surface-gray)",
    overflow: "hidden",
  },
  "& .mini-track > div": {
    height: "100%",
    borderRadius: "var(--radius-lg)",
    transformOrigin: "left",
    animation: `${budgetBarX} 850ms cubic-bezier(0.22, 1, 0.36, 1) both`,
  },
  "& .settlement-note": {
    borderTop: "1px solid #edf1f4",
    marginTop: 15,
    paddingTop: "var(--space-3)",
    fontSize: "var(--font-size-caption)",
  },
  "& .settlement-note > strong": {
    display: "block",
    marginBottom: 9,
    color: "var(--color-primary-accent)",
  },
  "& .settlement-note > div": {
    display: "flex",
    justifyContent: "space-between",
    gap: "var(--space-2)",
    paddingBlock: "var(--space-1)",
  },
  "& .settlement-note .receive": {
    color: "#008b7d",
    fontWeight: 750,
  },
  "& .settlement-note .pay": {
    color: "#d56871",
    fontWeight: 750,
  },
  "& .settlement-note small": {
    display: "block",
    marginTop: "var(--space-2)",
    color: "#8b9db5",
    fontSize: "var(--font-size-caption)",
  },
  "& .member-0": {
    background: "#4e9dfc",
  },
  "& .member-1": {
    background: "#a996ee",
  },
  "& .member-2": {
    background: "#f89abb",
  },
  "& .mode-switch": {
    position: "relative",
    isolation: "isolate",
    display: "flex",
    borderRadius: "var(--radius-md)",
    background: "var(--color-surface-gray)",
    padding: 3,
    gap: 2,
  },
  "& .mode-indicator": {
    ...menuAnimation.indicator,
    position: "absolute",
    top: 3,
    bottom: 3,
    left: 3,
    width: "calc((100% - 8px) / 2)",
    borderRadius: "var(--radius-md)",
    background: "#00827c",
    pointerEvents: "none",
    zIndex: 0,
    transform: "translateX(0)",
  },
  '& .mode-switch[data-mode="ratio"] .mode-indicator': {
    transform: "translateX(calc(100% + 2px))",
  },
  "& .mode-switch button": {
    ...menuAnimation.button,
    position: "relative",
    zIndex: 1,
    flex: "1 1 0",
    whiteSpace: "nowrap",
    padding: "6px var(--space-3)",
    fontSize: "var(--font-size-caption)",
    color: "#8091b2",
    fontWeight: 750,
    borderRadius: "var(--radius-md)",
  },
  '& .mode-switch button[aria-pressed="true"]': {
    color: "var(--color-white)",
  },
  "& .category-inside": {
    display: "flex",
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 17,
    minWidth: 0,
  },
  "& .donut": {
    width: "min(75%, 225px)",
    flexShrink: 0,
    aspectRatio: "1",
    borderRadius: "50%",
    display: "grid",
    placeItems: "center",
    position: "relative",
  },
  "& .donut-hole": {
    width: "54%",
    height: "54%",
    borderRadius: "50%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    background: "var(--color-white)",
    padding: "var(--space-1)",
    position: "relative",
  },
  "& .donut-hole span, & .donut-hole small": {
    color: "#8194b7",
    fontSize: "var(--font-size-caption)",
  },
  "& .donut-hole strong": {
    marginBlock: 3,
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 850,
    whiteSpace: "nowrap",
  },
  "& .category-legend": {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 11,
    minWidth: 0,
  },
  "& .legend-line": {
    display: "grid",
    // gridTemplateColumns: "9px minmax(48px,1fr) auto 48px",
    gridTemplateColumns: "9px minmax(48px,1fr) auto auto",
    gap: 9,
    alignItems: "center",
    fontSize: "var(--font-size-caption)",
  },
  "& .legend-line i": {
    width: 9,
    height: 9,
    borderRadius: "var(--radius-full)",
  },
  "& .legend-line span": {
    whiteSpace: "nowrap",
  },
  "& .legend-line strong": {
    whiteSpace: "nowrap",
    fontSize: "var(--font-size-caption)",
    textAlign: "right",
  },
  "& .legend-line small": {
    color: "#8ca2c0",
    textAlign: "right",
    fontSize: "var(--font-size-caption)",
  },
  "& .no-data": {
    color: "#98a7bc",
    fontSize: "var(--font-size-caption)",
  },
  "& .daily-card": {
    minHeight: 244,
    width: "100%",
    marginTop: 13,
  },
  "& .daily-chart": {
    display: "flex",
    justifyContent: "flex-start",
    width: "100%",
    minHeight: 200,
    overflowX: "auto",
  },
  "& .day-column": {
    minWidth: 80,
    paddingInline: "var(--space-2)",
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: "var(--space-1)",
    borderRight: "1px solid #e7edf2",
  },
  "& .day-column:last-child": {
    borderRight: "none",
  },
  "& .day-heading": {
    fontSize: "var(--font-size-caption)",
    fontWeight: 700,
  },
  "& .day-date": {
    fontSize: "var(--font-size-caption)",
    color: "#93a3bf",
  },
  "& .bar-space": {
    width: "100%",
    maxWidth: 130,
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    height: 100,
    paddingInline: "var(--space-1)",
  },
  "& .daily-bar": {
    width: "100%",
    minHeight: 0,
    background: "linear-gradient(180deg,#50ceae,#45bea6)",
    borderRadius: "var(--radius-md) var(--radius-md) var(--radius-sm) var(--radius-sm)",
    transformOrigin: "bottom",
    animation: `${budgetBarY} 850ms cubic-bezier(0.22, 1, 0.36, 1) both`,
  },
  "& .day-column strong": {
    fontSize: "var(--font-size-body)",
    whiteSpace: "nowrap",
  },
  "& .day-column small": {
    color: "#8da1c4",
    fontSize: "var(--font-size-caption)",
  },
  "& .highlights": {
    display: "grid",
    gridTemplateColumns: "repeat(3,minmax(0,1fr))",
    marginTop: "var(--space-3)",
    padding: "14px var(--space-2)",
  },
  "& .highlights > div": {
    minWidth: 0,
    padding: "var(--space-2) var(--space-5)",
    borderRight: "1px solid #dee6ee",
  },
  "& .highlights > div:last-child": { borderRight: "none" },
  "& .highlights h3": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-2)",
    fontSize: "var(--font-size-body)",
    fontWeight: 700,
    marginBottom: 13,
  },
  "& .highlights h3 svg": { flexShrink: 0, color: "#00897e" },
  "& .highlights ul": { display: "flex", flexDirection: "column", gap: "var(--space-2)" },
  "& .highlights li": {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "baseline",
    gap: "3px var(--space-2)",
    position: "relative",
    fontSize: "var(--font-size-caption)",
  },
  "& .highlights li > span": { color: "var(--color-text-muted)", flexShrink: 0 },
  "& .highlights strong": {
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 800,
    overflowWrap: "anywhere",
  },
  "& .stats-data-note": {
    color: "#8b9ab2",
    fontSize: "var(--font-size-caption)",
    lineHeight: 1.6,
    padding: "10px var(--space-1)",
  },
  "& .stats-summary-row": {
    display: "grid",
    gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
    gap: 13,
    alignItems: "stretch",
    marginBottom: 13,
  },
  "& .donut-chart": {
    width: "100%",
    height: "100%",
    position: "absolute",
    inset: 0,
    ".donut-reveal": {
      animation: "donutFill 1.4s cubic-bezier(0.22, 1, 0.36, 1) both",
    },

    "@keyframes donutFill": {
      from: {
        strokeDasharray: "0 100",
      },
      to: {
        strokeDasharray: "100 100",
      },
    },

    "@media (prefers-reduced-motion: reduce)": {
      ".donut-reveal": {
        animation: "none",
      },
    },
  },
  "@media (max-width: 1199px)": {
    "& .stats-main": {
      padding: "18px var(--space-4) 34px",
    },
    "& .trip-details strong": {
      fontSize: "var(--font-size-subtitle)",
    },
    "& .stats-card": {
      padding: 14,
    },
    "& .category-inside": {
      gap: "var(--space-2)",
    },
    "& .legend-line": {
      gridTemplateColumns: "7px minmax(38px,1fr) auto",
      gap: "var(--space-1)",
    },
    "& .legend-line small": {
      display: "none",
    },
    "& .donut-hole strong": {
      fontSize: "var(--font-size-caption)",
    },
    "& .funds-numbers strong": {
      fontSize: "var(--font-size-subtitle)",
    },
    "& .member-line": {
      gridTemplateColumns: "24px 70px minmax(25px, 1fr) 70px",
      gap: "var(--space-1)",
    },
    "& .member-line small": {
      display: "none",
    },
    "& .highlights strong": {
      fontSize: "var(--font-size-body)",
    },
  },
  "@media (max-width: 767px)": {
    flexDirection: "column",
    minWidth: 320,
    background: "#fafaf8",
    "& .stats-sidebar": {
      display: "none",
    },
    "& .stats-mobile-header": {
      display: "block",
      flexShrink: 0,
      position: "sticky",
      top: 0,
      zIndex: 5,
      background: "#fafaf8",
    },
    "& .stats-mobile-nav": {
      display: "block",
      flexShrink: 0,
    },
    "& .stats-main": {
      padding: "calc(90px + env(safe-area-inset-top, 0px)) 14px 125px",
      scrollMarginTop: 90,
    },
    "& .stats-topline": {
      minHeight: 32,
      marginBottom: 9,
    },
    "& .stats-topline h1": {
      fontSize: "var(--font-size-subtitle)",
    },
    "& .trip-banner": {
      display: "grid",
      gridTemplateColumns: "85px minmax(0,1fr)",
      gap: "var(--space-3) 13px",
      padding: 11,
      marginBottom: "var(--space-3)",
      borderRadius: "var(--radius-lg)",
    },
    "& .trip-cover": {
      width: 85,
      height: 77,
    },
    "& .trip-details strong": {
      fontSize: "var(--font-size-subtitle)",
    },
    "& .trip-details span": {
      fontSize: "var(--font-size-caption)",
      whiteSpace: "normal",
      lineHeight: 1.4,
    },
    "& .back-budget": {
      gridColumn: "1 / -1",
      width: "100%",
      minHeight: 43,
      fontSize: "var(--font-size-caption)",
      padding: "9px var(--space-3)",
    },
    "& .stats-layout": {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
    },
    "& .stats-left, & .stats-right": {
      display: "contents",
    },
    "& .total-card": {
      order: 0,
      minHeight: 0,
    },
    "& .categories-card": {
      order: 2,
    },
    "& .funds-card": {
      order: 1,
    },
    "& .members-card": {
      order: 4,
    },
    "& .daily-card": {
      marginTop: "var(--space-3)",
    },
    "& .stats-card": {
      width: "100%",
      borderRadius: "var(--radius-md)",
      padding: 13,
    },
    "& .stats-card h2": {
      fontSize: "var(--font-size-body)",
      marginBottom: "var(--space-3)",
    },
    "& .total-card > strong": {
      marginTop: 3,
      fontSize: 30,
    },
    "& .total-card > p": {
      fontSize: "var(--font-size-caption)",
    },
    "& .category-inside": {
      gap: 10,
    },
    "& .donut": {
      width: "min(70%, 200px)",
    },
    "& .donut-hole strong": {
      fontSize: "var(--font-size-caption)",
    },
    "& .donut-hole span, & .donut-hole small": {
      fontSize: 9,
    },
    "& .legend-line": {
      gridTemplateColumns: "7px minmax(36px,1fr) auto 36px",
      gap: 5,
      fontSize: 10,
    },
    "& .legend-line strong, & .legend-line small": {
      fontSize: 10,
    },
    "& .card-heading": {
      marginBottom: 11,
    },
    "& .funds-numbers strong": {
      fontSize: "var(--font-size-subtitle)",
    },
    "& .funds-numbers small": {
      fontSize: 10,
    },
    "& .member-line": {
      gridTemplateColumns: "25px 70px minmax(12px, 1fr) 75px 35px",
      gap: "var(--space-1)",
      fontSize: 10,
    },
    "& .member-line strong": {
      fontSize: 10,
    },
    "& .member-line small": {
      fontSize: 9,
    },
    "& .day-column": {
      minWidth: 68,
    },
    "& .day-column strong": {
      fontSize: "var(--font-size-caption)",
    },
    "& .highlights": {
      display: "flex",
      flexDirection: "column",
      gap: 0,
      padding: 3,
      marginTop: 11,
    },
    "& .highlights > div": {
      padding: "11px var(--space-3)",
      borderRight: 0,
      borderBottom: "1px solid #e8eef2",
    },
    "& .highlights > div:last-child": {
      borderBottom: 0,
    },
    "& .highlights strong": {
      fontSize: "var(--font-size-body)",
    },
    "& .stats-summary-row": {
      gridTemplateColumns: "minmax(0,1fr)",
      gap: "var(--space-3)",
    },
  },
});
