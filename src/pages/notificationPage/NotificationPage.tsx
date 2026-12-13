import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { decideTripJoinRequest } from "../../api/tripSharing";
import {
  dismissNotifications,
  restoreNotifications,
} from "../../api/notifications";
import {
  refreshNotifications,
  updateNotificationItems,
  useNotificationState,
} from "../../components/notification/notificationLiveStore";
import type { NotificationItem } from "../../components/notification/notification.types";
import MainSidebar from "../../components/MainSidebar/MainSidebar";
import MobileHeader from "../../components/mobileBanner/MobileHeader";
import MobileNav from "../../components/mobileBanner/MobileFooter";
import Scrollbar from "../../components/scrollbar/Scrollbar";
import ScrollToTop from "../../components/common/scrollToTop/ScrollToTop";
import Notification, {
  type NotificationProps,
} from "../../components/notification/Notification";
import * as S from "./notificationPageStyle";

const mobileQuery = "(max-width: 767px)";

const subscribe = (notify: () => void) => {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

const getMobile = () => window.matchMedia(mobileQuery).matches;
const getServerMobile = () => false;

export default function NotificationPage() {
  const { user, loading: authLoading, error: authError } = useAuth();
  const state = useNotificationState();
  const userId = user?.id ?? "";
  const current = state.userId === userId;

  const props: NotificationProps = {
    items: current ? state.items : [],
    loading:
      (authLoading && !userId) ||
      (Boolean(userId) && (!current || state.loading)),
    error:
      authError ||
      (!userId && !authLoading
        ? "로그인 후 알림을 확인해주세요."
        : current
          ? state.error
          : ""),
    onRetry: () => {
      void refreshNotifications();
    },
    onDecision: async (item, decision) => {
      const requestId = item.requestId;
      if (!requestId) {
        throw new Error("승인 요청 ID를 확인하지 못했습니다.");
      }

      const result = await decideTripJoinRequest(
        item.tripId,
        requestId,
        decision === "approved",
      );

      if (
        result.tripId !== item.tripId ||
        result.requestId !== requestId ||
        result.status !== decision
      ) {
        throw new Error("승인 처리 결과를 확인하지 못했습니다.");
      }

      updateNotificationItems(userId, (items) =>
        items.map((entry) =>
          entry.id === item.id
            ? {
                ...entry,
                status: result.status,
                decidedAt: new Date().toISOString(),
              }
            : entry,
        ),
      );
      void refreshNotifications();
    },
    onDelete: async (item) => {
      await dismissNotifications([item.id]);
      updateNotificationItems(userId, (items) =>
        items.filter((entry) => entry.id !== item.id),
      );
    },
    onRestore: async (items: NotificationItem[]) => {
      await restoreNotifications(items.map((item) => item.id));
      updateNotificationItems(userId, (previous) =>
        [
          ...previous.filter(
            (entry) => !items.some((item) => item.id === entry.id),
          ),
          ...items,
        ].sort((a, b) => Date.parse(b.requestedAt) - Date.parse(a.requestedAt)),
      );
    },
  };

  const mobile = useSyncExternalStore(subscribe, getMobile, getServerMobile);
  const pageRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    let frame = 0;
    let track: HTMLElement | null = null;
    const resizeObserver = new ResizeObserver(() => schedule());

    const measure = () => {
      const next = root.querySelector<HTMLElement>("[role='tablist']");
      if (!next) return;
      if (next !== track) {
        track = next;
        resizeObserver.disconnect();
        resizeObserver.observe(next);
        next.querySelectorAll<HTMLElement>("[role='tab']").forEach((tab) => {
          resizeObserver.observe(tab);
        });
      }
      const active = next.querySelector<HTMLElement>(
        "[role='tab'][aria-selected='true']",
      );
      if (!active) return;
      const trackRect = next.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      next.style.setProperty(
        "--notification-indicator-left",
        `${activeRect.left - trackRect.left + next.scrollLeft}px`,
      );
      next.style.setProperty(
        "--notification-indicator-width",
        `${activeRect.width}px`,
      );
      next.dataset.indicatorReady = "true";
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    const observer = new MutationObserver(schedule);
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-selected"],
    });
    root.addEventListener("click", schedule, true);
    window.addEventListener("resize", schedule);
    measure();

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      root.removeEventListener("click", schedule, true);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const bindings = mobile
      ? ([
          [headerRef.current, "--notification-header-height"],
          [navRef.current, "--notification-nav-height"],
        ] as const)
      : ([[sidebarRef.current, "--notification-sidebar-width"]] as const);

    const measure = () => {
      for (const [wrapper, property] of bindings) {
        const element = wrapper?.firstElementChild;
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        const value =
          property === "--notification-sidebar-width"
            ? rect.width
            : rect.height;

        if (value > 0) {
          page.style.setProperty(property, `${value}px`);
        }
      }
    };

    const observer = new ResizeObserver(measure);
    for (const [wrapper] of bindings) {
      if (wrapper?.firstElementChild) {
        observer.observe(wrapper.firstElementChild);
      }
    }

    measure();
    return () => observer.disconnect();
  }, [mobile]);

  return (
    <S.Page ref={pageRef}>
      {mobile ? (
        <>
          <S.MobileTop ref={headerRef}>
            <MobileHeader />
          </S.MobileTop>
          <S.MobileBottom ref={navRef}>
            <MobileNav />
          </S.MobileBottom>
        </>
      ) : (
        <S.DesktopNavigation ref={sidebarRef}>
          <MainSidebar />
        </S.DesktopNavigation>
      )}

      <S.Main as={Scrollbar} ref={mainRef} role="main">
        <Notification key={userId || "guest"} {...props} />
      </S.Main>
      <ScrollToTop scrollRef={mainRef} />
    </S.Page>
  );
}
