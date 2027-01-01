"use client";
import { IconDown } from "@maple-design/icons-react/icon-down";
import { IconSearch } from "@maple-design/icons-react/icon-search";
import { useSelectInputKeyDown } from "../select/use-select-input-key-down";
import type { TriggerInstance, TriggerProps } from "../trigger";
import { useSearchComposition } from "../_utils/use-search-composition";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { Fragment, useCallback, useContext, useId, useImperativeHandle, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, AriaAttributes, MouseEvent, ReactNode, Ref } from "react";
import { usePopupOwnership } from "./search-ownership";
import { FieldDecorator, type FieldDecoratorProps } from "../field-decorator";
import { FieldClearButton } from "../_components/FieldClearButton";
import { FormFieldContext, useFormErrorDescription } from "../form/context";
import { InputFeedback } from "../input/InputFeedback";
import { Tag, type TagProps } from "../tag";
import { presentations } from "./presentations";
import { fieldDefaults } from "../locale/defaults/field";
import { useI18n } from "../locale/runtime";
import type { EditorOptions, FieldEditorHandle } from "../_components/FieldEditor";

export type { CascaderTriggerOptions } from "./presentations";
const InlinePresentation = presentations.inline.component;

export interface CascaderTagItem {
  key: string;
  label: string;
  value: unknown;
  closable: boolean;
  disabled?: boolean;
  tagProps?: TagProps;
}

export type CascaderFieldEvents = Pick<React.DOMAttributes<HTMLElement>, "onFocus" | "onBlur" | "onKeyDown">;
export interface CascaderFieldAppearance extends Pick<FieldDecoratorProps,
  "size" | "variant" | "status" | "hint" | "loadingMode" |
  "prefix" | "suffix" | "loadingIcon" | "renderClearIcon"> {
  renderSelected?: () => ReactNode;
  renderLabel?: (item: CascaderTagItem) => ReactNode;
  renderArrowIcon?: (scope: { focus: boolean; menuOpen: boolean }) => ReactNode;
  renderSearchIcon?: () => ReactNode;
  textAlign?: "left" | "center" | "right";
}
interface DirectProps extends CascaderFieldAppearance, CascaderFieldEvents, Pick<EditorOptions<unknown>, "open" | "defaultOpen" | "onOpenChange" | "popupContainer" | "placeholder"> {
  referenceRef?: (element: HTMLInputElement | null) => void;
  id: string;
  names: AriaAttributes;
  ownership: Pick<AriaAttributes, "aria-controls" | "aria-haspopup" | "aria-activedescendant">;
  editorRef: Ref<FieldEditorHandle>;
  disabled?: boolean;
  readOnly?: boolean;
  items: CascaderTagItem[];
  showTags: boolean;
  separator?: string;
  tagNowrap?: boolean;
  maxTagCount?: number;
  onRemove(key: string): void;
  text: string;
  busy: boolean;
  triggerProps?: Partial<TriggerProps>;
  openTriggerTarget?: "field" | "icon";
  autoFitPopupWidth?: boolean;
  unmountOnClose?: boolean;
  searchable: boolean;
  multiple?: boolean;
  inputValue?: string;
  defaultInputValue?: string;
  onInputValueChange?: (value: string) => void;
  searchDelay?: number;
  onSearch: (value: string) => void;
  onSearchPending?: (query: string) => void;
  syncQuery?: (query: string) => void;
  onPendingEnd: (pending: false) => void;
  onActivateOption: (origin: HTMLElement) => boolean;
  renderEditor(id: string, commitSelection: (publish: () => void) => void, canInteract: () => boolean, query: string, listId?: string, active?: string): ReactNode;
  onClear?: (event: MouseEvent<HTMLButtonElement>, resetQuery: () => void) => void;
}

function DirectMenu({ render, id, commitSelection, canInteract, query, listId, active }: {
  render: DirectProps["renderEditor"]; id: string; commitSelection(publish: () => void): void; canInteract(): boolean; query: string; listId?: string; active?: string;
}) {
  return render(id, commitSelection, canInteract, query, listId, active);
}

export function DirectCascader(props: DirectProps) {
  const { t } = useI18n(fieldDefaults);
  const { feedbackStatus } = useContext(FormFieldContext);
  const { describe } = useFormErrorDescription();
  const referenceNames = { ...props.names, "aria-describedby": describe(props.names["aria-describedby"]) };
  const [localOpen, setLocalOpen] = useState(props.defaultOpen ?? false);
  const [trigger, setTrigger] = useState<HTMLInputElement | null>(null);
  const {referenceRef} = props;
  const bindTrigger = useCallback((element: HTMLInputElement | null) => {
    setTrigger(element);
    referenceRef?.(element);
  }, [referenceRef]);
  const disabledByFieldset = useFieldsetDisabled(trigger);
  const disabled = disabledByFieldset || props.disabled;
  const blocked = disabled || props.readOnly;
  const { open: controlledOpen, onOpenChange } = props;
  const iconOnly = props.openTriggerTarget === "icon";
  const open = !blocked && (controlledOpen ?? localOpen);
  const [focused, setFocused] = useState(false);
  const [content, setContent] = useState<HTMLDivElement | null>(null);
  const popupRef = useRef<TriggerInstance>(null);
  const escapeFocus = useRef<{origin: Element; root: Document | ShadowRoot} | null>(null);
  useLayoutEffect(() => {
    if (open || !escapeFocus.current) return;
    const { origin, root } = escapeFocus.current;
    escapeFocus.current = null;
    const document = origin.ownerDocument;
    if (root.activeElement === origin || document.activeElement === document.body) {
      trigger?.focus({preventScroll:true});
    }
  }, [open, trigger]);
  const container = props.popupContainer ?? props.triggerProps?.popupContainer;
  const sameRoot = usePopupOwnership(trigger, content, container === false);
  const moveFocus = useRef(false);
  const menuId = useId();

  const [input, setInput] = useState(props.defaultInputValue ?? "");
  const query = props.inputValue ?? input;
  const listMode = !!(props.searchable && !props.multiple && query);
  const listId = menuId + "-list";
  const [activeKey, setActiveKey] = useState<string>();
  const requestedActive = useRef<string | undefined>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef(props.onSearch);
  useLayoutEffect(() => { latest.current = props.onSearch; }, [props.onSearch]);
  const endPending = props.onPendingEnd;
  const cancelQueuedSearch = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = undefined;
    endPending(false);
  }, [endPending]);
  useLayoutEffect(() => {
    if (!open) cancelQueuedSearch();
  }, [open, cancelQueuedSearch]);
  useLayoutEffect(() => cancelQueuedSearch, [cancelQueuedSearch]);
  function activateSearchResult(key?: string) {
    requestedActive.current = key;
    setActiveKey(key);
  }
  const { inputValue, onInputValueChange: onQueryChange, syncQuery } = props;
  const wasOpen = useRef(open);
  const opening = useRef<object | undefined>(undefined);
  useLayoutEffect(() => {
    opening.current = open ? {} : undefined;
    return () => { opening.current = undefined; };
  }, [open]);
  const closeRequest = useRef<symbol | null>(null);
  useLayoutEffect(() => {
    const closingForFieldset = wasOpen.current && !open && disabledByFieldset && !closeRequest.current;
    if (wasOpen.current !== open) closeRequest.current = null;
    if (wasOpen.current && !open && query) {
      setInput("");
      activateSearchResult(undefined);
      onQueryChange?.("");
      if (inputValue === undefined) syncQuery?.("");
    }
    wasOpen.current = open;
    if (closingForFieldset) {
      if (controlledOpen === undefined) setLocalOpen(false);
      onOpenChange?.(false);
    }
  }, [open, query, onQueryChange, inputValue, syncQuery, disabledByFieldset, controlledOpen, onOpenChange]);
  function disabledAtEvent() { return fieldsetDisablesControl(trigger); }
  function updateQuery(next: string, dispatch: boolean) {
    if (next === query || disabledAtEvent()) return;
    setInput(next);
    activateSearchResult(undefined);
    clearTimeout(timer.current);
    const scheduled = dispatch ? setTimeout(() => {
      timer.current = undefined;
      endPending(false);
      if (!disabledAtEvent()) latest.current(next);
    }, props.searchDelay ?? 500) : undefined;
    // A query listener or an aborted loader can synchronously queue a replacement.
    timer.current = scheduled;
    props.onInputValueChange?.(next);
    if (scheduled !== undefined && timer.current === scheduled) props.onSearchPending?.(next);
  }
  function request(next: boolean) {
    if ((next && (blocked || disabledAtEvent())) || open === next || closeRequest.current) return;
    if (!next) {
      const closing = Symbol();
      closeRequest.current = closing;
      if (controlledOpen !== undefined) {
        // A controlled owner can keep the panel open for the next interaction.
        queueMicrotask(() => {
          if (closeRequest.current === closing) closeRequest.current = null;
        });
      }
    }
    if (controlledOpen === undefined) setLocalOpen(next);
    onOpenChange?.(next);
  }
  useImperativeHandle(props.editorRef, () => ({
    requestOpen() { if (blocked || disabledAtEvent()) return false; request(true); return true; },
    focus() { trigger?.focus(); },
    blur() { trigger?.blur(); },
  }));
  const focusMenu = useCallback(() => {
    content?.querySelector<HTMLElement>('input[type="search"], input[data-result-key]:enabled, [tabindex="0"]:not([aria-disabled="true"]), button:enabled')?.focus();
  }, [content]);
  useLayoutEffect(() => {
    if (open && content && moveFocus.current) {
      focusMenu();
      moveFocus.current = false;
    }
    if (!open) moveFocus.current = false;
  }, [open, content, focusMenu]);
  function canInteract() { return open && !closeRequest.current && !disabledAtEvent(); }
  function closeOnPanelEscape(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229 ||
      !canInteract() || props.triggerProps?.escToClose === false || props.triggerProps?.restoreFocus === false ||
      !event.nativeEvent.composedPath().includes(event.currentTarget) ||
      !popupRef.current?.isTopLayer(event.nativeEvent)) return;
    const root = event.currentTarget.getRootNode() as Document | ShadowRoot;
    const origin = root.activeElement;
    if (!origin || !event.currentTarget.contains(origin)) return;
    event.preventDefault();
    const pending = {origin, root};
    escapeFocus.current = pending;
    try {
      request(false);
    } finally {
      queueMicrotask(() => {
        if (escapeFocus.current === pending) escapeFocus.current = null;
      });
    }
  }
  function commitSelection(publish: () => void) {
    const session = opening.current;
    if (!session || !canInteract()) return;
    publish();
    if (opening.current !== session || closeRequest.current || disabledAtEvent()) return;
    if (props.multiple) updateQuery("", true);
    else request(false);
    if (!opening.current || opening.current === session) trigger?.focus();
  }

  const searchInput = useSearchComposition(query, !!blocked || !props.searchable, next => {
    if (disabledAtEvent()) return;
    if (!iconOnly) request(true);
    updateQuery(next, !!open || !iconOnly);
  }, open);
  function removeLastChoice(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Backspace" || !props.multiple || query) return;
    const last = props.items.slice().reverse().find(item => item.closable);
    if (!last) return;
    event.preventDefault();
    props.onRemove(last.key);
  }
  function searchResults() {
    return Array.from(content?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? []);
  }
  function readSearchCandidate(event: KeyboardEvent<HTMLInputElement>) {
    if (!open || !listMode || event.key !== "Enter" ||
      event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    const results = searchResults();
    const active = results.find(result => result.dataset.resultKey === requestedActive.current);
    return (active ?? results[0])?.dataset.resultKey;
  }
  function handleSearchKey(event: KeyboardEvent<HTMLInputElement>) {
    if (blocked || disabledAtEvent() || props.busy || closeRequest.current || event.defaultPrevented ||
        event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    removeLastChoice(event);
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Enter") return;
    if (!open) { event.preventDefault(); request(true); return; }
    if (!listMode) {
      if (event.key === "ArrowDown") { event.preventDefault(); focusMenu(); }
      if (event.key === "Enter" && props.onActivateOption(event.currentTarget)) event.preventDefault();
      return;
    }
    const choices = searchResults();
    if (!choices.length) return;
    const index = choices.findIndex(item => item.dataset.resultKey === requestedActive.current);
    event.preventDefault();
    if (event.key === "Enter") { (choices[index] ?? choices[0]).click(); return; }
    const next = index < 0 ? (event.key === "ArrowDown" ? 0 : choices.length - 1) :
      (index + (event.key === "ArrowDown" ? 1 : -1) + choices.length) % choices.length;
    activateSearchResult(choices[next].dataset.resultKey);
    choices[next].scrollIntoView?.({block:"nearest"});
  }
  const handleInputKeyDown = useSelectInputKeyDown(open, readSearchCandidate, props.onKeyDown, handleSearchKey, searchInput.composing);
  function inputKey(event: KeyboardEvent<HTMLInputElement>) {
    const wasComposing = searchInput.composing.current;
    handleInputKeyDown(event);
    if (event.key === "Escape" && (wasComposing || searchInput.composing.current)) event.stopPropagation();
  }
  useLayoutEffect(() => {
    if (!activeKey || !listMode || !open || !content) return;
    const reconcile = () => {
      const options = searchResults();
      const key = requestedActive.current;
      if (key && !options.some(option => option.dataset.resultKey === key)) activateSearchResult(options[0]?.dataset.resultKey);
    };
    reconcile();
    const observer = new MutationObserver(reconcile);
    observer.observe(content, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-disabled", "data-result-key"] });
    return () => observer.disconnect();
  });
  const popupType = listMode ? "listbox" : "dialog";
  const hasPopup = props.ownership["aria-haspopup"] === undefined ? popupType : props.ownership["aria-haspopup"];
  const targetId = listMode ? listId : menuId;
  const ownsPopup = sameRoot && open && hasPopup === popupType && !(listMode && props.busy);
  const controls = props.ownership["aria-controls"] === undefined ? (ownsPopup ? targetId : undefined) : props.ownership["aria-controls"];
  const activeId = props.ownership["aria-activedescendant"] === undefined
    ? ownsPopup && controls === listId && activeKey ? listId + "-" + encodeURIComponent(activeKey) : undefined
    : props.ownership["aria-activedescendant"];
  const tags = props.showTags ? props.items : [];
  const customSelection = props.items.length > 0 && !listMode &&
    (!!props.renderSelected || (!!props.renderLabel && !props.showTags));
  const selectedContent = !customSelection ? undefined : props.renderSelected ? props.renderSelected() :
    props.items.map((item, index) => <Fragment key={item.key}>
      {index > 0 && (props.separator ?? ",")}{props.renderLabel?.(item)}
    </Fragment>);
  const showValueLabel = !customSelection && tags.length === 0 && !!props.text &&
    (!props.searchable || (!props.multiple && !query));
  const fieldFocus: React.FocusEventHandler<HTMLElement> = event => { setFocused(true); props.onFocus?.(event); };
  const fieldBlur: React.FocusEventHandler<HTMLElement> = event => { setFocused(false); props.onBlur?.(event); };
  const shown = props.maxTagCount && props.maxTagCount > 0 ? tags.slice(0, props.maxTagCount) : tags;
  return <InlinePresentation triggerRef={popupRef} controller={{
    props: {
      autoFitPopupWidth: props.autoFitPopupWidth ?? false,
      unmountOnClose: props.unmountOnClose,
      triggerProps: { updateAtScroll: props.searchable, ...props.triggerProps },
      popupContainer: container,
      openTriggerTarget: props.openTriggerTarget,
      filterable: props.searchable,
    },
    computedOpen: open,
    mergedDisabled: disabled,
    mergedReadonly: props.readOnly,
    handleOpenChange: request,
  }} content={
      <div ref={setContent} className={container === false ? undefined : "mp-cascader-popup-menu"}
        id={menuId} role={listMode ? undefined : "dialog"} {...props.names}
        aria-label={props.names["aria-label"] ?? props.placeholder ?? t("fieldPresentation.edit")}
        onKeyDown={closeOnPanelEscape}>
        <DirectMenu render={props.renderEditor} id={menuId + "-editor"} commitSelection={commitSelection} canInteract={canInteract} query={query} listId={listMode ? listId : undefined} active={activeKey} />
      </div>}>
    <FieldDecorator
      className={[
        "mp-cascader",
        "mp-selection-field",
        props.multiple && "mp-selection-field--multiple",
        props.tagNowrap && "mp-selection-field--nowrap",
        iconOnly && "mp-selection-field--icon-trigger",
      ].filter(Boolean).join(" ")}
      id={props.id} size={props.size} variant={props.variant} status={props.status}
      prefix={props.prefix}
      suffix={<>
        {props.onClear && !blocked && !props.busy && <FieldClearButton label={t("common.clear")} renderIcon={props.renderClearIcon}
          onClear={event => { if (!disabledAtEvent()) props.onClear?.(event, () => updateQuery("", open)); }} />}
        {(!props.busy || props.loadingMode === "line") && <button type="button" data-field-open-trigger="" disabled={!!blocked}
          className={open && !props.searchable ? "mp-selection-field__icon mp-selection-field__icon--open" : "mp-selection-field__icon"}
          tabIndex={listMode ? -1 : undefined} aria-label={props.placeholder || t("actionSheetTitle")}
          aria-expanded={open} aria-haspopup={hasPopup} aria-controls={controls}>
          {props.searchable && open ? (props.renderSearchIcon ? props.renderSearchIcon() :
            <IconSearch aria-hidden="true" />) : props.renderArrowIcon ? props.renderArrowIcon({focus:focused, menuOpen:open}) :
            <IconDown aria-hidden="true" />}
        </button>}
        {props.suffix}
        <InputFeedback status={feedbackStatus} />
      </>}
      loadingIcon={props.loadingIcon}
      hint={props.hint} loading={props.busy} loadingMode={props.loadingMode} focused={focused || open}
      composing={searchInput.composing.current}
      style={{textAlign:props.textAlign}}
      placeholder={props.placeholder} value={props.text || query} disabled={disabled} readOnly={props.readOnly} onClick={event => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-field-open-trigger]")) return;
      const selection = target.ownerDocument.getSelection();
      if (iconOnly || target.closest(".mp-selection-field__selection") ||
          target.closest('button, a, [role="button"]') ||
          (target.tagName === "INPUT" && (target as HTMLInputElement).selectionStart !== (target as HTMLInputElement).selectionEnd) ||
          (selection && !selection.isCollapsed && selection.containsNode(target, true))) {
        event.stopPropagation();
      }
    }}>
      <span
        className="mp-selection-field__content"
        style={{
          "--mp-internal-selection-text-align": props.textAlign,
          "--mp-internal-selection-justify": props.textAlign
            ? { left: "left", center: "center", right: "right" }[props.textAlign]
            : undefined,
        } as CSSProperties}
      >
        {(customSelection || tags.length > 0 || showValueLabel) && (
          <span className="mp-selection-field__selection">
            {customSelection ? (
              <span className="mp-selection-field__label">{selectedContent}</span>
            ) : tags.length > 0 ? (
              <>
                {shown.map(item => <Tag {...item.tagProps} key={item.key} show
                  className={["mp-selection-field__tag", item.tagProps?.className].filter(Boolean).join(" ")}
                  size={item.tagProps?.size ?? "sm"}
                  nowrap={props.tagNowrap || item.tagProps?.nowrap} closable={!blocked && !item.disabled && !props.busy}
                  closeButtonAriaLabel={item.tagProps?.closeButtonAriaLabel ?? t("fieldPresentation.selectionRemove") + " " + item.label}
                  onMouseDown={event => { event.preventDefault(); event.stopPropagation(); }}
                  onClick={event => event.stopPropagation()}
                  onClose={event => { item.tagProps?.onClose?.(event); if (!event.defaultPrevented && !disabledAtEvent()) props.onRemove(item.key); }}>
                  {props.renderLabel ? props.renderLabel(item) : item.label}
                </Tag>)}
                {shown.length < tags.length && <Tag className="mp-selection-field__summary" show size="sm">+{tags.length - shown.length}</Tag>}
              </>
            ) : (
              <span className="mp-selection-field__label">{props.text}</span>
            )}
          </span>
        )}
        <input {...referenceNames} id={props.id} ref={bindTrigger}
          className={[
            "mp-selection-field__input",
            (customSelection || tags.length > 0 || showValueLabel || (props.searchable && query)) && "mp-selection-field__input--with-value",
            Boolean(props.placeholder) && (props.hint || customSelection || tags.length > 0 || showValueLabel) && "mp-selection-field__input--hide-placeholder",
          ].filter(Boolean).join(" ")}
          type="text" role="combobox"
          {...(props.searchable ? searchInput.inputProps : { value: "" })}
          aria-label={referenceNames["aria-label"] ?? (!props.searchable ? props.text || props.placeholder || t("actionSheetTitle") : undefined)}
          aria-invalid={props.status === "danger" ? true : props.names["aria-invalid"]} aria-busy={props.busy || undefined} style={{textAlign:props.textAlign}}
          autoComplete="off" placeholder={props.hint || customSelection || tags.length > 0 || showValueLabel ? undefined : props.text || props.placeholder}
          disabled={disabled} readOnly={!props.searchable || props.readOnly}
          aria-autocomplete={props.searchable ? "list" : "none"} aria-expanded={open} aria-haspopup={hasPopup}
          aria-controls={controls} aria-activedescendant={activeId} onFocus={fieldFocus} onBlur={fieldBlur}
          onKeyDown={props.searchable ? inputKey : event => {
            props.onKeyDown?.(event);
            if (blocked || disabledAtEvent() || props.busy || closeRequest.current || event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229 ||
              event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
            removeLastChoice(event);
            if (!iconOnly && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              request(!open);
            } else if (event.key === "ArrowDown") {
              event.preventDefault();
              if (open) focusMenu();
              else { moveFocus.current = true; request(true); }
            }
          }} />
      </span>
    </FieldDecorator>
  </InlinePresentation>;
}
