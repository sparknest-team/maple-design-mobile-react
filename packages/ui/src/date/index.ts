export { DatePicker, DatePicker as _DatePickerComponent } from "./DatePicker";
export type { DatePickerProps, DatePickerOptions } from "./DatePicker";
export type { DateValue, DateSide, DateValueOptions } from "./date-value";
export type { DateDisabledTime, DateRules } from "./date-rules";
export type {
  DateShortcut,
  DateShortcutsPosition,
} from "./use-date-panel-tools";
export { DateField as Date, DateField as _DateComponent, DateField as default } from "./DateField";
export type { DateProps, DateInstance, DateSuffixIconScope } from "./DateField";
export { dateProps, datePickerProps } from "./props";
import type { DateProps } from "./DateField";
import type { DatePickerProps } from "./DatePicker";
export type DateType = NonNullable<DateProps["type"]>;
export type DatePickerType = NonNullable<DatePickerProps["type"]>;
export type DatePickerPresentation = NonNullable<DatePickerProps["presentation"]>;
export type DatePickerInstance = HTMLDivElement;
export type DateWheelOptions = NonNullable<DatePickerProps["pickerProps"]>;
export type DatePickerField = NonNullable<DatePickerProps["dateFields"]>[number];
export type DateCalendarInteractiveMode = NonNullable<DatePickerProps["interactiveMode"]>;
export type { DatePopupOptions } from "./presentation-options";
export type DateWeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type { DateEventPayload, DateChangeArgs } from "./DatePanel";

export type DatePickerEmits = Pick<DatePickerProps,
  "onValueChange" | "onPickerValueUpdate" | "onPickerValueChange" | "onSelectShortcut" | "onSelect" | "onChange" | "onConfirm"
>;
export type DateEmits = Pick<DateProps,
  Exclude<keyof DatePickerEmits, "onConfirm"> | "onOpenChange" | "onClear" | "onFocus" | "onBlur" | "onClick"
>;
