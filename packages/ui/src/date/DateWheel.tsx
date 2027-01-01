"use client";
import dayjs from "dayjs";
import { useState, type CSSProperties, type ReactNode } from "react";
import type { Month } from "../locale/types";
import { dateDefaults } from "../locale/defaults/date";
import { useI18n } from "../locale/runtime";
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
type WheelField = DateField | TimeField | "quarter";
const QUARTER_MONTHS = [1, 4, 7, 10] as const;

export interface DateWheelProps extends DateRules {
  abbreviation?: boolean;
  dateFields?: readonly DateField[];
  timeFields?: readonly TimeField[];
  pickerProps?: {
    optionHeight?: string | number;
    optionCount?: string | number;
    className?: string;
    style?: CSSProperties;
  };
  value?: DateValue | null;
  pickerFallback?: DateValue | null;
  side?: DateSide;
  timeOnly?: boolean;
  dateOnly?: boolean;
  fixedTime?: boolean;
  fixedDate?: boolean;
  blocked?: boolean;
  trailingAction?: ReactNode;
  onSelect: (value: DateValue) => boolean;
}

export function DateWheel(props: DateWheelProps) {
  const { t, message } = useI18n(dateDefaults);
  const monthsDict = message("datePickerMonthDict");
  const [now] = useState(() => new Date());
  const [timeView, setTime] = useState(false);
  const time = props.timeOnly || (!props.dateOnly && timeView);
  const point =
    parseDateValue(props.value, props) ??
    parseDateValue(props.pickerFallback, props) ??
    parseDateValue(now, props);
  if (!point) return null;
  const wall = point,
    day = wall.format("YYYY-MM-DD"),
    clock = wall.format("HH:mm:ss");
  const isQuarterWheel = !props.showTime && props.type === "quarter";
  const isMonthWheel = !props.showTime && props.type === "month";
  const isYearWheel = !props.showTime && props.type === "year";
  const availableDates: readonly WheelField[] = isQuarterWheel
    ? ["year", "quarter"]
    : isMonthWheel
      ? ["year", "month"]
      : isYearWheel
        ? ["year"]
        : dateFields;
  const requestedDates: readonly WheelField[] = props.dateFields
    ? isQuarterWheel
      ? props.dateFields.map((f) => (f === "month" ? "quarter" : f))
      : props.dateFields
    : availableDates;
  const visible: readonly WheelField[] =
    time && props.showTime
      ? [...new Set(props.timeFields ?? timeFields)].filter((field) =>
          timeFields.includes(field),
        )
      : [...new Set(requestedDates)].filter((field) =>
          availableDates.includes(field),
        );
  const pad = (n: number) => String(n).padStart(2, "0");
  const parts: Record<WheelField, number> = {
    year: wall.year(),
    quarter: Math.floor(wall.month() / 3) * 3 + 1,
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

  function resolveCivilCandidate(yearNum: number, monthNum: number, dayNum: number) {
    const monthStart = dayjs.utc(day).date(1).year(yearNum).month(monthNum - 1);
    const targetDay = monthStart.date(Math.min(dayNum, monthStart.daysInMonth()));
    return resolveDateDay(targetDay.format("YYYY-MM-DD"), props, wall);
  }

  function candidate(field: WheelField, n: number) {
    const next = { ...parts, [field]: n };
    if (time && props.showTime) {
      const nextClock = [next.hour, next.minute, next.second].map(pad).join(":");
      const exact = resolveDateClock(wall, nextClock, props);
      if (exact && !isDateDisabled(exact.toDate(), props, props.side)) {
        return exact;
      }
      if (field === "hour") {
        for (let m = 0; m < 60; m++) {
          if (timeRules?.minutes?.(m, next.hour)) continue;
          const fallback =
            resolveDateClock(
              wall,
              [next.hour, m, next.second].map(pad).join(":"),
              props,
            ) ??
            resolveDateClock(
              wall,
              [next.hour, m, 0].map(pad).join(":"),
              props,
            );
          if (fallback && !isDateDisabled(fallback.toDate(), props, props.side)) {
            return fallback;
          }
        }
      }
      if (field === "minute") {
        for (let s = 0; s < 60; s++) {
          if (timeRules?.seconds?.(s, next.hour, next.minute)) continue;
          const fallback = resolveDateClock(
            wall,
            [next.hour, next.minute, s].map(pad).join(":"),
            props,
          );
          if (fallback && !isDateDisabled(fallback.toDate(), props, props.side)) {
            return fallback;
          }
        }
      }
      return exact;
    }

    if (isYearWheel) {
      return resolveCivilCandidate(next.year, 1, 1);
    }
    if (isQuarterWheel) {
      const targetQuarterMonth = field === "quarter" ? n : parts.quarter;
      const exact = resolveCivilCandidate(next.year, targetQuarterMonth, 1);
      if (
        field === "quarter" ||
        (exact && !isCalendarDateDisabled(exact.toDate(), props, props.side))
      ) {
        return exact;
      }
      const ordered = [...QUARTER_MONTHS].sort(
        (a, b) => Math.abs(a - targetQuarterMonth) - Math.abs(b - targetQuarterMonth),
      );
      for (const qm of ordered) {
        const alt = resolveCivilCandidate(next.year, qm, 1);
        if (alt && !isCalendarDateDisabled(alt.toDate(), props, props.side)) {
          return alt;
        }
      }
      return exact;
    }
    if (isMonthWheel) {
      const exact = resolveCivilCandidate(next.year, next.month, 1);
      if (
        field === "month" ||
        (exact && !isCalendarDateDisabled(exact.toDate(), props, props.side))
      ) {
        return exact;
      }
      const months = Array.from({ length: 12 }, (_, i) => i + 1).sort(
        (a, b) => Math.abs(a - next.month) - Math.abs(b - next.month),
      );
      for (const m of months) {
        const alt = resolveCivilCandidate(next.year, m, 1);
        if (alt && !isCalendarDateDisabled(alt.toDate(), props, props.side)) {
          return alt;
        }
      }
      return exact;
    }

    const exact = resolveCivilCandidate(next.year, next.month, next.day);
    if (
      field === "day" ||
      props.showTime ||
      (exact && !isCalendarDateDisabled(exact.toDate(), props, props.side))
    ) {
      return exact;
    }
    if (field === "year" || field === "month") {
      const monthCandidates =
        field === "month"
          ? [next.month]
          : Array.from({ length: 12 }, (_, i) => i + 1).sort(
              (a, b) => Math.abs(a - next.month) - Math.abs(b - next.month),
            );
      for (const m of monthCandidates) {
        const daysInM = dayjs.utc(`${next.year}-${pad(m)}-01`).daysInMonth();
        const clampedD = Math.min(next.day, daysInM);
        const dayCandidates = Array.from({ length: daysInM }, (_, i) => i + 1).sort(
          (a, b) => Math.abs(a - clampedD) - Math.abs(b - clampedD),
        );
        for (const d of dayCandidates) {
          const alt = resolveCivilCandidate(next.year, m, d);
          if (alt && !isCalendarDateDisabled(alt.toDate(), props, props.side)) {
            return alt;
          }
        }
      }
    }
    return exact;
  }

  function choices(field: WheelField) {
    if (field === "quarter") {
      return QUARTER_MONTHS.filter((qm) => {
        const date = candidate("quarter", qm);
        return (
          date && !isCalendarDateDisabled(date.toDate(), props, props.side)
        );
      }).map(pad);
    }
    const low =
      field === "year"
        ? (minimum?.year() ?? Math.min(baseYear - 50, parts.year))
        : field === "month" || field === "day"
          ? 1
          : 0;
    const high =
      field === "year"
        ? (maximum?.year() ?? Math.max(baseYear + 50, parts.year))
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

  function displayLabels(
    field: WheelField,
    vals: readonly string[],
  ): readonly string[] | undefined {
    if (field === "quarter") {
      return vals.map((v) => `Q${Math.floor((Number(v) - 1) / 3) + 1}`);
    }
    if (isMonthWheel && field === "month") {
      return vals.map(
        (v) =>
          monthsDict?.[v as Month]?.[
            props.abbreviation === false ? "name" : "abbr"
          ] ?? v,
      );
    }
    return undefined;
  }

  function choose(field: WheelField, n: string) {
    const date = candidate(field, Number(n));
    if (
      props.blocked ||
      !date ||
      isDateDisabled(date.toDate(), props, props.side)
    )
      return false;
    return props.onSelect(outputDateValue(date.toDate(), props));
  }

  const labels = visible.map((field) =>
    field === "quarter"
      ? t("datePickerColumnQuarter") || "Q"
      : t("datePickerColumn" + field[0]!.toUpperCase() + field.slice(1)),
  );
  const optionHeight = props.pickerProps?.optionHeight;
  const optionCount = props.pickerProps?.optionCount;
  const rowHeight =
    typeof optionHeight === "number" ? optionHeight + "px" : optionHeight || "44px";
  const count =
    Number(optionCount) > 0 && Number.isFinite(Number(optionCount))
      ? Number(optionCount)
      : 6;
  const pickedOffset = "calc(" + rowHeight + " * " + (count - 1) / 2 + ")";
  const fixed = Boolean(props.fixedTime || props.fixedDate);

  return (
    <div
      className={[
        "mp-date-wheel",
        "mp-picker",
        "mp-date-picker__datetime-picker",
        props.trailingAction && "mp-temporal-wheel-with-now",
        props.pickerProps?.className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={props.pickerProps?.style}
    >
      {props.showTime && !props.timeOnly && !props.dateOnly && (
        <div className="mp-date-wheel__views mp-range-endpoint-switch">
          <button
            type="button"
            aria-label={t("datePickerHint")}
            disabled={props.blocked}
            aria-pressed={!time}
            onClick={() => setTime(false)}
          >
            {day}
          </button>
          <button
            type="button"
            aria-label={t("timePickerHint")}
            disabled={props.blocked}
            aria-pressed={time}
            onClick={() => setTime(true)}
          >
            {clock}
          </button>
        </div>
      )}
      <div
        className="mp-date-wheel__labels mp-date-picker__column-labels"
        aria-hidden="true"
      >
        {visible.map((field, index) => (
          <span key={field} className="mp-date-picker__column-label">
            {labels[index]}
          </span>
        ))}
      </div>
      <div
        className={
          "mp-date-wheel__columns mp-picker__columns" +
          (props.timeOnly ? " mp-date-wheel__columns--time" : "")
        }
        style={{ display: "flex" }}
      >
        {visible.map((field, index) => {
          const currentVal =
            field === "year" ? String(parts.year) : pad(parts[field]);
          const colValues = fixed ? [currentVal] : choices(field);
          return (
            <WheelColumn
              key={field}
              label={labels[index]!}
              values={colValues}
              labels={displayLabels(field, colValues)}
              value={currentVal}
              disabled={props.blocked}
              optionHeight={optionHeight}
              optionCount={optionCount}
              onChoose={(n) => choose(field, n)}
            />
          );
        })}
        <div
          className="mp-picker__picked"
          aria-hidden="true"
          style={{ top: pickedOffset, height: rowHeight }}
        />
        <div
          className="mp-picker__mask"
          aria-hidden="true"
          style={{ backgroundSize: "100% " + pickedOffset }}
        />
      </div>
      {props.trailingAction ? (
        <div className="mp-temporal-wheel-now">{props.trailingAction}</div>
      ) : null}
    </div>
  );
}

export interface PeriodMultipleWheelProps {
  type: "year" | "month" | "quarter";
  selectedKeys: readonly string[];
  pickerValue?: string;
  today?: string;
  min?: string;
  max?: string;
  abbreviation?: boolean;
  blocked?: boolean;
  pickerProps?: DateWheelProps["pickerProps"];
  isDisabled: (periodText: string) => boolean;
  onNavigate: (periodText: string) => void;
  onToggle: (periodText: string) => boolean;
}

export function PeriodMultipleWheel(props: PeriodMultipleWheelProps) {
  const { t, message } = useI18n(dateDefaults);
  const monthsDict = message("datePickerMonthDict");
  const pad = (n: number) => String(n).padStart(2, "0");
  const parseAnchor = (raw?: string) => {
    if (!raw) return undefined;
    const normalized =
      raw.length === 4
        ? `${raw}-01-01`
        : raw.length === 7
          ? `${raw}-01`
          : raw.slice(0, 10);
    const d = dayjs.utc(normalized);
    return d.isValid() ? d : undefined;
  };
  const fallbackPoint =
    parseAnchor(props.pickerValue) ??
    parseAnchor(props.selectedKeys[0]) ??
    parseAnchor(props.today) ??
    dayjs.utc();

  const [browsed, setBrowsed] = useState<{
    pickerValue?: string;
    year: string;
    sub: string;
  }>(() => ({
    pickerValue: props.pickerValue,
    year: fallbackPoint.format("YYYY"),
    sub:
      props.type === "quarter"
        ? pad(Math.floor(fallbackPoint.month() / 3) * 3 + 1)
        : fallbackPoint.format("MM"),
  }));

  let activeYear = browsed.year;
  let activeSub = browsed.sub;
  if (browsed.pickerValue !== props.pickerValue) {
    const nextAnchor = parseAnchor(props.pickerValue) ?? fallbackPoint;
    activeYear = nextAnchor.format("YYYY");
    activeSub =
      props.type === "quarter"
        ? pad(Math.floor(nextAnchor.month() / 3) * 3 + 1)
        : nextAnchor.format("MM");
    setBrowsed({
      pickerValue: props.pickerValue,
      year: activeYear,
      sub: activeSub,
    });
  }

  const minPoint = parseAnchor(props.min);
  const maxPoint = parseAnchor(props.max);
  const baseYear = (parseAnchor(props.today) ?? dayjs.utc()).year();
  const lowYear = minPoint
    ? minPoint.year()
    : Math.min(baseYear - 50, Number(activeYear));
  const highYear = maxPoint
    ? maxPoint.year()
    : Math.max(baseYear + 50, Number(activeYear));

  const yearValues = Array.from(
    { length: Math.max(0, highYear - lowYear + 1) },
    (_, i) => String(lowYear + i),
  ).filter((y) => (props.type === "year" ? !props.isDisabled(y) : true));

  const rawSubs =
    props.type === "quarter"
      ? ["01", "04", "07", "10"]
      : Array.from({ length: 12 }, (_, i) => pad(i + 1));

  const subValues =
    props.type === "year"
      ? []
      : rawSubs.filter((mm) => {
          const ym = `${activeYear}-${mm}`;
          if (props.type === "quarter") {
            const qStart = dayjs.utc(`${ym}-01`);
            const qEnd = qStart.add(3, "month").subtract(1, "day");
            if (minPoint && qEnd.isBefore(minPoint, "day")) return false;
            if (maxPoint && qStart.isAfter(maxPoint, "day")) return false;
          } else {
            if (minPoint && ym < minPoint.format("YYYY-MM")) return false;
            if (maxPoint && ym > maxPoint.format("YYYY-MM")) return false;
          }
          return !props.isDisabled(ym);
        });

  const resolvedSub =
    subValues.includes(activeSub) || !subValues.length
      ? activeSub
      : subValues[0]!;

  const subLabels =
    props.type === "quarter"
      ? subValues.map((v) => `Q${Math.floor((Number(v) - 1) / 3) + 1}`)
      : subValues.map(
          (v) =>
            monthsDict?.[v as Month]?.[
              props.abbreviation === false ? "name" : "abbr"
            ] ?? v,
        );

  const selectedSubValues =
    props.type === "year"
      ? []
      : subValues.filter((mm) =>
          props.selectedKeys.includes(`${activeYear}-${mm}`),
        );

  const columnLabels =
    props.type === "year"
      ? [t("datePickerColumnYear")]
      : [
          t("datePickerColumnYear"),
          props.type === "quarter"
            ? t("datePickerColumnQuarter") || "Q"
            : t("datePickerColumnMonth"),
        ];

  const optionHeight = props.pickerProps?.optionHeight;
  const optionCount = props.pickerProps?.optionCount;
  const rowHeight =
    typeof optionHeight === "number" ? optionHeight + "px" : optionHeight || "44px";
  const count =
    Number(optionCount) > 0 && Number.isFinite(Number(optionCount))
      ? Number(optionCount)
      : 6;
  const pickedOffset = "calc(" + rowHeight + " * " + (count - 1) / 2 + ")";

  return (
    <div
      className={[
        "mp-date-wheel",
        "mp-picker",
        "mp-date-picker__datetime-picker",
        props.pickerProps?.className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={props.pickerProps?.style}
    >
      <div
        className="mp-date-wheel__labels mp-date-picker__column-labels"
        aria-hidden="true"
      >
        {columnLabels.map((lbl) => (
          <span key={lbl} className="mp-date-picker__column-label">
            {lbl}
          </span>
        ))}
      </div>
      <div
        className="mp-date-wheel__columns mp-picker__columns"
        style={{ display: "flex" }}
      >
        <WheelColumn
          label={columnLabels[0]!}
          values={yearValues}
          selectedValues={props.type === "year" ? props.selectedKeys : undefined}
          value={activeYear}
          disabled={props.blocked}
          optionHeight={optionHeight}
          optionCount={optionCount}
          allowReselect={props.type === "year"}
          onChoose={(nextYear) => {
            setBrowsed({
              pickerValue: props.pickerValue,
              year: nextYear,
              sub: resolvedSub,
            });
            if (props.type === "year") {
              return props.onToggle(nextYear);
            }
            props.onNavigate(`${nextYear}-${resolvedSub}`);
            return true;
          }}
        />
        {props.type !== "year" && (
          <WheelColumn
            label={columnLabels[1]!}
            values={subValues}
            labels={subLabels}
            selectedValues={selectedSubValues}
            value={resolvedSub}
            disabled={props.blocked}
            optionHeight={optionHeight}
            optionCount={optionCount}
            allowReselect
            onChoose={(nextSub) => {
              setBrowsed({
                pickerValue: props.pickerValue,
                year: activeYear,
                sub: nextSub,
              });
              return props.onToggle(`${activeYear}-${nextSub}`);
            }}
          />
        )}
        <div
          className="mp-picker__picked"
          aria-hidden="true"
          style={{ top: pickedOffset, height: rowHeight }}
        />
        <div
          className="mp-picker__mask"
          aria-hidden="true"
          style={{ backgroundSize: "100% " + pickedOffset }}
        />
      </div>
    </div>
  );
}
