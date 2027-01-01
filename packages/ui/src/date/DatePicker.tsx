"use client";
import type { CalendarSummaryRenderers } from "./calendar-summary";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { dateRangePickerProps } from "../date-range/props";
import { forwardRef, type HTMLAttributes, type Ref } from "react";
import { calendarAppearance, type DateRangeCalendarOptions } from "./calendar-appearance";
export type { DateRangeCalendarOptions } from "./calendar-appearance";
export type { DatePickerOptions, DateRangePickerOptions } from "./presentation-options";
import { datePickerProps } from "./props";
import { DatePanel, type DatePanelOptions } from "./DatePanel";
export type DatePickerProps = Omit<
  DatePanelOptions,
  "onDraftInitialize" | "timeOnly"
> &
  Omit<HTMLAttributes<HTMLDivElement>, keyof DatePanelOptions | "children">;
export type DateRangePickerProps = Omit<DatePickerProps, "range" | "multiple" | keyof DateRangeCalendarOptions | keyof CalendarSummaryRenderers> & {
  datePickerProps?: DateRangeCalendarOptions;
  rangeGrouping?: "endpoint" | "part";
  exchangeTime?: boolean;
};
const panelKeys = new Set(Object.keys(datePickerProps));
export function splitDateProps(props: DatePickerProps) {
  const attrs: HTMLAttributes<HTMLDivElement> = {},
    options: DatePanelOptions = {};
  for (const [key, value] of Object.entries(props))
    Object.assign(panelKeys.has(key) ? options : attrs, { [key]: value });
  return { rootProps: attrs, panelProps: options };
}
function picker(
  props: DatePickerProps,
  rangePanel: boolean,
  initialEndpoint?: 0 | 1,
  panelRef?: Ref<HTMLDivElement>,
  rangeOptions?: Pick<DateRangePickerProps, "rangeGrouping" | "exchangeTime">,
  hosted = false,
  canInteract?: () => boolean,
  popupContainer?: string | HTMLElement | false,
  controlledValue?: boolean,
) {
  const { rootProps: attrs, panelProps: options } = splitDateProps(props);
  return (
    <DatePanel
      {...options}
      range={rangePanel || props.range}
      rangePanel={rangePanel}
      exchangeTime={rangeOptions?.exchangeTime}
      rangeGrouping={rangePanel ? rangeOptions?.rangeGrouping ?? "part" : undefined}
      initialEndpoint={initialEndpoint}
      hosted={hosted}
      popupContainer={popupContainer}
      canInteract={canInteract}
      controlledValue={controlledValue}
      panelRef={panelRef}
      rootAttrs={attrs}
    />
  );
}
const PickerControl = forwardRef<HTMLDivElement, DatePickerProps>(function DatePicker(props, ref) {
  return picker(props, false, undefined, ref);
});
const RangePickerControl = forwardRef<HTMLDivElement, DateRangePickerProps>(function DateRangePicker(
  { rangeGrouping, exchangeTime, datePickerProps, ...props }, ref,
) {
  return picker({ ...props, ...calendarAppearance(datePickerProps) }, true, undefined, ref, { rangeGrouping, exchangeTime });
});

export function FieldPanel({
  rangeField,
  hosted,
  popupContainer,
  canInteract,
  initialEndpoint,
  rangeGrouping,
  exchangeTime,
  ...options
}: DatePickerProps & { rangeField: boolean; hosted?: boolean; popupContainer?: string | HTMLElement | false; canInteract?: () => boolean; initialEndpoint: 0 | 1; rangeGrouping?: DateRangePickerProps["rangeGrouping"]; exchangeTime?: boolean }) {
  const value = Array.isArray(options.value)
    ? options.value[initialEndpoint]
    : undefined;
  return picker(
    { ...options, defaultPickerValue: options.defaultPickerValue ?? value },
    rangeField,
    initialEndpoint,
    undefined,
    { rangeGrouping, exchangeTime },
    hosted,
    canInteract,
    popupContainer,
    true,
  );
}

export const DatePicker = withPropsDefaults<DatePickerProps, HTMLDivElement>(PickerControl, datePickerProps);
export const DateRangePicker = withPropsDefaults<DateRangePickerProps, HTMLDivElement>(RangePickerControl, dateRangePickerProps);
