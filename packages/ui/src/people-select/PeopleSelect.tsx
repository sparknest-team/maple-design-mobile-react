"use client";
import { forwardRef, useCallback, useContext, useImperativeHandle, useMemo, useRef, useState } from "react";
import { FormFieldContext, useFieldEmptyValues } from "../form/context";
import { useOptionSource } from "../utils/use-option-source";
import { Select, type SelectInstance, type SelectOptionData } from "../select";
import { useOptionCatalog } from "../select/declarative";
import { SelectOwnerContext } from "../select/useSelectionOptions";
import { SelectLoaderContext } from "../select/useSelectSource";
import { Person } from "./Person";
import type { PeopleSelectOption, PeopleSelectProps, PeopleSelectValue } from "./props";

import { withPropsDefaults } from "../_utils/with-props-defaults";
import { peopleSelectProps } from "./props";

const PeopleSelectControl = forwardRef<SelectInstance, PeopleSelectProps>(function PeopleSelect({
  value: controlled, defaultValue, options, children, multiple, onValueChange, onChange, onLoadError,
  isLabel, label, defaultText = "-", fallbackOption = true, showAvatar = true, showPhone, showChat,
  call, chat, onActionError, renderActions, renderRead, renderOption, renderLabel, ...props
}, ref) {
  const form = useContext(FormFieldContext);
  useFieldEmptyValues(form, props.emptyValues, Boolean(isLabel));
  const reading = !!(isLabel || (props.readPretty ?? form.readPretty));
  const source = useOptionSource(options, reading, error => onLoadError?.(error, "options"), "");
  const select = useRef<SelectInstance>(null);
  const { search } = source;
  const interactiveSearch = useRef<symbol | null>(null);
  async function searchDirectory(query: string) {
    const request = Symbol();
    interactiveSearch.current = request;
    try {
      await search(query);
    } finally {
      if (interactiveSearch.current === request) interactiveSearch.current = null;
    }
  }
  function cancelActiveSearch() {
    interactiveSearch.current = null;
    source.cancelSearch();
  }
  function cancelInteractiveSearch() {
    if (interactiveSearch.current !== null) cancelActiveSearch();
  }
  const refreshDirectory = useCallback(() => {
    interactiveSearch.current = null;
    return search("");
  }, [search]);
  useImperativeHandle(ref, () => ({
    focus: () => select.current?.focus(),
    blur: () => select.current?.blur(),
    refresh: () => select.current?.refresh() ?? refreshDirectory(),
  }), [refreshDirectory]);
  const [local, setLocal] = useState<PeopleSelectValue>(() => defaultValue !== undefined ? defaultValue : peopleSelectProps.defaultValue.default({ multiple }));
  const localSelection = useRef(local);
  const value = controlled === undefined ? local : controlled;
  const ids = useMemo(() => Array.isArray(value) ? value : value == null ? [] : [value], [value]);
  const candidates = useMemo(() => source.options?.map(item => ({ ...item })) ?? [], [source.options]);
  const { byKey } = useOptionCatalog(children, candidates);
  const catalog = useMemo(() => {
    const people = new Map<string, PeopleSelectOption>();
    for (const { value, label, raw } of byKey.values()) {
      if (typeof value === "string") people.set(value, { ...raw, value, label });
    }
    return people;
  }, [byKey]);
  const [cache, setCache] = useState<ReadonlyMap<string, PeopleSelectOption>>(() => new Map());
  const retained = new Map<string, PeopleSelectOption>();
  for (const id of ids) {
    const person = catalog.get(id) ?? cache.get(id);
    if (person) retained.set(id, person);
  }
  if (cache.size !== retained.size || [...retained].some(([id, person]) => cache.get(id) !== person)) setCache(retained);
  const emptyValues = props.emptyValues ?? form.emptyValues ?? [undefined, null, ""];
  const empty = (Array.isArray(value) && !value.length) || emptyValues.includes(value);
  function findPerson(id: string): PeopleSelectOption | undefined {
    const current = catalog.get(id);
    if (current) return current;
    if (typeof fallbackOption === "function") return fallbackOption(id);
    if (fallbackOption === false) return;
    const cached = cache.get(id);
    if (!multiple && label) return { ...cached, value: id, label };
    return cached;
  }
  function resolve(id: string): PeopleSelectOption {
    return findPerson(id) ?? { value: id, label: (fallbackOption && id) || defaultText };
  }
  function optionPerson(data: SelectOptionData): PeopleSelectOption {
    const id = String(data.value ?? "");
    return catalog.get(id) ?? { ...data, value: id, label: data.label ?? id };
  }
  function renderPeople() {
    const people = ids.map(resolve);
    const first = people[0] ?? { value: "", label: label || defaultText };
    const text = empty ? (props.emptyText ?? form.emptyText ?? "-") : people.map(person => person.label).join(", ");
    if (renderRead) return renderRead({ value, text, person: first, ...(multiple && { people }) });
    if (empty) return text;
    return <span className="mp-people-select-people">{(multiple ? people : [first]).map(person => <Person key={person.value} person={person} showAvatar={showAvatar}
      disabled={props.disabled ?? form.disabled} {...{ showPhone, showChat, call, chat, onActionError, renderActions }} />)}</span>;
  }
  if (isLabel) return <>{renderPeople()}</>;
  const referenceText = !empty && fallbackOption === false && ids.some(id => !catalog.has(id))
    ? ids.map(id => resolve(id).label).join(", ") : undefined;
  return <SelectOwnerContext.Provider value={{ referenceText, readSelection: controlled === undefined ? () => localSelection.current : undefined }}><SelectLoaderContext.Provider value={typeof options === "function" ? {options:candidates, loader:options, search:searchDirectory, refresh:refreshDirectory, cancelActiveSearch, cancelInteractiveSearch} : undefined}><Select {...props} ref={select} multiple={multiple} options={candidates} value={value} showExtraOptions={false}
    filterable={props.filterable ?? true} filterOption={props.filterOption ?? !source.remote} clearable={props.clearable ?? false}
    loading={props.loading || source.loading}
    fallbackOption={fallbackOption === false ? false : id => ({ ...findPerson(String(id)) })}
    renderRead={renderPeople}
    renderLabel={data => { const person = optionPerson(data); return renderLabel ? renderLabel(person) : <Person person={person} showAvatar={showAvatar} />; }}
    renderOption={data => { const person = optionPerson(data); return renderOption ? renderOption(person) : <Person person={person} showAvatar={showAvatar} />; }}
    onChange={next => {
      const result = next === null ? null : multiple ? (Array.isArray(next) ? next.filter((id): id is string => typeof id === "string") : []) : typeof next === "string" ? next : "";
      if (controlled === undefined) {
        localSelection.current = result;
        setLocal(result);
      }
      onValueChange?.(result);
      onChange?.(result);
    }}>{children}</Select></SelectLoaderContext.Provider></SelectOwnerContext.Provider>;
});

export const PeopleSelect = withPropsDefaults<PeopleSelectProps, SelectInstance>(PeopleSelectControl, peopleSelectProps);
