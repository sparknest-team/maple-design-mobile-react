import { fieldEditModeProp } from "../_components/field-edit-mode";
import { fieldStatusProp } from "../field-decorator/props";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { componentSizes, type ComponentSize } from "@maple-design/shared-react";
import { inputVariants, type InputVariant } from "../input/props";
export const verificationCodeProps = {
  value: String,
  defaultValue: { type: String, default: "" },
  length: {
    type: Number,
    default: 6,
    validator: (n: number) => Number.isInteger(n) && n > 0,
  },
  type: {
    type: String,
    default: "digit",
    validator: (v: string) => ["digit", "text", "alphanumeric"].includes(v),
  },
  size: {
    type: String,
    validator: (v: ComponentSize) => componentSizes.includes(v),
  },
  variant: {
    type: String,
    validator: (v: InputVariant) => inputVariants.includes(v),
  },
  status: fieldStatusProp,
  disabled: { type: Boolean, default: undefined },
  readOnly: { type: Boolean, default: undefined },
  error: { type: Boolean, default: undefined },
  masked: Boolean,
  maskSymbol: { type: String, default: "•" },
  autoFocus: Boolean,
  gutter: [Number, String],
  align: {
    type: String,
    default: "center",
    validator: (v: string) => ["start", "center", "end"].includes(v),
  },
  allowPaste: { type: Boolean, default: true },
  pasteTransform: Function,
  separator: Function,
  formatter: Function,
  ariaLabel: String,
  clearable: Boolean,
  emptyValue: { type: [String, Function], default: undefined },
  emptyValues: Array,
  emptyText: String,
  editMode: fieldEditModeProp,
  readPretty: { type: Boolean, default: undefined },
  beforeCommit: Function,
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  popupContainer: popupContainerProp,
} as const;
