import { useEffect, useId, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  Briefcase,
  Heart,
  // LockKeyhole,
  Plus,
  Search,
  UserRound,
} from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";
import { LinkStyle, MobileProfile, NavStyle, UlStyle } from "./mobileStyle";
import { useBannerHeight } from "./useBannerHeight";

type LoginNotice = "trip" | "saved" | null;

// 페이지마다 하단 메뉴가 새로 그려지므로, 직전에 선택돼 있던 위치를 기억해 두었다가
// 새 메뉴가 그 위치에서 시작해 현재 메뉴로 미끄러지듯 이동하게 합니다.
let lastActiveIndex: number | undefined;

interface MobileNavContentProps {
  pathname: string;
  isLoggedIn: boolean;
}

export default function MobileNav() {
  const { pathname } = useLocation();
  const { user } = useAuth();

  const isLoggedIn = Boolean(user);

  return <MobileNavContent pathname={pathname} isLoggedIn={isLoggedIn} />;
}

function MobileNavContent({ pathname, isLoggedIn }: MobileNavContentProps) {
  // 경로 전환 시 NavStyle을 재마운트하지 않아 활성 배경이 부드럽게 이동합니다.
  const scope = `${pathname}-${isLoggedIn}`;
  const [menuState, setMenuState] = useState<{
    scope: string;
    notice: LoginNotice;
    compact: boolean;
  }>({ scope, notice: null, compact: false });

  if (menuState.scope !== scope) {
    setMenuState({ scope, notice: null, compact: false });
  }

  const { notice, compact } = menuState;
  const navRef = useBannerHeight("bottom");
  const noticeId = useId();

  const isAddPage =
    pathname === "/trips/new" || pathname.startsWith("/trips/new/");

  const isTravelPage =
    !isAddPage &&
    (pathname === "/" ||
      pathname === "/schedule" ||
      pathname.startsWith("/trips/") ||
      // 여행 상세(일정·지도·예산·체크리스트)도 '내 여행' 메뉴에 속합니다.
      pathname.startsWith("/trip-schedule/"));

  const isSearchPage =
    pathname === "/search" || pathname.startsWith("/search/");

  const isSavedPage = pathname === "/saved" || pathname.startsWith("/saved/");

  const isProfilePage =
    pathname === "/mypage" || pathname.startsWith("/mypage/");

  // 기존 메뉴 배치 순서: 내 여행, 검색, 새 여행, 좋아요, 프로필
  const activeIndex = isTravelPage
    ? 0
    : isSearchPage
      ? 1
      : isAddPage && isLoggedIn
        ? 2
        : isSavedPage && isLoggedIn
          ? 3
          : isProfilePage
            ? 4
            : undefined;

  const [displayIndex, setDisplayIndex] = useState(
    () => lastActiveIndex ?? activeIndex,
  );

  useEffect(() => {
    lastActiveIndex = activeIndex;
    if (displayIndex === activeIndex) return;

    // 이전 위치가 한 번 그려진 다음 프레임에 새 위치로 바꿔 transition을 실행합니다.
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setDisplayIndex(activeIndex));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [activeIndex, displayIndex]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const transitionDuration = 340;
    let scroller: Element | null = document.scrollingElement;
    let lastTop = scroller?.scrollTop ?? 0;
    let direction = 0;
    let distance = 0;
    let collapsed = false;
    let lockedUntil = 0;
    let unlockTimer: number | undefined;

    const updateCompact = (next: boolean) => {
      if (collapsed === next) return;
      collapsed = next;
      distance = 0;
      direction = 0;
      // 배너 높이 변경으로 발생하는 보정 스크롤은 전환 도중 무시합니다.
      lockedUntil = performance.now() + transitionDuration;
      window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(() => {
        if (mobile.matches && scroller && scroller.scrollTop <= 4) {
          updateCompact(false);
        }
      }, transitionDuration);
      setMenuState((previous) =>
        previous.scope === scope ? { ...previous, compact: next } : previous,
      );
    };

    const handleScroll = (event: Event) => {
      if (!mobile.matches) return;

      const target =
        event.target === document || event.target === window
          ? document.scrollingElement
          : event.target;

      if (!(target instanceof Element)) return;
      if (
        navRef.current?.contains(target) ||
        target.closest('dialog, [role="dialog"], [aria-modal="true"]')
      ) {
        return;
      }

      // window 스크롤뿐 아니라 페이지 내부 스크롤 영역도 감지합니다.
      if (target.scrollHeight <= target.clientHeight + 1) return;
      const top = Math.max(0, target.scrollTop);

      if (scroller !== target) {
        scroller = target;
        lastTop = top;
        direction = 0;
        distance = 0;
        if (top <= 4 && performance.now() >= lockedUntil) {
          updateCompact(false);
        }
        return;
      }

      const delta = top - lastTop;
      lastTop = top;
      if (performance.now() < lockedUntil) return;

      if (top <= 4) {
        updateCompact(false);
        direction = 0;
        distance = 0;
        return;
      }

      if (delta === 0) return;
      const nextDirection = delta > 0 ? 1 : -1;

      if (nextDirection !== direction) {
        direction = nextDirection;
        distance = 0;
      }

      distance += Math.abs(delta);
      if (direction === 1 && distance >= 18) {
        updateCompact(true);
      } else if (direction === -1 && distance >= 12) {
        updateCompact(false);
      }
    };

    const handleMediaChange = () => {
      if (!mobile.matches) updateCompact(false);
      scroller = document.scrollingElement;
      lastTop = scroller?.scrollTop ?? 0;
      distance = 0;
      direction = 0;
    };

    // scroll은 버블링되지 않으므로 capture로 내부 스크롤도 받습니다.
    window.addEventListener("scroll", handleScroll, {
      capture: true,
      passive: true,
    });
    mobile.addEventListener("change", handleMediaChange);

    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      mobile.removeEventListener("change", handleMediaChange);
      window.clearTimeout(unlockTimer);
    };
  }, [scope, navRef]);

  useEffect(() => {
    if (!notice) return;

    const timer = window.setTimeout(() => {
      setMenuState((previous) => ({ ...previous, notice: null }));
    }, 3000);

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navRef.current?.contains(event.target)
      ) {
        setMenuState((previous) => ({ ...previous, notice: null }));
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuState((previous) => ({ ...previous, notice: null }));
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [notice, navRef]);

  const closeNotice = () => {
    setMenuState((previous) => ({ ...previous, notice: null }));
  };

  const toggleNotice = (target: Exclude<LoginNotice, null>) => {
    setMenuState((previous) => ({
      ...previous,
      notice: previous.notice === target ? null : target,
    }));
  };

  return (
    <NavStyle
      ref={navRef}
      aria-label="주 메뉴"
      data-compact={compact ? "true" : "false"}
      data-active-index={displayIndex}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget;

        if (
          !(nextTarget instanceof Node) ||
          !event.currentTarget.contains(nextTarget)
        ) {
          closeNotice();
        }
      }}
    >
      {notice && !isLoggedIn && (
        <div
          id={noticeId}
          className="login-notice"
          data-target={notice}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {notice === "trip"
            ? "로그인 후 여행을 만들 수 있어요"
            : "로그인 후 좋아요를 저장할 수 있어요"}
        </div>
      )}

      <UlStyle>
        {/* 내 여행 */}
        <li className="nav-trip">
          <LinkStyle
            to="/"
            className={isTravelPage ? "is-selected" : ""}
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={closeNotice}
          >
            <span className="nav-icon">
              <Briefcase size={23} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="move-loc">내 여행</span>
          </LinkStyle>
        </li>

        {/* 검색 */}
        <li className="nav-search">
          <LinkStyle
            to="/search"
            className={isSearchPage ? "is-selected" : ""}
            aria-current={pathname === "/search" ? "page" : undefined}
            onClick={closeNotice}
          >
            <span className="nav-icon">
              <Search size={23} aria-hidden="true" />
            </span>
            <span className="move-loc">검색</span>
          </LinkStyle>
        </li>

        {/* 새 여행 만들기 */}
        <li className="nav-add">
          {isLoggedIn ? (
            <Link
              className="new-trip-link"
              to="/trips/new"
              aria-current={pathname === "/trips/new" ? "page" : undefined}
              onClick={closeNotice}
            >
              <MobileProfile className="profile-container">
                <Plus size={25} strokeWidth={3} aria-hidden="true" />
              </MobileProfile>
              <span className="sr-only">새 여행 만들기</span>
            </Link>
          ) : (
            <button
              className="new-trip-link"
              type="button"
              aria-disabled="true"
              aria-label="새 여행 만들기, 로그인 필요"
              aria-describedby={notice === "trip" ? noticeId : undefined}
              onClick={() => toggleNotice("trip")}
            >
              <MobileProfile className="profile-container is-disabled">
                <Plus size={25} strokeWidth={3} aria-hidden="true" />
              </MobileProfile>
            </button>
          )}
        </li>

        {/* 좋아요 */}
        <li className="nav-saved">
          {isLoggedIn ? (
            <LinkStyle
              to="/saved"
              className={isSavedPage ? "is-selected" : ""}
              aria-current={pathname === "/saved" ? "page" : undefined}
              onClick={closeNotice}
            >
              <span className="nav-icon">
                <Heart size={23} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="move-loc">좋아요</span>
            </LinkStyle>
          ) : (
            <button
              className="guest-saved-button"
              type="button"
              aria-disabled="true"
              aria-label="좋아요, 로그인 필요"
              aria-describedby={notice === "saved" ? noticeId : undefined}
              onClick={() => toggleNotice("saved")}
            >
              <span className="nav-icon saved-icon">
                <Heart size={23} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="move-loc">좋아요</span>
            </button>
          )}
        </li>

        {/* 프로필 */}
        <li className="nav-profile">
          <LinkStyle
            to="/mypage/profile"
            className={isProfilePage ? "is-selected" : ""}
            aria-current={pathname === "/mypage/profile" ? "page" : undefined}
            onClick={closeNotice}
          >
            <span className="nav-icon">
              <UserRound size={23} strokeWidth={1.3} aria-hidden="true" />
            </span>
            <span className="move-loc">프로필</span>
          </LinkStyle>
        </li>
      </UlStyle>
    </NavStyle>
  );
}
