"use client";
import { IconChevronDown } from "@maple-design/icons-react/icon-chevron-down";
import { IconChevronRight } from "@maple-design/icons-react/icon-chevron-right";
import { IconChevronLeft } from "@maple-design/icons-react/icon-chevron-left";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { CalendarSummaryRenderers } from "./calendar-summary";
import { Button } from "../button";
import { Icon } from "../icon";
import dayjs from "dayjs";
import type { Month, Week } from "../locale/types";
import type { Dayjs } from "dayjs";
import { moveCalendarFocus } from "./calendar-keyboard";
import { elevationClass } from "../utils/constants";
import type { DateRangeCalendarOptions } from "./calendar-appearance";
import { dateDefaults } from "../locale/defaults/date";
import { useI18n } from "../locale/runtime";
import {
  useCalendarViewport,
  type CalendarViewportProps,
} from "./use-calendar-viewport";

type Level = "day" | "month" | "year";
export function CalendarPage(
  props: CalendarViewportProps & DateRangeCalendarOptions & { renderers?: CalendarSummaryRenderers; abbreviation?: boolean; precision?: Level; showTitle?: boolean },
) {
  const { t, message, language } = useI18n(dateDefaults);
  const months = message("datePickerMonthDict");
  const elevation = elevationClass((props.buttonElevation ?? true) === true ? 1 : props.buttonElevation);
  const { anchor, readAnchor, minimum, maximum, navigate, renderDay, choose } =
    useCalendarViewport(props, false, elevation);
  const precision = props.precision ?? "day";
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [level, setLevel] = useState<Level>(precision);
  const month = anchor.startOf("month"), year = anchor.startOf("year");
  function startOfPage(day: Dayjs) {
    if (level === "day") return day.startOf("month");
    const start = day.startOf("year");
    return level === "month" ? start : start.subtract(start.year() % 100, "year");
  }
  const first = startOfPage(anchor);
  const span = level === "day" ? 1 : level === "month" ? 12 : 1200;
  const offset = (month.day() - (props.dayStartOfWeek ?? 0) + 7) % 7;
  const count =
    level === "day" ? month.daysInMonth() : level === "month" ? 12 : 100;
  const weekdays = message("datePickerWeekDict");
  const headerMonth = months?.[month.format("MM") as Month]?.name ?? month.format("MM");
  const monthTitle = language === "zh-CN" ? year.year() + " " + headerMonth : headerMonth + " " + year.year();
  const label =
    level === "day"
      ? monthTitle
      : level === "month"
        ? year.format("YYYY")
        : first.year() + " ~ " + (first.year() + 99);
  const keySuffix =
    level === "day" ? "Month" : level === "month" ? "Year" : "Period";
  function outside(start: Dayjs, end: Dayjs) {
    return (
      (!!props.min && end.isBefore(minimum, "day")) ||
      (!!props.max && start.isAfter(maximum, "day"))
    );
  }
  function pageBlocked(target: Dayjs) {
    return props.readonly || outside(target, target.add(span, "month").subtract(1, "day"));
  }
  function shiftPage(sign: number) {
    const next = startOfPage(readAnchor()).add(sign * span, "month");
    if (!pageBlocked(next)) navigate(next);
  }
  function arrow(sign: number) {
    const target = first.add(sign * span, "month");
    return (
      <Button
        shape="circle"
        variant="text"
        className="mp-date-picker-header__arrow"
        aria-label={t(
          "datePicker" + (sign < 0 ? "Previous" : "Next") + keySuffix,
        )}
        disabled={pageBlocked(target)}
        onClick={() => shiftPage(sign)}
      >
        <Icon>{sign < 0 ? <IconChevronLeft /> : <IconChevronRight />}</Icon>
      </Button>
    );
  }
  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.defaultPrevented) return;
    const grid = event.currentTarget;
    const tracks = level === "day" ? undefined :
      grid.ownerDocument.defaultView?.getComputedStyle(grid).gridTemplateColumns;
    const columns = level === "day" ? 7 : tracks && tracks !== "none" ? tracks.trim().split(/\s+/).length : 3;
    moveCalendarFocus(event, columns);
  }
  const selected = Array.isArray(props.modelValue) ? props.modelValue : props.modelValue ? [props.modelValue] : [];
  const textLength = precision === "year" ? 4 : precision === "month" ? 7 : 10;
  const rangeValues = props.range && level === precision
    ? selected.map(value => value.slice(0, textLength)).sort() : [];
  const pending = rangeValues.length === 1 && props.rangeEndpoint === undefined && !props.readonly;
  const [preview, setPreview] = useState<{ origin: string; page: string; candidate: string }>();
  const origin = rangeValues[0];
  const page = level + first.format("YYYY-MM");
  const candidate = preview?.candidate.slice(0, textLength);
  if (preview) {
    const date = dayjs.utc(preview.candidate);
    if (!pending || preview.origin !== origin || preview.page !== page ||
      outside(date, date.endOf(level)) || props.disabledDate?.(preview.candidate)) {
      setPreview(undefined);
    }
  }
  function rangeCell(text: string) {
    if (!rangeValues.length) return {};
    const cell = text.slice(0, textLength);
    const [start, end] = candidate ? [origin!, candidate].sort() : rangeValues;
    const inside = start !== undefined && end !== undefined && start <= cell && cell <= end;
    return {
      "data-in-range": inside && cell !== start && cell !== end || undefined,
      "data-range-start": inside && cell === start || undefined,
      "data-range-end": inside && cell === end || undefined,
      "data-range-preview": inside && candidate !== undefined || undefined,
      onPointerEnter(event: PointerEvent<HTMLButtonElement>) {
        setPreview(pending && origin && event.pointerType === "mouse" && !event.currentTarget.disabled
          ? { origin, page, candidate: text } : undefined);
      },
    };
  }
  function period(date: Dayjs) {
    const unit = level === "year" ? "year" : "month",
      text = date.format("YYYY-MM-DD");
    const fmt = level === "year" ? "YYYY" : "YYYY-MM";
    const label = date.format(fmt);
    const chosen = selected.some(value => value.startsWith(label));
    const terminal = level === precision;
    return (
      <button
        key={text}
        type="button"
        {...rangeCell(text)}
        aria-label={label}
        aria-pressed={chosen}
        className={chosen ? elevation : undefined}
        disabled={props.readonly || outside(date, date.endOf(unit)) || (terminal && props.disabledDate?.(text))}
        onClick={() => {
          if (terminal) {
            choose(text, chosen, level === "year" ? 4 : 7);
          } else {
            navigate(date);
            setLevel(level === "year" ? "month" : "day");
          }
        }}
      >
        {level === "year" ? date.format("YYYY") :
          (months?.[date.format("MM") as Month]?.[props.abbreviation === false ? "name" : "abbr"] ??
            date.format(props.abbreviation === false ? "MMMM" : "MMM"))}
      </button>
    );
  }
  const slots = props.renderers;
  const showTitle = props.showTitle || !!(slots?.renderDate || slots?.renderMonth || slots?.renderYear);
  const single = !props.range && !props.multiple;
  const point = dayjs.utc((single && selected[0]) || props.today);
  const yearText = single ? point.format("YYYY") : String(anchor.year());
  function summary() {
    const parts = selected.map(value => value.slice(0, textLength));
    if (props.range) {
      const choose = parts.slice(0, 2).sort();
      return slots?.renderRange ? slots.renderRange({ choose }) :
        choose.length ? choose[0] + " ~ " + (choose[1] ?? "—") : "";
    }
    if (props.multiple) {
      const choose = [...new Set(parts)];
      return slots?.renderMultiple ? slots.renderMultiple({ choose }) : choose.length + t("datePickerSelected");
    }
    const year = yearText, month = point.format("MM") as Month;
    if (precision === "year") return slots?.renderYear ? slots.renderYear({ year }) : year;
    const monthName = months?.[month]?.name ?? "";
    if (precision === "month") return slots?.renderMonth ? slots.renderMonth({ year, month }) : monthName;
    const date = point.format("DD"), week = String(point.day()) as Week;
    if (slots?.renderDate) return slots.renderDate({ week, year, month, date });
    const weekday = message("datePickerWeekDict")?.[week]?.name.slice(0, 3) ?? "";
    return t("lang") === "zh-CN" ? month + "-" + date + " " + weekday :
      weekday + ", " + monthName.slice(0, 3) + " " + point.date();
  }
  return (
    <section className="mp-calendar-viewport" data-mode="page" data-level={level}
      style={{
        touchAction: props.touchable === false ? undefined : "pan-y pinch-zoom",
        "--mp-date-calendar-background-color-selected": props.color,
      } as CSSProperties}
      onTouchStart={event => {
        const contact = event.touches[0];
        touchStart.current = props.touchable !== false && event.touches.length === 1 && contact
          ? { x: contact.clientX, y: contact.clientY } : null;
      }}
      onTouchCancel={() => { touchStart.current = null; }}
      onTouchEnd={event => {
        const start = touchStart.current;
        touchStart.current = null;
        const end = event.changedTouches[0];
        if (!start || !end || event.touches.length || props.touchable === false) return;
        const dx = end.clientX - start.x, dy = end.clientY - start.y;
        if (Math.abs(dx) <= 20 || Math.abs(dx) < Math.abs(dy)) return;
        shiftPage(dx > 0 ? -1 : 1);
      }}>
      {showTitle && <div className="mp-date-picker__title" style={{ background: props.titleColor || props.color }}>
        <div className="mp-date-picker__title-select">
          <span className="mp-date-picker__title-hint">{props.hint ?? t("datePickerHint")}</span>
          {precision !== "year" && <button type="button" disabled={props.readonly}
            className={"mp-date-picker__title-year" + (level === "year" ? " mp-date-picker__title-year--active" : "")}
            onClick={() => setLevel("year")}>{slots?.renderYear ? slots.renderYear({ year: yearText }) : yearText}</button>}
        </div>
        <button type="button" className={["mp-date-picker__title-date",
          (level !== "year" || precision === "year") && "mp-date-picker__title-date--active",
          props.range && "mp-date-picker__title-date--range"].filter(Boolean).join(" ")} disabled={props.readonly}
          onClick={() => setLevel(precision)}>{summary()}</button>
      </div>}
      <div className="mp-date-picker__body">
        <nav className="mp-calendar-viewport__navigation mp-date-picker-header">
          {arrow(-1)}
          {level === "year" ? (
            <span className="mp-date-picker-header__value">{label}</span>
          ) : (
            <button
              type="button"
              className="mp-date-picker-header__value"
              disabled={props.readonly}
              onClick={() => setLevel(level === "day" ? "month" : "year")}
            >
              {label}
              <Icon className="mp-date-picker-header__toggle-icon" aria-hidden="true"><IconChevronDown /></Icon>
            </button>
          )}
          {arrow(1)}
        </nav>
        {level === "day" && (
          <div className="mp-calendar-viewport__weekdays">
            {Array.from({ length: 7 }, (_, i) => (
              <span className="mp-calendar-viewport__weekday" key={i}>
                {weekdays?.[String(((props.dayStartOfWeek ?? 0) + i) % 7) as Week]?.abbr}
              </span>
            ))}
          </div>
        )}
        <div
          className="mp-calendar-viewport__grid"
          onPointerLeave={() => setPreview(undefined)}
          onKeyDown={keyboard}
        >
          {level === "day" &&
            Array.from({ length: offset }, (_, i) => (
              <span aria-hidden="true" key={i} />
            ))}
          {Array.from({ length: count }, (_, i) => {
            if (level !== "day") return period(first.add(i, level === "year" ? "year" : "month"));
            const day = month.add(i, "day");
            return renderDay(day, rangeCell(day.format("YYYY-MM-DD")));
          })}
        </div>
      </div>
    </section>
  );
}
