"use client";
import { useState, type ButtonHTMLAttributes } from "react";
import dayjs, { type Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc.js";
import weekOfYear from "dayjs/plugin/weekOfYear.js";
import { calendarPeriodStart } from "./calendar-grid-layout";

dayjs.extend(utc);
dayjs.extend(weekOfYear);
type CalendarValue = string | string[];

export interface CalendarViewportProps {
  type?: "date" | "week";
  locale?: string;
  modelValue?: CalendarValue;
  readModelValue?: () => CalendarValue | undefined;
  pickerValue?: CalendarValue;
  readPickerValue?: () => CalendarValue | undefined;
  min?: string;
  max?: string;
  dayStartOfWeek?: number;
  readonly?: boolean;
  multiple?: boolean;
  rangeEndpoint?: 0 | 1;
  highlightRange?: boolean;
  range?: boolean;
  showTime?: boolean;
  showCurrent?: boolean;
  today?: string;
  color?: string;
  disabledDate?: (text: string) => boolean;
  onSelect: (value: CalendarValue) => void;
  onSelectDate?: (date: string) => void;
  onNavigate: (value: CalendarValue) => void;
}

export function useCalendarViewport(
  props: CalendarViewportProps,
  defaultSpanMonths: number | boolean = 600,
  selectedClass?: string,
) {
  const spanMonths = typeof defaultSpanMonths === "number" ? defaultSpanMonths : 12;
  const civil = (value?: string) =>
    dayjs.utc((value ?? "").slice(0, 10)).locale(props.locale || "en");
  const viewportAnchor = (value?: CalendarValue) =>
    civil(Array.isArray(value) ? value[0] : value);
  const picker = viewportAnchor(props.pickerValue);
  const modelAnchor = viewportAnchor(props.modelValue);
  const anchor = picker.isValid()
    ? picker
    : modelAnchor.isValid()
      ? modelAnchor
      : dayjs
          .utc()
          .startOf("day")
          .locale(props.locale || "en");
  const [initial] = useState(() => anchor.startOf("month"));
  const [pastSpan, setPastSpan] = useState(spanMonths);
  const [futureSpan, setFutureSpan] = useState(spanMonths);

  const min = civil(props.min),
    max = civil(props.max);
  const hasMin = Boolean(props.min && min.isValid());
  const hasMax = Boolean(props.max && max.isValid());

  const effectivePastSpan = Math.max(pastSpan, spanMonths);
  const effectiveFutureSpan = Math.max(futureSpan, spanMonths);
  let currentMin = initial.subtract(effectivePastSpan, "month").startOf("month");
  let currentMax = initial.add(effectiveFutureSpan, "month").endOf("month");
  const anchorMonth = anchor.startOf("month");

  if (!hasMin && anchorMonth.isBefore(currentMin, "month")) {
    const needed = initial.diff(anchorMonth, "month") + 24;
    if (needed > pastSpan) {
      setPastSpan(needed);
      currentMin = initial
        .subtract(Math.max(needed, spanMonths), "month")
        .startOf("month");
    }
  }
  if (!hasMax && anchorMonth.isAfter(currentMax, "month")) {
    const needed = anchorMonth.diff(initial, "month") + 24;
    if (needed > futureSpan) {
      setFutureSpan(needed);
      currentMax = initial
        .add(Math.max(needed, spanMonths), "month")
        .endOf("month");
    }
  }

  const minimum = hasMin ? min : currentMin;
  const maximum = hasMax ? max : currentMax;

  const allSelected = Array.isArray(props.modelValue)
    ? props.modelValue.filter(Boolean)
    : props.modelValue
      ? [props.modelValue]
      : [];
  const activeSelected =
    props.range &&
    props.rangeEndpoint !== undefined &&
    props.highlightRange === false &&
    Array.isArray(props.modelValue)
      ? props.modelValue[props.rangeEndpoint]
        ? [props.modelValue[props.rangeEndpoint]!]
        : []
      : allSelected;

  const showsRangeBand = Boolean(props.range && props.highlightRange !== false);
  const weekStartsOn = props.dayStartOfWeek ?? 0;
  const [from, to] = showsRangeBand
    ? props.type === "week"
      ? allSelected
          .map((value) =>
            calendarPeriodStart(civil(value), "week", weekStartsOn).format("YYYY-MM-DD"),
          )
          .sort()
      : allSelected.map((value) => value.slice(0, 10)).sort()
    : [];

  const format = (day: Dayjs) => day.format("YYYY-MM-DD");
  function choose(text: string, chosen: boolean, precision = 10, isWeek = false) {
    if (props.onSelectDate) {
      props.onSelectDate(text);
      return;
    }
    const value =
      text + (!isWeek && props.showTime ? allSelected[0]?.slice(10) || " 00:00:00" : "");
    if (props.range && props.rangeEndpoint !== undefined) props.onSelect(text);
    else if (props.range)
      props.onSelect(
        allSelected.length === 1 ? [allSelected[0]!, value].sort() : [value],
      );
    else if (props.multiple)
      props.onSelect(
        chosen
          ? allSelected.filter((v) =>
              isWeek
                ? calendarPeriodStart(civil(v), "week", weekStartsOn).format("YYYY-MM-DD") !== text
                : v.slice(0, precision) !== text.slice(0, precision),
            )
          : [...allSelected, value],
      );
    else props.onSelect(value);
  }
  function renderDay(day: Dayjs, rangeAttrs?: ButtonHTMLAttributes<HTMLButtonElement>) {
    const text = format(day);
    const chosen = activeSelected.some((v) => v.slice(0, 10) === text);
    return (
      <button
        type="button"
        key={text}
        className={chosen ? selectedClass : undefined}
        aria-label={text}
        aria-pressed={chosen}
        aria-current={
          props.showCurrent !== false && text === format(civil(props.today))
            ? "date"
            : undefined
        }
        data-in-range={(from && to && from < text && text < to) || undefined}
        data-range-start={
          Boolean(from && to && from !== to && text === from) || undefined
        }
        data-range-end={(from && to && from !== to && text === to) || undefined}
        {...rangeAttrs}
        disabled={
          props.readonly ||
          (hasMin && day.isBefore(min, "day")) ||
          (hasMax && day.isAfter(max, "day")) ||
          props.disabledDate?.(text)
        }
        onClick={() => choose(text, chosen)}
      >
        <span className="mp-calendar-viewport__day-value">{day.date()}</span>
      </button>
    );
  }
  function navigate(day: Dayjs) {
    props.onNavigate(
      props.range ? [format(day), format(day.add(1, "month"))] : format(day),
    );
  }
  function readAnchor() {
    const current = viewportAnchor(props.readPickerValue?.());
    return current.isValid() ? current : anchor;
  }
  return {
    civil,
    anchor,
    readAnchor,
    hasMin,
    hasMax,
    minimum,
    maximum,
    extendPast: (delta: number) => setPastSpan((prev) => prev + delta),
    extendFuture: (delta: number) => setFutureSpan((prev) => prev + delta),
    activeSelected,
    showsRangeBand,
    rangeFrom: from,
    rangeTo: to,
    renderDay,
    navigate,
    choose,
  };
}
