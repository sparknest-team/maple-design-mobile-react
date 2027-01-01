"use client";
import { IconSearch } from "@maple-design/icons-react/icon-search";
import { useControlledWarning } from "../_utils/use-controlled-warning";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { searchProps, searchShapes, type SearchShape } from "./props";
export { searchShapes, type SearchShape };
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { createElement, forwardRef, useContext, useImperativeHandle, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type Ref } from "react";
import { DirectSelect } from "../select/DirectSelect";
import { Input, type InputProps } from "../input";
import { InputInteractionContext, useInputGroup } from "../input/context";
import { TextEditorContext } from "../_components/text-editor-events";
import { Button, type ButtonProps } from "../button";
import { Menu } from "../menu";
import { Popup } from "../popup";
import { FieldDecorator } from "../field-decorator";
import { Loading } from "../loading";
import { FormFieldContext } from "../form/context";
import { searchDefaults } from "../locale/defaults/search";
import { useI18n } from "../locale/runtime";
import { useRegisteredIcon } from "../icon/Icon";
import { useSearchControl, type SearchControlOptions } from "./useSearchControl";
import { useSearchInput } from "./useSearchInput";

export type SearchEditMode = "direct" | "popup";
export type SearchActionType = "cancel" | "search";
export interface SearchInstance { focus(): void; blur(): void }
export interface SearchProps extends Omit<InputProps, "onSearch" | "onCancel" | "onCommit" | "onChange" | "onInput" | "renderRead">, Omit<SearchControlOptions, "onChange"> {
  ref?: Ref<SearchInstance>;
  selectStyle?: CSSProperties;
  label?: string;
  renderLabel?: () => ReactNode;
  renderRead?: (scope: { value: string | null; text: string }) => ReactNode;
  onInput?: (value: string, event: Event) => void;
  onChange?: (value: string | null, event?: Event) => void;
  shape?: SearchShape;
  background?: string;
  inputBackground?: string;
  actionText?: string;
  actionType?: SearchActionType;
  showAction?: boolean;
  searchButton?: boolean;
  searchIcon?: string;
  buttonProps?: ButtonProps;
  buttonText?: string;
  action?: ReactNode;
  buttonIcon?: ReactNode;
  buttonContent?: ReactNode;
}

const SearchControl = forwardRef<SearchInstance, SearchProps>(({value, defaultValue, field, defaultField, fields, model, recentSearches = [], maxSearchHistoryCount,
  onFieldChange, onModelChange, onSearch, onCancel, onCommit, onInput, onChange, onClear, onFocus, onBlur,
  editMode = "direct", readPretty, disabled, readOnly, loading, loadingMode, selectStyle, label, renderLabel, renderRead, shape = "default",
  background, inputBackground, actionText, actionType = "cancel", showAction, searchButton, searchIcon = "search",
  buttonProps, buttonText, action, buttonIcon, buttonContent, id, name, form, ariaLabel,
  placeholder, prefix, suffix, variant = "outline", className, style, ...inputProps}, ref) => {
  const settings = useContext(FormFieldContext);
  const reading = readPretty ?? settings.readPretty;
  const merged = useInputGroup({ disabled, readOnly, size: inputProps.size, variant, status: inputProps.status });
  const blocked = !!(merged.disabled || merged.readOnly || loading || reading);
  useControlledWarning({
    component: "Search",
    controlled: value !== undefined && !model,
    hasOnChange: Boolean(onChange),
    interactive: !merged.disabled && !merged.readOnly && !reading,
  });
  const control = useSearchControl({value, defaultValue, field, defaultField, fields, model, recentSearches, maxSearchHistoryCount,
    disabled:blocked, onChange, onFieldChange, onModelChange, onSearch, onCancel, onCommit: publishCommit});
  const [history, setHistory] = useState<{ mode: SearchEditMode } | null>(null);
  const [closing, setClosing] = useState(false);
  const historySession = useRef(history);
  const closingNow = useRef(false);
  useLayoutEffect(() => {
    historySession.current = history;
    closingNow.current = closing;
  }, [history, closing]);
  function replaceHistory(next: typeof history) {
    historySession.current = next;
    setHistory(next);
  }
  const reference = useRef<HTMLInputElement>(null), popup = useRef<HTMLInputElement>(null);
  const cancelling = useRef(false);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const active = !blocked && recentSearches.length > 0 && history?.mode === editMode;
  const popupActive = active && editMode === "popup";
  const { t } = useI18n(searchDefaults);
  const registered = useRegisteredIcon(searchIcon);
  const icon = registered ? createElement(registered) : searchIcon === "search" ? <IconSearch /> : null;
  const controls = useSearchInput(popupActive, {id,name,form,"aria-label":inputProps["aria-label"],tabIndex:inputProps.tabIndex,"aria-busy":inputProps["aria-busy"],"aria-hidden":inputProps["aria-hidden"]}, ariaLabel, renderLabel && !fields?.length ? undefined : label, loading);
  const [previous, setPrevious] = useState({editMode, blocked, count:recentSearches.length});
  if (previous.editMode !== editMode || previous.blocked !== blocked || previous.count !== recentSearches.length || (reading && closing)) {
    setPrevious({editMode, blocked, count:recentSearches.length});
    setClosing(editMode === "popup" && !reading && (history?.mode === "popup" || closing));
    setHistory(null);
  }
  const current = () => popupActive ? popup.current ?? reference.current : reference.current;
  const popupIsActive = useRef(popupActive);
  useLayoutEffect(() => { popupIsActive.current = popupActive; }, [popupActive]);
  const [focusAfterFieldChange, setFocusAfterFieldChange] = useState(false);
  useLayoutEffect(() => {
    if (!focusAfterFieldChange) return;
    setFocusAfterFieldChange(false);
    if (!blocked) (popupActive ? popup.current ?? reference.current : reference.current)?.focus();
  }, [focusAfterFieldChange, blocked, popupActive]);
  useImperativeHandle(ref, () => ({
    focus() {
      const field = popupIsActive.current ? popup.current ?? reference.current : reference.current;
      field?.focus();
    },
    blur() {
      // The popup field can still have focus while its close animation runs.
      const field = popup.current;
      if (field?.ownerDocument.activeElement === field) field?.blur();
      else reference.current?.blur();
    },
  }), []);
  useLayoutEffect(() => () => {
    historySession.current = null;
    closingNow.current = false;
    setHistory(null);
    setClosing(false);
    setFocusAfterFieldChange(false);
  }, []);
  function openHistory() {
    if (reference.current && !blocked && !closingNow.current && !historySession.current && recentSearches.length) {
      replaceHistory({ mode: editMode });
    }
  }
  function closeHistory() {
    if (historySession.current?.mode === "popup") {
      closingNow.current = true;
      setClosing(true);
    }
    replaceHistory(null);
  }
  function isCurrentHistory() {
    return active && historySession.current === history;
  }
  function submit(event: Event) { closeHistory(); control.submit(event); }
  function publishCommit(next: string | null, event: Event) {
    onCommit?.(next, event);
  }
  function retainFocusOnCancel(event: MouseEvent<HTMLElement>) {
    if (current() === event.currentTarget.ownerDocument.activeElement) event.preventDefault();
  }
  function cancel(event: Event) {
    if (blocked) return;
    const field = current();
    cancelling.current = true;
    try {
      closeHistory();
      control.cancel(event);
      settings.notify?.("change");
      field?.blur();
    } finally {
      cancelling.current = false;
    }
  }
  function select(item: string, event: Event) {
    if (!isCurrentHistory()) return;
    closeHistory();
    control.selectHistory(item,event);
    settings.notify?.("change");
  }
  const searchText = t("search.search"), cancelText = t("search.cancel");
  const editor = (inside: boolean) => {
    const attrs = inside ? controls.popup : controls.reference;
    return <InputInteractionContext.Provider value={{
      shouldCommitOnBlur: () => !cancelling.current,
      onProcessedInput: (_, next, event) => { onInput?.(next, event); openHistory(); },
    }}><Input {...inputProps} ref={inside ? popup : reference} id={attrs.id} name={attrs.name}
      form={attrs.form} tabIndex={attrs.tabIndex} aria-label={attrs["aria-label"]} aria-hidden={attrs["aria-hidden"]}
      aria-busy={attrs["aria-busy"]} className="mp-search__input" editMode="direct" readPretty={false} value={control.value} hint={false}
      disabled={merged.disabled} readOnly={merged.readOnly || (!inside && popupActive)}
      variant={variant} status={merged.status} loading={inside && loading && loadingMode === "line"} loadingMode={loadingMode}
      enterKeyHint={inputProps.enterKeyHint ?? "search"} placeholder={control.fieldPlaceholder ?? placeholder}
      prefix={prefix ?? (!inside && <button ref={searchButtonRef} type="button" className="mp-search__icon-button" aria-label={buttonText || searchText}
        disabled={blocked} onClick={event => submit(event.nativeEvent)}>{loading && loadingMode !== "line" ? <Loading size="sm"/> : <span className="mp-search__search-icon" aria-hidden="true">{icon}</span>}</button>)}
      suffix={suffix} onFocus={event => { if (!inside) openHistory(); onFocus?.(event); }} onBlur={onBlur}
      onClick={event => {
        const submitted = searchButtonRef.current?.contains(event.target as Node);
        inputProps.onClick?.(event);
        if (!inside && !submitted && !event.defaultPrevented) openHistory();
      }}
      onChange={(next,event) => control.propose(next, undefined, event.nativeEvent)}
      onCommit={(next,event) => publishCommit(next,event.nativeEvent)}
      onClear={event => { onClear?.(event); openHistory(); }}
      onPressEnter={event => { inputProps.onPressEnter?.(event); if (!event.defaultPrevented) submit(event.nativeEvent); }} /></InputInteractionContext.Provider>;
  };
  function fieldPrefix(inside: boolean) {
    if (fields?.length) return <FormFieldContext.Provider value={{...settings, register:undefined, notify:undefined, status:undefined, feedbackStatus:undefined}}>
      <DirectSelect className="mp-search__select" style={selectStyle} disabled={blocked} value={control.field}
        options={fields.map(item => ({value:item.value,label:item.label}))}
        aria-label={fields.find(item => item.value === control.field)?.label}
        onChange={(next,event) => {
          if (typeof next !== "string") return;
          if (historySession.current) replaceHistory({ mode: historySession.current.mode });
          control.selectField(next,event);
          settings.notify?.("change");
          setFocusAfterFieldChange(true);
        }}/>
    </FormFieldContext.Provider>;
    return (renderLabel || label) && <label className="mp-search__label" htmlFor={inside ? controls.popup.id : controls.reference.id}
      aria-hidden={!inside && popupActive || undefined}>{renderLabel ? renderLabel() : label}</label>;
  }
  if (reading) return <Input {...inputProps} id={id} ariaLabel={ariaLabel} className={className} style={style}
    value={control.value} readPretty loading={loading}
    renderRead={renderRead ? value => renderRead({ value, text: value ?? "" }) : undefined} />;
  const searchAction = searchButton || actionType === "search";
  const actionLabel = (searchButton ? buttonText : actionText) ?? (searchAction ? searchText : cancelText);
  return <div className={["mp-search mp--box", shape !== "default" && "mp-search--shape-"+shape, merged.disabled && "mp-search--disabled", className].filter(Boolean).join(" ")}
    style={{background,...style}} aria-busy={loading || undefined}>
    {editMode === "direct" && !!recentSearches.length && <Menu reference={anchor ?? undefined} open={active}
      disabled={blocked} onOpenChange={open => open ? openHistory() : closeHistory()} placement="bottom-start" autoFitPopupWidth
      popupClass="mp-search__history-menu" options={recentSearches.map(item => ({label:item,value:item}))}
      onSelect={(item,_option,event) => select(String(item),event.nativeEvent)}/>}
    <FieldDecorator ref={setAnchor} className="mp-search__field" style={{background:inputBackground}}
      size={merged.size} variant={variant} status={merged.status} disabled={merged.disabled}
      readOnly={merged.readOnly}
      loading={loading && loadingMode === "line"} loadingMode={loadingMode}>
      {fieldPrefix(false)}{editor(false)}
    </FieldDecorator>
    {(showAction || searchButton) && <Button variant="text" elevation={false} {...buttonProps} className={["mp-search__action",buttonProps?.className].filter(Boolean).join(" ")}
      aria-label={actionLabel || (searchAction ? searchText : cancelText)} disabled={blocked} loading={searchAction && loading && loadingMode !== "line"}
      onMouseDown={(event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
        if (buttonProps?.component === "a") buttonProps.onMouseDown?.(event as MouseEvent<HTMLAnchorElement>);
        else buttonProps?.onMouseDown?.(event as MouseEvent<HTMLButtonElement>);
        if (!searchAction) retainFocusOnCancel(event);
      }}
      onClick={(event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
        if (buttonProps?.component === "a") buttonProps.onClick?.(event as MouseEvent<HTMLAnchorElement>);
        else buttonProps?.onClick?.(event as MouseEvent<HTMLButtonElement>);
        if (event.defaultPrevented) return;
        if (searchAction) submit(event.nativeEvent); else cancel(event.nativeEvent); }}>
      {searchButton ? <>{buttonIcon ?? (!buttonText && icon)}{buttonContent ?? buttonText}</> : action ?? actionLabel}
    </Button>}
    {editMode === "popup" && <Popup open={popupActive} placement="top" overlay={false} transition="mp-fade" safeAreaInsetTop
      className="mp-search__popup" style={{width:"100vw",height:"100vh",overflow:"hidden"}} aria-label={t("search.history")}
      onOpenChange={open => open ? openHistory() : closeHistory()} onOpened={() => popup.current?.focus()}
      onClosed={() => { reference.current?.blur(); closingNow.current = false; setClosing(false); }}>
      <div className="mp-search__popup-content"><div className="mp-search__field">{fieldPrefix(true)}
        <TextEditorContext.Provider value={{ input: popup, canEdit: isCurrentHistory }}>
          {editor(true)}
        </TextEditorContext.Provider>
        <Button className="mp-search__cancel" variant="text" disabled={blocked} onMouseDown={retainFocusOnCancel} onClick={event => cancel(event.nativeEvent)}>{cancelText}</Button></div>
        <div className="mp-search__history">{recentSearches.map((item,index) => <button type="button" className="mp-search__history-item"
          key={index} disabled={blocked} onClick={event => select(item,event.nativeEvent)}>{item}</button>)}</div>
      </div>
    </Popup>}
  </div>;
});
export const Search = withPropsDefaults<SearchProps, SearchInstance>(SearchControl, searchProps);
