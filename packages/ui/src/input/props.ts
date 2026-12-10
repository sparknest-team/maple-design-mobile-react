import type { InputHandle } from "./use-input-handle";
export type { InputHandle } from "./use-input-handle";
import type { NativeDataAttributes } from "../utils/text-input-value";
import type {
  InputHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode,
  SyntheticEvent,
  KeyboardEvent,
  HTMLAttributes,
} from "react";
import type { ComponentSize } from "../utils/constants";
import { inputVariants, textFieldProps } from "./text-field-props";
export const inputTypes = [
  "text",
  "password",
  "number",
  "tel",
  "email",
] as const;
export { inputVariants } from "./text-field-props";
export type InputType = (typeof inputTypes)[number];
export type InputVariant = (typeof inputVariants)[number];
export type InputMaxLength = number | { length: number; errorOnly?: boolean };
type ProtectedNative =
  | "value"
  | "defaultValue"
  | "size"
  | "type"
  | "maxLength"
  | "disabled"
  | "readOnly";
export interface InputClearIconScope {
  clear: (event: MouseEvent<HTMLButtonElement>) => void;
  buttonProps: Pick<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "className" | "aria-label" | "onMouseDown" | "onClick">;
}
export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  ProtectedNative | "onClick" | "onChange" | "prefix" | "children"
>, NativeDataAttributes {
  instanceRef?: import("react").Ref<InputHandle>;
  value?: string | null;
  defaultValue?: string;
  type?: InputType;
  size?: ComponentSize;
  variant?: InputVariant;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  clearable?: boolean;
  renderClearIcon?: (scope: InputClearIconScope) => ReactNode;
  hint?: boolean;
  line?: boolean;
  prefix?: ReactNode;
  suffix?: ReactNode;
  textColor?: string;
  focusColor?: string;
  blurColor?: string;
  ariaLabel?: string;
  loading?: boolean;
  loadingMode?: "default" | "line";
  loadingIcon?: ReactNode;
  maxLength?: InputMaxLength;
  showWordLimit?: boolean;
  wordLength?: WordLength;
  wordSlice?: WordSlice;
  modelModifiers?: { trim?: boolean };
  editMode?: "direct" | "popup";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  popupContainer?: string | HTMLElement | false;
  beforeCommit?: (
    payload: { value: string | null; previousValue: string | null },
    done: (allowed?: boolean) => void,
    context: { signal: AbortSignal },
  ) => void | boolean | Promise<void | boolean>;
  readPretty?: boolean;
  emptyText?: string;
  renderRead?: (value: string | null) => ReactNode;
  emptyValue?: string | null | (() => string | null);
  emptyValues?: readonly unknown[];
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  onValueChange?: (value: string | null) => void;
  onChange?: (
    value: string | null,
    event: SyntheticEvent<HTMLInputElement> | SyntheticEvent<HTMLButtonElement>,
  ) => void;
  onCommit?: (
    value: string | null,
    event: SyntheticEvent<HTMLInputElement> | SyntheticEvent<HTMLButtonElement>,
  ) => void;
  onClear?: (event: SyntheticEvent<HTMLButtonElement>) => void;
  onPressEnter?: (event: KeyboardEvent<HTMLInputElement>) => void;
}
export type WordLength = (value: string) => number;
export type WordSlice = (value: string, maxLength: number) => string;
export type InputInstance = HTMLInputElement;
export type InputPasswordInstance = HTMLInputElement;
export type InputGroupInstance = HTMLDivElement;
export type InputGroupLabelInstance = HTMLSpanElement;
export interface InputPasswordProps extends Omit<InputProps, "type"> {
  visibility?: boolean;
  defaultVisibility?: boolean;
  visibilityToggle?: boolean;
  onVisibilityChange?: (visible: boolean) => void;
  onVisibilityUpdate?: (visible: boolean) => void;
}
export type InputGroupProps = Pick<
  InputProps,
  "size" | "variant" | "disabled" | "readOnly" | "hint"
> &
  HTMLAttributes<HTMLDivElement>;

export type InputEmits = Pick<InputProps,
  "onOpenChange" | "onInput" | "onValueChange" | "onChange" | "onCommit" | "onPressEnter" | "onKeyDown" |
  "onClear" | "onFocus" | "onBlur" | "onClick"
>;
export type InputSlots = Pick<InputProps, "loadingIcon" | "renderRead" | "prefix" | "suffix" | "renderClearIcon">;
export type InputExpose = InputInstance;
export type InputGroupSlots = Pick<InputGroupProps, "children">;
export type InputPasswordEmits = InputEmits & Pick<InputPasswordProps, "onVisibilityChange" | "onVisibilityUpdate">;
export type InputPasswordSlots = InputSlots;
export type InputPasswordExpose = InputPasswordInstance;

export const inputProps = {
  ...textFieldProps,
  type: { type: String, default: "text", validator: (type: InputType) => inputTypes.includes(type) },
} as const;
export const inputGroupProps = {
  size: inputProps.size,
  variant: inputProps.variant,
  disabled: inputProps.disabled,
  readOnly: inputProps.readOnly,
  hint: inputProps.hint,
} as const;
export const inputPasswordProps = {
  ...inputProps,
  visibility: { type: Boolean, default: undefined },
  defaultVisibility: { type: Boolean, default: false },
  visibilityToggle: { type: Boolean, default: true },
} as const;
