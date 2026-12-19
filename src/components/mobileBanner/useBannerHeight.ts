import { useLayoutEffect, useRef } from "react";

type BannerPosition = "top" | "bottom";

const variables = {
  top: "--mobile-header-height",
  bottom: "--mobile-footer-height",
} as const;

// 두 하단 배너가 교체되는 순간에도 이전 배너의 정리가
// 새 배너의 높이를 지우지 않도록 등록 상태를 관리합니다.
const active = {
  top: new Map<HTMLElement, number>(),
  bottom: new Map<HTMLElement, number>(),
};

function publishHeight(position: BannerPosition) {
  const root = document.documentElement;
  const heights = active[position];
  const variable = variables[position];

  if (heights.size === 0) {
    root.style.removeProperty(variable);
    return;
  }

  const value = `${Math.max(0, ...heights.values())}px`;
  if (root.style.getPropertyValue(variable) !== value) {
    root.style.setProperty(variable, value);
  }
}

export function useBannerHeight(position: BannerPosition) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const mobile = window.matchMedia("(max-width: 767px)");
    let disposed = false;

    const updateHeight = () => {
      if (disposed) return;

      const style = window.getComputedStyle(element);
      const visible =
        mobile.matches &&
        element.isConnected &&
        element.getClientRects().length > 0 &&
        style.visibility !== "hidden" &&
        style.visibility !== "collapse" &&
        style.position === "fixed";

      // 하단의 bottom 값에는 기존 20px과 safe-area가 이미 포함됩니다.
      const offset = Math.max(0, Number.parseFloat(style[position]) || 0);
      const height = visible
        ? Math.ceil(element.getBoundingClientRect().height + offset)
        : 0;

      active[position].set(element, height);
      publishHeight(position);
    };

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateHeight)
        : null;

    observer?.observe(element, { box: "border-box" });
    mobile.addEventListener("change", updateHeight);
    window.addEventListener("resize", updateHeight);
    const viewport = window.visualViewport;
    viewport?.addEventListener("resize", updateHeight);

    updateHeight();

    return () => {
      disposed = true;
      observer?.disconnect();
      mobile.removeEventListener("change", updateHeight);
      window.removeEventListener("resize", updateHeight);
      viewport?.removeEventListener("resize", updateHeight);
      active[position].delete(element);
      publishHeight(position);
    };
  }, [position]);

  return ref;
}
