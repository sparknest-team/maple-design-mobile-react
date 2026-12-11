"use client";
import type { CalendarSummaryRenderers } from "./calendar-summary";
import { RangeTimeCaptions } from "../_components/picker-field/RangeTimeCaptions";
import { TemporalCurrent } from "./TemporalCurrent";
import { RangeEndpointSwitch } from "../_components/picker-field/RangeEndpointSwitch";
import { useEffect, useRef, useState, type ReactNode, type SyntheticEvent } from "react";
import { useI18n } from "../locale-provider/LocaleProvider";
import { WheelColumn } from "./WheelColumn";
import { normalizeDateRange } from "./normalize-date-range";
import { PeriodPicker } from "./PeriodPicker";
import { calendarAppearance, type DateRangeCalendarOptions } from "./calendar-appearance";
import { CalendarPage } from "./CalendarPage";
import { CalendarWeek } from "./CalendarWeek";
import { CalendarMonths } from "./CalendarMonths";
import { DateWheel, type DateWheelProps } from "./DateWheel";
import type { DateSelection } from "./use-date-selection";
import { parseDateValue, outputDateValue, resolveDateClock, resolveDateDay, type DateSide, type DateValue } from "./date-value";
import type { DatePoint } from "./time-zone";
import { isCalendarDateDisabled, isDateDisabled } from "./date-rules";
import { dateLocaleName, scopeDateOptions } from "./date-locale";
import { navigateTimeColumns } from "../time/panel-tools";

function scheduleMidnight(midnight: number, refresh: () => void) {
  const timer = setTimeout(refresh, Math.max(1, midnight - Date.now()));
  return () => clearTimeout(timer);
}

interface Props extends Omit<DateWheelProps, "onSelect" | "value">, DateRangeCalendarOptions, CalendarSummaryRenderers {
  abbreviation?: boolean;
  value: DateSelection;
  pickerValue: DateSelection;
  draftValue: DateSelection;
  readValue(): DateSelection;
  interactiveMode?: "page" | "line" | "scroll";
  useVirtualScroll?: boolean;

  dayStartOfWeek?: number;
  showCurrent?: boolean;
  multiple?: boolean;
  range?: boolean;
  rangePanel?: boolean;
  dateWheel?: boolean;
  endpointEditor?: boolean;
  rangeGrouping?: "endpoint" | "part";
  exchangeTime?: boolean;
  timeView: boolean;
  canInteract?: () => boolean;
  onTimeViewChange: (time: boolean) => void;
  shortcutPanel?: ReactNode;
  footerTools?: ReactNode;
  onCloseQuick: () => void;
  activeEndpoint: 0 | 1;
  readPickerValue: () => DateSelection;
  onActiveEndpoint: (index: 0 | 1) => void;
  locks?: readonly boolean[];
  onSelect: (value: DateSelection) => boolean;
  onNavigate: (value: DateSelection) => boolean;
}
export function CalendarPanelContent(panel: Props) {
  const { language, t } = useI18n();
  // React JSX props do not always retain the symbol used for the date locale.
  const props = scopeDateOptions(panel, language, panel.dayStartOfWeek ?? 0);
  const byPart = props.rangeGrouping === "part" ||
    (props.rangeGrouping === undefined && (props.type === "quarter" || props.type === "week") && !!props.range);
  const singleTime = props.showTime && !props.range && !props.multiple;
  const rangeTime = !!(props.rangePanel && props.showTime);
  const individualEndpoints =
    rangeTime || (!byPart && (props.rangeGrouping === "endpoint" || props.endpointEditor || (props.dateWheel && props.rangePanel)));
  const [now, setNow] = useState(() => new Date());
  const currentDay = parseDateValue(now, props);
  const tomorrow = currentDay?.add(1, "day").format("YYYY-MM-DD");
  const timeZone = props.timeZone;
  useEffect(() => {
    const midnight = parseDateValue(tomorrow, { timeZone, valueFormat: "YYYY-MM-DD" });
    if (midnight) return scheduleMidnight(midnight.valueOf(), () => setNow(new Date()));
  }, [tomorrow, timeZone]);
  const time = props.timeView;
  const pendingEnd = useRef<DateValue | null | undefined>(undefined);
  const values = Array.isArray(props.value) ? props.value : [props.value];
  const display = (v: (typeof values)[number]) =>
    parseDateValue(v, props)?.format("YYYY-MM-DD");
  const present = values.map(display).filter((v): v is string => !!v);
  const inferred =
    props.range &&
    (props.locks?.[0] || (!props.locks?.[1] && !!display(values[0]) && !display(values[1])))
      ? 1
      : 0;
  const activeIndex =
    individualEndpoints || (props.rangePanel && byPart) ? props.activeEndpoint : inferred;
  const side: DateSide = activeIndex === 0 ? "start" : "end";
  function selectEndpoints(next: typeof values, index: 0 | 1, part: "date" | "time") {
    if ((!byPart && props.exchangeTime === undefined) || props.locks?.some(Boolean)) {
      return props.onSelect(next);
    }
    const start = parseDateValue(next[0], props);
    const end = parseDateValue(next[1], props);
    if (!start || !end || start.valueOf() <= end.valueOf()) return props.onSelect(next);
    const sorted = normalizeDateRange(next, { ...props, exchangeTime: props.exchangeTime ?? part === "time" });
    const accepted = props.onSelect(sorted);
    if (accepted && byPart && Array.isArray(sorted)) {
      const first = parseDateValue(sorted[0], props);
      const last = parseDateValue(sorted[1], props);
      if (first && last && first.valueOf() <= last.valueOf()) props.onActiveEndpoint(index === 0 ? 1 : 0);
    }
    return accepted;
  }
  function editEndpoint(index: 0 | 1, value: (typeof values)[number], part: "date" | "time") {
    if (!props.range) return props.onSelect(value);
    const current = props.readValue();
    const next = Array.isArray(current) ? [...current] : [current];
    next[index] = value;
    return selectEndpoints(next, index, part);
  }
  function navigateToEndpoint(index: 0 | 1) {
    const draft = props.draftValue;
    const point = parseDateValue(Array.isArray(draft) ? draft[index] : draft, props);
    if ((props.dateWheel && !byPart) || !point) return;
    const unit = !props.showTime && (props.type === "month" || props.type === "year") ? "year" : "month";
    const start = point.startOf(unit);
    props.onNavigate(
      [start, start.add(1, unit)].map((v) =>
        outputDateValue(v.toDate(), props),
      ),
    );
  }
  function canChangeView() {
    return props.canInteract?.() !== false;
  }
  function selectEndpoint(index: 0 | 1) {
    if (!canChangeView()) return;
    props.onCloseQuick();
    props.onActiveEndpoint(index);
    if (!time) navigateToEndpoint(index);
  }
  const selected = parseDateValue(values[activeIndex], props);
  function convert(text: string, withTime: boolean, current?: DatePoint) {
    const date = resolveDateDay(text, withTime ? props : { ...props, showTime: false }, current);
    return date && outputDateValue(date.toDate(), props);
  }
  const displayViewport = (value: DateSelection) => Array.isArray(value)
    ? value.map(display).filter((v): v is string => !!v)
    : display(value);
  const calendarSelection = props.range && props.rangeGrouping === "endpoint"
    ? display(values[activeIndex])
    : (props.range || props.multiple ? present : present[0]);
  const sequentialDates = props.rangePanel && byPart && !time && !props.locks?.some(Boolean);
  function chooseRangeDate(text: string) {
    const current = props.readValue();
    const [start, end] = Array.isArray(current) ? current : [current];
    const choosingEnd = !!display(start) && !display(end);
    if (choosingEnd) {
      const nextEnd = convert(text, true, parseDateValue(pendingEnd.current, props));
      if (nextEnd !== undefined) selectEndpoints([start, nextEnd], 1, "date");
    } else {
      const nextStart = convert(text, true, parseDateValue(start, props));
      if (nextStart === undefined) return;
      pendingEnd.current = end;
      selectEndpoints([nextStart], 0, "date");
    }
  }
  const cellProps = {
    locale: dateLocaleName(props),
    modelValue: calendarSelection,
    pickerValue: displayViewport(props.pickerValue),
    readPickerValue: () => displayViewport(props.readPickerValue()),
    min: display(props.min),
    max: display(props.max),
    dayStartOfWeek: props.dayStartOfWeek,
    readonly: props.blocked,
    multiple: props.multiple,
    range: props.range,
    today: currentDay?.format("YYYY-MM-DD"),
    showCurrent: props.showCurrent,
    disabledDate: (text: string) =>
      isCalendarDateDisabled(convert(text, false), props, side),
    onNavigate: (text: string | string[]) =>
      props.onNavigate(
        Array.isArray(text)
          ? text.map((v) => convert(v, false))
          : convert(text, false),
      ),
    onSelectDate: sequentialDates ? chooseRangeDate : undefined,
    onSelect: (text: string | string[]) => {
      const source = Array.isArray(text) ? text : [text];
      if (individualEndpoints || (props.range && props.locks?.some(Boolean))) {
        const current = props.readValue();
        const next = Array.isArray(current) ? [...current] : [current];
        const day = source[source.length - 1]!;
        const point = parseDateValue(next[activeIndex], props);
        // Re-selecting the civil date keeps the original instant, including a repeated hour.
        if (point?.format("YYYY-MM-DD") !== day) {
          const nextValue = convert(day, true, point);
          if (nextValue === undefined) return;
          next[activeIndex] = nextValue;
        }
        selectEndpoints(next, activeIndex, "date");
        return;
      }
      const model = source.map((part) => {
        const i = values.findIndex((v) => display(v) === part);
        return i >= 0 ? values[i] : convert(part, true, selected);
      });
      if (model.includes(undefined)) return;
      props.onSelect(props.multiple || props.range ? model : model[0]);
    },
    rangeEndpoint:
      individualEndpoints || (props.range && props.locks?.some(Boolean))
        ? (activeIndex as 0 | 1)
        : undefined,
  };
  const level =
    props.type === "year" ? "year" : props.type === "month" ? "month" : "day";
  const useViewport =
    (!props.type || props.type === "date") && (!props.range || props.rangePanel);
  const endpoints = [0, 1] as const;
  const endpointName = (i: 0 | 1) =>
    t(
      rangeTime
        ? i === 0
          ? "timeRangeStart"
          : "timeRangeEnd"
        : i === 0
          ? "dateRangeStart"
          : "dateRangeEnd",
    );
  const dateFormat = !rangeTime && props.type === "year" ? "YYYY"
    : !rangeTime && props.type === "month" ? "YYYY-MM" : "YYYY-MM-DD";
  const timeFormat = (props.timeFields?.includes("second") ?? true) ? "HH:mm:ss" : "HH:mm";
  const switchValues = rangeTime
    ? endpoints.map(index => parseDateValue(values[index], props)?.format(time ? dateFormat : timeFormat))
    : [];
  const switchValue = !byPart
    ? switchValues[activeIndex]
    : switchValues.some(Boolean) ? switchValues.map(value => value || "—").join(" – ") : undefined;
  const endpointDate = (i: 0 | 1) => parseDateValue(values[i], props)?.format(dateFormat) ??
    t(i === 0 ? "rangeStartPlaceholder" : "rangeEndPlaceholder");
  function quickClock() {
    const point = selected ?? parseDateValue(now, props);
    if (!point) return null;
    const options: string[] = [];
    let nearest = point.format("HH:mm"),
      distance = Infinity;
    for (let minutes = 0; minutes < 1440; minutes += 30) {
      const h = Math.floor(minutes / 60),
        m = minutes % 60;
      const label =
        String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
      const candidate = resolveDateClock(point, label + ":00", props);
      if (!candidate || isDateDisabled(candidate.toDate(), props, side)) continue;
      options.push(label);
      const delta = Math.abs(minutes - point.hour() * 60 - point.minute());
      if (delta < distance) {
        distance = delta;
        nearest = label;
      }
    }
    return (
      <div className={["mp-date-panel__quick-time", props.pickerProps?.className].filter(Boolean).join(" ")} style={props.pickerProps?.style}>
        <WheelColumn
          key={side}
          label={t("timePickerHint")}
          value={nearest}
          allowReselect={point.format("HH:mm:ss") !== nearest + ":00"}
          values={options.length ? options : [nearest]}
          disabled={props.blocked || props.locks?.[activeIndex] || !options.length}
          optionCount={props.pickerProps?.optionCount ?? 7}
          optionHeight={props.pickerProps?.optionHeight}
          onChoose={(label) => {
            const wall = resolveDateClock(point, label + ":00", props);
            return (
              !!wall &&
              editEndpoint(activeIndex, outputDateValue(wall.toDate(), props), "time")
            );
          }}
        />
      </div>
    );
  }
  function clockEditor(index: 0 | 1) {
    const locked = props.locks?.[index];
    function activate(event: SyntheticEvent<HTMLDivElement>) {
      const wheel = (event.target as Element).closest('[role="listbox"]');
      if (!props.blocked && !locked && canChangeView() && wheel && event.currentTarget.contains(wheel)) {
        props.onActiveEndpoint(index);
      }
    }
    return (
      <div key={index} role="group" aria-label={endpointName(index)}
        onFocus={activate} onPointerDownCapture={activate} onTouchStartCapture={activate}>
        <DateWheel
          {...props}
          timeOnly
          side={index === 0 ? "start" : "end"}
          blocked={props.blocked || locked}
          fixedTime={byPart && locked}
          value={values[index]}
          onSelect={(value) => {
            if (!canChangeView()) return false;
            props.onActiveEndpoint(index);
            return editEndpoint(index, value, "time");
          }}
        />
      </div>
    );
  }
  if (props.type === "week" || props.type === "quarter") {
    return <PeriodPicker {...props} period={props.type} byPart={!!byPart}
      onSelect={(next, index) => props.range && Array.isArray(next)
        ? selectEndpoints(next, index, "date") : props.onSelect(next)} />;
  }
  return (
    <>
      {individualEndpoints && !byPart && (
        <RangeEndpointSwitch className="mp-date-range-picker__summaries"
          buttonClassName="mp-date-range-picker__summary"
          labels={endpoints.map(endpointName)} active={activeIndex}
          locked={props.locks} onActivate={selectEndpoint}>
          {index => <span className="mp-date-range-picker__summary-date">{endpointDate(index)}</span>}
        </RangeEndpointSwitch>
      )}
      {!props.shortcutPanel && time && rangeTime && byPart && <RangeTimeCaptions labels={endpoints.map(endpointName)} active={activeIndex}
        values={endpoints.map(index => parseDateValue(values[index], props)?.format(timeFormat) ?? "")} />}
      {props.shortcutPanel || <div className="mp-date-panel__editors"
        onKeyDown={time && rangeTime && byPart ? event => navigateTimeColumns(event,
          ':scope > [role="group"] > .mp-date-wheel > .mp-date-wheel__columns > [role=listbox]') : undefined}>
        {time && rangeTime ? (
          byPart ? (
            endpoints.map(clockEditor)
          ) : (
            clockEditor(activeIndex)
          )
        ) : time && props.showTime ? (
          <DateWheel
            {...props}
            timeOnly
            value={values[0]}
            onSelect={props.onSelect}
          />
        ) : props.dateWheel && !byPart ? (
          <DateWheel
            key={activeIndex}
            {...props}
            dateOnly
            side={side}
            value={values[activeIndex]}
            blocked={props.blocked || props.locks?.[activeIndex]}
            onSelect={(value) => editEndpoint(activeIndex, value, "date")}
          />
        ) : useViewport && props.interactiveMode === "line" ? (
          <CalendarWeek {...cellProps} />
        ) : useViewport && props.interactiveMode === "scroll" ? (
          <CalendarMonths
            {...cellProps}
            useVirtualScroll={props.useVirtualScroll}
          />
        ) : (
          <CalendarPage renderers={props.rangePanel || props.showTime ? undefined : props} abbreviation={props.abbreviation} key={level} {...cellProps} precision={level} {...calendarAppearance(props)} showTitle={!!props.multiple || !!(props.range && !(props.rangeGrouping === "endpoint" || (props.endpointEditor && !byPart)))} />
        )}
        {!time && singleTime && (props.timeFields === undefined ? quickClock() :
          <div className="mp-date-panel__quick-time mp-date-panel__quick-time--fields" role="group" aria-label={t("timePickerHint")}>
            <DateWheel {...props} timeOnly value={values[0]} onSelect={props.onSelect}
              pickerProps={{ ...props.pickerProps, optionCount: props.pickerProps?.optionCount ?? 7 }} />
          </div>)}
        {!time && rangeTime && !byPart && quickClock()}
      </div>}
      {(singleTime || rangeTime) && (
        <TemporalCurrent range={props.rangePanel} toggleOnly={rangeTime}
          switchValue={switchValue}
          date={selected?.format("YYYY-MM-DD") ?? t("datePickerHint")}
          clock={selected?.format(timeFormat)} timeView={time} onToggle={() => {
            if (!canChangeView()) return;
            props.onCloseQuick();
            props.onTimeViewChange(!time);
            if (time && props.rangePanel) navigateToEndpoint(activeIndex);
          }}>{props.footerTools}</TemporalCurrent>
      )}
    </>
  );
}
