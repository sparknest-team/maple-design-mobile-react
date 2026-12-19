import type { ReactNode } from "react";
import type { TagProps } from "../tag";

export type SelectOptionValue = string | number | boolean | Record<string, unknown>;
export type SelectValue = SelectOptionValue | SelectOptionValue[] | null | undefined;
export type SelectEmptyValue = SelectValue | (() => SelectValue);
export type OptionSearchField = "label" | "value";
export type SelectOptionTagProps = TagProps;
export const optionDecoration = Symbol("optionDecoration");
export const groupTitle = Symbol("groupTitle");

export interface SelectOptionData {
  [optionDecoration]?: {icon?: ReactNode; suffix?: ReactNode; index?: number};
  value?: SelectOptionValue;
  label?: string;
  disabled?: boolean;
  tagProps?: SelectOptionTagProps;
  render?: (selected:boolean) => ReactNode;
  [key: string]: unknown;
}
export interface SelectOptionGroup {
  [groupTitle]?: () => ReactNode;
  isGroup: true;
  label: string;
  options: readonly SelectOption[];
  [key: string]: unknown;
}
export type SelectOption = string | number | boolean | SelectOptionData | SelectOptionGroup;
export type SelectFieldNames = Partial<Record<"value" | "label" | "disabled" | "tagProps" | "render", string>>;
export type SelectFilterOption = boolean | ((query: string, option: SelectOptionData) => boolean);

export function optionKey(value: SelectValue, field = "value"): string {
  if (value == null || Array.isArray(value)) return "";
  const object = typeof value === "object";
  const id = object ? value[field] : value;
  return (object ? "option:object:" : "option:") + JSON.stringify([typeof id, id]);
}

export interface OptionInfo {
  key: string;
  value: SelectOptionValue | undefined;
  label: string;
  disabled: boolean;
  tagProps?: SelectOptionTagProps;
  render?: (selected:boolean) => ReactNode;
  raw: SelectOptionData;
}
export interface OptionGroupInfo { label: string; renderLabel?: () => ReactNode; options: OptionEntry[] }
export type OptionEntry = OptionInfo | OptionGroupInfo;

export function optionCatalog(options: readonly SelectOption[], fields: SelectFieldNames = {}) {
  const byKey = new Map<string, OptionInfo>();
  const valueField = fields.value ?? "value";
  function collect(items: readonly SelectOption[]) {
    const entries: OptionEntry[] = [];
    for (const item of items) {
      if (typeof item === "object" && "isGroup" in item && Array.isArray(item.options)) {
        const children = collect(item.options);
        if (children.length) entries.push({label:String(item.label), renderLabel:(item as SelectOptionGroup)[groupTitle], options:children});
        continue;
      }
      const raw = typeof item === "object" ? item : {value:item, label:String(item), disabled:false};
      const value = typeof item === "object" ? raw[valueField] as SelectOptionValue | undefined : item;
      const fallback = typeof value === "object" ? value[valueField] : value;
      const info: OptionInfo = {
        key:optionKey(value, valueField), value,
        label:String(raw[fields.label ?? "label"] ?? fallback),
        disabled:Boolean(raw[fields.disabled ?? "disabled"]),
        tagProps:raw[fields.tagProps ?? "tagProps"] as SelectOptionTagProps | undefined,
        render:raw[fields.render ?? "render"] as OptionInfo["render"], raw,
      };
      if (!byKey.has(info.key)) byKey.set(info.key, info);
      entries.push(info);
    }
    return entries;
  }
  const entries = collect(options);
  return {entries, byKey, valueField};
}
export type OptionCatalog = ReturnType<typeof optionCatalog>;

export function filterOptions(entries: OptionEntry[], query: string, filter: SelectFilterOption = true,
  fields: readonly OptionSearchField[] = ["label"], caseSensitive = false): OptionEntry[] {
  if (!query || !filter) return entries;
  const needle = caseSensitive ? query : query.toLowerCase();
  const result: OptionEntry[] = [];
  for (const entry of entries) {
    if ("options" in entry) {
      const options = filterOptions(entry.options, query, filter, fields, caseSensitive);
      if (options.length) result.push({...entry, options});
    } else if (typeof filter === "function" ? filter(query,entry.raw) : fields.some(field => {
      const text = String(entry[field] ?? "");
      return (caseSensitive ? text : text.toLowerCase()).includes(needle);
    })) result.push(entry);
  }
  return result;
}
