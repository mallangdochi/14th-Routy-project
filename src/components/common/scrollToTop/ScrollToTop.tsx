import { useEffect, useState, type RefObject } from "react";
import { ArrowUp } from "lucide-react";
import { FloatingButton } from "./ScrollToTopStyle";

type Props = {
  scrollRef?: RefObject<HTMLElement | null>;
  threshold?: number;
};

function getScrollTarget(element?: HTMLElement | null): HTMLElement | Window {
  for (let current = element; current; current = current.parentElement) {
    if (current === document.body || current === document.documentElement) break;

    const { overflowY } = window.getComputedStyle(current);

    if (
      /^(auto|scroll|overlay)$/.test(overflowY) &&
      current.scrollHeight > current.clientHeight
    ) {
      return current;
    }
  }

  return window;
}

export default function ScrollToTop({
  scrollRef,
  threshold = 200,
}: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = (event?: Event) => {
      const target = getScrollTarget(scrollRef?.current);

      if (event?.type === "scroll") {
        const source = event.target;
        const anchor = scrollRef?.current;
        const isPageScroll = source === window || source === document;
        const isContentScroll =
          anchor && source instanceof HTMLElement && source.contains(anchor);

        if (!isPageScroll && !isContentScroll) return;
      }

      const scrollTop =
        target instanceof Window ? target.scrollY : target.scrollTop;

      setVisible(scrollTop >= threshold);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);
    };
  }, [scrollRef, threshold]);

  const scrollToTop = () => {
    const target = getScrollTarget(scrollRef?.current);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    target.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <FloatingButton
      type="button"
      visible={visible}
      onClick={scrollToTop}
      aria-label="최상단으로 이동"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp size={22} strokeWidth={2} aria-hidden="true" />
    </FloatingButton>
  );
}
