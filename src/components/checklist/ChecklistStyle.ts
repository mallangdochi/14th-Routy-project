import styled from "@emotion/styled";
import { menuAnimation } from "../../styles/animation";

export const ChecklistStyle = styled.section({
  "--body-size": "16px",
  "--title-size": "24px",
  position: "relative",
  width: "100%",
  minWidth: 0,
  padding: "var(--space-5)",
  color: "#142047",
  backgroundColor: "var(--color-white)",
  border: "1px solid #EBEEF2",
  borderRadius: "var(--radius-xl)",
  fontSize: "var(--body-size)",

  "& button:disabled": {
    opacity: 0.5,
  },

  "& button:focus-visible, & input:focus-visible, & textarea:focus-visible, & select:focus-visible":
    {
      outline: "3px solid #527F79",
      outlineOffset: 3,
    },

  "& svg": {
    width: 20,
    height: 20,
    flexShrink: 0,
  },

  "& .checklist-header": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--space-3)",
    marginBottom: 18,
  },

  "& h2": {
    fontSize: "var(--title-size)",
    fontWeight: 800,
    lineHeight: 1.4,
    wordBreak: "keep-all",
  },

  "& .checklist-actions": {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-2)",
    flexShrink: 0,
  },
  "& .mode-button": {
    ...menuAnimation.button,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: "var(--space-2) 18px",
    border: "1px solid var(--color-primary)",
    borderRadius: "var(--radius-md)",
    color: "var(--color-primary-strong)",
    backgroundColor: "var(--color-white)",
    fontWeight: 600,
    whiteSpace: "nowrap",
    "@media (hover: hover) and (pointer: fine)": {
      "&:hover": { backgroundColor: "var(--color-surface-mint)" },
    },
  },
  "& .edit-hint": {
    color: "#7380A0",
    fontSize: "var(--body-size)",
    fontWeight: 400,
    textAlign: "left",
  },
  "& .delete-item": {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    minHeight: 36,
    padding: "var(--space-2)",
    flexShrink: 0,
    borderRadius: "var(--radius-md)",
    color: "#EB654B",
    backgroundColor: "transparent",
    "@media (hover: hover) and (pointer: fine)": {
      "&:hover": { color: "#D9523A", backgroundColor: "#FFF1ED" },
    },
  },
  "& .toast-mobile-copy": { display: "none" },
  "& .delete-toast": {
    position: "fixed",
    bottom: 24,
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 1400,
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    maxWidth: "calc(100vw - 32px)",
    padding: "var(--space-3) var(--space-4)",
    borderRadius: "var(--radius-lg)",
    color: "var(--color-primary-strong)",
    backgroundColor: "var(--color-white)",
    boxShadow: "0 8px 24px #0D3E4126",
    "& > span": { minWidth: 0, overflowWrap: "anywhere" },
    "& button": {
      flexShrink: 0,
      color: "var(--color-primary-strong)",

      fontWeight: 600,
      whiteSpace: "nowrap",
    },
    "& .toast-close": { display: "inline-flex", padding: "var(--space-1)" },
  },

  "& .primary-button": {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-2)",
    padding: "var(--space-2) 18px",
    border: "1px solid var(--color-primary)",
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-primary-strong)",
    color: "var(--color-white)",
    fontWeight: 600,
    whiteSpace: "nowrap",
    flexShrink: 0,

    "@media (hover: hover) and (pointer: fine)": {
      "&:hover": { backgroundColor: "var(--color-primary)" },
    },
  },

  "& .checklist-layout": {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) minmax(240px, 0.42fr)",
    gap: "var(--space-4)",
    alignItems: "start",
  },

  "& .checklist-main": { minWidth: 0 },
  "& .category-tabs": {
    position: "relative",
    isolation: "isolate",
    display: "flex",
    gap: "var(--space-2)",
    marginBottom: "var(--space-4)",
    "& button": {
      ...menuAnimation.button,
      position: "relative",
      zIndex: 1,
      backgroundColor: "transparent",
      flex: "1 1 0",
      minWidth: 0,
      minHeight: 44,
      padding: "10px var(--space-3)",
      border: "1px solid #E2E6E9",
      borderRadius: "var(--radius-full)",
      whiteSpace: "nowrap",
      color: "var(--color-text-secondary)",
      "&[aria-selected=true]": {
        color: "var(--color-white)",
        borderColor: "transparent",
        fontWeight: 600,
      },
    },
  },
  "& .category-indicator": {
    ...menuAnimation.indicator,
    position: "absolute",
    zIndex: 0,
    top: 0,
    bottom: 0,
    left: 0,
    borderRadius: "var(--radius-full)",
    backgroundColor: "var(--color-primary-strong)",
    pointerEvents: "none",
  },
  "& .group-card[data-active=false]": { display: "none" },

  "& .group-card, & .summary-card": {
    minWidth: 0,
    border: "1px solid #E8EDF2",
    borderRadius: "var(--radius-lg)",
    padding: "var(--space-4)",
    backgroundColor: "var(--color-white)",
  },

  "& .group-heading": {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "var(--space-2)",
    padding: 0,
    textAlign: "left",
  },

  "& .group-name": {
    display: "flex",
    gap: "var(--space-2)",
    alignItems: "center",
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 750,

    "& svg": {
      display: "none",
      color: "#08746E",
    },
  },

  "& .group-count": {
    marginLeft: "auto",
    color: "#667398",
    whiteSpace: "nowrap",
  },

  "& .group-chevron": {
    display: "none",
    transition: "transform 180ms ease",

    "&.is-open": {
      transform: "rotate(180deg)",
    },
  },

  "& progress": {
    display: "block",
    appearance: "none",
    border: 0,
    borderRadius: "var(--radius-full)",
    overflow: "hidden",
    height: 10,
    width: "100%",
    backgroundColor: "var(--color-surface-gray)",

    "&::-webkit-progress-bar": {
      backgroundColor: "var(--color-surface-gray)",
      borderRadius: "var(--radius-full)",
    },

    "&::-webkit-progress-value": {
      background: "linear-gradient(90deg, #009F9C, #00C5AC)",
      borderRadius: "var(--radius-full)",
    },

    "&::-moz-progress-bar": {
      background: "#00B7A4",
      borderRadius: "var(--radius-full)",
    },
  },

  "& .group-progress": {
    margin: "10px 0 var(--space-3)",
  },

  "& .group-body": {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    minWidth: 0,

    "&.is-collapsed": {
      display: "none",
    },
  },

  "& .item-list": {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 7,
    minWidth: 0,
    padding: 0,
  },

  "& .item-row": {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "var(--space-2)",
    border: "1px solid #EDF0F5",
    borderRadius: "var(--radius-md)",
    minWidth: 0,
  },

  "& .item-label": {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: "var(--space-3)",
    flex: "1 1 0",
    minWidth: 0,
    cursor: "pointer",

    "& input": {
      position: "absolute",
      width: 1,
      height: 1,
      opacity: 0,
    },

    "& input:checked + .check-mark": {
      backgroundColor: "#00B6A6",
      borderColor: "#00B6A6",

      "& svg": {
        opacity: 1,
      },
    },

    "& input:focus-visible + .check-mark": {
      outline: "3px solid #527F79",
      outlineOffset: 3,
    },
  },

  "& .check-mark": {
    width: 25,
    height: 25,
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    border: "2px solid #CDD2D9",
    borderRadius: "50%",
    backgroundColor: "var(--color-white)",

    "& svg": {
      width: 18,
      height: 18,
      color: "var(--color-white)",
      opacity: 0,
    },
  },

  "& .item-copy": {
    display: "flex",
    flexDirection: "column",
    flex: "1 1 0",
    minWidth: 0,
  },

  "& .item-title": {
    display: "block",
    fontWeight: 650,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },

  "& .item-description": {
    display: "block",
    color: "#7380A0",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },

  "& .add-item": {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    minHeight: 40,
    padding: 6,
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-surface-mint)",
    color: "var(--color-primary-accent)",
    fontWeight: 600,

    "@media (hover: hover) and (pointer: fine)": {
      "&:hover": { backgroundColor: "#DAF1EA" },
    },
  },

  "& .empty-text": {
    padding: "var(--space-5) 0",
    textAlign: "center",
    color: "#7380A0",
  },

  "& .summary-card h3": {
    fontSize: "var(--font-size-subtitle)",
    fontWeight: 750,
    marginBottom: "var(--space-3)",
  },

  "& .summary-numbers": {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: "var(--space-2)",
    marginBottom: "var(--space-2)",

    "& strong": {
      fontSize: 32,
      fontWeight: 800,
      lineHeight: 1.3,
    },
  },

  "& .summary-tip": {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "var(--space-4)",
    marginTop: "var(--space-6)",
    padding: "var(--space-6) var(--space-5)",
    border: "1px solid var(--color-primary)",
    borderRadius: "var(--radius-xl)",
    backgroundColor: "var(--color-surface-mint)",
    color: "var(--color-primary-accent)",
    textAlign: "left",
    wordBreak: "keep-all",
    overflowWrap: "break-word",

    "& > svg": {
      width: 36,
      height: 36,
      flexShrink: 0,
    },

    "& > div": {
      width: "100%",
      minWidth: 0,
    },

    "& strong": {
      display: "block",
      fontSize: "var(--font-size-subtitle)",
      fontWeight: 750,
    },

    "& p": {
      display: "flex",
      flexDirection: "column",
      gap: 2,
      marginTop: 10,
      color: "#7380A0",
      fontSize: "var(--body-size)",
      lineHeight: 1.7,
    },

    "& p > span": {
      display: "block",
    },
  },

  "@media (min-width: 768px) and (max-width: 1199px)": {
    "--body-size": "15px",
    "--title-size": "22px",
    padding: "var(--space-4)",

    "& .checklist-layout": {
      gridTemplateColumns: "minmax(0, 1fr)",
      gridTemplateRows: "auto 1fr",
      gap: "var(--space-4)",
    },
    "& .checklist-main": { gridColumn: 1, gridRow: 2 },

    "& .summary-card": {
      gridColumn: "1 / -1",
      gridRow: 1,
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)",
      padding: "var(--space-3) var(--space-4)",
    },

    "& .summary-card h3": {
      margin: 0,
      fontSize: "var(--font-size-subtitle)",
      whiteSpace: "nowrap",
    },

    "& .summary-numbers": {
      display: "contents",

      "& > span:first-of-type": {
        whiteSpace: "nowrap",
      },

      "& > span:last-of-type": {
        order: 1,
      },

      "& strong": {
        fontSize: 28,
      },
    },

    "& .summary-card progress": {
      flex: "1 1 0",
      width: "auto",
    },

    "& .summary-tip": {
      display: "none",
    },
  },

  "@media (min-width: 768px)": {
    display: "flex",
    flexDirection: "column",
    paddingBottom: "var(--space-4)",
    "& .checklist-header, & .category-tabs": { flexShrink: 0 },
    "& .checklist-layout": { flex: "1 0 auto", alignItems: "stretch" },
    "& .checklist-main": { display: "flex", flexDirection: "column" },
    "& .group-card[data-active=true]": { flex: "1 0 auto" },
    "& .summary-card": { alignSelf: "start" },
    "& .group-card": {
      display: "flex",
      flexDirection: "column",
      minHeight: 290,
      boxSizing: "border-box",
    },
    "& .group-body": {
      flex: "1 1 auto",
    },
    "& .add-item": {
      marginTop: "auto",
      flexShrink: 0,
    },
  },

  "@media (max-width: 767px)": {
    "--body-size": "14px",
    "--title-size": "20px",
    padding: "var(--space-3)",
    borderRadius: "var(--radius-md)",

    "& .checklist-header": {
      gap: "var(--space-2)",
      marginBottom: "var(--space-3)",
    },

    "& h2": {
      fontSize: "clamp(17px, 4.5vw, 20px)",
    },

    "& .edit-hint": { display: "none" },
    "& .mode-button": { padding: "var(--space-2) 10px", gap: "var(--space-1)" },
    "& .delete-toast": {
      left: 16,
      right: 16,
      width: "auto",
      maxWidth: "none",
      transform: "none",
      bottom: "calc(90px + env(safe-area-inset-bottom))",
      minHeight: 56,
      display: "grid",
      gridTemplateColumns: "minmax(0, 1fr) 88px",
      gap: "var(--space-3)",
      padding: "6px var(--space-3)",
      fontSize: "var(--font-size-body)",
      "& .toast-message": { minWidth: 0, overflow: "hidden" },
      "& .toast-desktop-copy, & .toast-close": { display: "none" },
      "& .toast-mobile-copy": {
        display: "flex",
        alignItems: "center",
        gap: 6,
        minWidth: 0,
        whiteSpace: "nowrap",
      },
      "& .toast-check": {
        flexShrink: 0,
        width: 20,
        height: 20,
        padding: 3,
        boxSizing: "border-box",
        borderRadius: "50%",
        backgroundColor: "var(--color-white)",
        color: "var(--color-primary-strong)",
      },
      "& .toast-item-name": {
        minWidth: 0,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
      },
      "& .toast-result": { flexShrink: 0 },
      "& .toast-undo": {
        width: 88,
        minHeight: 44,
        borderLeft: "1px solid #FFFFFF66",
        paddingLeft: 10,
        // color: "#D9F3E9",
        color: "var(--color-primary-strong)",
        whiteSpace: "nowrap",
      },
    },
    "& .primary-button": {
      padding: "var(--space-2) var(--space-3)",
      gap: "var(--space-1)",
    },

    "& .checklist-layout": {
      display: "flex",
      flexDirection: "column",
      alignItems: "stretch",
      gap: "var(--space-3)",
    },

    "& .summary-card": {
      order: -1,
      display: "grid",
      gridTemplateColumns: "auto 1fr",
      gap: "var(--space-1) var(--space-3)",
      padding: "10px var(--space-3)",
    },

    "& .summary-card h3": {
      fontSize: "var(--font-size-body)",
      margin: 0,
    },

    "& .summary-numbers": {
      display: "contents",

      "& > span:first-of-type": {
        gridColumn: 1,
        gridRow: 2,
        whiteSpace: "nowrap",
      },

      "& > span:last-of-type": {
        gridColumn: 2,
        gridRow: 1,
        textAlign: "right",
        color: "var(--color-primary-accent)",
        fontWeight: 700,
      },

      "& strong": {
        fontSize: 22,
      },
    },

    "& .summary-card progress": {
      gridColumn: 2,
      gridRow: 2,
      alignSelf: "center",
      height: 8,
    },

    "& .summary-tip": {
      display: "none",
    },

    "& .category-tabs": { display: "none" },
    "& .checklist-main": {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
    },
    "& .group-card": {
      display: "block",
      padding: "var(--space-3)",
    },
    "& .group-card[data-active=false]": { display: "block" },

    "& .group-name": {
      fontSize: "var(--font-size-subtitle)",

      "& svg": {
        display: "block",
        width: 18,
        height: 18,
      },
    },

    "& .group-chevron": {
      display: "block",
      width: 16,
      height: 16,
    },

    "& .group-count": {
      fontSize: "var(--font-size-body)",
    },

    "& .group-progress": {
      height: 6,
      margin: "var(--space-2) 0 10px",
    },

    "& .item-list": {
      gridTemplateColumns: "minmax(0, 1fr)",
      gap: "var(--space-1)",
    },

    "& .item-row": {
      padding: "var(--space-1) 0",
      border: 0,
      borderRadius: 0,
    },

    "& .item-label": {
      gap: "var(--space-2)",
      minHeight: 36,
    },

    "& .check-mark": {
      width: 20,
      height: 20,

      "& svg": {
        width: 14,
        height: 14,
      },
    },

    "& .item-description": {
      lineHeight: 1.4,
    },
  },
});

export const ChecklistLoading = styled.div({
  width: "100%",
  minHeight: "calc(100dvh - 320px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  "& > *": {
    minHeight: 0,
    height: "auto",
  },
});
