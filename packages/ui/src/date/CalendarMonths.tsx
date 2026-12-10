"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useReducer, useRef, useState } from "react";
import { moveCalendarFocus } from "./calendar-keyboard";
import {
  useCalendarViewport,
  type CalendarViewportProps,
} from "./use-calendar-viewport";

export function CalendarMonths(
  props: CalendarViewportProps & { useVirtualScroll?: boolean },
) {
  const { anchor, minimum, maximum, navigate, renderDay } =
    useCalendarViewport(props);
  const base = minimum.startOf("month");
  const total = Math.max(0, maximum.startOf("month").diff(base, "month") + 1);
  const index = Math.max(
    0,
    Math.min(total - 1, anchor.startOf("month").diff(base, "month")),
  );
  const scroller = useRef<HTMLDivElement>(null);
  const observed = useRef(index);
  // Reconcile the native scroll position even when a controlled parent declines navigation.
  const [scrollRequest, reconcileScroll] = useReducer((request: number) => request + 1, 0);
  const [metrics, setMetrics] = useState({ row: 320, viewport: 320 });
  useLayoutEffect(() => {
    const element = scroller.current!;
    const measure = () => {
      const row =
        element.querySelector<HTMLElement>("[data-month]")?.offsetHeight || 320;
      const viewport = element.clientHeight || 320;
      setMetrics((previous) =>
        previous.row === row && previous.viewport === viewport
          ? previous
          : { row, viewport },
      );
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    const month = element.querySelector("[data-month]");
    if (month) observer.observe(month);
    return () => observer.disconnect();
  }, [index, total, props.useVirtualScroll]);
  useLayoutEffect(() => {
    const element = scroller.current!;
    if (
      observed.current !== index ||
      Math.floor(element.scrollTop / metrics.row) !== index
    ) {
      element.scrollTop = index * metrics.row;
    }
    observed.current = Math.floor(element.scrollTop / metrics.row);
  }, [index, metrics.row, scrollRequest]);
  const first =
    props.useVirtualScroll === false
      ? 0
      : Math.max(0, Math.min(total - 1, index) - 1);
  const count =
    props.useVirtualScroll === false
      ? total
      : Math.min(total - first, Math.ceil(metrics.viewport / metrics.row) + 3);
  function scroll() {
    const next = Math.min(
      total - 1,
      Math.max(0, Math.floor(scroller.current!.scrollTop / metrics.row)),
    );
    if (next < 0 || next === observed.current) return;
    observed.current = next;
    reconcileScroll();
    const date = base.add(next, "month");
    navigate(date.isBefore(minimum) ? minimum : date);
  }
  return (
    <section
      className="mp-calendar-viewport"
      data-mode="scroll"
      data-total-months={total}
      data-rendered-months={count}
    >
      <div
        ref={scroller}
        tabIndex={0}
        className="mp-calendar-viewport__scroll"
        onScroll={scroll}
      >
        <div style={{ height: first * metrics.row }} aria-hidden="true" />
        {Array.from({ length: count }, (_, offset) => {
          const month = base
            .add(first + offset, "month")
            .locale(props.locale || "en");
          const start = month.subtract(
            (month.day() - (props.dayStartOfWeek ?? 0) + 7) % 7,
            "day",
          );
          return (
            <section
              key={month.valueOf()}
              data-month={month.format("YYYY-MM")}
              className="mp-calendar-viewport__month"
            >
              <h4>{month.format("YYYY-MM")}</h4>
              <div className="mp-calendar-viewport__grid" onKeyDown={event => moveCalendarFocus(event, 7)}>
                {Array.from({ length: 7 }, (_, i) => (
                  <span key={i} className="mp-calendar-viewport__weekday">
                    {start.add(i, "day").format("dd")}
                  </span>
                ))}
                {Array.from({ length: 42 }, (_, i) => {
                  const day = start.add(i, "day");
                  return day.month() === month.month() ? (
                    renderDay(day)
                  ) : (
                    <span key={day.format("YYYY-MM-DD")} aria-hidden="true" />
                  );
                })}
              </div>
            </section>
          );
        })}
        <div
          style={{ height: (total - first - count) * metrics.row }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
