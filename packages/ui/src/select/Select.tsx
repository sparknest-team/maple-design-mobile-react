"use client";
import { isDevelopment } from "../_utils/development";
import { useControlledWarning } from "../_utils/use-controlled-warning";
import { fieldDefaults } from "../locale/defaults/field";
import { useI18n } from "../locale/runtime";
import { selectProps } from "./props";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useCallback, useContext, useEffect, useId, useImperativeHandle, useMemo, useRef, useState, type ReactNode } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { SelectedOptions } from "../_components/SelectedOptions";
import { FieldClearButton } from "../_components/FieldClearButton";
import { FieldDecorator } from "../field-decorator";
import { FieldEditor, type EditorEvent, type EditorOptions, type FieldEditorHandle } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { cloneEditorValue, sameEditorSnapshot } from "../_components/clone-editor-value";
import { FormFieldContext, mergeDescription, useFieldEmptyValues, useFormErrorDescription, useFormField } from "../form/context";
import { InputPendingFeedback } from "../input/InputEditor";
import { DirectSelect, type DirectSelectProps, type SelectInstance } from "./DirectSelect";
import { useOptionCatalog, Option, Optgroup } from "./declarative";
import { SelectMenu } from "./SelectMenu";
import { SelectOwnerContext, useSelectionOptions, type CommittedOptionCache } from "./useSelectionOptions";
import { chooseOption, clearSelection, invalidMultipleEmpty, removeSelection } from "./selection";
import { filterOptions, optionKey, type OptionCatalog, type OptionInfo, type SelectValue } from "./options";
import { useSelectNavigation } from "./useSelectNavigation";
import { useSelectInputKeyDown } from "./use-select-input-key-down";
import { useSelectSource } from "./useSelectSource";
import { useSearchComposition } from "../_utils/use-search-composition";
import { useFieldsetDisabled } from "../_utils/use-fieldset-disabled";

export interface SelectProps extends DirectSelectProps, EditorOptions<SelectValue> {
  readPretty?: boolean;
  emptyText?: string;
  renderRead?: (scope: {value: SelectValue; text:string}) => ReactNode;
  needConfirm?: boolean;
}

function PopupChoices({open, props, catalog:base, remembered, source, query, retainInputValue, updateQuery, draft, readDraft, canInteract, update, pending, confirm, error, auxiliaryActions, onDraftClear}: {
  open: boolean; props:SelectProps; catalog:OptionCatalog; remembered:ReadonlyMap<string,OptionInfo>; source:ReturnType<typeof useSelectSource>;
  query:string; retainInputValue:boolean; updateQuery(value:string):void;
  draft:SelectValue; readDraft:()=>SelectValue; update(value:SelectValue, event:Event, options:ReadonlyMap<string,OptionInfo>):void; pending:boolean; error:string; confirm(event:EditorEvent):void;
  auxiliaryActions: HTMLDivElement | null;
  onDraftClear(event:Event):void;
  canInteract(): boolean;
}) {
  const { t } = useI18n(fieldDefaults);
  const searchable = Boolean((props.filterable ?? props.multiple) || props.creatable);
  const { describe } = useFormErrorDescription();
  const busy = !!props.loading || source.loading;
  const {catalog,keys,values} = useSelectionOptions(base,draft,query,props,remembered);
  const currentCatalog = useRef(catalog);
  useLayoutEffect(() => { currentCatalog.current = catalog; }, [catalog]);
  const entries = useMemo(() => filterOptions(catalog.entries, query, props.filterOption ?? !source.remote,
    props.searchFields, props.caseSensitive), [catalog,query,props.filterOption,source.remote,props.searchFields,props.caseSensitive]);
  const listId = "select-listbox-" + useId();
  const [viewport,setViewport] = useState<HTMLDivElement | null>(null);
  function publish(next: SelectValue, event: Event) {
    update(next, event, catalog.byKey);
  }
  function clearDetails(event: React.MouseEvent<HTMLButtonElement>) {
    const button = event.currentTarget;
    if (!canInteract() || button.matches(":disabled")) return;
    const draft = readDraft();
    const previous = cloneEditorValue(draft);
    const next = clearSelection(draft, catalog, true, props.emptyValue, props.emptyValues, () => currentCatalog.current);
    const stillOwnsClear = () => button.isConnected && !button.matches(":disabled") && canInteract() &&
      sameEditorSnapshot(previous, readDraft());
    if (!stillOwnsClear()) return;
    onDraftClear(event.nativeEvent);
    if (stillOwnsClear()) publish(next, event.nativeEvent);
  }
  function choose(option:OptionInfo,event:Event) {
    if (!open || pending || busy || option.disabled) return;
    const result = chooseOption(readDraft(),option,catalog,!!props.multiple,props.limit,props.emptyValues);
    if (result.kind === "change") publish(result.value,event);
    else if (result.kind === "limit") props.onExceedLimit?.(option.value,event);
    else if (!props.multiple && !(props.needConfirm ?? false)) publish(readDraft(),event);
    if (props.multiple && !retainInputValue && query) updateQuery("");
    if (!props.multiple && retainInputValue && option.label !== query) updateQuery(option.label);
  }
  const nav = useSelectNavigation({entries,virtual:!!props.virtualListProps,open,selectedKey:keys.at(-1),defaultActiveFirstOption:props.defaultActiveFirstOption,
    loading:busy,disabled:pending,listId,viewport,onOpenChange:() => {},onChoose:choose});
  const searchInput = useRef<HTMLInputElement>(null);
  function changeSearch(next: string) {
    if (next === query || !canInteract()) return;
    updateQuery(next);
    source.schedule(next);
  }
  const search = useSearchComposition(query, !open || pending || !searchable, changeSearch);
  const searchLabel = t("fieldPresentation.search");
  const keyboard = (event:React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape") nav.keyDown(event);
  };
  const onSearchKeyDown = useSelectInputKeyDown(open, nav.readActiveKey, props.onKeyDown, keyboard);
  return <div className="mp-selection-editor mp-selection-editor--select mp-selection-editor--mobile">
    <div className={props.multiple ? "mp-select-dropdown mp-selected-options__options" : "mp-select-dropdown"} aria-busy={busy || undefined}>
    {searchable && <FieldDecorator className="mp-input mp-selection-editor__search" variant="outline"
      value={search.inputProps.value} disabled={pending} placeholder={searchLabel}
      suffix={query && !pending && <FieldClearButton label={t("fieldPresentation.clearSearch", t("common.clear"))} onClear={() => {
        if (search.composing.current || !canInteract()) return;
        changeSearch("");
        searchInput.current?.focus();
      }} />}>
      <input ref={searchInput} className="mp-input__inner" role="combobox" aria-expanded="true"
      placeholder={searchLabel} aria-label={props["aria-label"] ?? props.placeholder ?? searchLabel}
      aria-labelledby={props["aria-labelledby"]} aria-describedby={describe(props["aria-describedby"])}
      aria-controls={busy ? undefined : listId} disabled={pending}
      aria-activedescendant={!busy ? nav.activeId : undefined} {...search.inputProps}
      onKeyDown={event => {
        if (search.composing.current || event.nativeEvent.isComposing || event.keyCode === 229) {
          if (event.key === "Escape") event.stopPropagation();
          return;
        }
        onSearchKeyDown(event);
      }}/></FieldDecorator>}
    <SelectMenu active={open} scrollActive={nav.scrollActive} presentation={props} busy={busy} viewportRef={setViewport} onInteract={nav.cancelInitialScroll}
      tabIndex={searchable ? undefined : 0} onKeyDown={keyboard} id={listId} entries={entries} multiple={props.multiple}
      selected={new Set(keys)} activeKey={nav.activeKey} onActive={nav.setActive} onChoose={choose} renderOption={props.renderOption}/>
    </div>
    {props.multiple && <SelectedOptions footer={auxiliaryActions} popupClassName="mp-select-details" popupContainer={props.popupContainer}
      items={keys.map((key, index) => {
        const option = catalog.byKey.get(key);
        const value = values[index];
        const label = option?.label ?? String(typeof value === "object" ? value[catalog.valueField] : value);
        return { id: key + "/" + index, key, label, option, closable: !option?.disabled };
      })}
      limit={props.limit} pending={pending} busy={busy} error={error}
      renderLabel={({ option }) => option ? props.renderLabel?.(option.raw) ?? props.formatLabel?.(option.raw) : undefined}
      onRemove={({ key, option }, event) => {
        publish(removeSelection(readDraft(), key, catalog, props.emptyValues), event.nativeEvent);
        props.onRemove?.(option?.value);
      }}
      onClear={props.clearable ? clearDetails : undefined}
      onConfirm={confirm}/>}
  </div>;
}

const PopupSelect = forwardRef<SelectInstance, SelectProps & {controlId:string; committedOptions:CommittedOptionCache; referenceText?:string}>(function PopupSelect(props, ref) {
  const { t } = useI18n(fieldDefaults);
  const { value, inputValue, onInputValueChange } = props;
  const [localOpen,setLocalOpen] = useState(!!props.defaultOpen);
  const open = props.open ?? localOpen;
  const [reference, setReference] = useState<HTMLElement | null>(null);
  const disabledByFieldset = useFieldsetDisabled(reference);
  const editorOpen = open && !disabledByFieldset && !props.disabled && !props.readOnly && !props.readPretty;
  const wasOpen = useRef(editorOpen);
  const [input, setInput] = useState(props.defaultInputValue ?? "");
  const query = inputValue ?? input;
  const retainInputValue = typeof props.filterable === "object" && !!props.filterable.retainInputValue;
  const updateQuery = useCallback((next: string) => {
    if (inputValue === undefined) setInput(next);
    onInputValueChange?.(next);
  }, [inputValue, onInputValueChange]);
  useLayoutEffect(() => {
    const closed = wasOpen.current && !editorOpen;
    wasOpen.current = editorOpen;
    if (closed && query && !retainInputValue) updateQuery("");
  }, [editorOpen, query, retainInputValue, updateQuery]);
  const source = useSelectSource({...props, reference, disabledByFieldset,
    open: editorOpen, disabled: props.disabled || disabledByFieldset || !reference});
  const catalog = useOptionCatalog(props.children, source.options, props.fieldNames);
  const draftOptions = useRef<ReadonlyMap<string,OptionInfo> | undefined>(undefined);
  const [submittedOptions,setSubmittedOptions] = useState<ReadonlyMap<string,OptionInfo>>();
  const {catalog:display,text,remembered} = useSelectionOptions(catalog,value,"",props,submittedOptions,props.committedOptions);
  const currentDisplay = useRef(display);
  useLayoutEffect(() => { currentDisplay.current = display; }, [display]);
  const editor = useRef<FieldEditorHandle>(null);
  useImperativeHandle(ref,() => ({focus:()=>{if (open) editor.current?.focus();else editor.current?.focusReference?.();},blur:()=>editor.current?.blur(),refresh:source.refresh}));
  if (props.readPretty) {
    const readText = text || (props.emptyText ?? "-");
    return <div className={["mp-select", "mp-select--read-pretty", "mp-field-presentation-host", props.className].filter(Boolean).join(" ")} style={props.style}>
      <div role="group" id={props.controlId} className={fieldReadClass(props.size)}
        aria-label={props["aria-label"]} aria-labelledby={props["aria-labelledby"]}
        aria-describedby={props["aria-describedby"]} aria-busy={Boolean(props.loading || source.loading) || undefined}>{props.renderRead ? props.renderRead({value,text:readText}) : readText}</div>
    </div>;
  }
  function publish(next:SelectValue,event:Event) {
    if (draftOptions.current) setSubmittedOptions(draftOptions.current);
    props.onChange?.(next,event);
  }
  function notifyDraftClear(event:Event) {
    updateQuery("");
    props.onClear?.(event);
  }
  return <div className={["mp-select", `mp-select--${props.editMode ?? "popup"}`, "mp-field-presentation-host", props.className].filter(Boolean).join(" ")} style={props.style}><FieldEditor<SelectValue> panelTitle={t("pickerTitle")} editorRef={editor} referenceRef={setReference} id={props.controlId} value={value} text={props.referenceText ?? text}
    options={{...props,open,onOpenChange:next => {if (next) draftOptions.current = undefined; setLocalOpen(next); props.onOpenChange?.(next);}}}
    blocked={!!(props.disabled || props.readOnly)} copyValue={cloneEditorValue} valid={() => !source.loading && !props.loading}
    referenceLoading={Boolean(props.loading || source.loading)} referenceFeedback={<InputPendingFeedback />}
    publish={(next,event) => publish(next,event.nativeEvent)}
    publishSelection={(props.needConfirm ?? props.multiple) ? undefined : (next, event) => publish(next, event ?? new Event("change"))}
    showAuxiliaryActions={props.multiple}
    clearDisabled={Boolean(props.loading || source.loading)}
    allowInvalidImmediateClear={!props.multiple}
    clear={props.clearable ? draft => clearSelection(draft, display, !!props.multiple, props.emptyValue, props.emptyValues, () => currentDisplay.current) : undefined}
    onStageClear={event => notifyDraftClear(event.nativeEvent)}
    renderField={(draft,update,pending,confirm,error,_select,auxiliaryActions,readDraft,canInteract) => <PopupChoices open={editorOpen} error={error} confirm={confirm} props={props} catalog={catalog} remembered={remembered} source={source} draft={draft} readDraft={readDraft} canInteract={canInteract} auxiliaryActions={auxiliaryActions}
      query={query} retainInputValue={retainInputValue} updateQuery={updateQuery} onDraftClear={notifyDraftClear}
      pending={pending} update={(next,event,records) => {
        const selected = next == null ? [] : Array.isArray(next) ? next : [next];
        const retained = new Map<string,OptionInfo>();
        for (const item of selected) {
          const key = optionKey(item,catalog.valueField);
          const info = records.get(key);
          if (info) retained.set(key,info);
        }
        draftOptions.current = retained;
        update(next, event);
      }}/>}
  /></div>;
});

const SelectField = forwardRef<SelectInstance,SelectProps>((props,ref) => {
  const owner = useContext(SelectOwnerContext);
  const active = useRef<SelectInstance>(null);
  useImperativeHandle(ref, () => ({
    focus: () => active.current?.focus(),
    blur: () => active.current?.blur(),
    refresh: async () => active.current?.refresh(),
  }), []);
  const { settings, controlId } = useFormField(props.id);
  useFieldEmptyValues(settings, props.emptyValues);
  const { maxTagCount, searchDelay, limit, multiple, emptyValue } = props;
  const emptyValues = props.emptyValues ?? settings.emptyValues;
  useEffect(() => {
    if (!isDevelopment) return;
    const values = { maxTagCount, searchDelay, limit };
    for (const name of ["maxTagCount", "searchDelay", "limit"] as const) {
      const value = values[name];
      if (value !== undefined && !selectProps[name].validator(value)) {
        console.warn(`[Select] Invalid ${name}: ${value}`);
      }
    }
    if (multiple && typeof emptyValue !== "function" && invalidMultipleEmpty(emptyValue, emptyValues)) {
      console.warn("[Select] multiple emptyValue must be an array or a recognized empty value; invalid scalars fall back to [].");
    }
  }, [maxTagCount, searchDelay, limit, multiple, emptyValue, emptyValues]);
  const [localValue, setLocalValue] = useState<SelectValue>(() =>
    props.defaultValue !== undefined ? props.defaultValue : props.multiple ? [] : "");
  const [records, store] = useState<ReadonlyMap<string,OptionInfo>>(() => new Map());
  const committedOptions = {records, store};
  const controlled = props.value !== undefined;
  const value = controlled ? props.value : localValue;
  const resolvedDisabled = props.disabled ?? settings.disabled;
  const resolvedReadOnly = props.readOnly ?? settings.readOnly;
  const resolvedReadPretty = props.readPretty ?? settings.readPretty;
  useControlledWarning({
    component: "Select",
    controlled,
    hasOnChange: Boolean(props.onChange),
    interactive: !resolvedDisabled && !resolvedReadOnly && !resolvedReadPretty,
  });
  const direct = !resolvedReadPretty && (props.editMode ?? settings.editMode) === "direct";
  const merged = {...props,value, id:controlId, size:props.size ?? settings.size, status:direct ? props.status ?? settings.status : props.status, clearable:props.clearable ?? true, disabled:resolvedDisabled, readOnly:resolvedReadOnly,
    readPretty:resolvedReadPretty, emptyValues, emptyText:props.emptyText ?? settings.emptyText,
    "aria-labelledby":props["aria-labelledby"] ?? settings.labelId, "aria-describedby":mergeDescription(props["aria-describedby"],settings.descriptionId),
    onChange:(nextValue:SelectValue,event:Event) => {
      if (!controlled) setLocalValue(nextValue);
      props.onChange?.(nextValue,event);
      settings.notify?.("change");
    }};
  return <SelectOwnerContext.Provider value={undefined}><FormFieldContext.Provider value={{...settings, registerEmptyValues:undefined}}>
    {direct
      ? <DirectSelect {...merged} selectionIsLocal={!controlled} readSelection={owner?.readSelection} committedOptions={committedOptions} ref={active}/>
      : <PopupSelect {...merged} referenceText={owner?.referenceText} committedOptions={committedOptions} ref={active} controlId={controlId}/>}
  </FormFieldContext.Provider></SelectOwnerContext.Provider>;
});

export const Select = Object.assign(withPropsDefaults<SelectProps,SelectInstance>(SelectField,selectProps),{Option,OptGroup:Optgroup});
