"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from "react";
import type { Week } from "../locale/types";
import { dateDefaults } from "../locale/defaults/date";
import { useI18n } from "../locale/runtime";
import {
  buildMonthHeightOffsets,
  calendarPeriodStart,
  findMonthOffsetIndex,
  getMonthRowCount,
} from "./calendar-grid-layout";
import { moveCalendarFocus } from "./calendar-keyboard";
import {
  useCalendarViewport,
  type CalendarViewportProps,
} from "./use-calendar-viewport";

function monthSerial(point: { year(): number; month(): number }): number {
  return point.year() * 12 + point.month();
}

export function CalendarMonths(
  props: CalendarViewportProps & { useVirtualScroll?: boolean },
) {
  const { message } = useI18n(dateDefaults);
  const weekdays = message("datePickerWeekDict");
  const isWeek = props.type === "week";
  const defaultSpan = 12;
  const {
    civil,
    anchor,
    hasMin,
    hasMax,
    minimum,
    maximum,
    extendPast,
    extendFuture,
    activeSelected,
    rangeFrom,
    rangeTo,
    navigate,
    renderDay,
    choose,
  } = useCalendarViewport(props, defaultSpan);
  const weekStartsOn = props.dayStartOfWeek ?? 0;
  const base = minimum.startOf("month");
  const baseSerial = monthSerial(base);
  const total = Math.max(0, maximum.startOf("month").diff(base, "month") + 1);
  const index = Math.max(
    0,
    Math.min(total - 1, anchor.startOf("month").diff(base, "month")),
  );
  const targetSerial = baseSerial + index;
  const scroller = useRef<HTMLDivElement>(null);
  const observedSerial = useRef<number | null>(null);
  const pendingPrepend = useRef(0);
  const scrollbarDragging = useRef(false);
  const cleanupDragListeners = useRef<(() => void) | null>(null);
  // Reconcile the native scroll position even when a controlled parent declines navigation.
  const [scrollRequest, reconcileScroll] = useReducer(
    (request: number) => request + 1,
    0,
  );
  const [metrics, setMetrics] = useState({
    overhead: 320,
    rowHeight: 0,
    viewport: 320,
  });
  const prevLayout = useRef({
    min: props.min,
    max: props.max,
    overhead: metrics.overhead,
    rowHeight: metrics.rowHeight,
  });
  const [scrollSerial, setScrollSerial] = useState(targetSerial);
  const [prevTargetSerial, setPrevTargetSerial] = useState(targetSerial);
  if (prevTargetSerial !== targetSerial) {
    setPrevTargetSerial(targetSerial);
    if (scrollSerial !== targetSerial) {
      setScrollSerial(targetSerial);
    }
  }
  const effectiveScrollSerial =
    prevTargetSerial !== targetSerial ? targetSerial : scrollSerial;
  const scrollIndex = effectiveScrollSerial - baseSerial;
  const baseKey = base.format("YYYY-MM");
  const offsets = useMemo(
    () =>
      buildMonthHeightOffsets(
        base,
        total,
        weekStartsOn,
        metrics.overhead,
        metrics.rowHeight,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [baseKey, total, weekStartsOn, metrics.overhead, metrics.rowHeight],
  );
  const averageHeight = Math.max(1, metrics.overhead + 5 * metrics.rowHeight);
  const hasMonths = total > 0;

  useLayoutEffect(() => {
    const element = scroller.current!;
    const measure = () => {
      const monthEl = element.querySelector<HTMLElement>("[data-month]");
      let overhead = 320;
      let rowHeight = 0;
      if (monthEl?.offsetHeight) {
        const gridEl = monthEl.querySelector<HTMLElement>(
          ".mp-calendar-viewport__grid, .mp-calendar-viewport__weeks",
        );
        const rows = Number(monthEl.dataset.rows) || 5;
        if (gridEl?.offsetHeight) {
          rowHeight = gridEl.offsetHeight / rows;
          overhead = Math.max(0, monthEl.offsetHeight - gridEl.offsetHeight);
        } else {
          overhead = monthEl.offsetHeight;
        }
      }
      const viewport = element.clientHeight || 320;
      setMetrics((previous) =>
        previous.overhead === overhead &&
        previous.rowHeight === rowHeight &&
        previous.viewport === viewport
          ? previous
          : { overhead, rowHeight, viewport },
      );
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    const month = element.querySelector("[data-month]");
    if (month) observer.observe(month);
    return () => observer.disconnect();
  }, [hasMonths, isWeek, props.useVirtualScroll]);

  useLayoutEffect(() => {
    const element = scroller.current!;
    const boundsChanged =
      prevLayout.current.min !== props.min ||
      prevLayout.current.max !== props.max;
    const metricsChanged =
      prevLayout.current.overhead !== metrics.overhead ||
      prevLayout.current.rowHeight !== metrics.rowHeight;
    prevLayout.current = {
      min: props.min,
      max: props.max,
      overhead: metrics.overhead,
      rowHeight: metrics.rowHeight,
    };

    if (pendingPrepend.current > 0) {
      const shift = pendingPrepend.current;
      pendingPrepend.current = 0;
      element.scrollTop += offsets[shift] ?? 0;
      if (boundsChanged || observedSerial.current !== targetSerial) {
        element.scrollTop = offsets[index] ?? 0;
        observedSerial.current = targetSerial;
        if (scrollSerial !== targetSerial) {
          setScrollSerial(targetSerial);
        }
      } else {
        const landed = findMonthOffsetIndex(offsets, element.scrollTop);
        const landedSerial = baseSerial + landed;
        if (scrollSerial !== landedSerial) {
          setScrollSerial(landedSerial);
        }
      }
      return;
    }

    if (
      observedSerial.current === null ||
      boundsChanged ||
      observedSerial.current !== targetSerial
    ) {
      element.scrollTop = offsets[index] ?? 0;
      observedSerial.current = targetSerial;
      if (scrollSerial !== targetSerial) {
        setScrollSerial(targetSerial);
      }
      return;
    }

    if (metricsChanged && total > 0) {
      const currentIdx = Math.max(
        0,
        Math.min(total - 1, observedSerial.current - baseSerial),
      );
      element.scrollTop = offsets[currentIdx] ?? 0;
      const currentSerial = baseSerial + currentIdx;
      if (scrollSerial !== currentSerial) {
        setScrollSerial(currentSerial);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    index,
    targetSerial,
    baseSerial,
    offsets,
    scrollRequest,
    props.min,
    props.max,
    metrics.overhead,
    metrics.rowHeight,
  ]);

  useEffect(() => () => cleanupDragListeners.current?.(), []);

  const activeWindowIndex = Math.min(total - 1, Math.max(0, scrollIndex));
  const first =
    props.useVirtualScroll === false
      ? 0
      : Math.max(0, activeWindowIndex - 1);
  const count =
    props.useVirtualScroll === false
      ? total
      : Math.min(
          total - first,
          Math.ceil(metrics.viewport / averageHeight) + 3,
        );
  const topSpacerHeight = offsets[first] ?? 0;
  const bottomSpacerHeight = Math.max(
    0,
    (offsets[total] ?? 0) - (offsets[Math.min(total, first + count)] ?? 0),
  );

  const latestBoundaryCheck = useRef<() => void>(() => {});
  useLayoutEffect(() => {
    latestBoundaryCheck.current = () => {
      const el = scroller.current;
      if (!el || props.readonly || scrollbarDragging.current) return;
      const next = findMonthOffsetIndex(offsets, el.scrollTop);
      const step = props.useVirtualScroll === false ? 12 : 24;
      if (!hasMin && next <= 2 && pendingPrepend.current === 0) {
        pendingPrepend.current = step;
        extendPast(step);
      } else if (!hasMax && next >= total - 3) {
        extendFuture(step);
      }
    };
  });

  function stopScrollbarDrag() {
    if (!scrollbarDragging.current) return;
    scrollbarDragging.current = false;
    cleanupDragListeners.current?.();
    cleanupDragListeners.current = null;
    latestBoundaryCheck.current();
  }

  function onScrollerMouseDown(event: ReactMouseEvent<HTMLDivElement>) {
    if (event.button !== 0 || event.target !== event.currentTarget) return;
    cleanupDragListeners.current?.();
    scrollbarDragging.current = true;
    const win = event.currentTarget.ownerDocument.defaultView ?? window;
    const onEnd = () => stopScrollbarDrag();
    const onMove = (moveEvent: MouseEvent) => {
      if ((moveEvent.buttons & 1) === 0) stopScrollbarDrag();
    };
    win.addEventListener("mouseup", onEnd, true);
    win.addEventListener("pointerup", onEnd, true);
    win.addEventListener("pointercancel", onEnd, true);
    win.addEventListener("blur", onEnd);
    win.addEventListener("mousemove", onMove, true);
    cleanupDragListeners.current = () => {
      win.removeEventListener("mouseup", onEnd, true);
      win.removeEventListener("pointerup", onEnd, true);
      win.removeEventListener("pointercancel", onEnd, true);
      win.removeEventListener("blur", onEnd);
      win.removeEventListener("mousemove", onMove, true);
    };
  }

  function scroll() {
    const el = scroller.current!;
    const next = findMonthOffsetIndex(offsets, el.scrollTop);
    if (!props.readonly && !scrollbarDragging.current) {
      const step = props.useVirtualScroll === false ? 12 : 24;
      if (!hasMin && next <= 2 && pendingPrepend.current === 0) {
        pendingPrepend.current = step;
        extendPast(step);
      } else if (!hasMax && next >= total - 3) {
        extendFuture(step);
      }
    }
    if (next < 0) return;
    const nextSerial = baseSerial + next;
    if (pendingPrepend.current === 0 && scrollSerial !== nextSerial) {
      setScrollSerial(nextSerial);
    }
    if (nextSerial === observedSerial.current) return;
    observedSerial.current = nextSerial;
    reconcileScroll();
    const date = base.add(next, "month");
    navigate(hasMin && date.isBefore(minimum) ? minimum : date);
  }

  const selectedWeekKeys = isWeek
    ? activeSelected.map((v) =>
        calendarPeriodStart(civil(v), "week", weekStartsOn).format("YYYY-MM-DD"),
      )
    : [];
  const todayText = civil(props.today).format("YYYY-MM-DD");

  return (
    <section
      className="mp-calendar-viewport"
      data-mode="scroll"
      data-type={props.type ?? "date"}
      data-total-months={total}
      data-rendered-months={count}
      style={
        props.color
          ? ({ "--mp-date-calendar-background-color-selected": props.color } as CSSProperties)
          : undefined
      }
    >
      <div
        className={
          "mp-calendar-viewport__weekdays mp-calendar-viewport__weekdays--sticky" +
          (isWeek ? " mp-calendar-viewport__weekdays--week" : "")
        }
        aria-hidden="true"
      >
        {isWeek && (
          <span className="mp-calendar-viewport__weekday mp-calendar-viewport__weekday--num">
            #
          </span>
        )}
        {Array.from({ length: 7 }, (_, i) => {
          const dayIdx = (weekStartsOn + i) % 7;
          return (
            <span key={i} className="mp-calendar-viewport__weekday">
              {weekdays?.[String(dayIdx) as Week]?.abbr ??
                base.day(dayIdx).format("dd")}
            </span>
          );
        })}
      </div>
      <div
        ref={scroller}
        tabIndex={0}
        className="mp-calendar-viewport__scroll"
        onMouseDown={onScrollerMouseDown}
        onWheel={stopScrollbarDrag}
        onTouchStart={stopScrollbarDrag}
        onKeyDown={stopScrollbarDrag}
        onScroll={scroll}
      >
        <div style={{ height: topSpacerHeight }} aria-hidden="true" />
        {Array.from({ length: count }, (_, offset) => {
          const month = base
            .add(first + offset, "month")
            .locale(props.locale || "en");
          const rows = getMonthRowCount(month, weekStartsOn);
          const start = month.subtract(
            (month.day() - weekStartsOn + 7) % 7,
            "day",
          );
          return (
            <section
              key={month.format("YYYY-MM")}
              data-month={month.format("YYYY-MM")}
              data-rows={rows}
              className="mp-calendar-viewport__month"
            >
              <h4>{month.format("YYYY-MM")}</h4>
              {isWeek ? (
                <div
                  className="mp-calendar-viewport__weeks"
                  onKeyDown={(event) => moveCalendarFocus(event, 7)}
                >
                  {Array.from({ length: rows }, (_, row) => {
                    const rowDays = Array.from({ length: 7 }, (_, d) =>
                      start.add(row * 7 + d, "day"),
                    );
                    const rowStart = rowDays[0]!;
                    const rowEnd = rowDays[6]!;
                    const key = rowStart.format("YYYY-MM-DD");
                    const chosen = selectedWeekKeys.includes(key);
                    const rowDisabled =
                      props.readonly ||
                      (hasMin && rowEnd.isBefore(minimum, "day")) ||
                      (hasMax && rowStart.isAfter(maximum, "day")) ||
                      Boolean(props.disabledDate?.(key));
                    return (
                      <div
                        key={key}
                        className="mp-calendar-viewport__week-row"
                        data-week-selected={chosen || undefined}
                        data-in-range={
                          (rangeFrom && rangeTo && rangeFrom < key && key < rangeTo) ||
                          undefined
                        }
                        data-range-start={
                          (rangeFrom && rangeTo && rangeFrom !== rangeTo && key === rangeFrom) ||
                          undefined
                        }
                        data-range-end={
                          (rangeFrom && rangeTo && rangeFrom !== rangeTo && key === rangeTo) ||
                          undefined
                        }
                      >
                        <span
                          className="mp-calendar-viewport__week-num"
                          aria-hidden="true"
                        >
                          {rowStart.locale(props.locale || "en").week()}
                        </span>
                        {rowDays.map((day) => {
                          const text = day.format("YYYY-MM-DD");
                          return (
                            <button
                              type="button"
                              key={text}
                              aria-label={text}
                              aria-pressed={chosen}
                              aria-current={
                                props.showCurrent !== false && text === todayText
                                  ? "date"
                                  : undefined
                              }
                              data-outside-month={
                                day.month() !== month.month() || undefined
                              }
                              disabled={rowDisabled}
                              onClick={() => choose(key, chosen, 10, true)}
                            >
                              <span className="mp-calendar-viewport__day-value">
                                {day.date()}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div
                  className="mp-calendar-viewport__grid"
                  onKeyDown={(event) => moveCalendarFocus(event, 7)}
                >
                  {Array.from({ length: rows * 7 }, (_, i) => {
                    const day = start.add(i, "day");
                    return day.month() === month.month() ? (
                      renderDay(day)
                    ) : (
                      <span key={day.format("YYYY-MM-DD")} aria-hidden="true" />
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
        <div
          style={{ height: bottomSpacerHeight }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
