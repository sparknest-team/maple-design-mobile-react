"use client";
import { useState, type ButtonHTMLAttributes } from "react";
import dayjs, { type Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc.js";

dayjs.extend(utc);
type CalendarValue = string | string[];

export interface CalendarViewportProps {
  locale?: string;
  modelValue?: CalendarValue;
  pickerValue?: CalendarValue;
  readPickerValue?: () => CalendarValue | undefined;
  min?: string;
  max?: string;
  dayStartOfWeek?: number;
  readonly?: boolean;
  multiple?: boolean;
  rangeEndpoint?: 0 | 1;
  range?: boolean;
  showTime?: boolean;
  showCurrent?: boolean;
  today?: string;
  disabledDate?: (text: string) => boolean;
  onSelect: (value: CalendarValue) => void;
  onSelectDate?: (date: string) => void;
  onNavigate: (value: CalendarValue) => void;
}

export function useCalendarViewport(
  props: CalendarViewportProps,
  boundedWindow = true,
  selectedClass?: string,
) {
  const civil = (value?: string) =>
    dayjs.utc((value ?? "").slice(0, 10)).locale(props.locale || "en");
  const viewportAnchor = (value?: CalendarValue) => civil(Array.isArray(value) ? value[0] : value);
  const picker = viewportAnchor(props.pickerValue);
  const anchor = picker.isValid()
    ? picker
    : dayjs
        .utc()
        .startOf("day")
        .locale(props.locale || "en");
  const [initial] = useState(anchor);
  const min = civil(props.min),
    max = civil(props.max);
  const minimum = min.isValid()
    ? min
    : initial.subtract(12, "month").startOf("month");
  const maximum = max.isValid() ? max : initial.add(12, "month").endOf("month");
  const selected = Array.isArray(props.modelValue)
    ? props.modelValue
    : props.modelValue
      ? [props.modelValue]
      : [];
  const [from, to] = props.range
    ? selected.map((value) => value.slice(0, 10)).sort()
    : [];
  const format = (day: Dayjs) => day.format("YYYY-MM-DD");
  function choose(text: string, chosen: boolean, precision = 10) {
    if (props.onSelectDate) {
      props.onSelectDate(text);
      return;
    }
    const value =
      text + (props.showTime ? selected[0]?.slice(10) || " 00:00:00" : "");
    if (props.range && props.rangeEndpoint !== undefined) props.onSelect(text);
    else if (props.range)
      props.onSelect(
        selected.length === 1 ? [selected[0]!, value].sort() : [value],
      );
    else if (props.multiple)
      props.onSelect(
        chosen
          ? selected.filter((v) => v.slice(0, precision) !== text.slice(0, precision))
          : [...selected, value],
      );
    else props.onSelect(value);
  }
  function renderDay(day: Dayjs, rangeAttrs?: ButtonHTMLAttributes<HTMLButtonElement>) {
    const text = format(day);
    const chosen = selected.some((v) => v.slice(0, 10) === text);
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
          Boolean(to && from !== to && text === from) || undefined
        }
        data-range-end={(from !== to && text === to) || undefined}
        {...rangeAttrs}
        disabled={
          props.readonly ||
          ((boundedWindow || !!props.min) && day.isBefore(minimum, "day")) ||
          ((boundedWindow || !!props.max) && day.isAfter(maximum, "day")) ||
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
  return { anchor, readAnchor, minimum, maximum, renderDay, navigate, choose };
}
