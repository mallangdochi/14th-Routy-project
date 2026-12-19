import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ArrowLeft,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  X,
} from "lucide-react";
import { DateRangePickerStyle, DateRangeModalStyle } from "./PickerStyle";

export type DateRangeValue = { startDate: string; endDate: string };

export type DateRangePickerProps = {
  value: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
  label?: string;
  startLabel?: string;
  endLabel?: string;
  min?: string;
  max?: string;
  disabled?: boolean;
  className?: string;
  startName?: string;
  endName?: string;
};

const subscribeViewport = (notify: () => void) => {
  const query = window.matchMedia("(max-width: 767px)");
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

const getMobile = () => window.matchMedia("(max-width: 767px)").matches;
const getServerMobile = () => false;

type Field = "start" | "end";

// 달력 → 월 선택 → 연도 선택 순서로 한 단계씩 들어가고 나온다
type View = "days" | "months" | "years";

const Triangle = ({ up }: { up?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path d={up ? "M12 7l6 9H6z" : "M12 17l-6-9h12z"} fill="currentColor" />
  </svg>
);

const pad = (n: number) => String(n).padStart(2, "0");

const toValue = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const parse = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return toValue(date) === value ? date : null;
};

const display = (value: string) =>
  value ? value.replaceAll("-", ". ") : "날짜 선택";

const short = (value: string) => {
  const date = parse(value);
  return date ? `${date.getMonth() + 1}월 ${date.getDate()}일` : "";
};

const nights = (start: string, end: string) =>
  (Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) /
  86400000;

export default function DateRangePicker({
  value,
  onChange,
  label = "여행 날짜",
  startLabel = "시작일",
  endLabel = "종료일",
  min = toValue(new Date()),
  max,
  disabled = false,
  className,
  startName,
  endName,
}: DateRangePickerProps) {
  const id = useId();

  const mobile = useSyncExternalStore(
    subscribeViewport,
    getMobile,
    getServerMobile,
  );

  const [requestedOpen, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState<Field>("start");
  const [draft, setDraft] = useState<DateRangeValue>({
    startDate: "",
    endDate: "",
  });
  const [hoverDate, setHoverDate] = useState("");

  const [view, setView] = useState<View>("days");
  // 연·월 선택을 연 달력 칸(0: 왼쪽, 1: 오른쪽)
  const [viewOffset, setViewOffset] = useState(0);
  const [pickYear, setPickYear] = useState(() => new Date().getFullYear());
  const [decade, setDecade] = useState(
    () => Math.floor(new Date().getFullYear() / 10) * 10,
  );

  const [baseMonth, setBaseMonth] = useState(() => {
    const date = parse(value.startDate) ?? parse(min) ?? new Date();
    return new Date(date.getFullYear(), date.getMonth(), 1);
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDialogElement>(null);

  const open = requestedOpen && !disabled;

  const committedComplete = Boolean(
    parse(value.startDate) &&
    parse(value.endDate) &&
    value.endDate >= value.startDate,
  );

  const committedNights = committedComplete
    ? nights(value.startDate, value.endDate)
    : null;

  const allowed = (candidate: string) =>
    (!min || candidate >= min) && (!max || candidate <= max);

  const complete = Boolean(
    parse(draft.startDate) &&
    parse(draft.endDate) &&
    draft.endDate >= draft.startDate &&
    allowed(draft.startDate) &&
    allowed(draft.endDate),
  );

  const duration = complete ? nights(draft.startDate, draft.endDate) : null;

  const rangeEnd =
    draft.endDate ||
    (active === "end" && hoverDate >= draft.startDate ? hoverDate : "");

  const close = () => {
    setOpen(false);
    setView("days");
    setHoverDate("");
  };

  const openPanel = () => {
    const startDate = parse(value.startDate) ? value.startDate : "";

    const endDate =
      startDate && parse(value.endDate) && value.endDate >= startDate
        ? value.endDate
        : "";

    setDraft({ startDate, endDate });

    const date = parse(startDate) ?? parse(min) ?? new Date();

    setBaseMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    setActive(startDate && !endDate ? "end" : "start");
    setHoverDate("");
    setView("days");
    setMounted(true);
    setOpen(true);
  };

  const choose = (candidate: string) => {
    if (active === "start" || !draft.startDate || candidate < draft.startDate) {
      setDraft({ startDate: candidate, endDate: "" });
      setActive("end");
    } else {
      setDraft((previous) => ({ ...previous, endDate: candidate }));
      setActive("start");
    }

    setHoverDate("");
  };

  const move = (step: number) =>
    setBaseMonth(
      (previous) =>
        new Date(previous.getFullYear(), previous.getMonth() + step, 1),
    );

  const today = new Date();
  const minYear = parse(min ?? "")?.getFullYear();
  const maxYear = parse(max ?? "")?.getFullYear();

  // 그 달 전체가 선택 가능 범위 밖이면 막는다
  const monthDisabled = (year: number, month: number) =>
    (!!min && toValue(new Date(year, month + 1, 0)) < min) ||
    (!!max && toValue(new Date(year, month, 1)) > max);

  const yearDisabled = (year: number) =>
    (minYear !== undefined && year < minYear) ||
    (maxYear !== undefined && year > maxYear);

  const openMonthView = (offset: number) => {
    const date = new Date(
      baseMonth.getFullYear(),
      baseMonth.getMonth() + offset,
      1,
    );

    setViewOffset(offset);
    setPickYear(date.getFullYear());
    setView("months");
  };

  const openYearView = () => {
    setDecade(Math.floor(pickYear / 10) * 10);
    setView("years");
  };

  const pickMonth = (month: number) => {
    // 고른 달이 연·월 선택을 연 달력 칸에 오도록 기준 달을 맞춘다
    setBaseMonth(new Date(pickYear, month - (mobile ? 0 : viewOffset), 1));
    setView("days");
  };

  const pickYearValue = (year: number) => {
    setPickYear(year);
    setView("months");
  };

  const goBack = () => setView(view === "years" ? "months" : "days");

  const apply = () => {
    if (!complete) return;

    onChange({ ...draft });
    close();
  };

  useLayoutEffect(() => {
    if (!mounted) return;

    const dialog = popupRef.current;
    const trigger = triggerRef.current;

    if (!dialog) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflowY;
    const previousGutter = root.style.scrollbarGutter;
    const hasScrollbar = window.innerWidth > root.clientWidth;

    if (hasScrollbar && getComputedStyle(root).scrollbarGutter === "auto") {
      root.style.scrollbarGutter = "stable";
    }
    root.style.overflowY = "hidden";

    if (!dialog.open) {
      if (getMobile()) {
        // Keep native autofocus on the stationary dialog during the slide.
        dialog.setAttribute("autofocus", "");
        dialog.showModal();
        dialog.removeAttribute("autofocus");
        dialog
          .querySelector<HTMLButtonElement>(".range-close")
          ?.focus({ preventScroll: true });
      } else {
        dialog.showModal();
      }
    }

    return () => {
      if (dialog.open) dialog.close();
      root.style.overflowY = previousOverflow;
      root.style.scrollbarGutter = previousGutter;

      if (trigger?.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted || open) return;

    // Release the dialog even if the exit animation is interrupted.
    const timeout = window.setTimeout(() => setMounted(false), 300);
    return () => window.clearTimeout(timeout);
  }, [mounted, open]);

  return (
    <DateRangePickerStyle className={className}>
      <span className="range-label" id={`${id}-label`}>
        {label}
      </span>

      <button
        ref={triggerRef}
        type="button"
        className="range-trigger"
        disabled={disabled}
        data-selected={committedComplete}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={mounted ? `${id}-popup` : undefined}
        onClick={openPanel}
      >
        <CalendarDays aria-hidden="true" />

        <span className="range-value" id={`${id}-value`}>
          {committedComplete ? (
            <>
              <span className="range-start-date">
                {display(value.startDate)}
              </span>
              <span className="range-end-date">
                <Minus size={1} strokeWidth={1.3} /> {display(value.endDate)}
              </span>
            </>
          ) : value.startDate ? (
            <>
              <span className="range-start-date">
                {display(value.startDate)}
              </span>
              <span className="range-end-date">- 종료일 선택</span>
            </>
          ) : (
            "여행 날짜를 선택해주세요"
          )}
        </span>
        {committedNights !== null && (
          <span className="range-trigger-duration">
            {committedNights === 0
              ? "당일 여행"
              : `${committedNights}박 ${committedNights + 1}일`}
          </span>
        )}

        <ChevronRight className="range-chevron" aria-hidden="true" />
      </button>

      {startName && (
        <input
          type="hidden"
          name={startName}
          value={value.startDate}
          disabled={disabled}
        />
      )}

      {endName && (
        <input
          type="hidden"
          name={endName}
          value={value.endDate}
          disabled={disabled}
        />
      )}

      {mounted && (
        <DateRangeModalStyle
          ref={popupRef}
          id={`${id}-popup`}
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-guide`}
          aria-modal="true"
          tabIndex={-1}
          data-open={open}
          onCancel={(event) => {
            event.preventDefault();
            if (view !== "days") {
              goBack();
              return;
            }
            close();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          onKeyDown={(event) => {
            if (
              !open ||
              event.nativeEvent.isComposing ||
              event.keyCode === 229
            ) {
              return;
            }

            if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              if (view !== "days") {
                goBack();
                return;
              }
              close();
              return;
            }

            if (event.key === "Enter" && complete && view === "days") {
              event.preventDefault();
              event.stopPropagation();

              if (!event.repeat) {
                apply();
              }

              return;
            }

            const dialog = event.currentTarget;

            const target = event.target;

            if (
              !(target instanceof HTMLButtonElement) ||
              !target.matches(".range-day")
            ) {
              return;
            }

            const steps: Record<string, number> = {
              ArrowLeft: -1,
              ArrowRight: 1,
              ArrowUp: -7,
              ArrowDown: 7,
            };

            const step = steps[event.key];

            if (!step) return;

            event.preventDefault();
            event.stopPropagation();

            const current = parse(target.dataset.date ?? "");

            if (!current) return;

            current.setDate(current.getDate() + step);

            const next = toValue(current);

            if (!allowed(next)) return;

            const focusDay = () => {
              dialog
                .querySelector<HTMLButtonElement>(
                  `.range-day[data-date="${next}"]:not(:disabled)`,
                )
                ?.focus({ preventScroll: true });
            };

            if (dialog.querySelector(`.range-day[data-date="${next}"]`)) {
              focusDay();
            } else {
              setBaseMonth(
                new Date(current.getFullYear(), current.getMonth(), 1),
              );
              requestAnimationFrame(focusDay);
            }
          }}
        >
          <div
            className="range-dialog-content"
            data-open={open}
            inert={!open}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget && !open) {
                setMounted(false);
              }
            }}
          >
            <div className="range-handle" aria-hidden="true" />

            <div className="range-heading">
              <h2 id={`${id}-title`}>여행 날짜 선택</h2>

              <button
                className="range-close"
                type="button"
                aria-label="날짜 선택 닫기"
                onClick={close}
              >
                <X aria-hidden="true" />
              </button>
            </div>

            <p className="range-guide" id={`${id}-guide`} aria-live="polite">
              {view === "months"
                ? "월을 선택해주세요"
                : view === "years"
                  ? "연도를 선택해주세요"
                  : `${active === "start" ? startLabel : endLabel}을 선택해주세요`}
            </p>

            <div className="range-selection">
              <button
                type="button"
                className="range-date-summary"
                aria-pressed={active === "start"}
                onClick={() => setActive("start")}
              >
                <span>{startLabel}</span>
                <strong>
                  {draft.startDate ? short(draft.startDate) : "선택"}
                </strong>
              </button>

              <span aria-hidden="true">→</span>

              <button
                type="button"
                className="range-date-summary"
                aria-pressed={active === "end"}
                disabled={!draft.startDate}
                onClick={() => setActive("end")}
              >
                <span>{endLabel}</span>
                <strong>{draft.endDate ? short(draft.endDate) : "선택"}</strong>
              </button>

              <span className="range-duration">
                {duration === null
                  ? "기간 선택"
                  : duration === 0
                    ? "당일 여행"
                    : `${duration}박 ${duration + 1}일`}
              </span>
            </div>

            <div className="range-months" data-view={view}>
              {view === "months" && (
                <div
                  className="range-ym"
                  role="group"
                  aria-label={`${pickYear}년 월 선택`}
                >
                  <div className="range-ym-head">
                    <button
                      type="button"
                      className="range-ym-back"
                      aria-label="달력으로 돌아가기"
                      onClick={goBack}
                    >
                      <ArrowLeft size={20} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      className="range-ym-title"
                      aria-label={`${pickYear}년, 연도 바꾸기`}
                      onClick={openYearView}
                    >
                      {pickYear}년
                    </button>

                    <div className="range-ym-steps">
                      <button
                        type="button"
                        className="range-nav"
                        aria-label="이전 연도"
                        disabled={yearDisabled(pickYear - 1)}
                        onClick={() => setPickYear(pickYear - 1)}
                      >
                        <Triangle up />
                      </button>
                      <button
                        type="button"
                        className="range-nav"
                        aria-label="다음 연도"
                        disabled={yearDisabled(pickYear + 1)}
                        onClick={() => setPickYear(pickYear + 1)}
                      >
                        <Triangle />
                      </button>
                    </div>
                  </div>

                  <div className="range-ym-grid">
                    {Array.from({ length: 12 }, (_, month) => {
                      const shown = new Date(
                        baseMonth.getFullYear(),
                        baseMonth.getMonth() + viewOffset,
                        1,
                      );

                      return (
                        <button
                          key={month}
                          type="button"
                          className="range-ym-cell"
                          aria-label={`${pickYear}년 ${month + 1}월`}
                          aria-pressed={
                            shown.getFullYear() === pickYear &&
                            shown.getMonth() === month
                          }
                          data-today={
                            today.getFullYear() === pickYear &&
                            today.getMonth() === month
                          }
                          disabled={monthDisabled(pickYear, month)}
                          onClick={() => pickMonth(month)}
                        >
                          <span>{month + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {view === "years" && (
                <div className="range-ym" role="group" aria-label="연도 선택">
                  <div className="range-ym-head">
                    <button
                      type="button"
                      className="range-ym-back"
                      aria-label="월 선택으로 돌아가기"
                      onClick={goBack}
                    >
                      <ArrowLeft size={20} aria-hidden="true" />
                    </button>

                    <strong className="range-ym-title">
                      {decade} - {decade + 9}
                    </strong>

                    <div className="range-ym-steps">
                      <button
                        type="button"
                        className="range-nav"
                        aria-label="이전 10년"
                        disabled={yearDisabled(decade - 1)}
                        onClick={() => setDecade(decade - 10)}
                      >
                        <Triangle up />
                      </button>
                      <button
                        type="button"
                        className="range-nav"
                        aria-label="다음 10년"
                        disabled={yearDisabled(decade + 10)}
                        onClick={() => setDecade(decade + 10)}
                      >
                        <Triangle />
                      </button>
                    </div>
                  </div>

                  <div className="range-ym-grid">
                    {Array.from({ length: 16 }, (_, index) => {
                      const year = decade - 2 + index;

                      return (
                        <button
                          key={year}
                          type="button"
                          className="range-ym-cell"
                          aria-label={`${year}년`}
                          aria-pressed={year === pickYear}
                          data-today={year === today.getFullYear()}
                          data-outside={year < decade || year > decade + 9}
                          disabled={yearDisabled(year)}
                          onClick={() => pickYearValue(year)}
                        >
                          <span>{year}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {view === "days" &&
                (mobile ? [0] : [0, 1]).map((offset) => {
                  const date = new Date(
                    baseMonth.getFullYear(),
                    baseMonth.getMonth() + offset,
                    1,
                  );

                  const year = date.getFullYear();
                  const month = date.getMonth();
                  const firstDay = date.getDay();
                  const count = new Date(year, month + 1, 0).getDate();

                  return (
                    <section
                      key={offset}
                      aria-label={`${year}년 ${month + 1}월`}
                    >
                      <div className="range-month-header">
                        {offset === 0 ? (
                          <button
                            className="range-nav"
                            type="button"
                            aria-label="이전 달"
                            onClick={() => move(-1)}
                          >
                            <ChevronLeft size={20} aria-hidden="true" />
                          </button>
                        ) : (
                          <span
                            className="range-nav-space"
                            aria-hidden="true"
                          />
                        )}

                        <button
                          type="button"
                          className="range-month-title"
                          aria-label={`${year}년 ${month + 1}월, 연도와 월 바꾸기`}
                          onClick={() => openMonthView(offset)}
                        >
                          {year}년 {month + 1}월
                          <ChevronDown size={16} aria-hidden="true" />
                        </button>

                        {mobile || offset === 1 ? (
                          <button
                            className="range-nav"
                            type="button"
                            aria-label="다음 달"
                            onClick={() => move(1)}
                          >
                            <ChevronRight size={20} aria-hidden="true" />
                          </button>
                        ) : (
                          <span
                            className="range-nav-space"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <div className="range-week" aria-hidden="true">
                        {["일", "월", "화", "수", "목", "금", "토"].map(
                          (day) => (
                            <span key={day}>{day}</span>
                          ),
                        )}
                      </div>

                      <div
                        className="range-days"
                        onPointerLeave={() => setHoverDate("")}
                      >
                        {Array.from(
                          {
                            length: mobile
                              ? Math.ceil((firstDay + count) / 7) * 7
                              : 42,
                          },
                          (_, index) => {
                            const day = index - firstDay + 1;

                            if (day < 1 || day > count) {
                              return <span key={index} aria-hidden="true" />;
                            }

                            const candidate = toValue(
                              new Date(year, month, day),
                            );

                            const inRange = Boolean(
                              draft.startDate &&
                              rangeEnd &&
                              candidate > draft.startDate &&
                              candidate < rangeEnd,
                            );

                            const hasRange = Boolean(
                              draft.startDate && rangeEnd > draft.startDate,
                            );

                            return (
                              <button
                                key={index}
                                className="range-day"
                                type="button"
                                data-date={candidate}
                                aria-label={`${year}년 ${month + 1}월 ${day}일`}
                                aria-pressed={
                                  candidate === draft.startDate ||
                                  candidate === draft.endDate
                                }
                                disabled={!allowed(candidate)}
                                data-in-range={inRange}
                                data-range-start={
                                  hasRange && candidate === draft.startDate
                                }
                                data-range-end={
                                  hasRange && candidate === rangeEnd
                                }
                                data-preview={
                                  !draft.endDate && candidate === rangeEnd
                                }
                                onPointerEnter={() => setHoverDate(candidate)}
                                onClick={() => choose(candidate)}
                              >
                                <span>{day}</span>
                              </button>
                            );
                          },
                        )}
                      </div>
                    </section>
                  );
                })}
            </div>

            <div className="range-bottom">
              <button
                type="button"
                className="range-reset"
                onClick={() => {
                  setDraft({ startDate: "", endDate: "" });
                  setHoverDate("");
                  setActive("start");
                }}
              >
                초기화
              </button>

              <button
                type="button"
                className="range-apply"
                disabled={!complete}
                onClick={apply}
              >
                날짜 선택 완료
              </button>
            </div>
          </div>
        </DateRangeModalStyle>
      )}
    </DateRangePickerStyle>
  );
}
