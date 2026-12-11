import { useLayoutEffect } from "../_utils/use-layout-effect";
import { createContext, useRef, useState } from "react";
import { optionCatalog, optionKey, type OptionCatalog, type OptionInfo, type SelectFieldNames,
  type SelectOptionData, type SelectOptionValue, type SelectValue } from "./options";

export const SelectOwnerContext = createContext<{
  referenceText?: string;
  readSelection?: () => SelectValue;
} | undefined>(undefined);

export interface ExtraOptionProps {
  formatLabel?: (data:SelectOptionData) => string;
  separator?: string;
  creatable?: boolean;
  fallbackOption?: boolean | ((value: SelectOptionValue) => SelectOptionData);
  showExtraOptions?: boolean;
  fieldNames?: SelectFieldNames;
  emptyValues?: readonly unknown[];
}

export function extendOptions(base: OptionCatalog, values: readonly SelectOptionValue[], query: string,
  props: ExtraOptionProps, remembered: ReadonlyMap<string,OptionInfo>) {
  const fields = props.fieldNames;
  const missing = new Map<string,SelectOptionValue>();
  if (props.creatable || props.fallbackOption !== false) {
    for (const value of values) {
      const key = optionKey(value,base.valueField);
      if (value !== "" && !base.byKey.has(key)) missing.set(key,value);
    }
  }
  if (props.creatable && query && !base.byKey.has(optionKey(query))) missing.set(optionKey(query),query);
  if (!missing.size) return base;
  const raw: SelectOptionData[] = [];
  for (const [key,value] of missing) {
    const previous = remembered.get(key);
    const fallback:SelectOptionData = { [base.valueField]:value,
      [fields?.label ?? "label"]:String(typeof value === "object" ? value[base.valueField] : value) };
    raw.push({...fallback, ...previous?.raw, ...(typeof props.fallbackOption === "function" ? props.fallbackOption(value) : {})});
  }
  const extra = optionCatalog(raw,fields);
  return {...base, entries:props.showExtraOptions === false ? base.entries : [...base.entries,...extra.entries],
    byKey:new Map([...extra.byKey,...base.byKey])};
}

export interface CommittedOptionCache {
  records: ReadonlyMap<string,OptionInfo>;
  store(records: ReadonlyMap<string,OptionInfo>): void;
}

export function useSelectionOptions(base:OptionCatalog, value:SelectValue, query:string, props:ExtraOptionProps, parent?:ReadonlyMap<string,OptionInfo>, cache?:CommittedOptionCache) {
  const values = value == null || props.emptyValues?.includes(value) ? [] : Array.isArray(value) ? value : [value];
  const [remembered,setRemembered] = useState<ReadonlyMap<string,OptionInfo>>(() => cache?.records ?? new Map());
  const next = new Map<string,OptionInfo>();
  for (const item of values) {
    const key = optionKey(item,base.valueField);
    const info = base.byKey.get(key) ?? parent?.get(key) ?? remembered.get(key);
    if (info) next.set(key,info);
  }
  if (next.size !== remembered.size || [...next].some(([key,info]) => remembered.get(key) !== info)) setRemembered(next);
  const store = cache?.store;
  useLayoutEffect(() => { store?.(remembered); }, [store, remembered]);
  const catalog = extendOptions(base,values,query,props,next);
  const keys = values.map(item => optionKey(item,catalog.valueField));
  const text = keys.flatMap(key => {
    const option = catalog.byKey.get(key);
    return option ? [props.formatLabel?.(option.raw) ?? option.label] : [];
  }).join(props.separator ?? ",");
  return {values,keys,catalog,text,remembered:next};
}

/** Event handlers can make several choices before React renders the accepted selection. */
export function useSelectionDraft(value: SelectValue, local: boolean) {
  const pending = useRef(value);
  useLayoutEffect(() => {
    pending.current = value;
  });
  return {
    readValue: () => local ? pending.current : value,
    stageValue(next: SelectValue) {
      if (local) pending.current = next;
    },
  };
}
