import type { TimePickerProps } from "./TimePicker";
import type { TimeProps } from "./Time";
export { Time, Time as default } from "./Time";
export type { TimeProps, TimeInstance, TimeModelValue } from "./Time";
export { TimePicker } from "./TimePicker";
export type { TimePickerProps, TimePickerActions } from "./TimePicker";
export type { TimeValue } from "./time-value";
export type { TimePickerField } from "../_components/picker-field/fields";
export { Time as _TimeComponent } from "./Time";
export { TimePicker as _TimePickerComponent } from "./TimePicker";
export { timeProps, timePickerProps } from "./props";
export type { TimeDisabledRules, TimeStep } from "./time-rules";

export type TimePickerInstance = HTMLDivElement;
export type TimeReadSlotProps = Parameters<NonNullable<TimeProps["renderRead"]>>[0];
export type TimeActionsSlotProps = Parameters<NonNullable<TimeProps["renderActions"]>>[0];
export type { TimeInstance as TimeExpose } from "./Time";
export type { TimePanelPresentationProps, TimeWheelPresentationProps, TimePopupPresentationProps } from "./presentation-props";
export type { TimeSuffixIconSlotProps } from "./TimeOpenTrigger";

export type TimeEmits = Pick<TimeProps,
  "onValueChange" | "onChange" | "onSelect" | "onClear" | "onClick" | "onFocus" | "onBlur" | "onOpenChange" | "onConfirm"
>;
export type TimeSlots = Pick<TimeProps,
  "prefix" | "suffix" | "renderSelected" | "renderSuffixIcon" | "renderClearIcon" |
  "renderRead" | "renderExtra" | "renderActions"
>;
export type TimePickerEmits = Pick<TimePickerProps, "onSelect" | "onValueChange" | "onChange" | "onConfirm">;
export type TimePickerSlots = Pick<TimePickerProps, "renderActions" | "renderExtra">;
