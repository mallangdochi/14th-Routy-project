import {
  useEffect,
  useState,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { ArrowUp } from "lucide-react";
import { FloatingButton, FloatingSpace } from "./ScrollToTopStyle";

type Props = {
  scrollRef?: RefObject<HTMLElement | null>;
  threshold?: number;
  // 기존 호출부와의 호환을 위해 유지합니다. 모바일에서는 회피하지 않고 여백을 확보합니다.
  avoidElement?: HTMLElement | null;
};

function getScrollTarget(element?: HTMLElement | null): HTMLElement | Window {
  for (let current = element; current; current = current.parentElement) {
    if (current === document.body || current === document.documentElement)
      break;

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
  const [spacerTarget, setSpacerTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");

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

      const shouldShow = scrollTop >= threshold;
      setVisible(shouldShow);

      // 실제 스크롤 컨테이너의 마지막에 여백을 추가합니다.
      // 페이지 전체가 스크롤 대상이면 body에 배치합니다.
      setSpacerTarget(
        mobile.matches && shouldShow
          ? target instanceof Window
            ? document.body
            : target
          : null,
      );
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", handleScroll);
    mobile.addEventListener("change", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);
      mobile.removeEventListener("change", handleScroll);
    };
  }, [scrollRef, threshold]);

  const scrollToTop = () => {
    const target = getScrollTarget(scrollRef?.current);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    target.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <>
      {spacerTarget &&
        createPortal(<FloatingSpace aria-hidden="true" />, spacerTarget)}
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
    </>
  );
}
