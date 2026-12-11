import type { HTMLAttributes, InputHTMLAttributes } from "react";

export type InputFormAttributes = Pick<InputHTMLAttributes<HTMLInputElement>,
  "name" | "form" | "required" | "pattern" | "minLength" | "maxLength" | "list" | "autoComplete"
>;

export function splitInputFormAttributes<P extends InputFormAttributes>(props: P) {
  const { name, form, required, pattern, minLength, maxLength, list, autoComplete, ...rest } = props;
  return { input: { name, form, required, pattern, minLength, maxLength, list, autoComplete }, rest };
}

const directInputKeys = new Set([
  "title", "lang", "dir", "autoFocus", "inputMode", "enterKeyHint", "tabIndex",
  "spellCheck", "autoCapitalize", "autoCorrect", "onKeyDown", "onKeyUp", "onKeyPress",
  "onPaste", "onCopy", "onCut", "onBeforeInput", "onInput", "onInvalid",
  "onCompositionStart", "onCompositionUpdate", "onCompositionEnd",
]);

export function splitDirectPickerAttributes(props: InputFormAttributes & HTMLAttributes<HTMLDivElement>) {
  const { input: form, rest } = splitInputFormAttributes(props);
  const input: Record<string, unknown> = { ...form };
  const root: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(rest)) {
    if (key === "inputAttrs") continue;
    const isNative = key.startsWith("data-") || key.startsWith("aria-") || directInputKeys.has(key.replace(/Capture$/, ""));
    (isNative ? input : root)[key] = value;
  }
  return { input: input as InputHTMLAttributes<HTMLInputElement>, root: root as HTMLAttributes<HTMLDivElement> };
}
