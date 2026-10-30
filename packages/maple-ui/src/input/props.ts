import type {
  InputHTMLAttributes,
  DOMAttributes,
  ReactNode,
  SyntheticEvent,
  KeyboardEvent,
  HTMLAttributes,
} from "react";
import type { ComponentSize } from "../utils/constants";
export const inputTypes = [
  "text",
  "password",
  "number",
  "tel",
  "email",
] as const;
export const inputVariants = ["filled", "outline", "standard"] as const;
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
export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  ProtectedNative | "onChange" | "prefix" | "children"
> {
  value?: string | null;
  defaultValue?: string;
  type?: InputType;
  size?: ComponentSize;
  variant?: InputVariant;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  clearable?: boolean;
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
  maxLength?: InputMaxLength;
  showWordLimit?: boolean;
  wordLength?: (value: string) => number;
  wordSlice?: (value: string, maxLength: number) => string;
  modelModifiers?: { trim?: boolean };
  emptyValue?: string | null | (() => string | null);
  emptyValues?: readonly unknown[];
  inputAttrs?: Omit<
    InputHTMLAttributes<HTMLInputElement>,
    ProtectedNative | keyof DOMAttributes<HTMLInputElement>
  >;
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
export type InputInstance = HTMLInputElement;
export interface InputPasswordProps extends Omit<InputProps, "type"> {
  visibility?: boolean;
  defaultVisibility?: boolean;
  visibilityToggle?: boolean;
  onVisibilityChange?: (visible: boolean) => void;
}
export type InputGroupProps = Pick<
  InputProps,
  "size" | "variant" | "disabled" | "readOnly" | "hint"
> &
  HTMLAttributes<HTMLDivElement>;
