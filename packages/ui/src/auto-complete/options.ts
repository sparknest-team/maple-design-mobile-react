import type { ReactNode } from "react";
import { normalizeTextInputValue, resolveTextLimit } from "../utils/text-input-value";
import type { InputProps } from "../input";
import { filterOptions, optionCatalog } from "../select/options";
import type { OptionInfo, OptionSearchField, SelectFieldNames } from "../select/options";

export interface AutoCompleteOptionData {
  value?: string | number;
  label?: string;
  disabled?: boolean;
  render?: () => ReactNode;
  [key: string]: unknown;
}
export interface AutoCompleteGroup {
  isGroup: true;
  label: string;
  options: readonly AutoCompleteEntry[];
  [key: string]: unknown;
}
export type AutoCompleteOption = string | number | AutoCompleteOptionData;
export type AutoCompleteEntry = AutoCompleteOption | AutoCompleteGroup;
export interface AutoCompleteOptionInfo {
  value: string;
  label: string;
  disabled: boolean;
  raw: AutoCompleteOptionData;
}
export type AutoCompleteFilterOption = boolean | ((query: string, raw: AutoCompleteOptionData) => boolean);
export type AutoCompleteFieldNames = SelectFieldNames;

export function getAutoCompleteOptions(options: readonly AutoCompleteEntry[], query: string, settings: {
  fieldNames?: AutoCompleteFieldNames;
  filterOption?: AutoCompleteFilterOption;
  remote?: boolean;
  caseSensitive?: boolean;
  searchFields?: readonly OptionSearchField[];
}) {
  const catalog = optionCatalog(options, settings.fieldNames);
  const filter = settings.filterOption ?? !settings.remote;
  const entries = filterOptions(catalog.entries, query,
    typeof filter === "function" ? (text, raw) => filter(text, raw as AutoCompleteOptionData) : filter,
    settings.searchFields, settings.caseSensitive);
  return { entries, byKey: catalog.byKey };
}

export function getAutoCompleteSelection(item: OptionInfo, { maxLength, wordLength, wordSlice }:
  Pick<InputProps, "maxLength" | "wordLength" | "wordSlice">) {
  const option: AutoCompleteOptionInfo = {
    value: String(item.value), label: item.label, disabled: item.disabled, raw: item.raw as AutoCompleteOptionData,
  };
  const { length, errorOnly } = resolveTextLimit(maxLength);
  const value = normalizeTextInputValue(option.value, {
    maxLength: length, errorOnly,
    wordLength, wordSlice,
  });
  return { option, value };
}
