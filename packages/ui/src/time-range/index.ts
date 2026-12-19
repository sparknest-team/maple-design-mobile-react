import type { TimeRangePickerProps } from "./TimeRangePicker";
import type { TimeRangeProps } from "./TimeRange";
export { TimeRange, TimeRange as default, TimeRange as _TimeRangeComponent } from "./TimeRange";
export type { TimeRangeProps } from "./TimeRange";
export { TimeRangePicker, TimeRangePicker as _TimeRangePickerComponent } from "./TimeRangePicker";
export type { TimeRangePickerActions, TimeRangePickerProps } from "./TimeRangePicker";
export type { TimeRangeModelValue } from "./range-value";
export type { TimeInstance as TimeRangeInstance } from "../time/Time";
export { timeRangeProps, timeRangePickerProps } from "./props";

export type TimeRangePickerInstance = HTMLDivElement;
export type TimeRangeReadSlotProps = Parameters<NonNullable<TimeRangeProps["renderRead"]>>[0];
export type TimeRangeActionsSlotProps = Parameters<NonNullable<TimeRangeProps["renderActions"]>>[0];
export type { TimeInstance as TimeRangeExpose } from "../time/Time";
export type TimeRangeEditMode = NonNullable<TimeRangeProps["editMode"]>;
export type TimeRangePickerPresentation = NonNullable<import("./TimeRangePicker").TimeRangePickerProps["presentation"]>;
export type { TimePickerField } from "../_components/picker-field/fields";

export type TimeRangeEmits = Pick<TimeRangeProps,
  "onValueChange" | "onChange" | "onSelect" | "onClear" | "onClick" | "onFocus" | "onBlur" | "onOpenChange" | "onConfirm"
>;
export type TimeRangeSlots = Pick<TimeRangeProps,
  "prefix" | "suffix" | "renderSelected" | "renderSuffixIcon" | "renderClearIcon" |
  "renderRead" | "renderExtra" | "renderActions" | "renderSeparator"
>;
export type TimeRangePickerEmits = Pick<TimeRangePickerProps, "onSelect" | "onValueChange" | "onChange" | "onConfirm">;
export type TimeRangePickerSlots = Pick<TimeRangePickerProps, "renderActions" | "renderExtra">;
