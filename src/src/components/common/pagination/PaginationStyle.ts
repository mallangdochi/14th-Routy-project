import styled from "@emotion/styled";

export const Navigation = styled.nav({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "6px",
  marginBlock: "48px 8px",
  width: "100%",
  minWidth: 0,
  flexWrap: "wrap",

  "@media (max-width: 767px)": {
    gap: "2px",
    marginBlock: "20px 4px",
  },
});

export const PageButton = styled.button<{ $active?: boolean }>(
  ({ $active }) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    minWidth: "36px",
    height: "36px",
    paddingInline: "6px",
    border: 0,
    borderRadius: "8px",
    backgroundColor: $active ? "var(--color-primary, var(--color-primary))" : "transparent",
    color: $active ? "#FFFFFF" : "var(--color-primary, var(--color-primary))",
    font: "var(--font-caption, inherit)",
    fontWeight: $active ? 700 : 500,
    cursor: "pointer",
    transition: "background-color 160ms, color 160ms",

    "&:disabled": {
      opacity: 0.35,
      cursor: "default",
    },

    "&:focus-visible": {
      outline: "2px solid var(--color-primary, var(--color-primary))",
      outlineOffset: "2px",
    },

    "@media (hover: hover) and (pointer: fine)": {
      "&:hover:not(:disabled)": {
        backgroundColor: $active ? "var(--color-primary, var(--color-primary))" : "#E7EFED",
      },
    },

    "@media (max-width: 767px)": {
      minWidth: "30px",
      height: "34px",
      paddingInline: "3px",
    },
  }),
);
