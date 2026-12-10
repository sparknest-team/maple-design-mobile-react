export { DateRangePicker, DateRangePicker as _DateRangePickerComponent } from "../date/DatePicker";
export type { DateRangePickerProps, DateRangePickerOptions, DateRangeCalendarOptions } from "../date/DatePicker";
export {
  DateRangeField as DateRange, DateRangeField as _DateRangeComponent,
  DateRangeField as default,
} from "../date/DateField";
export type { DateRangeProps, DateRangeInstance, DateSuffixIconScope } from "../date/DateField";
export { dateRangeProps, dateRangePickerProps } from "./props";
import type { DateRangeProps } from "../date/DateField";
import type { DateRangePickerProps } from "../date/DatePicker";
export type DateRangeType = NonNullable<DateRangeProps["type"]>;
export type DateRangePickerType = NonNullable<DateRangePickerProps["type"]>;
export type DateRangePickerPresentation = NonNullable<DateRangePickerProps["presentation"]>;
export type DateRangeEditMode = NonNullable<DateRangeProps["editMode"]>;
export type { DateValue, DateSide, DateValueOptions } from "../date/date-value";
export type { DateDisabledTime, DateRules } from "../date/date-rules";
export type DateRangePickerInstance = HTMLDivElement;
export type { DatePopupOptions as DateRangePopupOptions } from "../date/presentation-options";
export type { DateWheelOptions, DatePickerField } from "../date";

export type DateRangePickerEmits = Pick<DateRangePickerProps,
  "onValueChange" | "onPickerValueUpdate" | "onPickerValueChange" | "onSelectShortcut" | "onSelect" | "onChange" | "onConfirm"
>;
export type DateRangeEmits = Pick<DateRangeProps,
  Exclude<keyof DateRangePickerEmits, "onConfirm"> | "onOpenChange" | "onClear" | "onFocus" | "onBlur" | "onClick"
>;
