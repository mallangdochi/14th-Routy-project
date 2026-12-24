import styled from "@emotion/styled";
import { Link } from "react-router";
import { scrollbarStyle } from "../scrollbar/ScrollbarStyle";

export const Page = styled.div({
  display: "flex",
  width: "100%",
  minWidth: 0,
  height: "100dvh",
  minHeight: 0,
  overflow: "hidden",
  backgroundColor: "#FFFFFF",
  color: "#172C40",

  "--search-input-height": "48px",
  "--search-tab-height": "52px",
  "--search-button-height": "40px",
  "--search-empty-image-size": "clamp(184px, 28dvh, 280px)",
  "--search-card-image-width": "200px",
  "--search-card-image-height": "160px",

  "@media (min-width: 768px) and (max-width: 1279px)": {
    "--search-card-image-height": "148px",
  },

  "@media (max-width: 767px)": {
    position: "relative",
    display: "block",
    width: "100%",
    minWidth: 0,
    height: "100dvh",
    overflow: "hidden",
    "--search-input-height": "44px",
    "--search-tab-height": "44px",
    "--search-button-height": "44px",
    "--search-empty-image-size": "clamp(160px, 24dvh, 208px)",
  },

  "@media (max-height: 650px)": {
    "--search-empty-image-size": "clamp(136px, 24dvh, 200px)",
  },
});

export const SidebarArea = styled.aside({
  position: "relative",
  display: "flex",
  flex: "0 0 auto",
  minWidth: 0,
  height: "100dvh",
  backgroundColor: "#FFFFFF",
  // 테두리 대신 안쪽 그림자로 선을 그려 폭(1px)이 늘어나지 않게 합니다.
  boxShadow: "inset -1px 0 0 #E7EBE9",

  "@media (max-width: 767px)": {
    display: "none",
  },
});

export const MainContent = styled.main(
  {
    display: "flex",
    flexDirection: "column",
    flex: "1 1 0",
    width: "100%",
    minWidth: 0,
    minHeight: 0,
    height: "100dvh",
    overflowX: "hidden",
    backgroundColor: "#FFFFFF",

    "@media (max-width: 767px)": {
      width: "100%",
      height: "100dvh",
    },
  },
  scrollbarStyle,
);

export const Container = styled.div({
  display: "flex",
  flexDirection: "column",
  flex: "1 0 auto",
  width: "100%",
  maxWidth: "var(--content-max-width, 1440px)",
  minWidth: 0,
  minHeight: "100%",
  marginInline: "auto",
  padding: "var(--page-padding, 32px)",

  "@media (max-width: 767px)": {
    minHeight: "100%",
    padding:
      "80px var(--page-padding, 16px) calc(84px + env(safe-area-inset-bottom, 0px))",
  },
});

export const BreadcrumbArea = styled.div({
  display: "flex",
  alignItems: "center",
  flexShrink: 0,
  minHeight: "24px",
  marginBottom: "var(--space-6, 24px)",
  font: "var(--font-nav)",

  "@media (max-width: 767px)": {
    display: "none",
  },
});

export const PageTitle = styled.h1({
  margin: "0 0 var(--space-4, 16px)",
  color: "#172C40",
  font: "var(--font-title)",
  letterSpacing: "var(--letter-spacing-title, 0.04em)",
});

export const SearchForm = styled.form({
  display: "flex",
  alignItems: "center",
  flexShrink: 0,
  gap: "var(--space-3, 12px)",
  width: "100%",
  height: "var(--search-input-height)",
  paddingInline: "var(--space-4, 16px)",
  border: "1px solid #E1E6EB",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: "#FFFFFF",
  boxShadow: "0 2px 5px rgba(22, 42, 53, 0.035)",
  color: "var(--color-primary, var(--color-primary))",
  transition: "border-color 0.2s ease, box-shadow 0.2s ease",

  "& > svg": {
    width: "var(--icon-md, 24px)",
    height: "var(--icon-md, 24px)",
    flexShrink: 0,
  },

  "&:focus-within": {
    borderColor: "var(--color-primary, var(--color-primary))",
    boxShadow: "0 0 0 3px rgba(11, 68, 78, 0.09)",
  },

  "@media (max-width: 767px)": {
    paddingInline: "var(--space-3, 12px)",
    gap: "var(--space-2, 8px)",
  },
});

export const SearchInput = styled.input({
  flex: "1 1 auto",
  width: "100%",
  minWidth: 0,
  height: "100%",
  border: 0,
  outline: 0,
  backgroundColor: "transparent",
  color: "#172C40",
  font: "var(--font-body)",
  fontWeight: 500,

  "&::placeholder": {
    color: "#8899A8",
  },

  "&::-webkit-search-cancel-button": {
    display: "none",
  },

  "@media (max-width: 767px)": {
    fontSize: "16px",
  },
});

export const ClearButton = styled.button({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: "40px",
  height: "40px",
  borderRadius: "var(--radius-full, 9999px)",
  color: "#8190A6",

  "& svg": {
    width: "var(--icon-sm, 18px)",
    height: "var(--icon-sm, 18px)",
  },

  "&:hover": {
    backgroundColor: "#F0F5F5",
    color: "var(--color-primary, var(--color-primary))",
  },
});

export const CategoryList = styled.div({
  position: "relative",
  display: "flex",
  alignItems: "stretch",
  flexShrink: 0,
  gap: "var(--space-1, 4px)",
  width: "100%",
  minWidth: 0,
  marginTop: "var(--space-6, 24px)",
  borderBottom: "1px solid #e5ebef",

  "@media (max-width: 767px)": {
    gap: 0,
    overflowX: "auto",
    scrollbarWidth: "none",
    "&::-webkit-scrollbar": { display: "none" },
  },
});

export const CategoryButton = styled.button<{
  $active: boolean;
}>(({ $active }) => ({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flex: "0 0 auto",
  minWidth: 0,
  minHeight: "var(--search-tab-height)",
  padding: "0 var(--space-4, 16px)",
  borderBottom: "3px solid transparent",
  borderRadius: 0,
  color: $active ? "var(--color-primary, var(--color-primary))" : "#718596",
  font: "var(--font-tab)",
  letterSpacing: "var(--letter-spacing-default, 0)",
  whiteSpace: "nowrap",
  transition: "color 0.2s ease",

  "&:hover": {
    color: "var(--color-primary, var(--color-primary))",
  },

  "&:focus-visible": {
    outline: "2px solid var(--color-primary, var(--color-primary))",
    outlineOffset: "-4px",
  },

  "@media (max-width: 767px)": {
    padding: "0 var(--space-3, 12px)",
  },
}));

export const CategoryIndicator = styled.span({
  position: "absolute",
  bottom: "-1px",
  left: 0,
  height: "3px",
  borderRadius: "3px 3px 0 0",
  backgroundColor: "var(--color-primary, var(--color-primary))",
  pointerEvents: "none",
  zIndex: 1,
  willChange: "transform",
  transition:
    "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), width 260ms cubic-bezier(0.22, 1, 0.36, 1)",
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
  },
});

export const EmptyState = styled.section({
  display: "flex",
  flex: "1 1 auto",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  minWidth: 0,
  minHeight: 0,
  // padding: "var(--space-4, 16px) var(--space-2, 8px)",
  padding: "0 var(--space-2, 8px) var(--space-4, 16px)",
  textAlign: "center",
});

export const EmptyIcon = styled.div({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flex: "0 1 auto",
  // width: "var(--search-empty-image-size)",
  width: 255,
  maxWidth: "100%",
  aspectRatio: "1 / 1",
  marginBottom: "var(--space-4, 16px)",
});

export const MascotImage = styled.img({
  width: "100%",
  height: "100%",
  objectFit: "contain",
});

export const EmptyTitle = styled.h2({
  margin: "0 0 var(--space-2, 8px)",
  color: "#172C40",
  font: "var(--font-subtitle)",
  letterSpacing: "var(--letter-spacing-default, 0)",
});

export const EmptyDescription = styled.p({
  color: "#75899C",
  font: "var(--font-body)",
  textAlign: "center",
  overflowWrap: "anywhere",
});

export const ScreenReaderOnly = styled.span({
  position: "absolute",
  width: "1px",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
});

export const ResultsSection = styled.section({
  display: "flex",
  flex: "1 1 auto",
  flexDirection: "column",
  width: "100%",
  minWidth: 0,
  minHeight: 0,
  marginTop: "var(--space-4, 16px)",
});

export const LoginNotice = styled.div({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexShrink: 0,
  gap: "var(--space-3, 12px)",
  minWidth: 0,
  minHeight: "48px",
  marginBottom: "var(--space-3, 12px)",
  padding: "var(--space-2, 8px) var(--space-4, 16px)",
  border: "1px solid #D4E7E4",
  borderRadius: "var(--radius-lg, 12px)",
  backgroundColor: "#EDF7F4",
  color: "var(--color-primary, #0B444E)",

  "@media (max-width: 767px)": {
    gap: "var(--space-2, 8px)",
    padding: "var(--space-2, 8px) var(--space-3, 12px)",
  },

  "@media (425px <= width < 560px), (width < 375px)": {
    gap: "var(--space-1, 4px)",
    paddingInline: "var(--space-2, 8px)",
  },
});

export const LoginNoticeMessage = styled.div({
  display: "flex",
  alignItems: "center",
  flex: "1 1 auto",
  minWidth: 0,
  gap: "var(--space-2, 8px)",
  font: "var(--font-caption)",
  lineHeight: 1.5,
  fontWeight: 500,
  // 화면 너비뿐 아니라 사이드바 등으로 달라지는 실제 메시지 영역도 반영합니다.
  containerType: "inline-size",

  "& > svg": { flexShrink: 0 },
  "& > span": {
    minWidth: 0,
    whiteSpace: "nowrap",
    fontSize: "min(1em, calc((100cqi - 28px) / 25))",
  },

  "@media (425px <= width < 560px), (width < 375px)": {
    gap: "var(--space-1, 4px)",
    "& > svg": { width: 16, height: 16 },
  },

  "@media (425px <= width < 560px)": {
    "& > span": {
      fontSize: "min(1em, calc((100cqi - 20px) / 25))",
    },
  },

  "@media (width < 425px)": {
    "& > span": {
      whiteSpace: "normal",
      wordBreak: "keep-all",
      fontSize: "min(1em, calc((100cqi - 28px) / 17.5))",
    },
    "& .login-notice-final": {
      display: "block",
      whiteSpace: "nowrap",
    },
  },

  "@media (width < 375px)": {
    "& > span": {
      fontSize: "min(1em, calc((100cqi - 20px) / 17.5))",
    },
  },
});

export const LoginNoticeLink = styled(Link)({
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0,
  gap: "var(--space-1, 4px)",
  minHeight: "32px",
  color: "var(--color-primary, #0B444E)",
  font: "var(--font-caption)",
  fontWeight: 700,
  whiteSpace: "nowrap",
  borderRadius: "var(--radius-md, 8px)",

  "&:hover": { textDecoration: "underline" },
  "&:focus-visible": {
    outline: "2px solid var(--color-primary, #0B444E)",
    outlineOffset: "3px",
  },

  "@media (max-width: 767px)": {
    minHeight: "44px",
  },

  "@media (425px <= width < 560px), (width < 375px)": {
    fontSize: "11px",
    gap: "2px",
    "& svg": { width: 14, height: 14 },
  },
});

export const ResultsToolbar = styled.div({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-4, 16px)",
  minHeight: "var(--search-button-height)",
  marginBottom: "var(--space-3, 12px)",
  flexShrink: 0,
});

export const ResultsCount = styled.p({
  color: "#536B7C",
  font: "var(--font-caption)",

  "& strong": {
    fontWeight: 700,
    color: "var(--color-primary, var(--color-primary))",
  },
});

export const SortArea = styled.div({
  position: "relative",
  flexShrink: 0,
  zIndex: 5,

  "&& .sort-trigger": {
    font: "var(--font-nav)",
  },

  "& .sort-dropdown": {
    left: "auto",
    right: 0,
  },
});

export const ResultList = styled.div({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  alignItems: "start",
  gap: "var(--space-5, 20px)",
  width: "100%",
  minWidth: 0,

  "@media (max-width: 1279px)": {
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: "var(--space-4, 16px)",
  },

  "@media (max-width: 767px)": {
    gap: "var(--space-3, 12px)",
  },
});

export const PlaceCard = styled.article({
  position: "relative",
  display: "grid",
  gridTemplateColumns: "minmax(0, 168px) minmax(0, 1fr)",
  gridTemplateRows: "minmax(0, 1fr) auto",
  alignItems: "stretch",
  columnGap: "var(--space-4, 16px)",
  rowGap: "var(--space-2, 8px)",
  width: "100%",
  minWidth: 0,
  minHeight: "184px",
  padding: "var(--space-3, 12px)",
  border: "1px solid #E5E9EF",
  borderRadius: "var(--radius-lg, 12px)",
  backgroundColor: "#FFFFFF",
  boxShadow: "0 2px 9px rgba(31, 56, 68, 0.035)",

  "@media (hover: hover) and (pointer: fine)": {
    "&:hover": {
      borderColor: "#B8CFCA",
      boxShadow: "0 3px 12px rgba(31, 56, 68, 0.07)",
    },
  },

  "@media (min-width: 768px) and (max-width: 1279px)": {
    gridTemplateColumns: "180px minmax(0, 1fr)",
    minHeight: "172px",
  },

  "@media (max-width: 767px)": {
    display: "flex",
    flexDirection: "column",
    gap: 0,
    minHeight: 0,
    padding: "var(--space-3, 12px)",
  },
});

export const PlaceImage = styled.img({
  gridColumn: "1",
  gridRow: "1 / 3",
  width: "100%",
  height: "var(--search-card-image-height, 160px)",
  minWidth: 0,
  minHeight: 0,
  alignSelf: "start",
  flexShrink: 0,
  objectFit: "cover",
  objectPosition: "center",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: "#E5EDEE",

  "@media (max-width: 767px)": {
    width: "100%",
    height: "auto",
    aspectRatio: "16 / 9",
    objectFit: "cover",
  },
});

export const PlaceContent = styled.div<{ $showBookmark?: boolean }>(
  ({ $showBookmark = true }) => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gridColumn: "2",
    gridRow: "1",
    minWidth: 0,
    padding: $showBookmark
      ? "var(--space-1, 4px) 32px 0 0"
      : "var(--space-1, 4px) 0 0",

    "@media (max-width: 767px)": {
      flex: "none",
      width: "100%",
      padding: "var(--space-3, 12px) 0 0",
    },
  }),
);

export const PlaceHeading = styled.div({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "var(--space-2, 8px)",
  width: "100%",
  minWidth: 0,

  "@media (max-width: 767px)": {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "var(--space-1, 4px)",
  },
});

export const PlaceName = styled.h2({
  minWidth: 0,
  color: "#172C40",
  font: "var(--font-minititle)",
  overflowWrap: "anywhere",
});

export const CategoryTag = styled.span({
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0,
  minHeight: "22px",
  padding: "var(--space-1, 4px) var(--space-2, 8px)",
  borderRadius: "var(--radius-full, 9999px)",
  backgroundColor: "#EDF1F7",
  color: "#3E5070",
  font: "var(--font-caption)",
  fontWeight: 600,
});

export const PinIcon = styled.span({
  display: "inline-flex",
  flexShrink: 0,
  color: "#6478A5",
});

export const PlaceAddress = styled.p({
  display: "flex",
  alignItems: "flex-start",
  gap: "var(--space-1, 4px)",
  minWidth: 0,
  margin: "var(--space-2, 8px) 0 var(--space-1, 4px)",
  color: "#54678E",
  font: "var(--font-caption)",
  overflowWrap: "anywhere",

  "& svg": { flexShrink: 0 },
});

export const PlaceDescription = styled.p({
  color: "#536A94",
  font: "var(--font-caption)",
  overflowWrap: "anywhere",
});

export const FavoriteButton = styled.button<{
  $active: boolean;
}>(({ $active }) => ({
  position: "absolute",
  top: "var(--space-3, 12px)",
  right: "var(--space-3, 12px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "40px",
  height: "40px",
  borderRadius: "var(--radius-full, 9999px)",
  color: $active ? "var(--color-primary, var(--color-primary))" : "#7484AC",
  transition: "color 0.2s ease, transform 0.2s ease",

  "&:hover": {
    transform: "scale(1.06)",
  },

  "@media (max-width: 767px)": {
    top: "var(--space-4, 16px)",
    right: "var(--space-4, 16px)",
    backgroundColor: "#FFFFFF",
    boxShadow: "0 1px 6px rgba(0,0,0,0.08)",
    zIndex: 1,
  },
}));

export const CardActions = styled.div({
  position: "static",
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  flexWrap: "wrap",
  gridColumn: "2",
  gridRow: "2",
  alignSelf: "end",
  width: "100%",
  minWidth: 0,
  gap: "var(--space-2, 8px)",

  "@media (max-width: 767px)": {
    justifyContent: "space-between",
    flexWrap: "nowrap",
    width: "100%",
    marginTop: "var(--space-4, 16px)",
  },
});

export const MapButton = styled.button({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--space-2, 8px)",
  minHeight: "var(--search-button-height)",
  padding: "0 var(--space-3, 12px)",
  border: "1px solid #DCE5F0",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: "#FFFFFF",
  color: "var(--color-primary, var(--color-primary))",
  font: "var(--font-caption)",
  fontWeight: 600,
  whiteSpace: "nowrap",

  "&:hover": {
    backgroundColor: "#F4F8FA",
  },

  "@media (max-width: 767px)": {
    flex: "1 1 0",
    minWidth: 0,
    padding: "0 var(--space-2, 8px)",
  },
});

export const AddButton = styled.button<{
  $added: boolean;
}>(({ $added }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--space-2, 8px)",
  minHeight: "var(--search-button-height)",
  padding: "0 var(--space-3, 12px)",
  borderRadius: "var(--radius-md, 8px)",
  backgroundColor: $added
    ? "#317C78"
    : "var(--color-primary, var(--color-primary))",
  color: "#FFFFFF",
  font: "var(--font-caption)",
  fontWeight: 600,
  whiteSpace: "nowrap",

  "&:hover": {
    backgroundColor: "var(--color-primary)",
  },

  "@media (max-width: 767px)": {
    flex: "1 1 0",
    minWidth: 0,
    padding: "0 var(--space-2, 8px)",
  },
}));

export const MobileHeaderArea = styled.div({
  display: "none",

  "@media (max-width: 767px)": {
    display: "block",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    width: "100%",
    zIndex: 20,
  },
});

export const MobileNavArea = styled.div({
  display: "none",

  "@media (max-width: 767px)": {
    display: "block",
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 50,
  },
});

export const SearchNotice = styled.p({
  marginBottom: "var(--space-3, 12px)",
  color: "#536B7C",
  font: "var(--font-caption)",
});
