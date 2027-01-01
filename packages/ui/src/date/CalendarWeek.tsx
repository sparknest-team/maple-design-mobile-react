"use client";
import { IconChevronRight } from "@maple-design/icons-react/icon-chevron-right";
import { IconChevronLeft } from "@maple-design/icons-react/icon-chevron-left";
import { dateDefaults } from "../locale/defaults/date";
import { useI18n } from "../locale/runtime";
import { moveCalendarFocus } from "./calendar-keyboard";
import {
  useCalendarViewport,
  type CalendarViewportProps,
} from "./use-calendar-viewport";
export function CalendarWeek(props: CalendarViewportProps) {
  const { t } = useI18n(dateDefaults);
  const { anchor, readAnchor, hasMin, hasMax, minimum, maximum, navigate, renderDay } =
    useCalendarViewport(props);
  const start = anchor.subtract(
    (anchor.day() - (props.dayStartOfWeek ?? 0) + 7) % 7,
    "day",
  );
  const week = Array.from({ length: 7 }, (_, index) => start.add(index, "day"));
  const end = week[6]!;
  const endFormat =
    start.year() !== end.year()
      ? "YYYY.MM.DD"
      : start.month() !== end.month()
        ? "MM.DD"
        : "DD";
  function move(direction: number) {
    const next = readAnchor().add(direction, "week");
    const bounded =
      hasMin && next.isBefore(minimum)
        ? minimum
        : hasMax && next.isAfter(maximum)
          ? maximum
          : next;
    navigate(bounded);
  }
  return (
    <section className="mp-calendar-viewport" data-mode="line">
      <nav
        className="mp-calendar-viewport__navigation"
        aria-label="Calendar navigation"
      >
        <button
          type="button"
          aria-label={t("datePickerPreviousWeek")}
          disabled={hasMin && end.subtract(1, "week").isBefore(minimum, "day")}
          onClick={() => move(-1)}
        >
          <IconChevronLeft aria-hidden="true" />
        </button>
        <span className="mp-calendar-viewport__period" aria-live="polite">
          {start.format("YYYY.MM.DD")} – {end.format(endFormat)}
        </span>
        <button
          type="button"
          aria-label={t("datePickerNextWeek")}
          disabled={hasMax && start.add(1, "week").isAfter(maximum, "day")}
          onClick={() => move(1)}
        >
          <IconChevronRight aria-hidden="true" />
        </button>
      </nav>
      <div className="mp-calendar-viewport__weekdays" aria-hidden="true">
        {week.map((day) => (
          <span className="mp-calendar-viewport__weekday" key={day.valueOf()}>
            {day.format("dd")}
          </span>
        ))}
      </div>
      <div
        className="mp-calendar-viewport__grid"
        onKeyDown={(event) => moveCalendarFocus(event, 7)}
      >
        {week.map((day) => renderDay(day))}
      </div>
    </section>
  );
}
