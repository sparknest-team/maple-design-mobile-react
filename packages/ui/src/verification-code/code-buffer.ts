export type VerificationCodeType = "digit" | "text" | "alphanumeric";
export type VerificationCodeFormatter = (
  inputValue: string,
  index: number,
  value: string,
) => string | boolean;

export function codeLength(length = 6) {
  return Number.isInteger(length) && length > 0 ? length : 6;
}

export function filterCode(text: string, type: VerificationCodeType) {
  if (type === "text") return text;
  if (type === "alphanumeric") return text.replace(/[^a-z0-9]/gi, "");
  return text.replace(/\D/g, "");
}

export function codeCharacters(
  value: string | null,
  type: VerificationCodeType,
  length: number,
) {
  return Array.from(filterCode(value ?? "", type)).slice(0, codeLength(length));
}

export function replaceCharacters(
  chars: readonly string[],
  index: number,
  text: string,
  type: VerificationCodeType,
  length: number,
  formatter?: VerificationCodeFormatter,
) {
  const next = [...chars];
  const start = Math.min(index, chars.length);
  let cursor = start;
  for (const char of filterCode(text, type)) {
    if (cursor >= length) break;
    const result = formatter?.(char, cursor, next.join(""));
    if (result === false) continue;
    const character =
      typeof result === "string"
        ? Array.from(filterCode(result, type))[0]
        : char;
    if (character) next[cursor++] = character;
  }
  return {
    value: next.join(""),
    index: start,
    focusIndex: cursor > start ? cursor : undefined,
  };
}

export function removeCharacter(
  chars: readonly string[],
  index: number,
  backspace = false,
) {
  const target = backspace && !chars[index] ? Math.max(index - 1, 0) : index;
  const next = [...chars];
  next.splice(target, 1);
  return { value: next.join(""), index: target };
}
