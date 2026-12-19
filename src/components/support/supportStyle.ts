import styled from "@emotion/styled";

const green = "var(--color-primary, var(--color-primary))";
const navy = "#172C40";
const muted = "#75899C";
const greenSoft = "#edf8f5";

const media = {
  mobile: "@media (max-width: 760px)",
  tablet: "@media (min-width: 761px) and (max-width: 1199px)",
  sectionTablet: "@media (min-width: 761px) and (max-width: 920px)",
  wideTablet: "@media (max-width: 1040px)",
} as const;

const centeredFlex = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;

export const SupportContent = styled.div({
  width: "100%",
});

export const QuickCardGrid = styled.div({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: "var(--mypage-card-gap, var(--space-4, 16px))",

  [media.wideTablet]: {
    gap: "var(--mypage-card-gap, var(--space-4, 16px))",
  },

  [media.sectionTablet]: {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },

  [media.mobile]: {
    gridTemplateColumns: "1fr",
    gap: "var(--mypage-card-gap, var(--space-4, 16px))",
  },
});

export const QuickCard = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 0,
  minHeight: 172,
  padding: "var(--mypage-card-padding, var(--space-6, 24px))",
  border: "1px solid var(--mypage-card-border, #E1E6EB)",
  borderRadius: "var(--mypage-card-radius, var(--radius-lg, 12px))",
  backgroundColor: "#ffffff",
  textAlign: "center",
  transition:
    "border-color 180ms ease, background-color 180ms ease, box-shadow 180ms ease",

  "&:hover": {
    borderColor: "#93c8bf",
    backgroundColor: "#f2faf7",
    boxShadow: "0 5px 20px rgba(0, 80, 68, 0.06)",
  },

  "&:active": {
    backgroundColor: greenSoft,
  },

  [media.wideTablet]: {
    minHeight: 200,
    padding: "var(--mypage-card-padding, var(--space-5, 20px))",
  },

  [media.mobile]: {
    display: "grid",
    gridTemplateColumns: "48px minmax(0, 1fr)",
    gridTemplateRows: "auto auto",
    columnGap: 14,
    rowGap: 2,
    justifyContent: "stretch",
    minHeight: 88,
    padding: "var(--mypage-card-padding, var(--space-4, 16px))",
    textAlign: "left",
  },
  [media.tablet]: {
    minHeight: 166,
    padding: "var(--mypage-card-padding, var(--space-5, 20px))",
  },
});

export const QuickCardIcon = styled.span({
  ...centeredFlex,
  color: green,
  marginBottom: 17,
  [media.mobile]: {
    gridColumn: 1,
    gridRow: "1 / span 2",
    alignSelf: "center",
    marginBottom: 0,
    "& svg": { width: 38, height: 38 },
  },
  [media.tablet]: {
    marginBottom: 10,
    "& svg": { width: 44, height: 44 },
  },
});

export const QuickCardTitle = styled.span({
  font: "var(--font-subtitle)",
  display: "block",
  color: navy,

  letterSpacing: "-0.03em",

  [media.mobile]: {
    gridColumn: 2,
    gridRow: 1,

    textAlign: "left",
  },
});

export const QuickCardDescription = styled.span({
  font: "var(--font-caption)",
  display: "block",
  marginTop: 10,
  color: muted,

  wordBreak: "keep-all",

  [media.mobile]: {
    gridColumn: 2,
    gridRow: 2,
    marginTop: 0,

    textAlign: "left",
  },
  [media.tablet]: {
    marginTop: 5,
  },
});

export const FaqSection = styled.section({
  marginTop: "var(--space-8, 32px)",

  [media.mobile]: {
    marginTop: 26,
  },
  [media.tablet]: {
    marginTop: 28,
  },
});

export const FaqHeading = styled.h2({
  font: "var(--font-subtitle)",
  marginBottom: 16,
  color: navy,

  letterSpacing: "-0.035em",

  [media.mobile]: {
    marginBottom: 12,
  },
  [media.tablet]: {
    marginBottom: 10,
  },
});

export const FaqList = styled.div({
  overflow: "hidden",
  border: "1px solid var(--mypage-card-border, #E1E6EB)",
  borderRadius: "var(--mypage-card-radius, var(--radius-lg, 12px))",
  backgroundColor: "#ffffff",
  [media.mobile]: {},
});

export const FaqItem = styled.div({
  "& + &": {
    borderTop: "1px solid #dce5f1",
  },
});

export const FaqQuestionButton = styled.button({
  font: "var(--font-minititle)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 20,
  width: "100%",
  minHeight: "var(--mypage-row-height, 64px)",
  padding:
    "var(--space-4, 16px) var(--mypage-card-padding, var(--space-6, 24px))",
  color: navy,
  backgroundColor: "transparent",

  textAlign: "left",

  wordBreak: "keep-all",
  transition: "background-color 160ms ease",

  "&:hover": {
    backgroundColor: "#f8fafc",
  },

  "&:focus-visible": {
    outline: `2px solid ${green}`,
    outlineOffset: -4,
  },

  [media.mobile]: {
    minHeight: 58,
    padding:
      "var(--space-3, 12px) var(--mypage-card-padding, var(--space-4, 16px))",

    gap: 10,
  },
  [media.tablet]: {
    minHeight: 60,

    padding:
      "var(--space-3, 12px) var(--mypage-card-padding, var(--space-5, 20px))",
  },
});

export const FaqChevron = styled.span<{
  $expanded: boolean;
}>(({ $expanded }) => ({
  ...centeredFlex,
  flexShrink: 0,
  color: "#536d9d",
  transform: $expanded ? "rotate(180deg)" : "rotate(0deg)",
  transition: "transform 180ms ease",
  [media.mobile]: {
    "& svg": { width: 19, height: 19 },
  },
}));

export const FaqAnswerWrapper = styled.div<{ $expanded: boolean }>(
  ({ $expanded }) => ({
    display: "grid",
    gridTemplateRows: $expanded ? "1fr" : "0fr",
    opacity: $expanded ? 1 : 0,
    transition:
      "grid-template-rows 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease",
  }),
);

export const FaqAnswerClip = styled.div({
  minHeight: 0,
  overflow: "hidden",
});

export const FaqAnswer = styled.div({
  font: "var(--font-body)",
  margin: "0 var(--mypage-card-padding, var(--space-6, 24px))",
  padding: "var(--space-4, 16px) 0",
  borderTop: "1px solid #e0e8f2",
  backgroundColor: "transparent",
  color: muted,

  wordBreak: "keep-all",

  [media.mobile]: {
    margin: "0 var(--mypage-card-padding, var(--space-4, 16px))",
    padding: "var(--space-4, 16px) 0",
  },
  [media.tablet]: {
    padding: "var(--space-4, 16px) 0",
    margin: "0 var(--mypage-card-padding, var(--space-5, 20px))",
  },
});
