export function isValidTextLimit(value: unknown): value is number | { length: number; errorOnly?: boolean } {
  if (typeof value === "number") return Number.isFinite(value) && value >= 0;
  return value !== null && typeof value === "object" && !Array.isArray(value) && "length" in value &&
    typeof value.length === "number" && Number.isFinite(value.length) && value.length >= 0 &&
    (!("errorOnly" in value) || value.errorOnly === undefined || typeof value.errorOnly === "boolean");
}

export function resolveTextLimit(value: unknown) {
  if (!isValidTextLimit(value)) return { length: 0, errorOnly: false };
  return typeof value === "number" ? { length: value, errorOnly: false } :
    { length: value.length, errorOnly: value.errorOnly ?? false };
}

export interface TextInputValueOptions {
  numeric?: boolean;
  maxLength?: number;
  errorOnly?: boolean;
  wordLength?: (value: string) => number;
  wordSlice?: (value: string, maxLength: number) => string;
}

export function formatNumericText(value: string): string {
  const minusIndex = value.indexOf("-");

  if (minusIndex > -1) {
    value =
      minusIndex === 0
        ? "-" + value.replace(/-/g, "")
        : value.replace(/-/g, "");
  }
  const dotIndex = value.indexOf(".");
  if (dotIndex > -1) {
    value =
      value.slice(0, dotIndex + 1) + value.slice(dotIndex).replace(/\./g, "");
  }
  return value.replace(/[^-0-9.]/g, "");
}

export function normalizeTextInputValue(
  value: string,
  options: TextInputValueOptions,
): string {
  const normalized = options.numeric ? formatNumericText(value) : value;
  const limit = options.maxLength;
  if (typeof limit !== "number" || !Number.isFinite(limit) || limit <= 0 || options.errorOnly) {
    return normalized;
  }

  const length = options.wordLength ?? ((text: string) => text.length);
  if (length(normalized) <= limit) {
    return normalized;
  }
  const unit = Math.max(1, length("a"));
  const custom = options.wordSlice?.(normalized, limit);
  if (custom != null) {
    return custom;
  }
  const sliced = normalized.slice(0, Math.floor(limit / unit));
  const last = sliced.charCodeAt(sliced.length - 1);
  const next = normalized.charCodeAt(sliced.length);
  // Keep the UTF-16 length budget without splitting a valid surrogate pair.
  return last >= 0xd800 && last <= 0xdbff && next >= 0xdc00 && next <= 0xdfff
    ? sliced.slice(0, -1)
    : sliced;
}

export function captureTextSelection(field: HTMLInputElement | HTMLTextAreaElement) {
  const { value, selectionStart: start, selectionEnd: end, selectionDirection } = field;
  if (start === null || end === null) return;
  const suffix = value.slice(end);
  const prefix = value.slice(0, start);
  return (accepted: string) => {
    if (field.selectionStart === null) return;
    const nextEnd = suffix && accepted.endsWith(suffix) ? accepted.length - suffix.length : Math.min(end, accepted.length);
    const nextStart = accepted.startsWith(prefix) ? Math.min(start, nextEnd) : Math.max(0, nextEnd - (end - start));
    field.setSelectionRange(nextStart, nextEnd, selectionDirection ?? undefined);
  };
}

export type NativeDataAttributes = { [key: `data-${string}`]: string | number | boolean | null | undefined };

export function displayText(value: string | null, emptyValues: readonly unknown[]) {
  return emptyValues.some(item => Object.is(item, value)) ? "" : value ?? "";
}
