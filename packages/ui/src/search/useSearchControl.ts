import { useRef, useState } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useSearchSubmission } from "./useSearchSubmission";

export interface SearchField {
  value: string;
  label: string;
  placeholder?: string;
}

export interface SearchResult {
  modelField?: string;
  modelValue: string | null;
  model?: Record<string, unknown>;
  recentSearches: string[];
}

export interface SearchControlOptions {
  value?: string | null;
  defaultValue?: string;
  field?: string;
  defaultField?: string;
  fields?: readonly SearchField[];
  model?: Record<string, unknown>;
  recentSearches?: readonly string[];
  maxSearchHistoryCount?: number;
  disabled?: boolean;
  onChange?: (value: string | null, event?: Event) => void;
  onFieldChange?: (field: string) => void;
  onModelChange?: (model: Record<string, unknown>) => void;
  onCommit?: (value: string | null, event: Event) => void;
  onSearch?: (result: SearchResult, event: Event) => void;
  onCancel?: (event: Event) => void;
}

const noFields: readonly SearchField[] = [];

export function useSearchControl(options: SearchControlOptions) {
  const { fields = noFields, model, disabled } = options;
  const [localValue, setLocalValue] = useState<string | null>(options.defaultValue ?? "");
  const [localField, setLocalField] = useState<string | undefined>(options.defaultField ?? fields[0]?.value);
  const [previousFields, setPreviousFields] = useState(() => fields.map(item => item.value));
  const names = fields.map(item => item.value);
  if (names.length !== previousFields.length || names.some((name, index) => name !== previousFields[index])) {
    setPreviousFields(names);
    if (options.field === undefined && !names.includes(localField ?? "")) {
      setLocalField(names.includes(options.defaultField ?? "") ? options.defaultField : names[0]);
    }
  }
  const latestField = useRef(localField);
  useLayoutEffect(() => { latestField.current = localField; }, [localField]);
  const field = options.field ?? localField;
  const value = options.value !== undefined ? options.value :
    model && field !== undefined ? String(model[field] ?? "") : localValue;

  function propose(next: string | null, nextField = options.field ?? latestField.current, event?: Event) {
    setLocalValue(next);
    options.onChange?.(next, event);
    if (model && fields.length) {
      const proposal = { ...model };
      for (const item of fields) proposal[item.value] = undefined;
      if (nextField !== undefined) proposal[nextField] = next;
      options.onModelChange?.(proposal);
    }
  }

  const { submit, cancelPending } = useSearchSubmission(disabled ? undefined : event => {
    const limit = options.maxSearchHistoryCount ?? 5;
    const count = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 0;
    const keywords = [value ?? "", ...(options.recentSearches ?? [])].map(item => item.trim()).filter(Boolean);
    options.onSearch?.({ modelField: field, modelValue: value, model, recentSearches: [...new Set(keywords)].slice(0, count) }, event);
  });
  function selectHistory(keyword: string, event: Event) {
    if (disabled) return;
    propose(keyword, undefined, event);
    options.onCommit?.(keyword, event);
    submit(event);
  }
  function selectField(next: string, event: Event) {
    if (disabled) return;
    latestField.current = next;
    setLocalField(next);
    options.onFieldChange?.(next);
    propose("", next, event);
    options.onCommit?.("", event);
  }
  function cancel(event: Event) {
    if (disabled) return;
    cancelPending();
    propose("", undefined, event);
    options.onCancel?.(event);
    options.onCommit?.("", event);
  }
  return { value, field, fieldPlaceholder: fields.find(item => item.value === field)?.placeholder,
    propose, submit, selectHistory, selectField, cancel };
}
