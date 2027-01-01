"use client";
import { useEffect, useRef, useState } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import Button from "../button";
import { RangeEndpointSwitch } from "../_components/picker-field/RangeEndpointSwitch";
import { dateDefaults } from "../locale/defaults/date";
import { useI18n } from "../locale/runtime";
import { scopeDateOptions } from "./date-locale";
import { isDateDisabled, type DateRules } from "./date-rules";
import { formatDateValue, outputDateValue, parseDateValue, type DateValue } from "./date-value";
import type { DateSelection } from "./use-date-selection";

interface PeriodProps extends DateRules {
  period: "quarter" | "week";
  dayStartOfWeek?: number;
  range?: boolean;
  multiple?: boolean;
  blocked?: boolean;
  locks?: readonly boolean[];
  byPart: boolean;
  rangeGrouping?: "endpoint" | "part";
  value: DateSelection;
  readValue: () => DateSelection;
  pickerValue: DateSelection;
  readPickerValue: () => DateSelection;
  activeEndpoint: 0 | 1;
  onActiveEndpoint: (side: 0 | 1) => void;
  onNavigate: (value: DateSelection) => boolean;
  onSelect: (value: DateSelection, endpoint: 0 | 1) => boolean;
}

export function PeriodPicker(props: PeriodProps) {
  const { language, t } = useI18n(dateDefaults);
  // React JSX props do not always retain the symbol used for the date locale.
  const options = scopeDateOptions(props, language, props.dayStartOfWeek ?? 0);
  const { period, byPart, locks, activeEndpoint: active } = props;
  const pendingEndpoint = useRef(active);
  useLayoutEffect(() => { pendingEndpoint.current = active; });
  const values = Array.isArray(props.value) ? props.value : [props.value];
  const pageUnit = period === "quarter" ? "year" : "month";
  const viewport = Array.isArray(props.pickerValue) ? props.pickerValue[0] : props.pickerValue;
  const [today] = useState(() => new Date());
  const anchor = parseDateValue(viewport, options) ?? parseDateValue(values[active] ?? values[0], options) ?? parseDateValue(today, options);
  const start = values[0], finish = values[1], endLocked = !!locks?.[1];
  const { onActiveEndpoint } = props;
  useEffect(() => {
    if (props.range && byPart && start != null && finish == null && !endLocked) {
      pendingEndpoint.current = 1;
      onActiveEndpoint(1);
    }
  }, [props.range, byPart, start, finish, endLocked, onActiveEndpoint]);
  if (!anchor) return null;
  const page = anchor.startOf(pageUnit);
  const labels = period === "quarter"
    ? [t("quarterRangeStart") || t("dateRangeStart"), t("quarterRangeEnd") || t("dateRangeEnd")]
    : [t("dateRangeStart"), t("dateRangeEnd")];
  function periodKey(value: (typeof values)[number]) {
    return parseDateValue(value, options)?.startOf(period).format("YYYY-MM-DD");
  }
  const keys = values.map(periodKey);
  const bounds = props.range && period === "quarter" && byPart && keys[0] && keys[1]
    ? [keys[0], keys[1]].sort() : undefined;
  function navigate(point: typeof page) {
    const first = outputDateValue(point.toDate(), options);
    props.onNavigate(props.range ? [first, outputDateValue(point.add(1, pageUnit).toDate(), options)] : first);
  }
  function shiftPage(direction: number) {
    const viewport = props.readPickerValue();
    const latest = parseDateValue(Array.isArray(viewport) ? viewport[0] : viewport, options);
    navigate((latest?.startOf(pageUnit) ?? page).add(direction, pageUnit));
  }
  function activate(index: 0 | 1) {
    pendingEndpoint.current = index;
    onActiveEndpoint(index);
  }
  function choose(key: string, value: DateValue) {
    const index = pendingEndpoint.current;
    if (props.blocked || locks?.[index]) return;
    const draft = props.readValue();
    const current = Array.isArray(draft) ? draft : [draft];
    if (props.range) {
      const next = [...current];
      next[index] = value;
      if (byPart && index === 0 && !locks?.[1]) next[1] = undefined;
      if (props.onSelect(next, index)) {
        if (next[1] == null && props.rangeGrouping !== "endpoint" && !locks?.[1]) activate(1);
        else if (byPart && next[1] != null && !locks?.[0]) activate(0);
      }
    } else if (props.multiple) {
      const selected = current.filter(item => item != null);
      const others = selected.filter(item => periodKey(item) !== key);
      props.onSelect(others.length < selected.length ? others : [...others, value], index);
    } else props.onSelect(value, index);
  }
  const choices = [];
  const end = page.endOf(pageUnit);
  for (let date = page.startOf(period); !date.isAfter(end.valueOf()); date = period === "week" ? date.add(1, "week") : date.add(3, "month")) {
    const key = date.format("YYYY-MM-DD");
    const point = parseDateValue(key, { ...options, valueFormat: "YYYY-MM-DD" });
    if (!point) continue;
    const value = outputDateValue(point.toDate(), options);
    const label = formatDateValue(value, options);
    const selected = props.range && period === "quarter" && !byPart ? keys[active] === key : keys.includes(key);
    choices.push(<Button key={key} variant="text" aria-label={label} aria-pressed={selected}
      data-range-start={bounds?.[0] === key || undefined} data-range-end={bounds?.[1] === key || undefined}
      data-in-range={bounds && key > bounds[0]! && key < bounds[1]! || undefined}
      disabled={props.blocked || locks?.[active] || isDateDisabled(value, options, active === 1 ? "end" : "start")}
      onClick={() => choose(key, value)}><span className="mp-date-period-picker__choice-label">{period === "quarter" ? "Q" + date.quarter() : label}</span></Button>);
  }
  const quarterRange = props.range && period === "quarter";
  return <div className={["mp-date-period-picker", "mp-date-period-picker--" + period, quarterRange && "mp-date-period-picker--range"].filter(Boolean).join(" ")}>
    {props.range && !byPart && (
      <RangeEndpointSwitch className="mp-date-period-picker__endpoints" labels={labels}
        active={active} locked={locks} onActivate={index => {
          activate(index);
          const draft = props.readValue();
          const point = parseDateValue(Array.isArray(draft) ? draft[index] : draft, options);
          if (point && !point.isSame(page.valueOf(), pageUnit)) navigate(point.startOf(pageUnit));
        }}>
        {index => formatDateValue(values[index], options) || "—"}
      </RangeEndpointSwitch>
    )}
    <div className="mp-date-period-picker__nav">
      <Button variant="text" aria-label={t("datePickerPreviousPeriod")} onClick={() => shiftPage(-1)}>‹</Button>
      <strong>{page.format(period === "week" ? "YYYY-MM" : "YYYY")}</strong>
      <Button variant="text" aria-label={t("datePickerNextPeriod")} onClick={() => shiftPage(1)}>›</Button>
    </div>
    <div className="mp-date-period-picker__choices">{choices}</div>
  </div>;
}
