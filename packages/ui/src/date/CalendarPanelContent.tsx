"use client";
import type { CalendarSummaryRenderers } from "./calendar-summary";
import { useEffect, useRef, useState } from "react";
import { Button } from "../button";
import type { Month, Week } from "../locale/types";
import { dateDefaults } from "../locale/defaults/date";
import { useI18n } from "../locale/runtime";
import { normalizeDateRange } from "./normalize-date-range";
import { calendarAppearance, type DateRangeCalendarOptions } from "./calendar-appearance";
import { CalendarGrid } from "./CalendarGrid";
import { CalendarWeek } from "./CalendarWeek";
import { CalendarMonths } from "./CalendarMonths";
import {
  DateWheel,
  PeriodMultipleWheel,
  type DateWheelProps,
} from "./DateWheel";
import type { DateSelection } from "./use-date-selection";
import {
  parseDateValue,
  outputDateValue,
  resolveDateDay,
  type DateSide,
  type DateValue,
} from "./date-value";
import type { DatePoint } from "./time-zone";
import { isCalendarDateDisabled } from "./date-rules";
import { dateLocaleName, scopeDateOptions } from "./date-locale";
import { navigateTimeColumns } from "../time/panel-tools";

function scheduleMidnight(midnight: number, refresh: () => void) {
  const timer = setTimeout(refresh, Math.max(1, midnight - Date.now()));
  return () => clearTimeout(timer);
}

function normalizeDayInput(text: string): string {
  if (text.length === 4) return `${text}-01-01`;
  if (text.length === 7) return `${text}-01`;
  return text.slice(0, 10);
}

interface Props
  extends
    Omit<DateWheelProps, "onSelect" | "value">,
    DateRangeCalendarOptions,
    CalendarSummaryRenderers {
  abbreviation?: boolean;
  value: DateSelection;
  pickerValue: DateSelection;
  draftValue: DateSelection;
  readValue(): DateSelection;
  interactiveMode?: "scroll" | "page" | "line" | "picker";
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
  canInteract?: () => boolean;
  endpointActivation?: number;
  activeEndpoint: 0 | 1;
  readPickerValue: () => DateSelection;
  onActiveEndpoint: (index: 0 | 1) => void;
  locks?: readonly boolean[];
  wheelNow?: { disabled: boolean; onSelect: () => void };
  onSelect: (value: DateSelection) => boolean;
  onNavigate: (value: DateSelection) => boolean;
}
export function CalendarPanelContent(panel: Props) {
  const { language, t, message } = useI18n(dateDefaults);
  const monthsDict = message("datePickerMonthDict");
  const weekdaysDict = message("datePickerWeekDict");
  // React JSX props do not always retain the symbol used for the date locale.
  const props = scopeDateOptions(panel, language, panel.dayStartOfWeek ?? 0);
  const targetType = props.type ?? "date";
  const weekStartsOn = props.dayStartOfWeek ?? 0;
  const isPeriodPicker =
    !props.showTime &&
    (targetType === "year" ||
      targetType === "month" ||
      targetType === "quarter");
  const byPart =
    props.rangeGrouping === "part" ||
    (props.rangeGrouping === undefined &&
      (isPeriodPicker || targetType === "week") &&
      !!props.range);
  const isPureWheel = Boolean(props.dateWheel && !byPart);
  const singleTime = props.showTime && !props.range && !props.multiple && !isPureWheel;
  const rangeTime = !!(props.rangePanel && props.showTime && !isPureWheel);
  const individualEndpoints =
    !byPart &&
    (Boolean(props.rangePanel && props.showTime) ||
      props.rangeGrouping === "endpoint" ||
      props.endpointEditor ||
      (props.dateWheel && props.rangePanel));
  const [now, setNow] = useState(() => new Date());
  const currentDay = parseDateValue(now, props);
  const tomorrow = currentDay?.add(1, "day").format("YYYY-MM-DD");
  const timeZone = props.timeZone;
  useEffect(() => {
    const midnight = parseDateValue(tomorrow, {
      timeZone,
      valueFormat: "YYYY-MM-DD",
    });
    if (midnight)
      return scheduleMidnight(midnight.valueOf(), () => setNow(new Date()));
  }, [tomorrow, timeZone]);
  const pendingEnd = useRef<DateValue | null | undefined>(undefined);
  const values = Array.isArray(props.value) ? props.value : [props.value];

  const serializePoint = (point: DatePoint | undefined) => {
    if (!point) return undefined;
    if (targetType === "year") return point.format("YYYY");
    if (targetType === "month") return point.format("YYYY-MM");
    if (targetType === "quarter") return point.startOf("quarter").format("YYYY-MM");
    if (targetType === "week") {
      return point
        .subtract((point.day() - weekStartsOn + 7) % 7, "day")
        .format("YYYY-MM-DD");
    }
    return point.format("YYYY-MM-DD");
  };

  const display = (v: (typeof values)[number]) =>
    serializePoint(parseDateValue(v, props));
  const inferred =
    props.range &&
    (props.locks?.[0] ||
      (!props.locks?.[1] && !!display(values[0]) && !display(values[1])))
      ? 1
      : 0;
  const activeIndex =
    individualEndpoints || (props.rangePanel && byPart)
      ? props.activeEndpoint
      : inferred;
  const side: DateSide = activeIndex === 0 ? "start" : "end";

  function selectEndpoints(
    next: typeof values,
    index: 0 | 1,
    part: "date" | "time",
  ) {
    if (
      ((!byPart || isPeriodPicker) && props.exchangeTime === undefined) ||
      props.locks?.some(Boolean)
    ) {
      return props.onSelect(next);
    }
    const start = parseDateValue(next[0], props);
    const end = parseDateValue(next[1], props);
    if (!start || !end || start.valueOf() <= end.valueOf())
      return props.onSelect(next);
    const sorted = normalizeDateRange(next, {
      ...props,
      exchangeTime: props.exchangeTime ?? part === "time",
    });
    const accepted = props.onSelect(sorted);
    if (accepted && byPart && Array.isArray(sorted)) {
      const first = parseDateValue(sorted[0], props);
      const last = parseDateValue(sorted[1], props);
      if (first && last && first.valueOf() <= last.valueOf())
        props.onActiveEndpoint(index === 0 ? 1 : 0);
    }
    return accepted;
  }

  function editEndpoint(
    index: 0 | 1,
    value: (typeof values)[number],
    part: "date" | "time",
  ) {
    if (!props.range) return props.onSelect(value);
    const current = props.readValue();
    const next = Array.isArray(current) ? [...current] : [current];
    next[index] = value;
    return selectEndpoints(next, index, part);
  }

  function canChangeView() {
    return props.canInteract?.() !== false;
  }

  const selected = parseDateValue(values[activeIndex], props);
  function convert(text: string, withTime: boolean, current?: DatePoint) {
    const normalized = normalizeDayInput(text);
    const date = resolveDateDay(
      normalized,
      withTime ? props : { ...props, showTime: false },
      current,
    );
    return date && outputDateValue(date.toDate(), props);
  }

  const displayViewport = (value: DateSelection) => {
    const fmt = (v: DateValue | null | undefined) =>
      parseDateValue(v, props)?.format("YYYY-MM-DD");
    return Array.isArray(value)
      ? value.map(fmt).filter((v): v is string => !!v)
      : fmt(value);
  };

  const resolveSelection = (source: DateSelection) => {
    const items = Array.isArray(source) ? source : [source];
    const formatted = items.map(display).filter((v): v is string => !!v);
    return props.range && !byPart && individualEndpoints
      ? display(items[activeIndex])
      : props.range || props.multiple
        ? formatted
        : formatted[0];
  };
  const calendarSelection = resolveSelection(props.value);

  const sequentialDates =
    props.rangePanel && byPart && !props.locks?.some(Boolean);

  function chooseRangeDate(text: string) {
    const current = props.readValue();
    const [start, end] = Array.isArray(current) ? current : [current];
    const choosingEnd = !!display(start) && !display(end);
    if (choosingEnd) {
      const nextEnd = convert(
        text,
        true,
        parseDateValue(pendingEnd.current, props),
      );
      if (nextEnd !== undefined) selectEndpoints([start, nextEnd], 1, "date");
    } else {
      const nextStart = convert(text, true, parseDateValue(start, props));
      if (nextStart === undefined) return;
      pendingEnd.current = end;
      selectEndpoints([nextStart], 0, "date");
    }
  }

  const expectedPrecision =
    targetType === "year"
      ? 4
      : targetType === "month" || targetType === "quarter"
        ? 7
        : 10;

  const formattedPickerValue = displayViewport(props.pickerValue);
  const formattedMin = parseDateValue(props.min, props)?.format("YYYY-MM-DD");
  const formattedMax = parseDateValue(props.max, props)?.format("YYYY-MM-DD");
  const formattedToday = currentDay?.format("YYYY-MM-DD");
  const isCellReadonly = props.blocked || Boolean(props.locks?.[activeIndex]);
  const isCellDisabledText = (text: string) => {
    if (text.length !== expectedPrecision) return false;
    return isCalendarDateDisabled(convert(text, false), props, side);
  };
  const navigateCell = (text: string | string[]) =>
    props.onNavigate(
      Array.isArray(text)
        ? text.map((v) => convert(v, false))
        : convert(text, false),
    );

  const cellProps = {
    locale: dateLocaleName(props),
    modelValue: calendarSelection,
    readModelValue: () => resolveSelection(props.readValue()),
    pickerValue: formattedPickerValue,
    readPickerValue: () => displayViewport(props.readPickerValue()),
    min: formattedMin,
    max: formattedMax,
    dayStartOfWeek: props.dayStartOfWeek,
    readonly: isCellReadonly,
    multiple: props.multiple,
    range: props.range,
    highlightRange: individualEndpoints ? false : byPart,
    today: formattedToday,
    showCurrent: props.showCurrent,
    color: props.color,
    disabledDate: isCellDisabledText,
    onNavigate: navigateCell,
    onSelectDate: sequentialDates ? chooseRangeDate : undefined,
    onSelect: (text: string | string[]) => {
      const source = Array.isArray(text) ? text : [text];
      if (individualEndpoints || (props.range && props.locks?.some(Boolean))) {
        const current = props.readValue();
        const next = Array.isArray(current) ? [...current] : [current];
        const day = source[source.length - 1]!;
        const point = parseDateValue(next[activeIndex], props);
        // Re-selecting the civil date keeps the original instant, including a repeated hour.
        if (serializePoint(point) !== day) {
          const nextValue = convert(day, true, point);
          if (nextValue === undefined) return;
          next[activeIndex] = nextValue;
        }
        selectEndpoints(next, activeIndex, "date");
        return;
      }
      const currentRaw = props.readValue();
      const latestValues = Array.isArray(currentRaw) ? currentRaw : [currentRaw];
      const latestSelected = parseDateValue(latestValues[activeIndex], props) ?? selected;
      const model = source.map((part) => {
        const i = latestValues.findIndex((v) => display(v) === part);
        return i >= 0 ? latestValues[i] : convert(part, true, latestSelected);
      });
      if (model.includes(undefined)) return;
      props.onSelect(props.multiple || props.range ? model : model[0]);
    },
    rangeEndpoint:
      individualEndpoints || (props.range && props.locks?.some(Boolean))
        ? (activeIndex as 0 | 1)
        : undefined,
  };

  const mode = props.interactiveMode ?? "scroll";
  const usesViewport = targetType === "date" || targetType === "week";

  const endpoints = [0, 1] as const;
  const endpointName = (i: 0 | 1) =>
    t(
      props.rangePanel && props.showTime
        ? i === 0
          ? "timeRangeStart"
          : "timeRangeEnd"
        : targetType === "quarter"
          ? i === 0
            ? "quarterRangeStart"
            : "quarterRangeEnd"
          : i === 0
            ? "dateRangeStart"
            : "dateRangeEnd",
    ) || t(i === 0 ? "dateRangeStart" : "dateRangeEnd");

  const [rawTimeExpanded, setRawTimeExpanded] = useState(false);
  const timeExpanded = Boolean(props.showTime && rawTimeExpanded);
  const floatingPickerProps = {
    ...props.pickerProps,
    optionCount: timeExpanded ? (props.pickerProps?.optionCount ?? 6) : 1,
  };
  const timeToggleHeader = (
    <div className="mp-date-panel__time-header">
      <button
        type="button"
        className="mp-date-panel__time-toggle"
        aria-expanded={timeExpanded}
        aria-label={t("timePickerHint")}
        onClick={() => setRawTimeExpanded(!timeExpanded)}
      >
        <svg viewBox="0 0 26 8" fill="none" aria-hidden="true">
          <path
            d="M2 6L13 2L24 6"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );

  const wheelNowButton = panel.wheelNow ? (
    <Button
      className="mp-temporal-wheel-now__button"
      variant="text"
      status="primary"
      size="sm"
      disabled={panel.wheelNow.disabled}
      onClick={panel.wheelNow.onSelect}
    >
      {t("datePickerNowButtonText")}
    </Button>
  ) : null;

  function clockEditor(index: 0 | 1) {
    const locked = props.locks?.[index];
    function activate() {
      if (!props.blocked && !locked && canChangeView()) {
        props.onActiveEndpoint(index);
      }
    }
    return (
      <div
        key={index}
        className="mp-date-range-picker__time-group"
        role="group"
        aria-label={endpointName(index)}
        data-active-endpoint={byPart && index === activeIndex ? "" : undefined}
        style={byPart ? { flex: "1 1 0", minWidth: 0 } : undefined}
        onFocus={activate}
        onPointerDownCapture={activate}
        onTouchStartCapture={activate}
        onWheelCapture={activate}
        onClickCapture={activate}
      >
        <DateWheel
          {...props}
          pickerProps={floatingPickerProps}
          timeOnly
          trailingAction={!byPart ? wheelNowButton : null}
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

  function periodEndpointEditor(index: 0 | 1) {
    const locked = props.locks?.[index];
    const fallbackPickerVal = Array.isArray(props.pickerValue)
      ? (props.pickerValue[index] ?? props.pickerValue[0])
      : props.pickerValue;
    function activate() {
      if (!props.blocked && !locked && canChangeView()) {
        props.onActiveEndpoint(index);
      }
    }
    return (
      <div
        key={index}
        className="mp-date-range-picker__time-group"
        role="group"
        aria-label={endpointName(index)}
        data-active-endpoint={index === activeIndex ? "" : undefined}
        style={{ flex: "1 1 0", minWidth: 0 }}
        onFocus={activate}
        onPointerDownCapture={activate}
        onTouchStartCapture={activate}
        onWheelCapture={activate}
        onClickCapture={activate}
      >
        <DateWheel
          {...props}
          dateOnly
          side={index === 0 ? "start" : "end"}
          blocked={props.blocked || locked}
          fixedDate={Boolean(locked)}
          value={values[index]}
          pickerFallback={fallbackPickerVal}
          onSelect={(value) => {
            if (!canChangeView()) return false;
            props.onActiveEndpoint(index);
            return editEndpoint(index, value, "date");
          }}
        />
      </div>
    );
  }

  const showWheelSummary =
    !props.rangePanel &&
    !props.showTime &&
    (Boolean(props.multiple && isPeriodPicker) ||
      Boolean(
        isPeriodPicker &&
          (props.renderDate ||
            props.renderMonth ||
            props.renderYear ||
            props.renderRange ||
            props.renderMultiple),
      ));

  const wheelSummaryHeader = showWheelSummary
    ? (() => {
        const formattedSelected = values
          .map(display)
          .filter((v): v is string => Boolean(v));
        const single = !props.range && !props.multiple;
        const summaryPoint =
          (single && parseDateValue(values[0], props)) ||
          currentDay ||
          parseDateValue(now, props)!;
        const yearText = single
          ? summaryPoint.format("YYYY")
          : (parseDateValue(
              Array.isArray(props.pickerValue)
                ? props.pickerValue[0]
                : props.pickerValue,
              props,
            ) ?? summaryPoint).format("YYYY");
        const mm = summaryPoint.format("MM") as Month;
        const monthName = monthsDict?.[mm]?.name ?? "";
        const summaryContent = props.range
          ? props.renderRange
            ? props.renderRange({ choose: formattedSelected.slice(0, 2).sort() })
            : formattedSelected.length
              ? `${formattedSelected[0]} ~ ${formattedSelected[1] ?? "—"}`
              : ""
          : props.multiple
            ? props.renderMultiple
              ? props.renderMultiple({ choose: [...new Set(formattedSelected)] })
              : `${new Set(formattedSelected).size}${t("datePickerSelected")}`
            : targetType === "year"
              ? props.renderYear
                ? props.renderYear({ year: yearText })
                : yearText
              : targetType === "month"
                ? props.renderMonth
                  ? props.renderMonth({ year: yearText, month: mm })
                  : monthName
                : targetType === "quarter"
                  ? `${yearText}-Q${Math.floor(summaryPoint.month() / 3) + 1}`
                  : props.renderDate
                    ? props.renderDate({
                        week: String(summaryPoint.day()) as Week,
                        year: yearText,
                        month: mm,
                        date: summaryPoint.format("DD"),
                      })
                    : `${mm}-${summaryPoint.format("DD")} ${(weekdaysDict?.[String(summaryPoint.day()) as Week]?.name ?? "").slice(0, 3)}`;

        return (
          <div
            className="mp-date-picker__title"
            style={{ background: props.titleColor || props.color }}
          >
            <div className="mp-date-picker__title-select">
              <span className="mp-date-picker__title-hint">
                {props.hint ?? t("datePickerHint")}
              </span>
              {targetType !== "year" && (
                <button
                  type="button"
                  disabled={props.blocked}
                  className="mp-date-picker__title-year"
                >
                  {props.renderYear
                    ? props.renderYear({ year: yearText })
                    : yearText}
                </button>
              )}
            </div>
            <button
              type="button"
              disabled={props.blocked}
              className={[
                "mp-date-picker__title-date",
                "mp-date-picker__title-date--active",
                props.range && "mp-date-picker__title-date--range",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {summaryContent}
            </button>
          </div>
        );
      })()
    : null;

  const activePickerFallback = Array.isArray(props.pickerValue)
    ? (props.pickerValue[activeIndex] ?? props.pickerValue[0])
    : props.pickerValue;

  const calendarNode =
    isPeriodPicker && props.multiple && !props.range ? (
      <>
        {wheelSummaryHeader}
        <PeriodMultipleWheel
          type={targetType as "year" | "month" | "quarter"}
          selectedKeys={
            Array.isArray(calendarSelection)
              ? calendarSelection
              : calendarSelection
                ? [calendarSelection]
                : []
          }
          pickerValue={
            Array.isArray(formattedPickerValue)
              ? formattedPickerValue[0]
              : formattedPickerValue
          }
          today={formattedToday}
          min={formattedMin}
          max={formattedMax}
          abbreviation={props.abbreviation}
          blocked={isCellReadonly}
          pickerProps={props.pickerProps}
          isDisabled={isCellDisabledText}
          onNavigate={navigateCell}
          onToggle={(periodKey) => {
            const currentRaw = props.readValue();
            const latestItems = (
              Array.isArray(currentRaw) ? currentRaw : [currentRaw]
            ).filter(
              (item): item is DateValue =>
                item !== undefined && item !== null && item !== "",
            );
            const exists = latestItems.some((item) => display(item) === periodKey);
            const nextList = exists
              ? latestItems.filter((item) => display(item) !== periodKey)
              : [
                  ...latestItems,
                  convert(
                    periodKey,
                    true,
                    parseDateValue(latestItems[0], props) ?? selected,
                  ),
                ];
            if (nextList.includes(undefined)) return false;
            return props.onSelect(nextList as DateValue[]);
          }}
        />
      </>
    ) : isPeriodPicker && props.range && byPart ? (
      <>
        {wheelSummaryHeader}
        <div
          className="mp-date-range-picker__paired-row"
          onKeyDown={(event) =>
            navigateTimeColumns(
              event,
              ':scope [role="group"] > .mp-date-wheel > .mp-date-wheel__columns > [role=listbox]',
            )
          }
        >
          <div className="mp-date-range-picker__paired-wheels">
            {endpoints.map(periodEndpointEditor)}
          </div>
        </div>
      </>
    ) : isPureWheel ? (
      <>
        {wheelSummaryHeader}
        <DateWheel
          key={activeIndex}
          {...props}
          trailingAction={props.showTime ? wheelNowButton : null}
          side={side}
          value={values[activeIndex]}
          pickerFallback={activePickerFallback}
          blocked={props.blocked || props.locks?.[activeIndex]}
          onSelect={(value) =>
            editEndpoint(activeIndex, value, props.showTime ? "time" : "date")
          }
        />
      </>
    ) : usesViewport && mode === "line" && targetType === "date" ? (
      <CalendarWeek {...cellProps} />
    ) : usesViewport && mode !== "page" ? (
      <CalendarMonths
        {...cellProps}
        type={targetType === "week" ? "week" : "date"}
        useVirtualScroll={props.useVirtualScroll}
      />
    ) : (
      <CalendarGrid
        key={props.endpointActivation}
        {...cellProps}
        type={targetType}
        renderers={props.rangePanel || props.showTime ? undefined : props}
        abbreviation={props.abbreviation}
        {...calendarAppearance(props)}
        showTitle={
          !!props.multiple ||
          !!(
            props.range &&
            !(
              props.rangeGrouping === "endpoint" ||
              (props.endpointEditor && !byPart)
            )
          )
        }
      />
    );

  if (props.rangePanel) {
    return (
      <div
        className={
          "mp-date-range-picker__date-content" +
          (rangeTime ? " mp-date-range-picker__date-content--with-time" : "") +
          (rangeTime && timeExpanded
            ? " mp-date-range-picker__date-content--time-expanded"
            : "")
        }
      >
        <div className="mp-date-range-picker__date-main">
          {calendarNode}
        </div>
        {rangeTime && (
          <div
            className={
              "mp-date-range-picker__floating-time" +
              (timeExpanded ? " mp-date-range-picker__floating-time--expanded" : "")
            }
            onKeyDown={
              byPart
                ? (event) =>
                    navigateTimeColumns(
                      event,
                      ':scope [role="group"] > .mp-date-wheel > .mp-date-wheel__columns > [role=listbox]',
                    )
                : undefined
            }
          >
            {timeToggleHeader}
            {byPart ? (
              <div
                className={
                  "mp-date-range-picker__paired-row" +
                  (wheelNowButton ? " mp-temporal-wheel-with-now" : "")
                }
              >
                <div className="mp-date-range-picker__paired-wheels">
                  {endpoints.map(clockEditor)}
                </div>
                {wheelNowButton ? (
                  <div className="mp-temporal-wheel-now mp-temporal-wheel-now--paired">
                    {wheelNowButton}
                  </div>
                ) : null}
              </div>
            ) : (
              clockEditor(activeIndex)
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={
        "mp-date-picker__editor" +
        (singleTime ? " mp-date-picker__editor--with-time" : "") +
        (singleTime && timeExpanded ? " mp-date-picker__editor--time-expanded" : "")
      }
    >
      <div className="mp-date-picker__editor-main">
        {calendarNode}
      </div>
      {singleTime && (
        <div
          className={
            "mp-date-picker__floating-time" +
            (timeExpanded ? " mp-date-picker__floating-time--expanded" : "")
          }
          role="group"
          aria-label={t("timePickerHint")}
        >
          {timeToggleHeader}
          <DateWheel
            {...props}
            pickerProps={floatingPickerProps}
            timeOnly
            value={values[0]}
            onSelect={props.onSelect}
          />
        </div>
      )}
    </div>
  );
}
