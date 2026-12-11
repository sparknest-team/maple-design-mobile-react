import { openTriggerTargetProp } from "../_components/picker-field/open-trigger";
import { datePickerFieldsProp, timePickerFieldsProp } from "../_components/picker-field/fields";
import { fieldDecoratorProps as fieldAppearance } from "../field-decorator/props";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type { DateProps } from "./DateField";
import type { DatePickerProps } from "./DatePicker";

const model = [String, Number, Date, Array] as const;
const inherited = { type: Boolean, default: undefined } as const;
const rules = {
  type: { type: String, default: "date", validator: (v: string) => ["date", "year", "quarter", "month", "week"].includes(v) },
  abbreviation: { type: Boolean, default: true },
  timeZone: String, showTime: Boolean, format: [String, Function], valueFormat: String,
  min: [String, Number, Date], max: [String, Number, Date], disabledDate: Function, disabledTime: Function,
  interactiveMode: { type: String, default: "page" }, useVirtualScroll: { type: Boolean, default: true },
  dayStartOfWeek: { type: Number, default: 0, validator: (v: number) => Number.isInteger(v) && v >= 0 && v <= 6 },
  dateFields: datePickerFieldsProp, timeFields: timePickerFieldsProp, pickerProps: Object,
  value: model, defaultValue: model, range: Boolean, multiple: Boolean,
  renderYear: Function, renderMonth: Function, renderDate: Function, renderRange: Function, renderMultiple: Function,
  renderExtra: Function, renderActions: Function,
  showNowButton: { type: Boolean, default: true }, showCurrent: { type: Boolean, default: true },
} as const;

export const datePickerProps = {
  ...rules, emptyValue: {type:[String,Number,Boolean,Object,Array,Function],default:undefined}, hint: String, titleColor: String, buttonElevation: { type: [Boolean, Number], default: true }, color: String, touchable: { type: Boolean, default: true }, presentation: { type: String, default: "calendarPicker" },
  pickerValue: model, defaultPickerValue: model, shortcuts: { type: Array, default: () => [] },
  elevation: { type: [Boolean, Number], default: false },
  shortcutsPosition: { type: String, default: "bottom" }, previewShortcut: { type: Boolean, default: true },
  readonly: Boolean, disabled: inherited, disableConfirm: { type: Boolean, default: true },
  onSelect: Function, onValueChange: Function, onChange: Function, onConfirm: Function, onPickerValueUpdate: Function, onPickerValueChange: Function, onSelectShortcut: Function,
} as const satisfies Partial<Record<keyof DatePickerProps, unknown>>;

const { presentation: _presentation, onConfirm: _onConfirm, ...fieldPanelProps } = datePickerProps;
export const dateProps = {
  ...fieldPanelProps, shortcuts: { type: Array, default: undefined }, panelType: { type: String, default: "calendar" }, datePickerProps: Object,
  open: inherited, defaultOpen: Boolean, onOpenChange: Function, popupProps: Object, popupContainer: popupContainerProp,
  inputEditable: { type: Boolean, default: true }, openTriggerTarget: openTriggerTargetProp,
  disabled: inherited, readOnly: inherited, error: inherited, clearable: { type: Boolean, default: true },
  editMode: fieldEditModeProp, beforeCommit: Function, readPretty: inherited, emptyText: String, emptyValues: Array,
  renderRead: Function, placeholder: String, separator: { type: String, default: ", " },
  size: fieldAppearance.size, variant: fieldAppearance.variant, hint: Boolean, line: fieldAppearance.line,
  textColor: String, focusColor: String, blurColor: String, loading: Boolean, loadingMode: fieldAppearance.loadingMode,
  disableConfirm: Boolean, onClear: Function,
} as const satisfies Partial<Record<keyof DateProps, unknown>>;
