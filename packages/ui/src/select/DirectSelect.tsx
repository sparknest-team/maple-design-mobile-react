"use client";
import { FieldClearButton } from "../_components/FieldClearButton";
import { cloneEditorValue, sameEditorSnapshot } from "../_components/clone-editor-value";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { forwardRef, useCallback, useId, useImperativeHandle, useMemo, useRef, useState, type AriaAttributes, type ButtonHTMLAttributes, type CSSProperties,
  type KeyboardEvent, type MouseEvent, type ReactNode, type Ref } from "react";
import { IconDown, IconSearch } from "@maple-design/icons-react";
import { Tag } from "../tag";
import { FieldDecorator } from "../field-decorator";
import type { InputProps } from "../input/props";
import { InputFeedback } from "../input/InputFeedback";
import { useDecoratedInputGroup } from "../input/context";
import { mergeDescription, useFormErrorDescription, useFormField } from "../form/context";
import { useSearchComposition } from "../_utils/use-search-composition";
import { Trigger, type TriggerProps } from "../trigger";
import { fieldDefaults } from "../locale/defaults/field";
import { useI18n } from "../locale/runtime";
import { SelectMenu, type SelectMenuProps } from "./SelectMenu";
import { useOptionCatalog } from "./declarative";
import { filterOptions, type SelectFilterOption, type OptionInfo, type OptionSearchField,
  type SelectEmptyValue, type SelectFieldNames, type SelectOption, type SelectOptionData, type SelectOptionValue, type SelectValue } from "./options";
import { useSelectionDraft, useSelectionOptions, type CommittedOptionCache, type ExtraOptionProps } from "./useSelectionOptions";
import { chooseOption, clearSelection, removeSelection, retainedSelectionOnClear } from "./selection";
import { useSelectNavigation } from "./useSelectNavigation";
import { useSelectInputKeyDown } from "./use-select-input-key-down";
import { useSelectSource, type SelectOptionsLoader } from "./useSelectSource";

type OwnedTriggerKey = "open" | "defaultOpen" | "disabled" | "onOpenChange";
export type SelectTriggerOptions = Omit<TriggerProps,OwnedTriggerKey> & Partial<Record<OwnedTriggerKey,never>>;
export interface SelectInstance { focus(): void; blur(): void; refresh(): Promise<void> }
export interface DirectSelectProps extends AriaAttributes, ExtraOptionProps, SelectMenuProps,
  Pick<InputProps, "loadingIcon" | "size" | "variant" | "status" | "hint" |
    "prefix" | "suffix" | "onFocus" | "onBlur"> {
  renderArrowIcon?: (scope: {focus: boolean; menuOpen: boolean}) => ReactNode;
  renderSearchIcon?: () => ReactNode;
  openTriggerTarget?: "field" | "icon";
  textAlign?: "left" | "center" | "right";
  autoFitPopupWidth?: boolean;
  unmountOnClose?: boolean;
  children?: ReactNode;
  ref?: Ref<SelectInstance>;
  id?: string;
  name?: string;
  className?: string;
  style?: CSSProperties;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  loading?: boolean;
  loadingMode?: InputProps["loadingMode"];
  clearable?: boolean;
  renderTrigger?: (scope: {
    value: SelectValue;
    text: string;
    open: boolean;
    buttonProps: ButtonHTMLAttributes<HTMLButtonElement> & {ref: Ref<HTMLButtonElement>};
  }) => ReactNode;
  renderSelected?: () => ReactNode;
  renderClearIcon?: InputProps["renderClearIcon"];
  options?: readonly SelectOption[] | SelectOptionsLoader;
  fieldNames?: SelectFieldNames;
  value?: SelectValue;
  defaultValue?: SelectValue;
  open?: boolean;
  defaultOpen?: boolean;
  multiple?: boolean;
  limit?: number;
  showTags?: boolean;
  tagNowrap?: boolean;
  maxTagCount?: number;
  renderLabel?: (data:SelectOptionData) => ReactNode;
  onRemove?: (value:SelectOptionValue | undefined) => void;
  emptyValue?: SelectEmptyValue;
  emptyValues?: readonly unknown[];
  filterable?: boolean | { retainInputValue?: boolean };
  filterOption?: SelectFilterOption;
  caseSensitive?: boolean;
  searchFields?: readonly OptionSearchField[];
  searchDelay?: number;
  inputValue?: string;
  defaultInputValue?: string;
  defaultActiveFirstOption?: boolean;
  popupContainer?: TriggerProps["popupContainer"];
  triggerProps?: Partial<TriggerProps>;
  renderOption?: (option: SelectOptionData) => ReactNode;
  onChange?: (value: SelectValue, event: Event) => void;
  onClear?: (event: Event) => void;
  onExceedLimit?: (value: SelectOptionValue | undefined, event: Event) => void;
  onOpenChange?: (value: boolean) => void;
  onInputValueChange?: (value: string) => void;
  onSearch?: (query: string) => void;
  onLoadError?: (error: unknown) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
}

export const DirectSelect = forwardRef<SelectInstance, DirectSelectProps & {committedOptions?:CommittedOptionCache; selectionIsLocal?: boolean; readSelection?: () => SelectValue}>(function DirectSelect(props, ref) {
  const { multiple = false, readOnly, filterable = multiple } = props;
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const triggerButton = useRef<HTMLButtonElement>(null);
  const bindTrigger = useCallback((node: HTMLButtonElement | null) => {
    triggerButton.current = node;
    setAnchor(node);
  }, []);
  const disabledByFieldset = useFieldsetDisabled(anchor);
  const disabled = disabledByFieldset || props.disabled;
  const searchable = Boolean(filterable || props.creatable);
  const [localValue,setLocalValue] = useState<SelectValue>(() => props.defaultValue !== undefined ? props.defaultValue : (multiple ? [] : ""));
  const [focused, setFocused] = useState(false);
  const [localOpen,setLocalOpen] = useState(!!props.defaultOpen);
  const [localQuery,setLocalQuery] = useState(props.defaultInputValue ?? "");
  const controlled = props.selectionIsLocal !== undefined ? true : props.value !== undefined;
  const value = controlled ? props.value : localValue;
  const { readValue: readDirectValue, stageValue } = useSelectionDraft(value, props.selectionIsLocal ?? !controlled);
  const readValue = props.readSelection ?? readDirectValue;
  const blocked = !!(disabled || readOnly);
  const { open: controlledOpen, onOpenChange } = props;
  const requestedOpen = controlledOpen ?? localOpen;
  const open = !blocked && requestedOpen;
  const query = props.inputValue ?? localQuery;
  const retainInputValue = typeof filterable === "object" && !!filterable.retainInputValue;
  const wasOpen = useRef(open);
  const opening = useRef<object | undefined>(undefined);
  useLayoutEffect(() => {
    opening.current = open ? {} : undefined;
    return () => { opening.current = undefined; };
  }, [open]);
  const closeRequest = useRef<symbol | null>(null);
  const source = useSelectSource({...props, open, reference: anchor, disabledByFieldset, disabled: disabled || !anchor});
  const firstQuery = useRef<string | undefined>(undefined);
  const searchOnOpen = useRef(false);
  const iconOnly = props.openTriggerTarget === "icon";
  useLayoutEffect(() => {
    if (!wasOpen.current || !blocked || !requestedOpen) return;
    if (controlledOpen === undefined) setLocalOpen(false);
    onOpenChange?.(false);
  }, [blocked, controlledOpen, onOpenChange, requestedOpen]);
  useLayoutEffect(() => {
    const next = firstQuery.current;
    firstQuery.current = undefined;
    const closed = wasOpen.current && !open;
    if (wasOpen.current !== open) closeRequest.current = null;
    wasOpen.current = open;
    if (!open) {
      if (closed && query && !retainInputValue) updateQuery("");
      return;
    }
    const pending = searchOnOpen.current && iconOnly;
    searchOnOpen.current = false;
    if (next !== undefined || pending) source.schedule(next ?? query);
  });
  const base = useOptionCatalog(props.children, source.options, props.fieldNames);
  const {catalog:options,keys,values,text} = useSelectionOptions(base,value,query,props,undefined,props.committedOptions);
  const entries = useMemo(() => filterOptions(options.entries,query,props.filterOption ?? !source.remote,props.searchFields,props.caseSensitive),
    [options,query,source.remote,props.filterOption,props.searchFields,props.caseSensitive]);
  const hasSelection = keys.some((key,index) => values[index] !== "" || options.byKey.has(key));
  const listId = "select-listbox-" + useId();
  const [viewport,setViewport] = useState<HTMLDivElement | null>(null);
  const busy = !!props.loading || source.loading;
  const { t } = useI18n(fieldDefaults);
  useImperativeHandle(ref, () => ({focus:() => (triggerButton.current ?? input.current)?.focus(), blur:() => (triggerButton.current ?? input.current)?.blur(), refresh:async () => {
    await source.refresh(!isFieldsetDisabled());
  }}));
  function isFieldsetDisabled() {
    return fieldsetDisablesControl(triggerButton.current ?? input.current);
  }
  function updateQuery(next: string) {
    if (props.inputValue === undefined) setLocalQuery(next);
    props.onInputValueChange?.(next);
  }
  function changeOpen(next: boolean) {
    if (next === open || blocked || isFieldsetDisabled() || closeRequest.current) return;
    if (!next) {
      const request = Symbol();
      closeRequest.current = request;
      if (controlledOpen !== undefined) {
        // A controlled owner can decline the close. Only suppress the already-dispatched events.
        queueMicrotask(() => {
          if (closeRequest.current === request) closeRequest.current = null;
        });
      }
    }
    if (controlledOpen === undefined) setLocalOpen(next);
    onOpenChange?.(next);
  }
  function publish(next: SelectValue, event: Event) {
    stageValue(next);
    if (!controlled) setLocalValue(next);
    props.onChange?.(next,event);
  }
  function choose(option: OptionInfo, event: Event) {
    const session = opening.current;
    if (!session || closeRequest.current || busy || blocked || isFieldsetDisabled() || option.disabled) return;
    const change = chooseOption(readValue(),option,options,multiple,props.limit,props.emptyValues);
    if (change.kind === "limit") props.onExceedLimit?.(option.value,event);
    if (change.kind === "change") publish(change.value,event);
    if (opening.current !== session || isFieldsetDisabled()) return;
    if (!multiple) {
      if (retainInputValue) updateQuery(option.label);
      if (opening.current === session) changeOpen(false);
    } else if (query && !retainInputValue) updateQuery("");
  }
  const tags = multiple ? keys.flatMap(key => options.byKey.get(key) ?? []) : [];
  const visibleTags = props.maxTagCount && props.maxTagCount > 0 ? tags.slice(0,props.maxTagCount) : tags;
  function canRemove(option:OptionInfo) {
    return !busy && !disabled && !readOnly && !option.disabled && option.tagProps?.closable !== false && !option.tagProps?.loading;
  }
  const committedRemove = useRef<((key: string, event: Event) => boolean) | null>(null);
  useLayoutEffect(() => {
    committedRemove.current = (key, event) => {
      const option = options.byKey.get(key);
      if (!option || !keys.includes(key) || !canRemove(option) || isFieldsetDisabled()) return false;
      publish(removeSelection(readValue(), key, options, props.emptyValues), event);
      props.onRemove?.(option.value);
      return true;
    };
    return () => { committedRemove.current = null; };
  });
  const nav = useSelectNavigation({entries,virtual:!!props.virtualListProps,open,selectedKey:keys.at(-1),defaultActiveFirstOption:props.defaultActiveFirstOption,
    reopenOnArrow:!!props.renderTrigger,disabled:disabled || readOnly,loading:busy,listId,viewport,onOpenChange:changeOpen,onChoose:choose});
  const customSingle = !multiple && props.renderLabel && keys.length ? options.byKey.get(keys[0]!) : undefined;
  const hasCustomSelection = !!props.renderSelected && keys.some(key => options.byKey.has(key));
  const hideSingleSelection = !multiple && searchable && !!query;
  const showSelectionBox = (hasCustomSelection && !hideSingleSelection) ||
    (multiple && (props.showTags !== false ? visibleTags.length > 0 : tags.length > 0)) ||
    (!!customSingle && !hideSingleSelection);
  const inputDisplayValue = multiple || hasCustomSelection || customSingle
    ? query
    : searchable && (open || ((iconOnly || retainInputValue) && query))
      ? query
      : text;
  const searchInput = useSearchComposition(
    inputDisplayValue,
    !!(blocked || !searchable),
    nextQuery => {
      if (blocked || isFieldsetDisabled() || !searchable || nextQuery === query) return;
      if (!open) {
        if (iconOnly) searchOnOpen.current = true;
        else {
          firstQuery.current = nextQuery;
          changeOpen(true);
        }
      }
      updateQuery(nextQuery);
      if (open) source.schedule(nextQuery);
    },
    open,
  );
  function handleMenuKey(event: KeyboardEvent<HTMLElement>) {
    if (closeRequest.current || isFieldsetDisabled()) return;
    nav.keyDown(event);
  }
  const onInputKeyDown = useSelectInputKeyDown(open, nav.readActiveKey, props.onKeyDown, event => {
    if (!event.defaultPrevented && multiple && !query && event.key === "Backspace" && !event.nativeEvent.isComposing && event.keyCode !== 229) {
      const last = tags.slice().reverse().find(canRemove);
      if (last) { event.preventDefault(); committedRemove.current?.(last.key,event.nativeEvent); }
    }
    handleMenuKey(event);
  }, searchInput.composing);
  const popupRole = props["aria-haspopup"] ?? "listbox";
  const ownsListbox = popupRole === "listbox" && (props["aria-controls"] === undefined || props["aria-controls"] === listId);
  const explicitActive = props["aria-activedescendant"];
  const activeDescendant = explicitActive === undefined
    ? (ownsListbox && open && !busy ? nav.activeId : undefined)
    : explicitActive;
  function label(option:OptionInfo) {
    return props.renderLabel?.(option.raw) ?? props.formatLabel?.(option.raw) ?? option.label;
  }
  const aria = Object.fromEntries(Object.entries(props).filter(([name]) => name.startsWith("aria-"))) as AriaAttributes;
  const { settings, controlId } = useFormField(props.id);
  const { describe } = useFormErrorDescription();
  const decorated = useDecoratedInputGroup(props);
  const describedBy = describe(mergeDescription(aria["aria-describedby"], settings.descriptionId));
  const committedClear = useRef<((previous: SelectValue, next: SelectValue, event: Event) => void) | null>(null);
  useLayoutEffect(() => {
    committedClear.current = (previous, next, event) => {
      if (props.clearable === false || busy || blocked || isFieldsetDisabled() ||
          !sameEditorSnapshot(previous, readValue())) return;
      publish(retainedSelectionOnClear(readValue(), options, multiple, props.emptyValues) ?? next, event);
      updateQuery("");
      props.onClear?.(event);
    };
    return () => { committedClear.current = null; };
  });
  function clear(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (busy || blocked || isFieldsetDisabled()) return;
    const value = readValue();
    const previous = cloneEditorValue(value);
    const next = clearSelection(value, options, multiple, props.emptyValue, props.emptyValues);
    committedClear.current?.(previous, next, event.nativeEvent);
  }
  const controls = props["aria-controls"] ?? (ownsListbox && open && !busy ? listId : undefined);
  const hasVisibleValue = showSelectionBox || Boolean(inputDisplayValue);
  const selectionNode = showSelectionBox ? (
    <span className="mp-selection-field__selection">
      {hasCustomSelection ? !hideSingleSelection && (
        <span className="mp-selection-field__label">{props.renderSelected?.()}</span>
      ) : multiple && props.showTags !== false ? (
        <>
          {visibleTags.map((option,index) => <Tag {...option.tagProps} key={option.key + "/" + index} show
            className={["mp-selection-field__tag", option.tagProps?.className].filter(Boolean).join(" ")}
            size={option.tagProps?.size ?? "sm"} nowrap={props.tagNowrap || option.tagProps?.nowrap}
            closable={canRemove(option)} closeButtonAriaLabel={option.tagProps?.closeButtonAriaLabel ?? t("common.close") + " " + option.label}
            onMouseDown={event => { event.preventDefault(); event.stopPropagation(); }}
            onClick={event => event.stopPropagation()}
            onClose={event => {
              option.tagProps?.onClose?.(event);
              if (!event.defaultPrevented && committedRemove.current?.(option.key, event.nativeEvent)) input.current?.focus();
            }}>
            {label(option)}</Tag>)}
          {visibleTags.length < tags.length && <Tag show size="sm" className="mp-selection-field__summary">+{tags.length - visibleTags.length}</Tag>}
        </>
      ) : multiple ? (
        tags.map((option,index) => <span key={option.key + "/" + index} className="mp-selection-field__label">
          {label(option)}{index < tags.length-1 ? props.separator ?? "," : ""}</span>)
      ) : customSingle && !hideSingleSelection ? (
        <span className="mp-selection-field__label">{label(customSingle)}</span>
      ) : null}
    </span>
  ) : null;
  return <Trigger {...props.triggerProps} trigger="click" placement={props.triggerProps?.placement ?? "bottom-start"}
    open={open} onOpenChange={changeOpen} disabled={disabled || readOnly} escToClose={false} closeOnClickReference={!!props.renderTrigger}
    renderReference={props.renderTrigger ? ({bindReference}) => props.renderTrigger?.({
      value, text, open,
      buttonProps: bindReference({
        ...aria, id: controlId, ref: bindTrigger, type: "button" as const, role: "combobox",
        disabled: !!(disabled || readOnly), "aria-expanded": open, "aria-haspopup": popupRole,
        "aria-controls": controls, "aria-busy": busy || props["aria-busy"],
        "aria-activedescendant": activeDescendant,
        onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
          handleMenuKey(event);
        },
      }),
    }) : undefined}
    popupContainer={props.popupContainer ?? props.triggerProps?.popupContainer} autoFitPopupWidth={props.triggerProps?.autoFitPopupWidth ?? props.autoFitPopupWidth ?? true}
    unmountOnClose={props.triggerProps?.unmountOnClose ?? props.unmountOnClose ?? false}
    content={<div onPointerDownCapture={event=>{if (eventOriginatesWithin(event) && (event.target as Element).closest(".mp-scrollbar-track")) nav.cancelInitialScroll();}} className="mp-select-dropdown" onMouseDown={event => { if (eventOriginatesWithin(event)) event.preventDefault(); }}>
      <SelectMenu active={open} scrollActive={nav.scrollActive} presentation={props} busy={busy} viewportRef={setViewport} onInteract={nav.cancelInitialScroll}
        id={listId} entries={entries} selected={new Set(keys)} multiple={multiple} activeKey={nav.activeKey}
        onActive={nav.setActive} onChoose={choose} renderOption={props.renderOption}/>
    </div>}>
    <div ref={setAnchor} className={["mp-select",props.className].filter(Boolean).join(" ")} style={{...{"--mp-select-input-align":props.textAlign},textAlign:props.textAlign,...props.style}} onClick={event=>{
        const target=event.target as HTMLElement;
        if (target.closest("[data-field-open-trigger]")) return;
        const selection=target.ownerDocument.getSelection();
        if (props.openTriggerTarget==="icon" || target.closest('button,a,[role="button"]') ||
            (target===input.current && input.current.selectionStart!==input.current.selectionEnd) ||
            (selection && !selection.isCollapsed && selection.containsNode(target,true))) event.stopPropagation();
      }}>
      <FieldDecorator
        className={[
          "mp-selection-field",
          multiple && "mp-selection-field--multiple",
          props.tagNowrap && "mp-selection-field--nowrap",
          iconOnly && "mp-selection-field--icon-trigger",
        ].filter(Boolean).join(" ")}
        size={decorated.size}
        variant={decorated.variant}
        status={decorated.status}
        hint={decorated.hint}
        decorativeHint
        disabled={disabled}
        readOnly={readOnly}
        focused={focused}
        composing={searchInput.composing.current}
        loading={busy}
        loadingIcon={props.loadingIcon}
        loadingMode={props.loadingMode}
        placeholder={props.placeholder}
        value={hasSelection || query ? (inputDisplayValue || " ") : ""}
        prefix={props.prefix}
        suffix={<>
          {props.clearable && hasSelection && !busy && !disabled && !readOnly &&
            <FieldClearButton label={t("common.clear")} renderIcon={props.renderClearIcon} onClear={clear} />}
          {(!busy || props.loadingMode === "line") && <button type="button" data-field-open-trigger=""
            className={open && !searchable ? "mp-selection-field__icon mp-selection-field__icon--open" : "mp-selection-field__icon"}
            aria-label={props["aria-label"] ?? props.placeholder ?? t("pickerTitle")} aria-controls={controls}
            aria-expanded={!!open} aria-haspopup={popupRole} disabled={disabled || readOnly}
            onMouseDown={event => event.preventDefault()} onClick={() => input.current?.focus()}>
            {searchable && open
              ? (props.renderSearchIcon ? props.renderSearchIcon() : <IconSearch aria-hidden="true"/>)
              : (props.renderArrowIcon ? props.renderArrowIcon({focus: focused, menuOpen: open}) : <IconDown aria-hidden="true"/>)}
          </button>}
          {props.suffix}
          <InputFeedback status={settings.feedbackStatus} />
        </>}
      >
        <span
          className="mp-selection-field__content"
          style={{
            "--mp-internal-selection-text-align": props.textAlign,
            "--mp-internal-selection-justify": props.textAlign
              ? { left: "left", center: "center", right: "right" }[props.textAlign]
              : undefined,
          } as CSSProperties}
        >
          {selectionNode}
          <input
            {...aria}
            name={props.name}
            ref={input}
            id={controlId}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-expanded={!!open}
            aria-haspopup={popupRole}
            aria-autocomplete={props["aria-autocomplete"] ?? (searchable ? "list" : "none")}
            aria-busy={props["aria-busy"] ?? (busy || undefined)}
            aria-controls={controls}
            aria-activedescendant={activeDescendant}
            aria-labelledby={aria["aria-labelledby"] ?? settings.labelId}
            aria-describedby={describedBy}
            aria-invalid={decorated.status === "danger" ? true : aria["aria-invalid"]}
            className={[
              "mp-selection-field__input",
              hasVisibleValue && "mp-selection-field__input--with-value",
              Boolean(props.placeholder) && (decorated.hint || hasVisibleValue) && "mp-selection-field__input--hide-placeholder",
            ].filter(Boolean).join(" ")}
            disabled={disabled}
            readOnly={readOnly || !searchable}
            onFocus={event => { setFocused(true); props.onFocus?.(event); }}
            onBlur={event => { setFocused(false); props.onBlur?.(event); }}
            placeholder={decorated.hint || (multiple && tags.length) || hasCustomSelection || customSingle ? "" : open && searchable ? text || props.placeholder : props.placeholder}
            {...searchInput.inputProps}
            onKeyDown={onInputKeyDown}
          />
        </span>
      </FieldDecorator>
    </div>
  </Trigger>;
});
