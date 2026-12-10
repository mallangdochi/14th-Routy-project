import styled from "@emotion/styled";

export const FloatingButton = styled("button", {
  shouldForwardProp: (prop) => prop !== "visible",
})<{ visible: boolean }>(({ visible }) => ({
  position: "fixed",
  right: 24,
  bottom: 24,
  zIndex: 100,

  width: 48,
  height: 48,

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  backgroundColor: "var(--color-primary)",
  color: "#fff",
  borderRadius: "50%",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.12)",

  opacity: visible ? 1 : 0,
  visibility: visible ? "visible" : "hidden",
  pointerEvents: visible ? "auto" : "none",
  transform: visible ? "translateY(0)" : "translateY(12px)",

  transition: [
    "opacity 320ms ease",
    "visibility 320ms ease",
    "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
    "background-color 320ms ease",
  ].join(", "),

  "@media (hover: hover) and (pointer: fine)": {
    "&:hover": {
      backgroundColor: "color-mix(in srgb, var(--color-primary) 83%, white)",
      transform: "translateY(-4px)",
    },
  },

  "&:active": {
    transform: "scale(0.95)",
  },

  "&:focus-visible": {
    outline: "2px solid var(--color-primary)",
    outlineOffset: 4,
  },

  "@media (max-width: 767px)": {
    right: 16,
    bottom: "calc(80px + env(safe-area-inset-bottom))",
    width: 44,
    height: 44,
    translate: "0 calc(-1 * var(--scroll-top-offset, 0px))",

    "&[data-returning]": {
      transition: [
        "opacity 320ms ease",
        "visibility 320ms ease",
        "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
        "background-color 320ms ease",
        "translate 320ms cubic-bezier(0.22, 1, 0.36, 1)",
      ].join(", "),
    },

    "@media (prefers-reduced-motion: reduce)": {
      "&[data-returning]": {
        transitionProperty: "opacity, visibility, transform, background-color",
      },
    },
  },
}));
