import { textFieldProps } from "../input/text-field-props";
import { fieldLoadingProps } from "../field-decorator/props";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type { InputTagProps } from "./InputTag";

const nonnegativeInteger = (value: number) => Number.isInteger(value) && value >= 0;
const inheritedBoolean = { type: Boolean, default: undefined } as const;

export const inputTagProps = {
  value: [Array, Object, String, Number],
  defaultValue: { type: [Array, Object, String, Number], default: ({multiple}: {multiple?: boolean} = {}) => multiple === false ? null : [] },
  multiple: { type: Boolean, default: true },
  inputValue: String,
  defaultInputValue: { type: String, default: "" },
  options: [Array, Function],
  minSearchLength: { type: Number, default: 1, validator: nonnegativeInteger },
  searchDelay: { type: Number, default: 250, validator: (value: number) => Number.isFinite(value) && value >= 0 },
  autoCommitSingle: Boolean,
  clearable: Boolean,
  emptyValue: { default: undefined },
  emptyValues: Array,
  emptyText: String,
  retainInputValue: { type: [Boolean, Object], default: false },
  maxTagCount: { type: Number, default: 0, validator: nonnegativeInteger },
  uniqueValue: Boolean,
  tagNowrap: Boolean,
  formatLabel: Function,
  fallbackOption: Function,
  fieldNames: Object,
  size: textFieldProps.size,
  variant: { ...textFieldProps.variant, default: undefined },
  status: textFieldProps.status,
  placeholder: String,
  disabled: inheritedBoolean,
  readOnly: inheritedBoolean,
  error: inheritedBoolean,
  hint: inheritedBoolean,
  ...fieldLoadingProps,
  readPretty: inheritedBoolean,
  editMode: fieldEditModeProp,
  beforeCommit: Function,
  open: inheritedBoolean,
  defaultOpen: Boolean,
  popupContainer: popupContainerProp,
} as const satisfies Partial<Record<keyof InputTagProps,unknown>>;

export type InputTagEmits = Pick<InputTagProps,
  "onValueChange" | "onChange" | "onInputValueChange" | "onSearch" | "onSelect" | "onLoadError" | "onClear" |
  "onPressEnter" | "onRemove" | "onFocus" | "onBlur" | "onOpenChange"
>;
export type InputTagSlots = Pick<InputTagProps,"prefix" | "suffix" | "renderLabel" | "renderClearIcon" | "renderRead">;
