import { withoutCalendarSummary } from "../date/calendar-summary";
import { datePickerProps, dateProps } from "../date/props";
import type { DateRangeProps } from "../date/DateField";
import type { DateRangePickerProps } from "../date/DatePicker";

const { multiple: _multiple, range: _range, touchable: _touchable, color: _color, hint: _hint, titleColor: _titleColor, buttonElevation: _buttons, ...panel } = withoutCalendarSummary(datePickerProps);
const { multiple: _fieldMultiple, range: _fieldRange, datePickerProps: _calendar, ...field } = withoutCalendarSummary(dateProps);
const rangeOptions = {
  rangeGrouping: { type: String, default: "part", validator: (v: string) => v === "endpoint" || v === "part" },
  exchangeTime: { type: Boolean, default: undefined },
  value: Array, defaultValue: Array, disabled: { type: [Boolean, Array], default: undefined },
} as const;

export const dateRangePickerProps = {
  ...panel, ...rangeOptions, datePickerProps: Object,
} as const satisfies Partial<Record<keyof DateRangePickerProps, unknown>>;

export const dateRangeProps = {
  ...field, ...rangeOptions,
  shortcuts: datePickerProps.shortcuts,
  datePickerProps: Object, dateRangePickerProps: Object,
  placeholder: [String, Array], separator: { type: String, default: " ~ " },
} as const satisfies Partial<Record<keyof DateRangeProps, unknown>>;
