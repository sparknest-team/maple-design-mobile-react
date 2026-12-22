"use client";
import { isDevelopment } from "../_utils/development";
import type { TriggerProps } from "../trigger";
import { inertAttribute } from "../_utils/inert";
import { notifyService } from "../_utils/notify-service";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref, type ReactNode } from "react";
import { useI18n } from "../locale-provider/LocaleProvider";
import { FieldEditor, type EditorEvent, type EditorOptions, type FieldEditorHandle } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { SelectedOptions } from "../_components/SelectedOptions";
import { cloneEditorValue, sameEditorSnapshot } from "../_components/clone-editor-value";
import { mergeDescription, useFieldEmptyValues, useFormField } from "../form/context";
import { matchesFieldSnapshot } from "../form/field-path";
import { InputPendingFeedback } from "../input/InputEditor";
import { useDecoratedInputGroup } from "../input/context";
import { CascaderEditor, type CascaderSearchProps } from "./CascaderEditor";
import { DirectCascader, type CascaderTagItem } from "./DirectCascader";
import { cascaderProps } from "./props";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import type { CascaderFieldAppearance, CascaderFieldEvents } from "./DirectCascader";
import { CascaderPanel, type CascaderPanelProps } from "./CascaderPanel";
import { useOptionSource, type CascaderOptionsLoader } from "./use-option-source";
import type { CascaderValue } from "./options";
import { cascaderChoices, useCascaderOptions, type CascaderModel, type CascaderPanelStateProps } from "./use-panel";

type FieldValue = CascaderModel | null | undefined;
export interface CascaderReadSlotProps {
  value: FieldValue;
  text: string;
}
export interface CascaderExpose {
  focus(): void;
  blur(): void;
  refresh(): Promise<void>;
}
export interface CascaderProps extends Omit<CascaderPanelStateProps, "value" | "defaultValue" | "onChange" | "onValueChange" | "options">, EditorOptions<FieldValue>, CascaderSearchProps, CascaderFieldAppearance, CascaderFieldEvents {
  triggerProps?: Partial<TriggerProps>;
  openTriggerTarget?: "field" | "icon";
  autoFitPopupWidth?: boolean;
  unmountOnClose?: boolean;
  options?: CascaderPanelStateProps["options"] | CascaderOptionsLoader;
  onLoadError?: (error: unknown) => void;
  loading?: boolean;
  ref?: Ref<CascaderExpose>;
  "aria-controls"?: string;
  "aria-activedescendant"?: string;
  "aria-haspopup"?: React.AriaAttributes["aria-haspopup"];
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  id?: string;
  value?: FieldValue;
  defaultValue?: FieldValue;
  onChange?: (value: FieldValue) => void;
  onValueChange?: (value: FieldValue) => void;
  disabled?: boolean;
  readOnly?: boolean;
  readPretty?: boolean;
  emptyText?: string;
  emptyValues?: readonly unknown[];
  renderRead?: (scope: CascaderReadSlotProps) => ReactNode;
  empty?: ReactNode;
  renderOption?: CascaderPanelProps["renderOption"];
  expandTrigger?: "click" | "hover";
  separator?: string;
  showTags?: boolean;
  maxTagCount?: number;
  tagNowrap?: boolean;
  fallbackOption?: boolean | ((value: CascaderValue | CascaderValue[]) => { value: unknown; label: string });
  clearable?: boolean;
  emptyValue?: FieldValue | (() => FieldValue);
  needConfirm?: boolean;
  onClear?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
const CascaderField = forwardRef<CascaderExpose,CascaderProps>((props,ref) => {
  const { settings, controlId } = useFormField(props.id);
  useFieldEmptyValues(settings, props.emptyValues);
  const { maxTagCount, searchDelay } = props;
  useEffect(() => {
    if (!isDevelopment) return;
    const values = { maxTagCount, searchDelay };
    for (const name of ["maxTagCount", "searchDelay"] as const) {
      const value = values[name];
      if (value !== undefined && !cascaderProps[name].validator(value)) {
        console.warn(`[Cascader] Invalid ${name}: ${value}`);
      }
    }
  }, [maxTagCount, searchDelay]);
  const group = useDecoratedInputGroup({ ...props, hint: props.hint ?? cascaderProps.hint.default });
  const [local, setLocal] = useState<FieldValue>(() => props.defaultValue !== undefined ? props.defaultValue : (props.multiple ? [] : props.pathMode ? undefined : ""));
  const controlled = Object.hasOwn(props, "value");
  const value = controlled ? props.value : local;
  const latestValue = useRef(value);
  useLayoutEffect(() => { latestValue.current = value; });
  const readValue = () => controlled ? value : latestValue.current;
  const [reference, setReference] = useState<HTMLElement | null>(null);
  const currentReference = useRef<HTMLElement | null>(null);
  const attachReference = useCallback((node: HTMLElement | null) => {
    currentReference.current = node;
    setReference(node);
  }, []);
  const disabledByFieldset = useFieldsetDisabled(reference);
  const blockedByFieldset = disabledByFieldset || !reference;
  const source = useOptionSource(props.options, blockedByFieldset || !!(group.disabled || (props.readPretty ?? settings.readPretty)), props.onLoadError);
  const { t } = useI18n();
  const editor = useRef<FieldEditorHandle>(null);
  const activateOption = useRef<((origin: HTMLElement) => boolean) | null>(null);
  const sourceRef = useRef(source);
  const searchRevision = useRef(0);
  useLayoutEffect(() => { sourceRef.current = source; }, [source]);
  useImperativeHandle(ref, () => ({
    focus: () => editor.current?.focus(),
    blur: () => editor.current?.blur(),
    refresh: async () => {
      if (!fieldsetDisablesControl(currentReference.current)) await sourceRef.current.refresh();
    },
  }), []);
  const [searchPending, setSearchPending] = useState(false);
  useLayoutEffect(() => {
    if (!disabledByFieldset) return;
    searchRevision.current += 1;
    sourceRef.current.syncQuery("");
    setSearchPending(false);
  }, [disabledByFieldset]);
  const busy = !!props.loading || source.loading || (source.remote && searchPending);
  const model = useCascaderOptions({ options: source.options, fieldNames: props.fieldNames, checkStrictly: props.checkStrictly,
    loadMore: props.loadMore }, blockedByFieldset || !!(group.disabled || group.readOnly || (props.readPretty ?? settings.readPretty)),
    () => !fieldsetDisablesControl(reference));
  const { tree } = model;
  const currentTree = useRef(tree);
  useLayoutEffect(() => { currentTree.current = tree; }, [tree]);
  const emptyValues = props.emptyValues ?? settings.emptyValues ?? [undefined, null, ""];
  function isEmpty(candidate: FieldValue) {
    return (Array.isArray(candidate) && candidate.length === 0) || emptyValues.includes(candidate);
  }
  function choicesFor(candidate: FieldValue) {
    return cascaderChoices(isEmpty(candidate) ? undefined : candidate ?? undefined, !!props.multiple, !!props.pathMode);
  }
  function itemsFor(choices: ReturnType<typeof choicesFor>) {
    const items = new Map<string, CascaderTagItem>();
    for (const choice of choices) {
      const option = tree.lookup(choice);
      if (!option && props.fallbackOption === false) continue;
      const key = tree.selectionKey(choice);
      const label = option
        ? props.formatLabel?.(option.path.map(part => part.raw)) ?? option.path.map(part => part.label).join(" / ")
        : typeof props.fallbackOption === "function" ? props.fallbackOption(choice).label
        : Array.isArray(choice) ? choice.join(" / ") : String(choice);
      items.set(key, { key, value: choice, label, closable: !busy && !option?.disabled, disabled: option?.disabled, tagProps: option?.tagProps });
    }
    return [...items.values()];
  }
  const mode = props.editMode ?? settings.editMode ?? "popup";
  const finishDirectClear = useRef<((previous: FieldValue, next: FieldValue, wasMultiple: boolean, event: React.MouseEvent<HTMLButtonElement>, resetQuery: () => void) => void) | null>(null);
  useLayoutEffect(() => {
    finishDirectClear.current = (previous, next, wasMultiple, event, resetQuery) => {
      if (mode !== "direct" || wasMultiple !== !!props.multiple || !props.clearable ||
        (props.readPretty ?? settings.readPretty) || group.disabled || group.readOnly || busy ||
        !event.currentTarget.isConnected || fieldsetDisablesControl(event.currentTarget) ||
        !sameEditorSnapshot(previous, readValue())) return;
      publish(next);
      resetQuery();
      props.onClear?.(event);
    };
    return () => { finishDirectClear.current = null; };
  });

  const choices = choicesFor(value);
  const selectedItems = itemsFor(choices);
  const text = selectedItems.map(item => item.label).join(props.separator ?? ",");
  const names = {
    "aria-label": props["aria-label"], "aria-labelledby": props["aria-labelledby"] ?? settings.labelId,
    "aria-describedby": mergeDescription(props["aria-describedby"], settings.descriptionId),
    "aria-invalid": props["aria-invalid"],
  };


  function publish(next: FieldValue) {
    if (!controlled) {
      latestValue.current = next;
      setLocal(next);
    }
    props.onValueChange?.(next);
    props.onChange?.(next);
    settings.notify?.("change");
  }
  function clearValue(fallback: FieldValue): FieldValue {
    const configured = props.emptyValue;
    const next = configured === undefined ? fallback : typeof configured === "function" ? configured() : configured;
    return Array.isArray(next) ? next.slice() : next;
  }
  function clearMultiple(choices: ReturnType<typeof choicesFor>) {
    const retained = choices.filter(choice => tree.lookup(choice)?.disabled);
    if (retained.length) return retained;
    const next = clearValue([]);
    if (typeof props.emptyValue !== "function") return next;
    const currentlyDisabled = choices.filter(choice => currentTree.current.lookup(choice)?.disabled);
    return currentlyDisabled.length ? currentlyDisabled : next;
  }
  function clearDirect(event: React.MouseEvent<HTMLButtonElement>, resetQuery: () => void) {
    event.stopPropagation();
    const current = readValue();
    const previous = cloneEditorValue(current);
    const next = props.multiple ? clearMultiple(choicesFor(current)) : clearValue("");
    finishDirectClear.current?.(previous, next, !!props.multiple, event, resetQuery);
  }
  function clearDraft(draft: FieldValue) {
    if (props.multiple) return clearMultiple(choicesFor(draft));
    const fallback = Array.isArray(value) ? [] : props.defaultValue !== undefined ? props.defaultValue :
      props.pathMode ? undefined : "";
    return clearValue(fallback);
  }
  function clearSelectedPaths(event: React.MouseEvent<HTMLButtonElement>, readDraft: () => FieldValue,
    update: (next: FieldValue) => void, canInteract: () => boolean) {
    const button = event.currentTarget;
    if (!canInteract() || button.matches(":disabled")) return;
    const draft = readDraft();
    const previous = cloneEditorValue(draft);
    const next = clearMultiple(choicesFor(draft));
    const stillOwnsClear = () => button.isConnected && !button.matches(":disabled") && canInteract() &&
      sameEditorSnapshot(previous, readDraft());
    if (!stillOwnsClear()) return;
    props.onClear?.(event);
    if (stillOwnsClear()) update(next);
  }
  function queueSearch(query?: string) {
    searchRevision.current++;
    source.cancelSearch(query);
  }
  function handleSearch(query: string) {
    if (fieldsetDisablesControl(reference)) return;
    const revision = searchRevision.current;
    notifyService(globalThis.document, props.onSearch, query);
    if (source.remote && revision === searchRevision.current && !fieldsetDisablesControl(reference)) void source.search(query);
  }
  function renderEditor(draft: FieldValue, update: (next: FieldValue) => void, pending: boolean, id: string, readSelection: () => FieldValue, directQuery?: string, directListId?: string, directActive?: string, canInteract?: () => boolean) {
    return <div {...(pending && inertAttribute)} onKeyDownCapture={event => {
      if (event.currentTarget.contains(event.target as Node)) props.onKeyDown?.(event);
    }}>
      <CascaderEditor virtualListProps={props.virtualListProps} model={model} directQuery={directQuery} directListId={directListId} directActive={directActive} canInteract={canInteract}
        activateOptionRef={directQuery === undefined ? undefined : activateOption}
        readValue={() => {
          const current = readSelection();
          return isEmpty(current) ? undefined : current ?? undefined;
        }} id={id} filterable={props.filterable} inputValue={props.inputValue}
        defaultInputValue={props.defaultInputValue} onInputValueChange={props.onInputValueChange} searchBlocked={pending} syncQuery={source.remote && directQuery === undefined ? source.syncQuery : undefined} remote={source.remote} loading={busy}
        onPendingChange={setSearchPending} cancelSearch={queueSearch} onSearch={handleSearch}
        searchDelay={props.searchDelay} caseSensitive={props.caseSensitive} filterOption={props.filterOption}
        searchFields={props.searchFields} searchOptionOnlyLabel={props.searchOptionOnlyLabel} formatLabel={props.formatLabel} options={source.options} value={isEmpty(draft) ? undefined : draft ?? undefined} multiple={props.multiple}
        pathMode={props.pathMode} fieldNames={props.fieldNames} loadMore={props.loadMore} expandChild={props.expandChild}
        checkStrictly={props.checkStrictly} expandTrigger={props.expandTrigger} renderOption={props.renderOption} empty={props.empty} onChange={update} />
    </div>;
  }
  function renderPopup(draft: FieldValue, update: (next: FieldValue) => void, pending: boolean, confirm: (event: EditorEvent) => void,
    error: string, _select: (value: FieldValue, event: Event) => void, auxiliaryActions: HTMLDivElement | null, readDraft: () => FieldValue, canInteract: () => boolean) {
    const draftChoices = choicesFor(draft);
    return <div className="mp-selection-editor mp-selection-editor--cascader mp-selection-editor--mobile">
      <div className={props.multiple ? "mp-selected-options__options" : undefined}>
      {renderEditor(draft, update, pending, controlId, readDraft, undefined, undefined, undefined, canInteract)}
      </div>
      {props.multiple && <SelectedOptions items={itemsFor(draftChoices)} footer={auxiliaryActions} popupClassName="mp-cascader-selection" pending={pending} busy={busy}
        error={error} popupContainer={props.popupContainer} renderLabel={props.renderLabel}
        onRemove={item => update(choicesFor(readDraft()).filter(choice => tree.selectionKey(choice) !== item.key))}
        onClear={props.clearable ? event => clearSelectedPaths(event, readDraft, update, canInteract) : undefined}
        onConfirm={props.needConfirm === false ? undefined : confirm} />}
    </div>;
  }
  if (props.readPretty ?? settings.readPretty) {
    const readText = text || (props.emptyText ?? settings.emptyText ?? "-");
    return <div className="mp-cascader mp-cascader--read-pretty mp-field-presentation-host">
      <div role="group" id={controlId} className={fieldReadClass(group.size, settings.size)}
        aria-busy={busy || undefined} {...names}>{props.renderRead ? props.renderRead({value, text: readText}) : readText}</div>
    </div>;
  }
  if (mode === "direct") return <DirectCascader referenceRef={attachReference}
    onActivateOption={origin => activateOption.current?.(origin) ?? false}
    prefix={props.prefix} suffix={props.suffix} loadingIcon={props.loadingIcon} renderClearIcon={props.renderClearIcon}
    onFocus={props.onFocus} onBlur={props.onBlur} onKeyDown={props.onKeyDown}
    size={group.size} variant={group.variant} status={group.status}
    hint={group.hint}
    loadingMode={props.loadingMode} textAlign={props.textAlign}
    openTriggerTarget={props.openTriggerTarget} searchable={props.filterable ?? !!props.multiple} multiple={props.multiple}
    inputValue={props.inputValue} defaultInputValue={props.defaultInputValue} onInputValueChange={props.onInputValueChange}
    searchDelay={props.searchDelay} onSearch={handleSearch}
    onSearchPending={source.remote ? query => { setSearchPending(true); queueSearch(query); } : undefined}
    syncQuery={source.remote ? source.syncQuery : undefined}
    onPendingEnd={setSearchPending}
    editorRef={editor} id={controlId} names={{ ...names, "aria-describedby": props["aria-describedby"] }} ownership={{
      "aria-controls": props["aria-controls"], "aria-haspopup": props["aria-haspopup"],
      "aria-activedescendant": props["aria-activedescendant"],
    }} open={props.open} defaultOpen={props.defaultOpen}
    onOpenChange={props.onOpenChange} popupContainer={props.popupContainer} triggerProps={props.triggerProps}
    autoFitPopupWidth={props.autoFitPopupWidth} unmountOnClose={props.unmountOnClose}
    disabled={group.disabled} readOnly={group.readOnly}
    items={selectedItems} showTags={!!props.multiple && (props.showTags ?? true)} separator={props.separator}
    renderLabel={props.renderLabel} renderSelected={props.renderSelected}
    renderArrowIcon={props.renderArrowIcon} renderSearchIcon={props.renderSearchIcon}
    maxTagCount={props.maxTagCount} tagNowrap={props.tagNowrap}
    onRemove={key => publish(choicesFor(readValue()).filter(choice => tree.selectionKey(choice) !== key))}
    text={text} placeholder={props.placeholder} busy={busy}
    onClear={props.clearable && selectedItems.length > 0 ? clearDirect : undefined}
    renderEditor={(id, commitSelection, canInteract, query, listId, active) => renderEditor(value, next => commitSelection(() => publish(next)), false, id, readValue, query, listId, active, canInteract)} />;
  return <div className={`mp-cascader mp-cascader--${mode} mp-field-presentation-host`}><FieldEditor<FieldValue> referenceRef={attachReference} panelTitle={t("pickerTitle")} referenceEvents={{ onFocus: props.onFocus, onBlur: props.onBlur, onKeyDown: props.onKeyDown }} editorRef={editor} id={controlId} value={value} text={text}
    options={{ ...props, ...names }} blocked={!!(group.disabled || group.readOnly)}
    referenceLoading={busy} referenceFeedback={<InputPendingFeedback />}
    equal={matchesFieldSnapshot} valid={() => !busy} publish={publish} publishSelection={(props.needConfirm ?? props.multiple) ? undefined : publish}
    clear={props.clearable ? clearDraft : undefined} onStageClear={props.onClear} clearDisabled={busy} copyValue={cloneEditorValue} showAuxiliaryActions={props.multiple}
    renderField={renderPopup} /></div>;

});
export const Cascader = Object.assign(withPropsDefaults<CascaderProps,CascaderExpose>(CascaderField,cascaderProps), { CascaderPanel });
