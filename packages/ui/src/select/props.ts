import { openTriggerTargetProp } from "../_components/picker-field/open-trigger";
import { inputProps } from "../input/props";
import { fieldLoadingProps, fieldDecoratorProps } from "../field-decorator/props";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { triggerProps } from "../trigger/props";
import type { SelectProps } from "./Select";
import type { SelectOptionValue, OptionSearchField } from "./options";

const inheritedBoolean = { type: Boolean, default: undefined } as const;
const count = { type: Number, default: 0, validator: (n: number) => Number.isInteger(n) && n >= 0 } as const;

export const selectProps = {
  ...fieldLoadingProps,
  needConfirm: inheritedBoolean,
  openTriggerTarget: openTriggerTargetProp,
  caseSensitive: { type: Boolean, default: false },
  searchFields: { type: Array, default: (): OptionSearchField[] => ["label"] },
  showTags: { type: Boolean, default: true },
  separator: { type: String, default: "," },
  textAlign: String,
  editMode: fieldEditModeProp,
  readPretty: inputProps.readPretty,
  emptyValues: inputProps.emptyValues,
  emptyText: inputProps.emptyText,
  beforeCommit: Function,
  readOnly: inheritedBoolean,
  hint: fieldDecoratorProps.hint,
  line: fieldDecoratorProps.line,
  textColor: String,
  focusColor: String,
  blurColor: String,
  autoFitPopupWidth: { type: Boolean, default: true },
  multiple: { type: Boolean, default: false },
  value: { type: [String, Number, Boolean, Object, Array], default: undefined },
  defaultValue: { type: [String, Number, Boolean, Object, Array], default: ({ multiple = false } = {}): string | SelectOptionValue[] => multiple ? [] : "" },
  inputValue: String,
  defaultInputValue: { type: String, default: "" },
  size: inputProps.size,
  variant: inputProps.variant,
  placeholder: String,
  disabled: inheritedBoolean,
  error: inheritedBoolean,
  emptyValue: { type: [String, Number, Boolean, Object, Array, Function], default: undefined },
  clearable: { type: Boolean, default: true },
  filterable: { type: [Boolean, Object], default: ({ multiple = false } = {}) => multiple },
  creatable: { type: Boolean, default: false },
  maxTagCount: count,
  popupContainer: triggerProps.popupContainer,
  defaultActiveFirstOption: { type: Boolean, default: true },
  open: inheritedBoolean,
  defaultOpen: { type: Boolean, default: false },
  unmountOnClose: { type: Boolean, default: false },
  filterOption: { type: [Boolean, Function], default: undefined },
  options: { type: [Array, Function], default: undefined },
  virtualListProps: Object,
  triggerProps: Object,
  formatLabel: Function,
  fallbackOption: { type: [Boolean, Function], default: true },
  showExtraOptions: { type: Boolean, default: true },
  searchDelay: { type: Number, default: 500, validator: (n: number) => Number.isFinite(n) && n >= 0 },
  limit: count,
  fieldNames: Object,
  showHeaderOnEmpty: { type: Boolean, default: false },
  showFooterOnEmpty: { type: Boolean, default: false },
  scrollbar: { type: [Boolean, Object], default: true },
  tagNowrap: { type: Boolean, default: false },
} as const satisfies Partial<Record<keyof SelectProps, unknown>>;
