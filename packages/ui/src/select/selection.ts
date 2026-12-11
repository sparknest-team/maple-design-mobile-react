import { isDevelopment } from "../_utils/development";
import { optionKey, type OptionCatalog, type OptionInfo, type SelectEmptyValue, type SelectOptionValue, type SelectValue } from "./options";

function selectedValues(value: SelectValue, emptyValues: readonly unknown[] = [null, undefined]) {
  if (value == null || emptyValues.includes(value)) return [];
  return Array.isArray(value) ? value : [value];
}

type SelectionChange = { kind: "unchanged" | "limit" } | { kind: "change"; value: SelectValue };

export function chooseOption(current: SelectValue, option: OptionInfo, catalog: OptionCatalog,
  multiple: boolean, limit = 0, emptyValues: readonly unknown[] = [null, undefined]): SelectionChange {
  if (option.disabled || option.value === undefined) return {kind:"unchanged"};
  const values = selectedValues(current, emptyValues);
  const matches = (value: SelectOptionValue) => optionKey(value, catalog.valueField) === option.key;
  if (!multiple) return values.some(matches) ? {kind:"unchanged"} : {kind:"change", value:option.value};
  if (values.some(matches)) return {kind:"change", value:values.filter(value => !matches(value))};
  if (limit > 0 && values.length >= limit) return {kind:"limit"};
  return {kind:"change", value:[...values, option.value]};
}

export function removeSelection(current: SelectValue, key: string, catalog: OptionCatalog, emptyValues?: readonly unknown[]) {
  return selectedValues(current, emptyValues).filter(value => optionKey(value, catalog.valueField) !== key);
}

export function invalidMultipleEmpty(value: SelectValue, emptyValues?: readonly unknown[]) {
  return value != null && !Array.isArray(value) && !emptyValues?.includes(value);
}

export function retainedSelectionOnClear(current: SelectValue, catalog: OptionCatalog, multiple: boolean,
  emptyValues?: readonly unknown[]): SelectValue {
  const locked = selectedValues(current, emptyValues).map(value => catalog.byKey.get(optionKey(value, catalog.valueField)))
    .filter((info): info is OptionInfo & {value:SelectOptionValue} => !!info?.disabled && info.value !== undefined);
  if (locked.length) return multiple ? locked.map(info => info.value) : locked[0].value;
}

export function clearSelection(current: SelectValue, catalog: OptionCatalog, multiple: boolean,
  emptyValue?: SelectEmptyValue, emptyValues: readonly unknown[] = [null, undefined], readCurrentCatalog?: () => OptionCatalog): SelectValue {
  const retained = retainedSelectionOnClear(current, catalog, multiple, emptyValues);
  if (retained !== undefined) return retained;
  if (emptyValue === undefined) return multiple ? [] : catalog.byKey.has(optionKey("")) ? undefined : "";
  const result = typeof emptyValue === "function" ? emptyValue() : emptyValue;
  const currentCatalog = readCurrentCatalog?.();
  if (currentCatalog && currentCatalog !== catalog) {
    const latestRetained = retainedSelectionOnClear(current, currentCatalog, multiple, emptyValues);
    if (latestRetained !== undefined) return latestRetained;
  }
  if (multiple && invalidMultipleEmpty(result, emptyValues)) {
    if (isDevelopment && typeof emptyValue === "function") {
      console.warn("[Select] multiple emptyValue factory must return an array or a recognized empty value; falling back to [].");
    }
    return [];
  }
  return Array.isArray(result) ? result.slice() : result;
}
