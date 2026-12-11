import type { TextareaHandle } from "../input/use-input-handle";
export type { TextareaHandle } from "../input/use-input-handle";
import { textFieldProps } from "../input/text-field-props";
import { isValidTextareaRows, isValidTextareaAutoSize } from "./sizing";
import type { NativeDataAttributes } from "../utils/text-input-value";
import type { DOMAttributes, ReactNode, SyntheticEvent, TextareaHTMLAttributes } from "react";
import type { InputProps, InputMaxLength, InputVariant } from "../input/props";
import type { TextareaAutoSizeOptions } from "./sizing";

export type TextareaAutoSize = TextareaAutoSizeOptions;
export type TextareaMaxLength = InputMaxLength;
export type TextareaVariant = InputVariant;
export type TextareaInstance = HTMLTextAreaElement;
type Native = TextareaHTMLAttributes<HTMLTextAreaElement>;
type FieldOptions = Pick<InputProps, "value" | "defaultValue" | "size" | "variant" | "disabled" | "readOnly" | "error" |
  "clearable" | "renderClearIcon" | "hint" | "line" | "prefix" | "suffix" | "textColor" | "focusColor" | "blurColor" | "ariaLabel" |
  "loading" | "loadingMode" | "maxLength" | "showWordLimit" | "wordLength" | "wordSlice" | "modelModifiers" | "editMode" |
  "open" | "defaultOpen" | "onOpenChange" | "popupContainer" | "beforeCommit" | "readPretty" | "emptyText" | "emptyValue" | "emptyValues" | "onValueChange" | "onClear">;
type FieldClickEvents = Pick<DOMAttributes<HTMLElement>, "onClick" | "onClickCapture">;
export type TextareaProps = FieldOptions & NativeDataAttributes & FieldClickEvents &
  Omit<Native, keyof FieldOptions | keyof FieldClickEvents | "rows" | "onChange" | "children"> & {
  instanceRef?: import("react").Ref<TextareaHandle>;
  rows?: string | number;
  autoSize?: boolean | TextareaAutoSize;
  resize?: boolean;
  renderRead?: (value: string | null, text: string) => ReactNode;
  onChange?: (value: string | null, event: SyntheticEvent<HTMLElement>) => void;
  onCommit?: (value: string | null, event: SyntheticEvent<HTMLElement>) => void;
};

export type TextareaEmits = Pick<TextareaProps,
  "onValueChange" | "onChange" | "onInput" | "onCommit" | "onOpenChange" | "onClear" | "onFocus" | "onBlur" | "onKeyDown"
>;
export type TextareaSlots = Pick<TextareaProps, "renderRead" | "prefix" | "suffix" | "renderClearIcon">;
export type TextareaExpose = TextareaInstance;

export type { WordLength, WordSlice } from "../input/props";
export const textareaProps = {
  ...textFieldProps,
  rows: { type: [Number, String], validator: isValidTextareaRows },
  autoSize: { type: [Boolean, Object], default: false, validator: isValidTextareaAutoSize },
  resize: { type: Boolean, default: false },
} as const;
