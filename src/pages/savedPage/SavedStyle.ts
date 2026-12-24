import styled from "@emotion/styled";
import * as SearchS from "../../components/search/SearchStyle";

export {
  PlaceCard,
  PlaceImage,
  PlaceContent,
  PlaceHeading,
  CategoryTag,
  PinIcon,
  PlaceAddress,
  PlaceDescription,
  FavoriteButton,
  CardActions,
  MapButton,
  AddButton,
} from "../../components/search/SearchStyle";

export const PlaceName = styled(SearchS.PlaceName)({
  "& a": {
    color: "inherit",
    textDecoration: "none",
  },
  "& a:focus-visible": {
    outline: "2px solid var(--color-primary, var(--color-primary))",
    outlineOffset: "3px",
  },
});

export const SavedPageStyle = styled(SearchS.Page)({
  "& .page-sidebar": {
    position: "relative",
    display: "flex",
    flex: "0 0 auto",
    minWidth: 0,
    height: "100dvh",
    backgroundColor: "#FFFFFF",
    // 테두리 대신 안쪽 그림자: 본문 시작 위치가 다른 페이지와 같도록
    boxShadow: "inset -1px 0 0 #E7EBE9",
  },

  "& .page-content": {
    display: "flex",
    flex: "1 1 0",
    flexDirection: "column",
    minWidth: 0,
    minHeight: 0,
    height: "100dvh",
    overflowY: "auto",
    overflowX: "hidden",
    scrollbarGutter: "stable",
    backgroundColor: "#FFFFFF",
  },

  "& .page-mobile-header, & .page-mobile-footer": {
    display: "none",
  },

  "@media (max-width: 767px)": {
    "& .page-sidebar": { display: "none" },
    "& .page-content": {
      width: "100%",
      height: "100dvh",

      // 여백은 콘텐츠 내부 padding 대신 스크롤 영역의 실제 flex 항목으로 확보합니다.
      "&::before, &::after": {
        content: '""',
        display: "block",
        flexShrink: 0,
        pointerEvents: "none",
      },
      "&::before": {
        flex: "0 0 var(--mobile-header-height, 0px)",
      },
      "&::after": {
        flex: "0 0 var(--mobile-footer-height, 0px)",
      },
      "& > .saved-page-inner": {
        boxSizing: "border-box",
        flex: "1 0 auto",
        minHeight:
          "max(0px, calc(100% - var(--mobile-header-height, 0px) - var(--mobile-footer-height, 0px)))",
        // SearchS.Container에서 상속된 배너 보정용 padding과 중복되지 않도록 제거.
        padding: "0 var(--page-padding, 16px)",
      },
    },
    "& .page-mobile-header": {
      display: "block",
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 20,
    },
    "& .page-mobile-footer": {
      display: "block",
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 50,
    },
  },
});

export const PageInner = styled(SearchS.Container)({
  // "--saved-empty-image-size": "clamp(184px, 29dvh, 260px)",
  flex: "1 1 auto",
  minHeight: "100%",

  "& .page-header": {
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    marginBottom: "var(--space-6, 24px)",
  },

  "& .trips-breadcrumb": {
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
    minHeight: "24px",
    marginBottom: "var(--space-6, 24px)",
    font: "var(--font-nav)",
  },

  "& .page-header h1": {
    margin: 0,
    color: "#172C40",
    font: "var(--font-title)",
    letterSpacing: "var(--letter-spacing-title, 0.04em)",
  },

  "& .saved-places": {
    display: "flex",
    flex: "1 1 auto",
    flexDirection: "column",
    minWidth: 0,
    minHeight: 0,
    width: "100%",
  },

  "& .saved-empty": {
    display: "flex",
    flex: "1 1 auto",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    minWidth: 0,
    minHeight: 0,
    padding: "var(--space-4, 16px) var(--space-2, 8px)",
    textAlign: "center",
  },

  // "& .saved-empty-layout": {
  //   display: "flex",
  //   flexDirection: "column",
  //   alignItems: "center",
  //   justifyContent: "center",
  //   flex: "0 1 auto",
  //   width: "100%",
  //   maxWidth: "480px",
  //   minHeight: 0,
  //   margin: "0 auto",
  //   padding: 0,
  // },

  // "& .saved-empty-illustration": {
  //   position: "relative",
  //   flex: "0 1 auto",
  //   width: "var(--saved-empty-image-size)",
  //   height: "var(--saved-empty-image-size)",
  //   maxWidth: "100%",
  //   overflow: "hidden",
  //   marginBottom: "var(--space-4, 16px)",

  //   "& *": {
  //     visibility: "hidden",
  //     fontSize: 0,
  //     lineHeight: 0,
  //   },
  //   "& :is(div, section, article, main, figure, picture)": {
  //     display: "contents",
  //     margin: 0,
  //     padding: 0,
  //   },
  //   "& :is(h1, h2, h3, h4, p, a, button)": { display: "none" },
  //   "& :is(img, svg)": {
  //     position: "absolute",
  //     inset: 0,
  //     display: "block",
  //     visibility: "visible",
  //     width: "100%",
  //     height: "100%",
  //     minWidth: 0,
  //     maxWidth: "100%",
  //     maxHeight: "100%",
  //     margin: 0,
  //     objectFit: "contain",
  //   },
  //   "& svg *": { visibility: "visible" },
  // },

  // "& .saved-empty-title": {
  //   margin: "0 0 var(--space-2, 8px)",
  //   color: "#172C40",
  //   font: "var(--font-subtitle)",
  //   letterSpacing: "var(--letter-spacing-default, 0)",
  //   textAlign: "center",
  // },

  // "& .saved-empty-description": {
  //   margin: 0,
  //   color: "#75899C",
  //   font: "var(--font-body)",
  //   letterSpacing: "var(--letter-spacing-default, 0)",
  //   textAlign: "center",
  //   overflowWrap: "anywhere",
  // },

  // "& .saved-empty-search": {
  //   display: "inline-flex",
  //   alignItems: "center",
  //   justifyContent: "center",
  //   gap: "var(--space-2, 8px)",
  //   width: "min(100%, 240px)",
  //   minHeight: "44px",
  //   height: "44px",
  //   marginTop: "var(--space-6, 24px)",
  //   padding: "0 var(--space-4, 16px)",
  //   border: 0,
  //   borderRadius: "var(--radius-md, 8px)",
  //   backgroundColor: "var(--color-primary, var(--color-primary))",
  //   color: "#FFFFFF",
  //   font: "var(--font-button)",
  //   cursor: "pointer",

  //   "& svg": {
  //     width: "var(--icon-md, 24px)",
  //     height: "var(--icon-md, 24px)",
  //     flexShrink: 0,
  //   },
  //   "&:focus-visible": {
  //     outline: "2px solid var(--color-primary, var(--color-primary))",
  //     outlineOffset: "3px",
  //   },
  // },

  "@media (max-width: 767px)": {
    "& .trips-breadcrumb": { display: "none" },
    "& .page-header": { marginBottom: "var(--space-4, 16px)" },
    // "--saved-empty-image-size": "clamp(150px, 24dvh, 208px)",
  },

  "@media (max-height: 720px)": {
    // "--saved-empty-image-size": "clamp(132px, 22dvh, 192px)",
    "& .saved-empty": { padding: "var(--space-2, 8px) 0" },
    // "& .saved-empty-illustration": {
    //   marginBottom: "var(--space-2, 8px)",
    // },
    // "& .saved-empty-search": {
    //   marginTop: "var(--space-3, 12px)",
    // },
  },
});

export const SavedCategoryList = styled(SearchS.CategoryList)({
  marginTop: 0,
});

export const SavedCategoryButton = SearchS.CategoryButton;
export const SavedCategoryIndicator = SearchS.CategoryIndicator;

export const SavedToolbar = styled(SearchS.ResultsToolbar)({
  marginTop: "var(--space-4, 16px)",
});

export const SavedCount = SearchS.ResultsCount;
export const SavedSortArea = SearchS.SortArea;

export const SavedList = styled(SearchS.ResultList)({
  margin: 0,
  padding: 0,
  listStyle: "none",
  "& > li": {
    display: "block",
    minWidth: 0,
    listStyle: "none",
  },
});
