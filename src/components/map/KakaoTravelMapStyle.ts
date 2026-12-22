import styled from "@emotion/styled";

export const MapCanvas = styled.div({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
});

export const Status = styled.div({
  position: "absolute",
  top: 16,
  left: 16,
  right: 16,
  zIndex: 10,
  padding: "var(--space-3) var(--space-4)",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary)",
  fontSize: "var(--font-size-body)",
  lineHeight: 1.5,
  boxShadow: "0 2px 12px rgba(13, 62, 65, 0.12)",
});

export const SearchArea = styled.div({
  position: "absolute",
  left: 16,
  right: 16,
  bottom: 16,
  zIndex: 10,
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-2)",
  padding: "var(--space-3)",
  border: "1px solid #E2E6E9",
  borderRadius: "var(--radius-lg)",
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary)",
  boxShadow: "0 2px 12px rgba(13, 62, 65, 0.12)",
  "@media (min-width: 768px) and (max-width: 1199px)": {
    bottom: "var(--routy-tablet-popup-clearance, 16px)",
  },
  "@media (max-width: 767px)": {
    left: 12,
    right: 12,
    bottom: 12,
  },
});

export const SearchForm = styled.form({
  display: "flex",
  alignItems: "stretch",
  gap: "var(--space-2)",
  minWidth: 0,
});

export const SearchInput = styled.input({
  flex: "1 1 0",
  minWidth: 0,
  minHeight: 44,
  boxSizing: "border-box",
  padding: "10px var(--space-3)",
  border: "1px solid #E2E6E9",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary)",
  font: "inherit",
  fontSize: "var(--font-size-body)",
  "&::placeholder": { color: "var(--color-text-muted)" },
  "&:focus-visible": {
    outline: "2px solid #527F79",
    outlineOffset: 2,
  },
});

export const SearchButton = styled.button({
  flexShrink: 0,
  minHeight: 44,
  padding: "10px var(--space-4)",
  border: 0,
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--color-primary-strong)",
  color: "var(--color-white)",
  font: "inherit",
  fontSize: "var(--font-size-body)",
  fontWeight: 700,
  cursor: "pointer",
  "&:disabled": { opacity: 0.5, cursor: "default" },
  "&:focus-visible": {
    outline: "2px solid #527F79",
    outlineOffset: 2,
  },
  "@media (hover: hover) and (pointer: fine)": {
    "&:hover:not(:disabled)": { backgroundColor: "var(--color-primary)" },
  },
});

export const Help = styled.p({
  margin: 0,
  padding: "var(--space-1) 0",
  color: "var(--color-text-secondary)",
  fontSize: "var(--font-size-body)",
  lineHeight: 1.5,
});

export const ResultList = styled.div({
  display: "flex",
  flexDirection: "column",
  maxHeight: 220,
  overflowY: "auto",
  overscrollBehavior: "contain",
});

export const ResultButton = styled.button({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: 5,
  width: "100%",
  padding: "var(--space-3) var(--space-2)",
  border: 0,
  borderBottom: "1px solid #E2E6E9",
  backgroundColor: "var(--color-white)",
  color: "var(--color-primary)",
  font: "inherit",
  fontSize: "var(--font-size-body)",
  lineHeight: 1.5,
  textAlign: "left",
  overflowWrap: "anywhere",
  cursor: "pointer",
  "&:last-child": { borderBottom: 0 },
  "& strong": { fontWeight: 700 },
  "& span": { color: "var(--color-text-secondary)" },
  "&:focus-visible": {
    outline: "2px solid #527F79",
    outlineOffset: -2,
  },
  "@media (hover: hover) and (pointer: fine)": {
    "&:hover": { backgroundColor: "var(--color-surface-mint)" },
  },
});
