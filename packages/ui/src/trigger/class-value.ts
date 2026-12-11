export type PopupClassValue = string | readonly unknown[] | Record<string, unknown>;

export function popupClassName(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(popupClassName).filter(Boolean).join(" ");
  if (value && typeof value === "object") {
    return Object.entries(value).filter(([, enabled]) => enabled).map(([name]) => name).join(" ");
  }
  return "";
}
