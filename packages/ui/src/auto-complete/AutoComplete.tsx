"use client";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { notifyService } from "../_utils/notify-service";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { autoCompleteProps } from "./props";
import { forwardRef, useCallback, useContext, useId, useImperativeHandle, useMemo, useRef, useState, type ReactNode } from "react";
import type { OptionsLoader } from "../utils/use-option-source";
import { FieldEditor, type FieldEditorHandle, type EditorOptions } from "../_components/FieldEditor";
import { FormFieldContext, useFormField, mergeDescription, useFieldEmptyValues } from "../form/context";
import { TextEditorContext } from "../_components/text-editor-events";
import { Input, type InputProps } from "../input";
import { InputInteractionContext, useInputGroup } from "../input/context";
import { SelectMenu, type SelectMenuProps } from "../select/SelectMenu";
import { optionKey, type OptionInfo, type OptionSearchField } from "../select/options";
import { useSelectNavigation } from "../select/useSelectNavigation";
import { useSelectInputKeyDown } from "../select/use-select-input-key-down";
import { useSelectSource } from "../select/useSelectSource";
import { Trigger, type TriggerProps } from "../trigger";
import { getAutoCompleteOptions, getAutoCompleteSelection, type AutoCompleteEntry, type AutoCompleteFieldNames,
  type AutoCompleteFilterOption, type AutoCompleteOptionInfo } from "./options";

export interface AutoCompleteInstance {
  focus(): void;
  blur(): void;
  refresh(): Promise<void>;
}
export interface AutoCompleteProps extends Omit<InputProps, "renderRead" | "type" | "onSelect" | "onInput" | "onChange" | "onCommit" |
  "editMode" | "open" | "defaultOpen" | "onOpenChange" | "beforeCommit">, EditorOptions<string | null> {
  needConfirm?: boolean;
  renderRead?: (scope: {value: string | null; text: string}) => ReactNode;
  options?: readonly AutoCompleteEntry[] | OptionsLoader<AutoCompleteEntry>;
  fieldNames?: AutoCompleteFieldNames;
  filterOption?: AutoCompleteFilterOption;
  caseSensitive?: boolean;
  searchFields?: readonly OptionSearchField[];
  searchDelay?: number;
  shouldOpen?: (text: string) => boolean;
  triggerProps?: TriggerProps;
  virtualListProps?: SelectMenuProps["virtualListProps"];
  renderOption?: (option: AutoCompleteOptionInfo) => ReactNode;
  renderEmpty?: () => ReactNode;
  footer?: ReactNode;
  onDropdownScroll?: (event: Event) => void;
  onDropdownReachBottom?: (event: Event) => void;
  onLoadError?: (error: unknown) => void;
  onInput?: (value: string, event: Event) => void;
  onChange?: (value: string | null, event: Event) => void;
  onCommit?: (value: string | null, event: Event) => void;
  onSelect?: (value: string, option: AutoCompleteOptionInfo, event: Event) => void;
  onSearch?: (query: string, event: Event) => void;
}
const nonempty = (text: string) => text.length > 0;

interface ControlProps extends AutoCompleteProps {
  source: ReturnType<typeof useSelectSource>;
  fieldRef?: (element: HTMLDivElement | null) => void;
  value: string | null;
  inEditor?: boolean;
  canInteract?: (allowComposition?: boolean) => boolean;
  restoreOnReset?: () => string | null;
}
const AutoCompleteControl = forwardRef<AutoCompleteInstance, ControlProps>(function AutoCompleteControl({
  source, fieldRef, inEditor, canInteract, restoreOnReset, needConfirm: _needConfirm, openTriggerTarget: _target, beforeCommit: _guard,
  fieldNames, filterOption, caseSensitive, searchFields, shouldOpen = nonempty,
  triggerProps, virtualListProps, renderOption, renderEmpty, footer, onDropdownScroll, onDropdownReachBottom, onInput, onChange, onCommit,
  onSelect, onSearch, renderRead, value, onClear, onFocus, onBlur, onKeyDown, onCompositionStart, onCompositionEnd, popupContainer, className, style,
  ...inputProps
}, ref) {
  const input = useRef<HTMLInputElement>(null);
  const [anchor, setAnchor] = useState<HTMLDivElement | null>(null);
  const bindAnchor = useCallback((element: HTMLDivElement | null) => {
    setAnchor(element);
    fieldRef?.(element);
  }, [fieldRef]);
  const disabledByFieldset = useFieldsetDisabled(anchor);
  const editorQueryInitialized = useRef(false);
  const { remote, syncQuery } = source;
  useLayoutEffect(() => {
    if (!inEditor || !remote || editorQueryInitialized.current) return;
    editorQueryInitialized.current = true;
    syncQuery("");
  }, [inEditor, remote, syncQuery]);
  const composing = useRef(false);
  const clearEvent = useRef<Event | undefined>(undefined);
  const inputRevision = useRef(0);
  const pendingSelection = useRef<{changed: boolean} | undefined>(undefined);
  useLayoutEffect(() => { pendingSelection.current = undefined; });
  const text = value ?? "";
  const [requested, setRequested] = useState(false);
  const requestedAtEvent = useRef(false);
  function requestSuggestions(next: boolean) {
    requestedAtEvent.current = next;
    setRequested(next);
  }
  useLayoutEffect(() => {
    if (!disabledByFieldset) return;
    inputRevision.current += 1;
    requestedAtEvent.current = false;
    setRequested(false);
  }, [disabledByFieldset]);
  function disabledAtEvent() {
    return fieldsetDisablesControl(input.current);
  }
  function canProcessInput() {
    return !disabledAtEvent() && canInteract?.(true) !== false;
  }
  const textEditor = canInteract ? {input, canEdit: () => canInteract(true)} : undefined;
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
  const id = useId();
  const field = useContext(FormFieldContext);
  const { disabled, readOnly } = useInputGroup(inputProps);
  const readPretty = inputProps.readPretty ?? field.readPretty;
  const catalog = useMemo(() => getAutoCompleteOptions((source.options ?? []) as readonly AutoCompleteEntry[], text,
    { fieldNames, filterOption, searchFields, caseSensitive, remote:source.remote }),
    [source.options, text, fieldNames, filterOption, searchFields, caseSensitive, source.remote]);
  const busy = !!inputProps.loading || source.loading;
  const eligible = !disabledByFieldset && !disabled && !readOnly && !readPretty && (busy || catalog.entries.length > 0) && shouldOpen(text);
  const open = (inEditor || requested) && eligible;
  useImperativeHandle(ref, () => ({focus:() => input.current?.focus(), blur:() => input.current?.blur(), refresh:async () => { if (!disabledAtEvent()) await source.refresh(); }}));
  function publish(next: string | null, event: Event) {
    if (next !== text) onChange?.(next,event);
  }
  function choose(item: OptionInfo, event: Event) {
    if (item.disabled || !open || busy || pendingSelection.current || disabledAtEvent() || canInteract?.() === false || (!inEditor && !requestedAtEvent.current)) return;
    const choice = getAutoCompleteSelection(item,inputProps);
    const changed = choice.value !== text;
    if (!inEditor) pendingSelection.current = {changed};
    requestSuggestions(false);
    publish(choice.value,event);
    onSelect?.(choice.value,choice.option,event);
    if (changed) {
      onCommit?.(choice.value,event);
      field.notify?.("change");
    }
  }
  const selectedKey = text ? optionKey(text) : undefined;
  const nav = useSelectNavigation({entries:catalog.entries, open, selectedKey, virtual:!!virtualListProps,
    loading:busy, disabled:disabled || readOnly || disabledByFieldset, enterToOpen:false, reopenOnArrow:eligible,
    listId:id, viewport, onOpenChange:requestSuggestions, onChoose:choose});
  const handleInputKeyDown = useSelectInputKeyDown(open, nav.readActiveKey, onKeyDown, e => {
    if (e.defaultPrevented || pendingSelection.current || disabledAtEvent() || canInteract?.() === false) return;
    if (e.key === "Tab") {
      requestSuggestions(false);
      return;
    }
    if (!inEditor && open && !requestedAtEvent.current) return;
    if (!inEditor || e.key !== "Escape") nav.keyDown(e);
  }, composing);
  const menu = <div role={busy ? "listbox" : undefined} id={busy ? id : undefined} aria-busy={busy || undefined} className="mp-select-dropdown mp-auto-complete__dropdown" onMouseDown={e => { if (eventOriginatesWithin(e)) e.preventDefault(); }}>
    <SelectMenu id={id} entries={open ? catalog.entries : []} ariaSelectActive={!inEditor} selected={new Set(selectedKey ? [selectedKey] : [])}
      activeKey={nav.activeKey} onActive={nav.setActive} onChoose={choose} busy={busy} scrollActive={nav.scrollActive}
      onInteract={nav.cancelInitialScroll} viewportRef={setViewport} presentation={{virtualListProps, footer, renderEmpty, onDropdownScroll, onDropdownReachBottom}}
      renderOptionInfo={renderOption && (item => renderOption(getAutoCompleteSelection(item,{}).option))}/>
  </div>;
  const inputField = (
      <InputInteractionContext.Provider value={{
        resolveNativeResetValue: node => {
          if (inEditor || node !== input.current || !restoreOnReset) return;
          composing.current = false;
          pendingSelection.current = undefined;
          requestSuggestions(false);
          const next = restoreOnReset();
          if (source.remote) source.resetQuery(next ?? "");
          return next;
        },
        shouldCommitOnBlur: () => !pendingSelection.current?.changed,
        shouldCommitOnEnter: () => !pendingSelection.current?.changed,
        onProcessedInput:(node, next, event) => {
          if (node === input.current) onInput?.(next,event);
        },
      }}>
        <TextEditorContext.Provider value={textEditor}>
          <Input {...inputProps} variant={inEditor ? "outline" : inputProps.variant} hint={inEditor ? false : inputProps.hint}
            editMode="direct" ref={input} loading={busy} autoComplete="off" value={value} renderRead={renderRead && (raw => {
            const empty = inputProps.emptyValues ?? field.emptyValues ?? [null,""];
            return renderRead({value:raw,text:empty.includes(raw) ? inputProps.emptyText ?? field.emptyText ?? "-" : raw ?? ""});
          })} role="combobox" aria-autocomplete="list"
            aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? id : undefined}
            aria-activedescendant={open && !busy ? nav.activeId : undefined}
            onChange={(next,e) => {
              if (!canProcessInput()) return;
              const revision = ++inputRevision.current;
              publish(next,e.nativeEvent);
              if (e.nativeEvent === clearEvent.current || revision !== inputRevision.current || !canProcessInput()) return;
              const query = next ?? "";
              if (source.remote) source.schedule(query);
              if (revision !== inputRevision.current || !canProcessInput()) return;
              notifyService(e.currentTarget.ownerDocument, onSearch, query, e.nativeEvent);
              if (revision !== inputRevision.current || !canProcessInput()) return;
              requestSuggestions(true);
            }}
            onCommit={(next,e) => { if (!disabledAtEvent()) onCommit?.(next,e.nativeEvent); }}
            onFocus={e => { if (!clearEvent.current && !disabledAtEvent()) requestSuggestions(true); onFocus?.(e); }}
            onBlur={e => { composing.current = false; requestSuggestions(false); onBlur?.(e); }}
            onCompositionStart={e => { composing.current = true; onCompositionStart?.(e); }}
            onCompositionEnd={e => { composing.current = false; onCompositionEnd?.(e); }}
            onClear={e => { clearEvent.current = e.nativeEvent; queueMicrotask(() => { clearEvent.current = undefined; });
              requestSuggestions(false); onClear?.(e); }}
            onKeyDown={handleInputKeyDown}/>
        </TextEditorContext.Provider>
      </InputInteractionContext.Provider>
  );
  if (inEditor) {
    return (
      <div className="mp-selection-editor mp-selection-editor--auto-complete mp-selection-editor--mobile">
        <div ref={bindAnchor} className={["mp-auto-complete",className].filter(Boolean).join(" ")} style={style}>
          {inputField}
          {menu}
        </div>
      </div>
    );
  }
  const control = <div ref={bindAnchor} className={["mp-auto-complete",className].filter(Boolean).join(" ")} style={style}>
      {inputField}
  </div>;
  return <Trigger popupOffset={4} updateAtScroll autoFitPosition={false} autoFitTransformOrigin
    trigger="focus" closeOnClickReference={false} preventFocus {...triggerProps}
    disabled={disabled || readOnly || disabledByFieldset} open={open} defaultOpen={undefined}
    onOpenChange={next => {
      if (next && disabledAtEvent()) return;
      requestSuggestions(next && !clearEvent.current);
      triggerProps?.onOpenChange?.(next);
    }}
    renderReference={undefined} content={menu}
    placement={triggerProps?.placement ?? "bottom-start"} popupContainer={popupContainer ?? triggerProps?.popupContainer}
    escToClose={false} autoFitPopupWidth={triggerProps?.autoFitPopupWidth ?? true}>
    {control}
  </Trigger>;
});

interface DeferredProps extends ControlProps { id: string }
const DeferredAutoComplete = forwardRef<AutoCompleteInstance, DeferredProps>(function DeferredAutoComplete(props,ref) {
  const field = useContext(FormFieldContext);
  const value = props.value;
  const editor = useRef<FieldEditorHandle>(null);
  useImperativeHandle(ref,() => ({
    focus() { editor.current?.focus(); },
    blur() { editor.current?.blur(); }, refresh:props.source.refresh,
  }));
  function publish(next: string | null, event: Event) {
    props.onChange?.(next,event);
    props.onCommit?.(next,event);
    field.notify?.("change");
  }
  return <div ref={props.fieldRef} className={["mp-auto-complete", `mp-auto-complete--${props.editMode ?? "popup"}`, "mp-field-presentation-host", props.className].filter(Boolean).join(" ")} style={props.style}>
    <FieldEditor intent="input" editorRef={editor} id={props.id} text={value} value={value} blocked={!!(props.disabled || props.readOnly)}
      options={props} valid={() => !props.loading && !props.source.loading} confirmOnlyWhenChanged={!props.needConfirm}
      publish={(next,e) => publish(next,e.nativeEvent)} publishCandidate={publish}
      renderField={(draft,update,pending,_confirm,_error,select,_actions,_readDraft,canInteract) =>
        <FormFieldContext.Provider value={{...field, notify:undefined, register:undefined, status:undefined, feedbackStatus:undefined}}>
          <AutoCompleteControl {...props} fieldRef={undefined} inEditor canInteract={canInteract} className={undefined} style={undefined}
            disabled={pending || props.disabled} value={draft} onCommit={undefined} onChange={update}
            onSelect={(next,option,event) => {
              props.onSelect?.(next,option,event);
              if (!props.needConfirm) select(next,event);
            }}/>
        </FormFieldContext.Provider>}/>
  </div>;
});

const AutoCompleteComponent = forwardRef<AutoCompleteInstance, AutoCompleteProps>(function AutoComplete(props,ref) {
  const control = useRef<AutoCompleteInstance>(null);
  const [handle] = useState<AutoCompleteInstance>(() => ({
    focus: () => control.current?.focus(),
    blur: () => control.current?.blur(),
    refresh: () => control.current?.refresh() ?? Promise.resolve(),
  }));
  useImperativeHandle(ref, () => handle, [handle]);
  const {settings,controlId} = useFormField(props.id);
  useFieldEmptyValues(settings, props.emptyValues);
  const {disabled,readOnly} = useInputGroup(props);
  const readPretty = props.readPretty ?? settings.readPretty;
  const editMode = props.editMode ?? settings.editMode ?? "popup";
  const { options, searchDelay = 250, onLoadError, onValueChange, ...rest } = props;
  const [field, setField] = useState<HTMLDivElement | null>(null);
  const disabledByFieldset = useFieldsetDisabled(field);
  const source = useSelectSource({options, reference: field, disabled: disabled || disabledByFieldset || !field,
    readOnly, readPretty, open:true, searchDelay, retryQueuedQuery:true, onLoadError});
  const { resetQuery } = source;
  useLayoutEffect(() => {
    if (disabledByFieldset) resetQuery("");
  }, [disabledByFieldset, resetQuery]);
  const [initial] = useState(() => props.defaultValue === undefined ? "" : props.defaultValue);
  const [local,setLocal] = useState<string | null>(initial);
  const merged = {...rest, value:props.value === undefined ? local : props.value,
    onChange:(next:string|null,event:Event) => {
      if (props.value === undefined) setLocal(next);
      onValueChange?.(next);
      props.onChange?.(next,event);
    }, editMode, source, fieldRef:setField, disabled, readOnly, readPretty, id:controlId,
    "aria-label":props.ariaLabel ?? props["aria-label"],
    "aria-labelledby":props["aria-labelledby"] ?? settings.labelId,
    "aria-describedby":mergeDescription(props["aria-describedby"],settings.descriptionId)};
  return <FormFieldContext.Provider value={{...settings, register:undefined, registerEmptyValues:undefined}}>
    {editMode !== "direct" && !readPretty ? <DeferredAutoComplete {...merged} ref={control}/> : <AutoCompleteControl {...merged} ref={control}
      restoreOnReset={() => {
        if (props.value !== undefined) return props.value;
        setLocal(initial);
        return initial;
      }}/>}
  </FormFieldContext.Provider>;
});

export const AutoComplete = withPropsDefaults<AutoCompleteProps, AutoCompleteInstance>(
  AutoCompleteComponent, autoCompleteProps,
);
