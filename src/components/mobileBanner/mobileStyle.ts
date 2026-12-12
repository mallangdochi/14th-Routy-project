import styled from "@emotion/styled";
import { Link } from "react-router";

export const HeaderStyle = styled.header({
  position: "fixed",
  top: 0,
  left: 0,
  zIndex: 10,

  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",

  width: "100%",
  minHeight: "56px",
  padding: "24px 24px",
  backgroundColor: "#fefefd",

  "& .logo-wrapper": {
    width: 97,
    height: 36,
  },
  "& .alarmbell-svg": {
    width: 19,
    height: 23,
  },

  "@media (max-width: 767px)": {
    minHeight: 0,
    padding: "24px 24px 16px",

    "& .logo-wrapper": {
      width: 97,
      height: 36,
      flexShrink: 0,
    },

    "& .alarmbell-svg": {
      width: 19,
      height: 23,
      flexShrink: 0,
    },
  },
});

// export const NavStyle = styled.nav({
//   position: "fixed",
//   bottom: "calc(20px + env(safe-area-inset-bottom, 0px))",
//   left: "50%",
//   transform: "translateX(-50%)",

//   width: "90%",
//   margin: "0 auto",
//   padding: "10px 22px",

//   backgroundColor: "#fefefd",
//   borderRadius: "80px",
//   boxShadow: "0 4px 20px 0 rgb(0 0 0 / 25%)",
//   zIndex: 10,
// });

// export const UlStyle = styled.ul({
//   display: "flex",
//   alignItems: "center",
//   gap: 0,
//   width: "100%",

//   "& > li": {
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     flex: "1 1 0",
//     minWidth: 0,
//   },
// });

// export const LinkStyle = styled(Link)({
//   display: "flex",
//   flexDirection: "column",
//   justifyContent: "center",
//   alignItems: "center",
//   gap: "3px",

//   width: "100%",
//   minWidth: 0,

//   flexShrink: 0,

//   transition: "color 0.15s ease, font-weight 0.15s ease",

//   "&:active, &.is-selected": {
//     color: "#014D52",
//     fontWeight: 600,
//   },
//   "& .move-loc": {
//     flexShrink: 0,
//     whiteSpace: " nowrap",
//     fontSize: 11,
//   },
// });

// export const MobileProfile = styled.div({
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",

//   padding: 8,
//   backgroundColor: " #005358",

//   width: 45,
//   aspectRatio: "1/1",
//   borderRadius: "999px",

//   color: "#fff",
// });

export const NavStyle = styled.nav({
  position: "fixed",
  bottom: "calc(20px + env(safe-area-inset-bottom, 0px))",
  left: "24px",
  right: "24px",
  transform: "none",

  width: "auto",
  margin: 0,
  padding: "10px 22px",

  backgroundColor: "#fefefd",
  borderRadius: "80px",
  boxShadow: "0 4px 20px 0 rgb(0 0 0 / 25%)",
  zIndex: 10,

  "& .new-trip-link": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 44,
    minHeight: 44,
  },

  // 일정 편집 메뉴 (MobileUpdate 전용)
  '&[aria-label="일정 편집 메뉴"]': {
    padding: "10px 12px",
    "& > ul": {
      justifyContent: "space-between",
      columnGap: 0,
      "& > li": { flex: "1 1 0", minWidth: 0 },
    },
    "& button": {
      appearance: "none",
      border: 0,
      padding: 0,
      margin: 0,
      backgroundColor: "transparent",
      color: "#0D3E41",
      fontFamily: "inherit",
      cursor: "pointer",
    },
    "& button:disabled": {
      color: "#B8C4C6",
      cursor: "default",
    },
    "& .delete-action:not(:disabled)": { color: "#CB5C54" },
    "& button:not(.new-trip-link)": { gap: 4 },
    "& > ul button": {
      borderRadius: "999px",
      "&:focus-visible": { borderRadius: "999px" },
    },
    '& > ul button[aria-pressed="true"], & > ul button[aria-expanded="true"], & > ul button:not(.new-trip-link):not(:disabled):active': {
      backgroundColor: "#E1F2EF",
      color: "#0D3E41",
      borderRadius: "999px",
    },
    "& .nav-icon": {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: 24,
    },
    "& .mobile-move-menu": {
      position: "absolute",
      bottom: "calc(100% + 12px)",
      left: 0,
      right: 0,
      display: "flex",
      flexDirection: "column",
      gap: 8,
      padding: 16,
      backgroundColor: "#FFFFFF",
      border: "1px solid #E2E6E9",
      borderRadius: 16,
      boxShadow: "0 6px 24px rgba(13,62,65,.16)",
      maxHeight: "min(50dvh, 360px)",
      overflowY: "auto",
      color: "#0D3E41",
      "& small": { color: "#718596", fontSize: 12 },
    },
    "& .mobile-move-heading": {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      "& button": {
        width: 44,
        height: 44,
        display: "grid",
        placeItems: "center",
      },
    },
    "& button.mobile-move-option": {
      backgroundColor: "#F2FAF9",
      minHeight: 44,
      padding: "10px 12px",
      borderRadius: 8,
      textAlign: "left",
      fontWeight: 600,
    },
    "& button.mobile-move-cancel": {
      minHeight: 44,
      border: "1px solid #D6E2E4",
      borderRadius: 8,
    },
  },

  "& .guest-saved-button": {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 3,
    width: "100%",
    minWidth: 0,
    minHeight: 44,
    color: "#858B91",
  },

  "& .saved-icon": {
    position: "relative",
  },

  "& .move-loc": {
    flexShrink: 0,
    whiteSpace: "nowrap",
    fontSize: 11,
  },

  "& .login-lock": {
    position: "absolute",
    top: -5,
    right: -7,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 17,
    height: 17,
    border: "2px solid #FEFEFD",
    borderRadius: "50%",
    backgroundColor: "#939A9F",
    color: "#FFFFFF",
    pointerEvents: "none",
  },

  "& .login-notice": {
    position: "absolute",
    bottom: "calc(100% + 14px)",
    zIndex: 1,
    width: "max-content",
    maxWidth: "calc(100% - 16px)",
    padding: "11px 14px",
    borderRadius: 14,
    backgroundColor: "#0D3E41",
    color: "#FFFFFF",
    boxShadow: "0 4px 16px rgba(13, 62, 65, 0.16)",
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 1.5,
    textAlign: "center",
    wordBreak: "keep-all",
    overflowWrap: "anywhere",

    "&::after": {
      content: '""',
      position: "absolute",
      top: "100%",
      width: 0,
      height: 0,
      borderLeft: "7px solid transparent",
      borderRight: "7px solid transparent",
      borderTop: "8px solid #0D3E41",
    },

    '&[data-target="trip"]': {
      left: "50%",
      transform: "translateX(-50%)",

      "&::after": {
        left: "50%",
        transform: "translateX(-50%)",
      },
    },

    '&[data-target="saved"]': {
      right: 8,
      width: "calc(100% - 16px)",

      "&::after": {
        left: "auto",
        right: "calc(30% + 5.6px)",
        transform: "translateX(50%)",
      },
    },
  },

  "& a:focus-visible, & button:focus-visible": {
    outline: "3px solid #527F79",
    outlineOffset: 4,
    borderRadius: 12,
  },

  "@media (max-width: 767px)": {
    // 모든 메뉴 공통
    "& .nav-icon": {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: 24,
    },

    "& .move-loc": {
      fontSize: 11,
      lineHeight: 1.2,
      whiteSpace: "nowrap",
    },

    // 1. 내 여행
    "& .nav-trip": {
      "& a": {
        gap: 4,
      },
      "& .nav-icon svg": {
        width: 23,
        height: 23,
      },
      "& .move-loc": {
        fontSize: 11,
      },
    },

    // 2. 검색
    "& .nav-search": {
      "& a": {
        gap: 4,
      },
      "& .nav-icon svg": {
        width: 23,
        height: 23,
      },
      "& .move-loc": {
        fontSize: 11,
      },
    },

    // 3. 새 여행 만들기
    "& .nav-add": {
      "& .profile-container": {
        width: 45,
        height: 45,
      },
      "& .profile-container svg": {
        width: 25,
        height: 25,
      },
    },

    // 4. 좋아요
    "& .nav-saved": {
      "& a, & .guest-saved-button": {
        gap: 4,
      },
      "& .nav-icon svg": {
        width: 23,
        height: 23,
      },
      "& .move-loc": {
        fontSize: 11,
      },
    },

    // 5. 프로필
    "& .nav-profile": {
      "& a": {
        gap: 4,
      },
      "& .nav-icon svg": {
        width: 23,
        height: 23,
      },
      "& .move-loc": {
        fontSize: 11,
      },
    },
  },
});

export const UlStyle = styled.ul({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 0,
  width: "100%",
  margin: 0,
  padding: 0,
  listStyle: "none",

  "& > li": {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flex: "1 1 0",
    minWidth: 0,
  },

  "@media (max-width: 767px)": {
    justifyContent: "center",
    columnGap: "8px",

    "& > li": {
      flex: "0 0 44px",
      minWidth: 0,
    },
  },
});

export const LinkStyle = styled(Link)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",

  gap: 3,
  width: "100%",
  minWidth: 0,
  minHeight: 44,
  flexShrink: 0,

  transition: "color 0.15s ease, font-weight 0.15s ease",

  "&:active, &.is-selected": {
    color: "#014D52",
    fontWeight: 600,
  },
});

export const MobileProfile = styled.div({
  position: "relative",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",

  padding: 8,
  backgroundColor: "#005358",

  width: 45,
  aspectRatio: "1/1",
  borderRadius: "999px",
  color: "#FFFFFF",

  "&.is-disabled": {
    backgroundColor: "#D3DFDF",
    color: "#858B91",
  },

  "& .login-lock": {
    top: -2,
    right: -2,
  },
});

// 일정 편집 전용 버튼
export const UpdateButton = styled.button({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",

  gap: 4,
  width: "100%",
  minWidth: 0,
  minHeight: 44,
  flexShrink: 0,

  appearance: "none",
  border: 0,
  padding: 0,
  backgroundColor: "transparent",
  borderRadius: "999px",
  color: "var(--color-primary)",
  fontFamily: "inherit",
  cursor: "pointer",

  transition:
    "background-color 0.15s ease, color 0.15s ease, font-weight 0.15s ease",

  "&:active": {
    color: "#014D52",
    fontWeight: 600,
  },
});
