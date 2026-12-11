export { InputNumber, InputNumber as _InputNumberComponent, InputNumber as default } from "./InputNumber";
export type { InputNumberHandle, InputNumberHandle as InputNumberExpose, InputNumberProps } from "./InputNumber";
import type { InputNumberProps } from "./InputNumber";
export type InputNumberInstance = HTMLInputElement;
export type InputNumberMode = NonNullable<InputNumberProps["mode"]>;
export type InputNumberModelEvent = NonNullable<InputNumberProps["modelEvent"]>;
export type InputNumberSize = NonNullable<InputNumberProps["size"]>;
export type InputNumberVariant = NonNullable<InputNumberProps["variant"]>;
export type InputNumberFormatter = NonNullable<InputNumberProps["formatter"]>;
export type InputNumberParser = NonNullable<InputNumberProps["parser"]>;
export type { NumberModel as InputNumberValue } from "./NumberEditor";
export { inputNumberProps, inputNumberModes, inputNumberModelEvents } from "./props";

export type InputNumberEmits = Pick<InputNumberProps,
  "onValueChange" | "onChange" | "onInput" | "onCommit" | "onOpenChange" | "onClear" | "onFocus" |
  "onBlur" | "onKeyDown" | "onStep" | "onCommitError"
>;
export type InputNumberSlots = Pick<InputNumberProps,
  "renderRead" | "prefix" | "suffix" | "prepend" | "append" | "plus" | "minus" | "renderClearIcon"
>;
