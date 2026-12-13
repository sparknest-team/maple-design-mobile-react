import { openTriggerTargetProp } from "../_components/picker-field/open-trigger";
import { timePickerFieldsProp } from "../_components/picker-field/fields";
import { fieldDecoratorProps as fieldAppearance, fieldVariantProp } from "../field-decorator/props";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type { TimeProps } from "./Time";
import type { TimePickerProps } from "./TimePicker";

const inherited = {type: Boolean, default: undefined} as const;
export const timePickerProps = {
  value: [String, Number, Date], defaultValue: [String, Number, Date],
  format: String, use12Hours: Boolean, timeFields: timePickerFieldsProp, step: Object, min: String, max: String,
  disabledHours: Function, disabledMinutes: Function, disabledSeconds: Function,
  disabled: Boolean, readOnly: Boolean, disableConfirm: Boolean, hideDisabledOptions: Boolean,
  showNowButton: {type: Boolean, default: true}, elevation: {type: [Boolean, Number], default: false},
  pickerProps: Object,
} as const satisfies Partial<Record<keyof TimePickerProps, unknown>>;
const {elevation: _panelElevation, ...common} = timePickerProps;
export const timeProps = {
  ...common, editMode: fieldEditModeProp, beforeCommit: Function, disabled: inherited, readOnly: inherited, open: inherited, defaultOpen: Boolean,
  inputEditable: Boolean, openTriggerTarget: openTriggerTargetProp,
  emptyValue: {default: undefined}, emptyValues: Array, emptyText: String, readPretty: inherited,
  timePickerProps: Object, popupProps: Object, popupContainer: popupContainerProp,
  clearable: Boolean, placeholder: String, variant: { ...fieldVariantProp, default: undefined }, status: fieldAppearance.status,
  size: fieldAppearance.size, hint: Boolean, error: inherited, loading: Boolean, loadingMode: fieldAppearance.loadingMode,
} as const satisfies Partial<Record<keyof TimeProps, unknown>>;
