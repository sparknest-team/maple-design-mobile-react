import { componentSizeProp } from "../_utils/component-size-prop";

export const fieldVariants = ["filled", "outline", "standard"] as const;
export const fieldVariantProp = {
  type: String,
  validator: (value: unknown) => fieldVariants.includes(value as typeof fieldVariants[number]),
} as const;

export const fieldLoadingProps = {
  loading: Boolean,
  loadingMode: { type: String, default: "default", validator: (mode: string) => mode === "default" || mode === "line" },
} as const;
export const fieldDecoratorProps = {
  ...fieldLoadingProps,
  tag: { type: String, default: "div" },
  value: {},
  id: String,
  title: String,
  size: { ...componentSizeProp, default: "md" },
  variant: { ...fieldVariantProp, default: "outline" },
  placeholder: String,
  hint: { type: Boolean, default: false as boolean },
  hintCenter: { type: Boolean, default: true },
  line: { type: Boolean, default: true },
  focused: Boolean,
  error: Boolean,
  disabled: Boolean,
  readOnly: Boolean,
  clearable: Boolean,
  composing: Boolean,
  textColor: String,
  focusColor: String,
  blurColor: String,
  cursor: String,
} as const;
