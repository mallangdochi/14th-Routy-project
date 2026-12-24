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
  // 로고·알림 시작점을 페이지 본문(--page-padding)과 맞춥니다.
  padding: "24px var(--page-padding, 24px)",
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
    padding: "24px var(--page-padding, 16px) 16px",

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
  // 높이 65px · 안쪽 여백 5px: 주 메뉴와 같은 틀. 선택 표시는 칸을 꽉 채우는 알약 모양.
  '&[aria-label="일정 편집 메뉴"]': {
    boxSizing: "border-box",
    height: 65,
    padding: 5,
    // 주 메뉴의 1px 테두리만큼 맞춰 선택 표시 높이를 동일하게(53px)
    border: "1px solid transparent",
    "& > ul": {
      height: "100%",
      alignItems: "stretch",
      justifyContent: "space-between",
      columnGap: 0,
      "& > li": {
        flex: "1 1 0",
        minWidth: 0,
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      },
      "& > li > button:not(.new-trip-link)": { height: "100%" },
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
    '& > ul button[aria-pressed="true"], & > ul button[aria-expanded="true"], & > ul button:not(.new-trip-link):not(:disabled):active':
      {
        // 주 메뉴의 선택 배경과 같은 색
        backgroundColor: "#DBEDE7",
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
    backgroundColor: "var(--color-primary)",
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
      borderTop: "8px solid var(--color-primary)",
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
    // 일반 하단 메뉴만 플로팅 스타일을 적용합니다.
    // 일정 편집 메뉴(MobileUpdate)는 기존 디자인과 동작을 유지합니다.
    // 크기는 일정 편집 메뉴바와 동일 (좌우 24px, 높이 65px)
    '&[aria-label="주 메뉴"]': {
      left: 24,
      right: 24,
      height: 65,
      boxSizing: "border-box",
      padding: 5,
      borderRadius: "999px",
      backgroundColor: "rgba(254, 254, 253, 0.84)",
      border: "1px solid rgba(255, 255, 255, 0.95)",
      backdropFilter: "blur(18px) saturate(1.15)",
      WebkitBackdropFilter: "blur(18px) saturate(1.15)",
      boxShadow:
        "0 5px 16px rgba(13, 62, 65, 0.14), 0 0 0 1px rgba(13, 62, 65, 0.08)",
      transition:
        "height 0.29s cubic-bezier(0.2, 0.8, 0.2, 1), left 0.29s cubic-bezier(0.2, 0.8, 0.2, 1), right 0.29s cubic-bezier(0.2, 0.8, 0.2, 1)",

      // 동일한 너비의 5개 메뉴에 선택 배경을 배치합니다.
      "& > ul": {
        position: "relative",
        isolation: "isolate",
        display: "grid",
        gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
        height: "100%",
        columnGap: 0,
        alignItems: "stretch",

        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: "20%",
          borderRadius: "999px",
          backgroundColor: "#DBEDE7",
          opacity: 0,
          pointerEvents: "none",
          zIndex: -1,
          transition:
            "transform 0.31s cubic-bezier(0.18, 0.75, 0.26, 1), opacity 0.18s ease",
        },

        "& > li": {
          minWidth: 0,
          height: "100%",
        },

        "& > li > a, & > li > button": {
          width: "100%",
          height: "100%",
          minWidth: 0,
          minHeight: 44,
          borderRadius: "999px",
          rowGap: 4,
          transition: "row-gap 0.29s ease, color 0.15s ease",

          "&:focus-visible": {
            outlineOffset: -2,
            borderRadius: "999px",
          },
        },
      },

      // 라우팅 시 배경 자체가 새 메뉴 위치로 이동합니다.
      '&[data-active-index="0"] > ul::before': {
        opacity: 1,
        transform: "translateX(0)",
      },
      '&[data-active-index="1"] > ul::before': {
        opacity: 1,
        transform: "translateX(100%)",
      },
      '&[data-active-index="2"] > ul::before': {
        opacity: 1,
        transform: "translateX(200%)",
      },
      '&[data-active-index="3"] > ul::before': {
        opacity: 1,
        transform: "translateX(300%)",
      },
      '&[data-active-index="4"] > ul::before': {
        opacity: 1,
        transform: "translateX(400%)",
      },

      "& .move-loc": {
        maxHeight: 16,
        opacity: 1,
        overflow: "hidden",
        transform: "translateY(0)",
        transition:
          "max-height 0.26s ease, opacity 0.16s ease, transform 0.26s ease",
      },

      // 스크롤을 내리면 라벨만 숨기고 기존 아이콘과 추가 버튼은 유지합니다.
      '&[data-compact="true"]': {
        left: 24,
        right: 24,
        height: 57,

        "& > ul > li > a, & > ul > li > button": {
          rowGap: 0,
        },

        "& .move-loc": {
          maxHeight: 0,
          opacity: 0,
          transform: "translateY(5px)",
        },
      },

      "@media (prefers-reduced-motion: reduce)": {
        transition: "none",
        "& > ul::before, & > ul > li > a, & > ul > li > button, & .move-loc": {
          transition: "none",
        },
      },
    },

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
    color: "var(--color-primary)",
    fontWeight: 600,
  },
});

export const MobileProfile = styled.div({
  position: "relative",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",

  padding: 8,
  backgroundColor: "var(--color-primary)",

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
    color: "var(--color-primary)",
    fontWeight: 600,
  },
});
