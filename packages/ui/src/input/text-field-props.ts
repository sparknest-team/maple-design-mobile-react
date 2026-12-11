import { popupContainerProp } from "../_utils/popup-container-prop";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { fieldLoadingProps, fieldVariantProp, fieldVariants } from "../field-decorator/props";
import { componentSizeProp } from "../_utils/component-size-prop";
import { isValidTextLimit } from "../utils/text-input-value";

export const inputVariants = fieldVariants;
export const textFieldProps = {
  ...fieldLoadingProps,
  value: String,
  defaultValue: { type: String, default: "" },
  modelModifiers: { type: Object, default: () => ({}) },
  size: componentSizeProp,
  variant: fieldVariantProp,
  clearable: { type: Boolean, default: false },
  disabled: { type: Boolean, default: undefined },
  readOnly: { type: Boolean, default: undefined },
  error: { type: Boolean, default: undefined },
  hint: { type: Boolean, default: undefined },
  line: { type: Boolean, default: true },
  placeholder: String,
  ariaLabel: String,
  autoFocus: Boolean,
  enterKeyHint: String,
  textColor: String,
  focusColor: String,
  blurColor: String,
  maxLength: { type: [Number, Object], default: 0, validator: isValidTextLimit },
  showWordLimit: { type: Boolean, default: false },
  wordLength: Function,
  wordSlice: Function,
  editMode: fieldEditModeProp,
  readPretty: { type: Boolean, default: undefined },
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  beforeCommit: Function,
  popupContainer: popupContainerProp,
  emptyValue: { type: [String, Function], default: undefined },
  emptyValues: { type: Array, default: undefined },
  emptyText: { type: String, default: undefined },
} as const;
