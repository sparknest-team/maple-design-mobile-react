"use client";
import { IconChevronLeft } from "@maple-design/icons-react/icon-chevron-left";
import { IconChevronRight } from "@maple-design/icons-react/icon-chevron-right";
import dayjs, { type Dayjs } from "dayjs";
import quarterOfYear from "dayjs/plugin/quarterOfYear.js";
import utc from "dayjs/plugin/utc.js";
import weekOfYear from "dayjs/plugin/weekOfYear.js";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { Month, Week } from "../locale/types";
import { dateDefaults } from "../locale/defaults/date";
import { useI18n } from "../locale/runtime";
import { elevationClass } from "../utils/constants";
import type { DateRangeCalendarOptions } from "./calendar-appearance";
import { calendarGridLayout, calendarPeriodStart } from "./calendar-grid-layout";
import { moveCalendarFocus } from "./calendar-keyboard";
import type { CalendarSummaryRenderers } from "./calendar-summary";
import type { DateFormatMode } from "./date-format";
import type { CalendarViewportProps } from "./use-calendar-viewport";
import { WheelColumn } from "./WheelColumn";

dayjs.extend(utc);
dayjs.extend(weekOfYear);
dayjs.extend(quarterOfYear);

function normalizeCivilInput(value?: string) {
  if (!value) return "";
  if (value.length === 4) return `${value}-01-01`;
  if (value.length === 7) return `${value}-01`;
  return value.slice(0, 10);
}

export function CalendarGrid(
  props: Omit<CalendarViewportProps, "type"> &
    DateRangeCalendarOptions & {
      type?: DateFormatMode;
      renderers?: CalendarSummaryRenderers;
      abbreviation?: boolean;
      showTitle?: boolean;
    },
) {
  const { t, message } = useI18n(dateDefaults);
  const monthsDict = message("datePickerMonthDict");
  const weekdaysDict = message("datePickerWeekDict");
  const targetType: "date" | "week" = props.type === "week" ? "week" : "date";
  const weekStartsOn = Math.max(0, (props.dayStartOfWeek ?? 0) % 7);
  const elevation = elevationClass(
    (props.buttonElevation ?? true) === true ? 1 : props.buttonElevation,
  );

  const civil = (value?: string) =>
    dayjs.utc(normalizeCivilInput(value)).locale(props.locale || "en");

  const [headerOpen, setHeaderOpen] = useState(false);
  const isHeaderOpen = headerOpen && !props.readonly;
  const titleWrapperRef = useRef<HTMLSpanElement | null>(null);
  const headerButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isHeaderOpen || typeof document === "undefined") return;
    const doc = titleWrapperRef.current?.ownerDocument ?? document;
    const handleOutside = (event: MouseEvent) => {
      const wrapper = titleWrapperRef.current;
      if (!wrapper) return;
      const path =
        typeof event.composedPath === "function"
          ? event.composedPath()
          : undefined;
      const inside = path
        ? path.includes(wrapper)
        : wrapper.contains(event.target as Node);
      if (!inside) {
        setHeaderOpen(false);
      }
    };
    doc.addEventListener("mousedown", handleOutside, true);
    return () => {
      doc.removeEventListener("mousedown", handleOutside, true);
    };
  }, [isHeaderOpen]);

  const readPoint = (source?: string | string[]) =>
    civil(Array.isArray(source) ? source[0] : source);

  const pickerPoint = readPoint(props.pickerValue);
  const modelPoint = readPoint(props.modelValue);
  const todayPoint = civil(props.today).isValid()
    ? civil(props.today)
    : dayjs.utc().startOf("day").locale(props.locale || "en");
  const anchor = pickerPoint.isValid()
    ? pickerPoint
    : modelPoint.isValid()
      ? modelPoint
      : todayPoint;

  const baseMonth = anchor.startOf("month");
  const layout = calendarGridLayout(baseMonth, targetType, weekStartsOn);

  const minPoint = civil(props.min);
  const maxPoint = civil(props.max);
  const hasMin = Boolean(props.min && minPoint.isValid());
  const hasMax = Boolean(props.max && maxPoint.isValid());

  const pad = (n: number) => String(n).padStart(2, "0");
  const lowYear = hasMin
    ? minPoint.year()
    : Math.min(todayPoint.year() - 50, baseMonth.year());
  const highYear = hasMax
    ? maxPoint.year()
    : Math.max(todayPoint.year() + 50, baseMonth.year());
  const headerYears = Array.from(
    { length: Math.max(0, highYear - lowYear + 1) },
    (_, i) => String(lowYear + i),
  );
  const monthsForYear = (yearNum: number) =>
    Array.from({ length: 12 }, (_, i) => pad(i + 1)).filter((mm) => {
      const ym = `${yearNum}-${mm}`;
      return !(
        (hasMin && ym < minPoint.format("YYYY-MM")) ||
        (hasMax && ym > maxPoint.format("YYYY-MM"))
      );
    });
  const headerMonths = monthsForYear(baseMonth.year());
  const headerMonthLabels = headerMonths.map(
    (mm) =>
      monthsDict?.[mm as Month]?.[
        props.abbreviation === false ? "name" : "abbr"
      ] ?? mm,
  );

  function latestOriginMonth() {
    const latest = readPoint(props.readPickerValue?.());
    return latest.isValid() ? latest.startOf("month") : baseMonth;
  }

  function serialize(day: Dayjs, mode: "date" | "week" = targetType): string {
    if (mode === "week")
      return calendarPeriodStart(day, "week", weekStartsOn).format("YYYY-MM-DD");
    return day.format("YYYY-MM-DD");
  }

  function periodKey(day: Dayjs, mode: "date" | "week" = targetType): string {
    return calendarPeriodStart(day, mode, weekStartsOn).format("YYYY-MM-DD");
  }

  const allSelected = (
    Array.isArray(props.modelValue)
      ? props.modelValue
      : props.modelValue
        ? [props.modelValue]
        : []
  ).filter(Boolean);

  const activeSelected =
    props.range &&
    props.rangeEndpoint !== undefined &&
    !props.highlightRange &&
    Array.isArray(props.modelValue)
      ? props.modelValue[props.rangeEndpoint]
        ? [props.modelValue[props.rangeEndpoint]!]
        : []
      : allSelected;

  const selectedKeys = activeSelected
    .map((v) => civil(v))
    .filter((d) => d.isValid())
    .map((d) => periodKey(d, targetType));

  const allSelectedKeys = allSelected
    .map((v) => civil(v))
    .filter((d) => d.isValid())
    .map((d) => periodKey(d, targetType));

  const showsRangeBand = Boolean(
    props.range && (props.rangeEndpoint === undefined || props.highlightRange),
  );
  const rangePending =
    showsRangeBand && allSelectedKeys.length === 1 && !props.readonly;

  const [preview, setPreview] = useState<{ origin: string; key: string }>();
  const validPreview =
    rangePending && preview && preview.origin === allSelectedKeys[0]
      ? preview.key
      : undefined;

  const [rangeStart, rangeEnd] = showsRangeBand
    ? validPreview
      ? [allSelectedKeys[0]!, validPreview].sort()
      : [...allSelectedKeys].sort()
    : [];

  function isCellOutOfBounds(day: Dayjs, mode: "date" | "week"): boolean {
    const start =
      mode === "week"
        ? calendarPeriodStart(day, "week", weekStartsOn)
        : day.startOf("day");
    const end = mode === "week" ? start.add(6, "day") : day.endOf("day");
    return (
      (hasMin && end.isBefore(minPoint, "day")) ||
      (hasMax && start.isAfter(maxPoint, "day"))
    );
  }

  function isCellDisabled(index: number): boolean {
    if (props.readonly) return true;
    const day = layout.cell(index);
    if (isCellOutOfBounds(day, layout.name)) return true;
    return Boolean(props.disabledDate?.(serialize(day, targetType)));
  }

  function emitNavigate(target: Dayjs) {
    const first = target.format("YYYY-MM-DD");
    if (props.range) {
      props.onNavigate([first, target.add(1, "month").format("YYYY-MM-DD")]);
    } else {
      props.onNavigate(first);
    }
  }

  function onHeaderYearChoose(nextYearStr: string): boolean {
    if (props.readonly) return false;
    const origin = latestOriginMonth();
    const currentMm = origin.format("MM");
    const allowed = monthsForYear(Number(nextYearStr));
    const targetMm =
      !allowed.length || allowed.includes(currentMm)
        ? currentMm
        : currentMm < allowed[0]!
          ? allowed[0]!
          : allowed[allowed.length - 1]!;
    const nextMonth = dayjs.utc(`${nextYearStr}-${targetMm}-01`);
    if (nextMonth.isValid() && !nextMonth.isSame(origin, "month")) {
      emitNavigate(nextMonth);
    }
    return true;
  }

  function onHeaderMonthChoose(nextMonthStr: string): boolean {
    if (props.readonly) return false;
    const origin = latestOriginMonth();
    const nextMonth = dayjs.utc(`${origin.format("YYYY")}-${nextMonthStr}-01`);
    if (nextMonth.isValid() && !nextMonth.isSame(origin, "month")) {
      emitNavigate(nextMonth);
    }
    return true;
  }

  function isMoveBlocked(delta: number): boolean {
    if (props.readonly) return true;
    const pageStart = baseMonth.add(delta, "month").startOf("month");
    const pageEnd = pageStart.add(1, "month").subtract(1, "day");
    return (
      (hasMin && pageEnd.isBefore(minPoint, "day")) ||
      (hasMax && pageStart.isAfter(maxPoint, "day"))
    );
  }

  function shift(delta: number) {
    if (isMoveBlocked(delta)) return;
    setPreview(undefined);
    const origin = latestOriginMonth();
    emitNavigate(origin.add(delta, "month"));
  }

  function moveLabel(delta: number): string {
    const dir = delta < 0 ? "Previous" : "Next";
    const unit = Math.abs(delta) === 1 ? "Month" : "Year";
    return t(`datePicker${dir}${unit}`);
  }

  function chooseCell(index: number) {
    if (isCellDisabled(index)) return;
    setHeaderOpen(false);
    setPreview(undefined);
    const day = layout.cell(index);
    const serialized = serialize(day, targetType);
    const key = periodKey(day, targetType);
    const latestModel = props.readModelValue
      ? props.readModelValue()
      : props.modelValue;
    const latestSelected = (
      Array.isArray(latestModel)
        ? latestModel
        : latestModel
          ? [latestModel]
          : []
    ).filter(Boolean);
    const latestKeys = latestSelected
      .map((v) => civil(v))
      .filter((d) => d.isValid())
      .map((d) => periodKey(d, targetType));
    const chosen = latestKeys.includes(key);
    if (!layout.inView(index) && !props.range) {
      emitNavigate(day.startOf("month"));
    }

    if (props.onSelectDate) {
      props.onSelectDate(serialized);
      return;
    }
    if (props.range && props.rangeEndpoint !== undefined) {
      props.onSelect(serialized);
      return;
    }
    if (props.range) {
      props.onSelect(
        latestSelected.length === 1
          ? [latestSelected[0]!, serialized].sort()
          : [serialized],
      );
      return;
    }
    if (props.multiple) {
      props.onSelect(
        chosen
          ? latestSelected.filter(
              (item) => periodKey(civil(item), targetType) !== key,
            )
          : [...latestSelected, serialized],
      );
      return;
    }
    props.onSelect(serialized);
  }

  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const slots = props.renderers;
  const showTitle =
    props.showTitle ||
    Boolean(
      slots?.renderDate ||
        slots?.renderMonth ||
        slots?.renderYear ||
        slots?.renderRange ||
        slots?.renderMultiple,
    );
  const single = !props.range && !props.multiple;
  const summaryPoint = civil((single && allSelected[0]) || props.today);
  const yearText = single
    ? summaryPoint.format("YYYY")
    : String(anchor.year());

  function renderSummary() {
    if (props.range) {
      const choose = allSelected.slice(0, 2).sort();
      return slots?.renderRange
        ? slots.renderRange({ choose })
        : choose.length
          ? `${choose[0]} ~ ${choose[1] ?? "—"}`
          : "";
    }
    if (props.multiple) {
      const choose = [...new Set(allSelected)];
      return slots?.renderMultiple
        ? slots.renderMultiple({ choose })
        : `${choose.length}${t("datePickerSelected")}`;
    }
    const year = yearText,
      month = summaryPoint.format("MM") as Month;
    const monthName = monthsDict?.[month]?.name ?? "";
    const date = summaryPoint.format("DD"),
      week = String(summaryPoint.day()) as Week;
    if (slots?.renderDate)
      return slots.renderDate({ week, year, month, date });
    const weekday = weekdaysDict?.[week]?.name.slice(0, 3) ?? "";
    return t("lang") === "zh-CN"
      ? `${month}-${date} ${weekday}`
      : `${weekday}, ${monthName.slice(0, 3)} ${summaryPoint.date()}`;
  }

  function onGridKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!event.defaultPrevented) {
      moveCalendarFocus(event, layout.columns);
    }
  }

  return (
    <section
      className="mp-calendar-grid mp-calendar-viewport"
      data-mode="page"
      data-level={targetType}
      style={
        {
          touchAction: props.touchable === false ? undefined : "pan-y pinch-zoom",
          "--mp-date-calendar-background-color-selected": props.color,
        } as CSSProperties
      }
      onTouchStart={(event) => {
        if (isHeaderOpen) {
          touchStart.current = null;
          return;
        }
        const contact = event.touches[0];
        touchStart.current =
          props.touchable !== false && event.touches.length === 1 && contact
            ? { x: contact.clientX, y: contact.clientY }
            : null;
      }}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        const end = event.changedTouches[0];
        if (
          !start ||
          !end ||
          event.touches.length ||
          props.touchable === false ||
          isHeaderOpen
        )
          return;
        const dx = end.clientX - start.x,
          dy = end.clientY - start.y;
        if (Math.abs(dx) <= 20 || Math.abs(dx) < Math.abs(dy)) return;
        shift(dx > 0 ? -1 : 1);
      }}
    >
      {showTitle && (
        <div
          className="mp-date-picker__title"
          style={{ background: props.titleColor || props.color }}
        >
          <div className="mp-date-picker__title-select">
            <span className="mp-date-picker__title-hint">
              {props.hint ?? t("datePickerHint")}
            </span>
            <button
              type="button"
              disabled={props.readonly}
              className={
                "mp-date-picker__title-year" +
                (isHeaderOpen ? " mp-date-picker__title-year--active" : "")
              }
              onClick={() => {
                if (!props.readonly) setHeaderOpen(true);
              }}
            >
              {slots?.renderYear
                ? slots.renderYear({ year: yearText })
                : yearText}
            </button>
          </div>
          <button
            type="button"
            className={[
              "mp-date-picker__title-date",
              !isHeaderOpen && "mp-date-picker__title-date--active",
              props.range && "mp-date-picker__title-date--range",
            ]
              .filter(Boolean)
              .join(" ")}
            disabled={props.readonly}
            onClick={() => setHeaderOpen(false)}
          >
            {renderSummary()}
          </button>
        </div>
      )}

      <nav
        className="mp-calendar-grid__header mp-date-picker-header"
        aria-label="Calendar navigation"
      >
        {layout.moves.map((delta) => {
          if (delta === 0) {
            return (
              <span
                key={0}
                ref={titleWrapperRef}
                className="mp-calendar-grid__title mp-date-picker-header__value"
                aria-live="polite"
                onKeyDown={(event) => {
                  if (event.key === "Escape" && isHeaderOpen) {
                    event.preventDefault();
                    event.stopPropagation();
                    setHeaderOpen(false);
                    headerButtonRef.current?.focus({ preventScroll: true });
                  }
                }}
              >
                <button
                  ref={headerButtonRef}
                  type="button"
                  className={
                    "mp-calendar-grid__header-label" +
                    (isHeaderOpen ? " mp-calendar-grid__header-label--open" : "")
                  }
                  disabled={props.readonly}
                  aria-expanded={isHeaderOpen}
                  aria-haspopup="dialog"
                  onClick={() => {
                    if (!props.readonly) setHeaderOpen((prev) => !prev);
                  }}
                >
                  {baseMonth.format("YYYY-MM")}
                </button>
                {isHeaderOpen && (
                  <div
                    className="mp-calendar-grid__header-popover"
                    role="dialog"
                    aria-label={baseMonth.format("YYYY-MM")}
                  >
                    <div
                      className="mp-date-picker__column-labels"
                      aria-hidden="true"
                    >
                      <span className="mp-date-picker__column-label">
                        {t("datePickerColumnYear")}
                      </span>
                      <span className="mp-date-picker__column-label">
                        {t("datePickerColumnMonth")}
                      </span>
                    </div>
                    <div className="mp-calendar-grid__header-picker mp-picker">
                      <div
                        className="mp-date-wheel__columns mp-picker__columns"
                        style={{ display: "flex" }}
                      >
                        <WheelColumn
                          label={t("datePickerColumnYear")}
                          values={headerYears}
                          value={baseMonth.format("YYYY")}
                          disabled={props.readonly}
                          optionCount={5}
                          optionHeight={36}
                          onChoose={onHeaderYearChoose}
                        />
                        <WheelColumn
                          label={t("datePickerColumnMonth")}
                          values={headerMonths}
                          labels={headerMonthLabels}
                          value={baseMonth.format("MM")}
                          disabled={props.readonly}
                          optionCount={5}
                          optionHeight={36}
                          onChoose={onHeaderMonthChoose}
                        />
                        <div
                          className="mp-picker__picked"
                          aria-hidden="true"
                          style={{ top: "72px", height: "36px" }}
                        />
                        <div
                          className="mp-picker__mask"
                          aria-hidden="true"
                          style={{ backgroundSize: "100% 72px" }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </span>
            );
          }
          return (
            <button
              key={delta}
              type="button"
              className="mp-calendar-grid__nav-btn mp-date-picker-header__arrow"
              aria-label={moveLabel(delta)}
              disabled={isMoveBlocked(delta)}
              onClick={() => shift(delta)}
            >
              {delta <= -12 ? (
                <span aria-hidden="true">«</span>
              ) : delta < 0 ? (
                <IconChevronLeft aria-hidden="true" />
              ) : delta >= 12 ? (
                <span aria-hidden="true">»</span>
              ) : (
                <IconChevronRight aria-hidden="true" />
              )}
            </button>
          );
        })}
      </nav>

      <div
        className={
          "mp-calendar-grid__weekdays" +
          (layout.name === "week" ? " mp-calendar-grid__weekdays--week" : "")
        }
        aria-hidden="true"
      >
        {layout.name === "week" && (
          <span className="mp-calendar-grid__weekday mp-calendar-grid__weekday--num">
            #
          </span>
        )}
        {Array.from({ length: 7 }, (_, i) => {
          const idx = (weekStartsOn + i) % 7;
          return (
            <span key={i} className="mp-calendar-grid__weekday">
              {weekdaysDict?.[String(idx) as Week]?.abbr ?? ""}
            </span>
          );
        })}
      </div>

      <div
        className={`mp-calendar-grid__body mp-calendar-grid__body--${layout.name}`}
        onPointerLeave={() => setPreview(undefined)}
        onKeyDown={onGridKeyDown}
      >
        {Array.from({ length: layout.rows }, (_, row) => {
          const rowFirst = layout.cell(row * layout.columns);
          const weekKey =
            layout.name === "week" ? periodKey(rowFirst, "week") : "";
          const weekChosen =
            layout.name === "week" && selectedKeys.includes(weekKey);
          const weekInRange = Boolean(
            layout.name === "week" &&
              showsRangeBand &&
              rangeStart &&
              rangeEnd &&
              weekKey > rangeStart &&
              weekKey < rangeEnd,
          );
          const weekIsStart = Boolean(
            layout.name === "week" &&
              showsRangeBand &&
              rangeStart &&
              rangeEnd &&
              rangeStart !== rangeEnd &&
              weekKey === rangeStart,
          );
          const weekIsEnd = Boolean(
            layout.name === "week" &&
              showsRangeBand &&
              rangeStart &&
              rangeEnd &&
              rangeStart !== rangeEnd &&
              weekKey === rangeEnd,
          );
          return (
            <div
              key={row}
              className={
                "mp-calendar-grid__row" +
                (layout.name === "week" ? " mp-calendar-grid__row--week" : "")
              }
              data-week-selected={weekChosen || undefined}
              data-in-range={weekInRange || undefined}
              data-range-start={weekIsStart || undefined}
              data-range-end={weekIsEnd || undefined}
            >
              {layout.name === "week" && (
                <span className="mp-calendar-grid__week-num" aria-hidden="true">
                  {rowFirst.locale(props.locale || "en").week()}
                </span>
              )}
              {Array.from({ length: layout.columns }, (_, col) => {
                const index = row * layout.columns + col;
                const day = layout.cell(index);
                const inView = layout.inView(index);
                const key = periodKey(day, layout.name);
                const disabled = isCellDisabled(index);
                const chosen = selectedKeys.includes(key);
                const inRange = Boolean(
                  showsRangeBand &&
                    layout.name !== "week" &&
                    rangeStart &&
                    rangeEnd &&
                    key > rangeStart &&
                    key < rangeEnd,
                );
                const isStart = Boolean(
                  showsRangeBand &&
                    layout.name !== "week" &&
                    rangeStart &&
                    rangeEnd &&
                    rangeStart !== rangeEnd &&
                    key === rangeStart,
                );
                const isEnd = Boolean(
                  showsRangeBand &&
                    layout.name !== "week" &&
                    rangeStart &&
                    rangeEnd &&
                    rangeStart !== rangeEnd &&
                    key === rangeEnd,
                );
                const isToday =
                  props.showCurrent !== false &&
                  day.format("YYYY-MM-DD") === todayPoint.format("YYYY-MM-DD");
                const ariaLabel = day.format("YYYY-MM-DD");
                return (
                  <button
                    key={ariaLabel}
                    type="button"
                    data-temporal-cell=""
                    className={[
                      "mp-calendar-grid__cell",
                      inView
                        ? "mp-calendar-grid__cell--in-view"
                        : "mp-calendar-grid__cell--out-view",
                      chosen && elevation,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-label={ariaLabel}
                    aria-pressed={chosen}
                    aria-current={isToday ? "date" : undefined}
                    data-in-range={inRange || undefined}
                    data-range-start={isStart || undefined}
                    data-range-end={isEnd || undefined}
                    data-range-preview={
                      (validPreview && (inRange || isStart || isEnd)) ||
                      undefined
                    }
                    disabled={disabled}
                    onPointerEnter={(event: PointerEvent<HTMLButtonElement>) => {
                      if (
                        !rangePending ||
                        event.pointerType !== "mouse" ||
                        disabled
                      )
                        return;
                      setPreview({
                        origin: allSelectedKeys[0]!,
                        key: periodKey(day, targetType),
                      });
                    }}
                    onClick={() => chooseCell(index)}
                  >
                    <span className="mp-calendar-grid__cell-value">
                      {day.date()}
                    </span>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}
