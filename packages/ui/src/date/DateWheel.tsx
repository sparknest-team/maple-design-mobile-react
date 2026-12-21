"use client";
import dayjs from "dayjs";
import { useState, type CSSProperties } from "react";
import { useI18n } from "../locale-provider/LocaleProvider";
import {
  parseDateValue,
  resolveDateClock,
  resolveDateDay,
  outputDateValue,
  type DateValue,
  type DateSide,
} from "./date-value";
import {
  isCalendarDateDisabled,
  isDateDisabled,
  type DateRules,
} from "./date-rules";
import { dateTimeDisabledPredicates } from "./date-time-rules";
import { WheelColumn } from "./WheelColumn";
import { dateFields, timeFields } from "../_components/picker-field/fields";
type DateField = (typeof dateFields)[number];
type TimeField = (typeof timeFields)[number];
export interface DateWheelProps extends DateRules {
  dateFields?: readonly DateField[];
  timeFields?: readonly TimeField[];
  pickerProps?: {
    optionHeight?: string | number;
    optionCount?: string | number;
    className?: string;
    style?: CSSProperties;
  };
  value?: DateValue | null;
  side?: DateSide;
  timeOnly?: boolean;
  dateOnly?: boolean;
  fixedTime?: boolean;
  blocked?: boolean;
  onSelect: (value: DateValue) => boolean;
}
export function DateWheel(props: DateWheelProps) {
  const { t } = useI18n();
  const [now] = useState(() => new Date());
  const [timeView, setTime] = useState(false);
  const time = props.timeOnly || (!props.dateOnly && timeView);
  const point =
    parseDateValue(props.value, props) ?? parseDateValue(now, props);
  if (!point) return null;
  const wall = point,
    day = wall.format("YYYY-MM-DD"),
    clock = wall.format("HH:mm:ss");
  const availableDates =
    props.showTime || (props.type !== "year" && props.type !== "month")
      ? dateFields
      : props.type === "month"
        ? dateFields.slice(0, 2)
        : dateFields.slice(0, 1);
  const visible =
    time && props.showTime
      ? [...new Set(props.timeFields ?? timeFields)].filter(field => timeFields.includes(field))
      : [...new Set(props.dateFields ?? availableDates)].filter((field) =>
          availableDates.includes(field),
        );
  const pad = (n: number) => String(n).padStart(2, "0");
  const parts = {
    year: wall.year(),
    month: wall.month() + 1,
    day: wall.date(),
    hour: wall.hour(),
    minute: wall.minute(),
    second: wall.second(),
  };
  const minimum = parseDateValue(props.min, props),
    maximum = parseDateValue(props.max, props),
    baseYear = parseDateValue(now, props)!.year();
  const timeRules =
    props.showTime && time
      ? dateTimeDisabledPredicates(wall.toDate(), props, props.side)
      : undefined;
  function candidate(field: DateField | TimeField, n: number) {
    const next = { ...parts, [field]: n };
    const nextClock = [next.hour, next.minute, next.second].map(pad).join(":");
    if (time && props.showTime) return resolveDateClock(wall, nextClock, props);
    const monthStart = dayjs.utc(day).date(1).year(next.year).month(next.month - 1);
    const targetDay = monthStart.date(Math.min(next.day, monthStart.daysInMonth()));
    return resolveDateDay(targetDay.format("YYYY-MM-DD"), props, wall);
  }
  function choices(field: DateField | TimeField) {
    const low =
      field === "year"
        ? (minimum?.year() ?? baseYear - 50)
        : field === "month" || field === "day"
          ? 1
          : 0;
    const high =
      field === "year"
        ? (maximum?.year() ?? baseYear + 50)
        : field === "month"
          ? 12
          : field === "day"
            ? wall.daysInMonth()
            : field === "hour"
              ? 23
              : 59;
    return Array.from(
      { length: Math.max(0, high - low + 1) },
      (_, i) => low + i,
    )
      .filter((n) => {
        if (field === "hour") return !timeRules?.hours?.(n);
        if (field === "minute") return !timeRules?.minutes?.(n, parts.hour);
        if (field === "second")
          return !timeRules?.seconds?.(n, parts.hour, parts.minute);
        if (field === "year" && props.type !== "year") return true;
        if (field === "month" && props.type !== "month") {
          if (props.showTime) return true;
          const ym = parts.year + "-" + pad(n);
          return !(
            (minimum && ym < minimum.format("YYYY-MM")) ||
            (maximum && ym > maximum.format("YYYY-MM"))
          );
        }
        const date = candidate(field, n);
        return (
          date && !isCalendarDateDisabled(date.toDate(), props, props.side)
        );
      })
      .map(pad);
  }
  function choose(field: DateField | TimeField, n: string) {
    const date = candidate(field, Number(n));
    if (
      props.blocked ||
      !date ||
      isDateDisabled(date.toDate(), props, props.side)
    )
      return false;
    return props.onSelect(outputDateValue(date.toDate(), props));
  }
  const labels = visible.map(field => t("datePickerColumn" + field[0]!.toUpperCase() + field.slice(1)));
  const optionHeight = props.pickerProps?.optionHeight;
  const optionCount = props.pickerProps?.optionCount;
  const rowHeight = typeof optionHeight === "number" ? optionHeight + "px" : optionHeight || "44px";
  const count = Number(optionCount) > 0 && Number.isFinite(Number(optionCount)) ? Number(optionCount) : 6;
  const pickedOffset = "calc(" + rowHeight + " * " + (count - 1) / 2 + ")";
  return (
    <div
      className={["mp-date-wheel", "mp-picker", "mp-date-picker__datetime-picker", props.pickerProps?.className]
        .filter(Boolean)
        .join(" ")}
      style={props.pickerProps?.style}
    >
      {props.showTime && !props.timeOnly && !props.dateOnly && (
        <div className="mp-date-wheel__views mp-range-endpoint-switch">
          <button
            type="button"
            disabled={props.blocked}
            aria-pressed={!time}
            onClick={() => setTime(false)}
          >
            {day}
          </button>
          <button
            type="button"
            disabled={props.blocked}
            aria-pressed={time}
            onClick={() => setTime(true)}
          >
            {clock}
          </button>
        </div>
      )}
      <div className="mp-date-wheel__labels mp-date-picker__column-labels" aria-hidden="true">
        {visible.map((field, index) => <span key={field} className="mp-date-picker__column-label">{labels[index]}</span>)}
      </div>
      <div className={"mp-date-wheel__columns mp-picker__columns" + (props.timeOnly ? " mp-date-wheel__columns--time" : "")} style={{ display: "flex" }}>
        {visible.map((field, index) => (
          <WheelColumn
            key={field}
            label={labels[index]!}
            values={props.fixedTime ? [pad(parts[field])] : choices(field)}
            value={pad(parts[field])}
            disabled={props.blocked}
            optionHeight={optionHeight}
            optionCount={optionCount}
            onChoose={(n) => choose(field, n)}
          />
        ))}
        <div className="mp-picker__picked" aria-hidden="true" style={{ top: pickedOffset, height: rowHeight }} />
        <div className="mp-picker__mask" aria-hidden="true" style={{ backgroundSize: "100% " + pickedOffset }} />
      </div>
    </div>
  );
}
