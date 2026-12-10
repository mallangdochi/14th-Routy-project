import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { ArrowUp } from "lucide-react";
import { FloatingButton } from "./ScrollToTopStyle";

type Props = {
  scrollRef?: RefObject<HTMLElement | null>;
  threshold?: number;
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
  avoidElement,
}: Props) {
  const [visible, setVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const button = buttonRef.current;
    if (!button || !avoidElement) return;

    const mobile = window.matchMedia("(max-width: 767px)");
    const gap = 4;

    const updatePosition = () => {
      const pagination = avoidElement.firstElementChild;
      let offset = 0;

      if (mobile.matches && pagination && pagination.getClientRects().length) {
        const rect = pagination.getBoundingClientRect();
        const buttonRect = button.getBoundingClientRect();
        // offsetTop은 CSS translate의 영향을 받지 않아 기본 위치를 유지합니다.
        const baseTop = button.offsetTop;
        const baseBottom = baseTop + button.offsetHeight;

        if (
          rect.width > 0 &&
          rect.height > 0 &&
          rect.bottom > 0 &&
          rect.top < document.documentElement.clientHeight &&
          rect.left < buttonRect.right + gap &&
          rect.right > buttonRect.left - gap &&
          rect.top < baseBottom + gap &&
          rect.bottom > baseTop - gap
        ) {
          offset = Math.ceil(baseBottom + gap - rect.top);
        }
      }

      const value = `${offset}px`;
      if (button.style.getPropertyValue("--scroll-top-offset") !== value) {
        button.style.setProperty("--scroll-top-offset", value);
      }
      // 위로 이동할 때는 즉시 충돌을 피하고, 복귀할 때만 부드럽게 전환합니다.
      button.toggleAttribute("data-returning", offset === 0);
    };

    const observer = new ResizeObserver(updatePosition);
    const observeLayout = () => {
      observer.disconnect();
      if (avoidElement.parentElement)
        observer.observe(avoidElement.parentElement);
      if (avoidElement.firstElementChild)
        observer.observe(avoidElement.firstElementChild);
      if (scrollRef?.current) observer.observe(scrollRef.current);
      updatePosition();
    };
    const mutationObserver = new MutationObserver(observeLayout);
    mutationObserver.observe(avoidElement, { childList: true });
    observeLayout();

    window.addEventListener("scroll", updatePosition, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", updatePosition);
    mobile.addEventListener("change", updatePosition);
    window.visualViewport?.addEventListener("resize", updatePosition);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
      mobile.removeEventListener("change", updatePosition);
      window.visualViewport?.removeEventListener("resize", updatePosition);
      button.style.removeProperty("--scroll-top-offset");
      button.removeAttribute("data-returning");
    };
  }, [avoidElement, scrollRef]);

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
      "(prefers-reduced-motion: reduce)",
    ).matches;

    target.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <FloatingButton
      ref={buttonRef}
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
