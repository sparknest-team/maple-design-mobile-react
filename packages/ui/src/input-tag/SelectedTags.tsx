"use client";
import { useState, type ReactNode } from "react";
import { Tag, type TagProps } from "../tag";
import { commonDefaults } from "../locale/defaults/common";
import { useI18n } from "../locale/runtime";

export type TagValue = string | number;
export interface InputTagData {
  value?: TagValue;
  label?: string;
  closable?: boolean;
  tagProps?: TagProps;
  [field: string]: unknown;
}
export type InputTagItem = TagValue | InputTagData;
export type InputTagValue = InputTagItem | InputTagItem[] | null;
export interface InputTagOptionGroup { isGroup: true; label: string; options: InputTagOption[] }
export type InputTagOption = InputTagItem | InputTagOptionGroup;
export interface InputTagFieldNames { value?: string; label?: string; closable?: string; disabled?: string; tagProps?: string }

export interface TagLabels {
  options?: readonly InputTagOption[];
  cachedOptions?: ReadonlyMap<TagValue,InputTagData>;
  fieldNames?: InputTagFieldNames;
  fallbackOption?: (value: TagValue) => InputTagData | null | undefined;
  formatLabel?: (data: InputTagData) => string;
}
export function tagItems(value: InputTagValue, multiple: boolean): InputTagItem[] {
  if (value === null) return [];
  return Array.isArray(value) ? (multiple ? value : value.slice(0,1)) : [value];
}
export function indexCandidates(options: readonly InputTagOption[], valueField: string, labelField: string) {
  const map = new Map<TagValue,InputTagData>();
  function visit(items: readonly InputTagOption[]) {
    for (const option of items) {
      if (typeof option === "number" || typeof option === "string") {
        if (!map.has(option)) map.set(option,{[valueField]:option,[labelField]:String(option)});
      } else if (option.isGroup === true && Array.isArray(option.options)) {
        visit(option.options);
      } else {
        const data = option as InputTagData, key = data[valueField];
        if ((typeof key === "number" || typeof key === "string") && !map.has(key)) map.set(key,data);
      }
    }
  }
  visit(options);
  return map;
}
export interface SelectedTag {
  item: InputTagItem;
  data: InputTagData;
  value: TagValue | undefined;
  label: string;
  closable: boolean;
  tagProps?: TagProps;
}
export function selectedTags(items: InputTagItem[], labels: TagLabels): SelectedTag[] {
  const {fieldNames = {}, fallbackOption, cachedOptions, options = []} = labels;
  const valueField = fieldNames.value ?? "value", labelField = fieldNames.label ?? "label";
  const candidates = indexCandidates(options,valueField,labelField);
  return items.map(item => {
    const primitive = typeof item !== "object";
    const source = primitive ? candidates.get(item) ?? fallbackOption?.(item) ?? cachedOptions?.get(item) : item;
    const value = primitive ? item : item[valueField] as TagValue | undefined;
    const label = String(source?.[labelField] ?? value ?? "");
    const data = primitive ? {...source,value:item,label,closable:true} : item;
    const props = data[primitive ? "tagProps" : fieldNames.tagProps ?? "tagProps"] as TagProps | undefined;
    const closable = !props?.loading && Boolean(props?.closable ?? (primitive || item[fieldNames.closable ?? "closable"]));
    return {item,data,value,label:labels.formatLabel?.(data) ?? label,closable,tagProps:props};
  });
}
interface Entry { item: InputTagItem; value: SelectedTag["value"]; key: number }
interface Keys { serial: number; entries: Entry[] }
function take<K>(map: Map<K,number[]>, key: K, used: Set<number>) {
  const list = map.get(key);
  while (list?.length) {
    const index = list.pop()!;
    if (!used.has(index)) { used.add(index); return index; }
  }
}
function add<K>(map: Map<K,number[]>, key: K, index: number) {
  const list = map.get(key);
  if (list) list.push(index);
  else map.set(key,[index]);
}
function reconcile(previous: Keys, tags: SelectedTag[]): Keys {
  const exact = new Map<InputTagItem,number[]>(), values = new Map<SelectedTag["value"],number[]>(), used = new Set<number>();
  for (let i = previous.entries.length - 1; i >= 0; i--) {
    const entry = previous.entries[i]!;
    add(exact, entry.item,i);
    add(values, entry.value,i);
  }
  const matches = tags.map(tag => take(exact,tag.item,used));
  let serial = previous.serial;
  const entries = tags.map(({item,value},i) => {
    const index = matches[i] ?? take(values,value,used);
    return {item,value,key:index === undefined ? ++serial : previous.entries[index]!.key};
  });
  return {serial,entries};
}
interface SelectedTagsProps {
  tags: SelectedTag[];
  blocked?: boolean;
  maxTagCount?: number;
  tagNowrap?: boolean;
  renderLabel?: (data:InputTagData) => ReactNode;
  onRemove: (index:number, event:Event) => void;
}
export function SelectedTags({tags,blocked,maxTagCount = 0,tagNowrap,renderLabel,onRemove}: SelectedTagsProps) {
  const {t} = useI18n(commonDefaults);
  const [previous,setPrevious] = useState<Keys>(()=>reconcile({serial:0,entries:[]},tags));
  let keys = previous;
  if (tags.length !== keys.entries.length || tags.some((tag,i) => !Object.is(tag.item,keys.entries[i]?.item) || !Object.is(tag.value,keys.entries[i]?.value))) {
    keys = reconcile(previous,tags);
    setPrevious(keys);
  }
  const limit = Number.isInteger(maxTagCount) && maxTagCount > 0 ? maxTagCount : tags.length;
  return <>{tags.slice(0,limit).map((tag,index) => {
    const content = renderLabel?.(tag.data) ?? tag.label;
    const accessible = (typeof content === "number" || typeof content === "string") ? String(content).trim() || tag.label : tag.label;
    return <Tag {...tag.tagProps} key={keys.entries[index]!.key} show className={["mp-input-tag__tag",tag.tagProps?.className].filter(Boolean).join(" ")}
      nowrap={tag.tagProps?.nowrap ?? tagNowrap} closable={!blocked && tag.closable} checkable={!blocked && tag.tagProps?.checkable}
      closeButtonAriaLabel={tag.tagProps?.closeButtonAriaLabel ?? t("common.close")+" "+accessible}
      onClose={event => onRemove(index,event.nativeEvent)}>{content}</Tag>;
  })}{tags.length > limit && <Tag className="mp-input-tag__tag" nowrap={tagNowrap}>+{tags.length-limit}...</Tag>}</>;
}
