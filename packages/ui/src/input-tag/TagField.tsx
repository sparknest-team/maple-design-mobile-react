"use client";
import { useSelectInputKeyDown } from "../select/use-select-input-key-down";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useCallback, useEffect, useId, useImperativeHandle, useRef, useState, type InputHTMLAttributes, type Ref, type ReactNode } from "react";
import { CandidateList } from "./CandidateList";
import { mergeDescription, useFormErrorDescription, useFormField } from "../form/context";
import { useTextEditorEvents } from "../_components/text-editor-events";
import { FieldDecorator } from "../_components/FieldDecorator";
import { InputFeedback } from "../input/InputFeedback";
import { useInputGroup } from "../input/context";
import { cloneEditorValue, sameEditorSnapshot } from "../_components/clone-editor-value";
import { FieldClearButton } from "../_components/FieldClearButton";
import { commonDefaults } from "../locale/defaults/common";
import { useI18n } from "../locale/runtime";
import type { InputProps } from "../input/props";
import { Trigger } from "../trigger";
import { SelectedTags, selectedTags, tagItems, type InputTagData, type TagLabels, type InputTagOption, type InputTagValue, type TagValue } from "./SelectedTags";

import { tagCandidates, useTagSearch, type PositionedCandidate, type TagCandidate, type TagOptionsLoader } from "./tag-search";

const defaultEmptyValues = [null, undefined, ""];

export interface TagFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>,"value"|"defaultValue"|"onChange"|"onSelect"|"multiple"|"size"|"prefix">, Omit<TagLabels,"options">, Pick<InputProps,"size"|"prefix"|"suffix"|"variant"|"status"|"hint"|"loadingMode"> {
  options?: TagLabels["options"] | TagOptionsLoader;
  minSearchLength?:number;
  searchDelay?:number;
  inlineCandidates?: boolean;
  localModel?: boolean;
  onResolveOptions?: (options: readonly InputTagOption[]) => void;
  autoCommitSingle?:boolean;
  clearable?: boolean;
  renderClearIcon?: InputProps["renderClearIcon"];
  emptyValue?: InputTagValue | (() => InputTagValue);
  emptyValues?: readonly unknown[];
  onClear?: (event: Event) => void;
  loading?:boolean;
  onSearch?: (query:string) => void;
  onLoadError?: (error:unknown) => void;
  onSelect?: (value:TagValue, option:TagCandidate) => void;
  ref?: Ref<HTMLInputElement>;
  value?: InputTagValue;
  defaultValue?: InputTagValue;
  multiple?: boolean;
  inputValue?: string;
  defaultInputValue?: string;
  retainInputValue?: boolean | {create?:boolean;blur?:boolean};
  uniqueValue?: boolean;
  maxTagCount?: number;
  tagNowrap?: boolean;
  renderLabel?: (data:InputTagData) => ReactNode;
  onChange?: (value:InputTagValue,event:Event) => void;
  onInputValueChange?: (text:string,event:Event) => void;
  onPressEnter?: (text:string,event:KeyboardEvent) => void;
  onRemove?: (value:TagValue | undefined,event:Event) => void;
}
export const TagField = forwardRef<HTMLInputElement, TagFieldProps & { canInteract?: () => boolean }>(function TagField({value,defaultValue,multiple = true,inputValue,defaultInputValue = "",retainInputValue = false,
  uniqueValue,maxTagCount,tagNowrap,renderLabel,options,cachedOptions,fieldNames,fallbackOption,formatLabel,
  minSearchLength = 1,searchDelay = 250,autoCommitSingle,loading,onSearch,onLoadError,onSelect,onResolveOptions,
  onChange,onInputValueChange,onPressEnter,onRemove,onKeyDown,onBlur,onFocus,disabled: disabledProp,readOnly: readOnlyProp,className,style,
  inlineCandidates,canInteract,localModel=value === undefined,id,size,variant,status,hint,prefix,suffix,loadingMode,placeholder,clearable,renderClearIcon,emptyValue,emptyValues,onClear,...attrs}, ref) {
  const { settings, controlId } = useFormField(id);
  const { describe } = useFormErrorDescription();
  const { t } = useI18n(commonDefaults);
  const group = useInputGroup({size,variant,status,hint,disabled:disabledProp,readOnly:readOnlyProp});
  const merged = {...group, hint: group.hint ?? true};
  const {disabled,readOnly} = merged;
  const [local,setLocal] = useState<InputTagValue>(defaultValue === undefined ? multiple ? [] : null : defaultValue);
  const [localText,setLocalText] = useState(defaultInputValue);
  const [composition,setComposition] = useState<string>();
  const composing = useRef(false), duplicate = useRef<string | undefined>(undefined);
  const text = inputValue ?? localText;
  const { acceptEditorEvent, editorEvents } = useTextEditorEvents(ref, () => composition ?? text, attrs);
  const latestText = useRef(text);
  useLayoutEffect(() => {latestText.current = text;}, [text, inputValue]);
  const rawValue = value === undefined ? local : value;
  // Old buttons keep their rendered indices until React commits the next tag list.
  const currentTags = useRef<{ value: InputTagValue; renderedIndices: Array<number | undefined> }>({
    value: rawValue, renderedIndices: [],
  });
  const resolvedEmptyValues = emptyValues ?? settings.emptyValues ?? defaultEmptyValues;
  function getItems(model: InputTagValue) {
    return resolvedEmptyValues.includes(model) ? [] : tagItems(model,multiple);
  }
  const items = getItems(rawValue);
  useLayoutEffect(() => {
    const rendered = resolvedEmptyValues.includes(rawValue) ? [] : tagItems(rawValue, multiple);
    currentTags.current = { value: rawValue, renderedIndices: rendered.map((_,index) => index) };
  }, [rawValue, localModel, multiple, resolvedEmptyValues]);
  const input = useRef<HTMLInputElement>(null);
  const [control, setControl] = useState<HTMLInputElement | null>(null);
  const attachInput = useCallback((node: HTMLInputElement | null) => {
    input.current = node;
    setControl(node);
  }, []);
  const disabledByFieldset = useFieldsetDisabled(control);
  const fieldDisabled = disabled || disabledByFieldset;
  const blocked = fieldDisabled || readOnly;
  const canUseField = useCallback(() =>
    !blocked && !fieldsetDisablesControl(input.current) && canInteract?.() !== false,
  [blocked, canInteract]);
  useLayoutEffect(() => {
    if (composing.current) {
      composing.current = false;
      setComposition(undefined);
    }
  }, [inputValue, blocked]);
  const [focused,setFocused] = useState(false);
  useLayoutEffect(() => () => setFocused(false), []);
  const [dismissed,setDismissed] = useState<{text:string; threshold:number}>();
  const dismissedAtEvent = useRef(dismissed);
  useLayoutEffect(() => { dismissedAtEvent.current = dismissed; }, [dismissed]);
  function setCandidateDismissal(next: typeof dismissed) {
    dismissedAtEvent.current = next;
    setDismissed(next);
  }
  const mirror = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const [inputWidth, setInputWidth] = useState(12);
  const mirrorText = (composition ?? text) || (items.length ? "" : placeholder);
  const hasOptions = options !== undefined;
  useImperativeHandle(ref, () => input.current!);
  useLayoutEffect(() => {
    if (mirror.current) setInputWidth(Math.max(12, mirror.current.offsetWidth));
  }, [mirrorText, hasOptions]);
  useLayoutEffect(() => {
    const node = mirror.current;
    const Observer = node?.ownerDocument.defaultView?.ResizeObserver;
    if (!node || !Observer) return;
    const observer = new Observer(() => {
      if (mirror.current === node) setInputWidth(Math.max(12, node.offsetWidth));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasOptions]);
  useLayoutEffect(() => {
    if (focused && inner.current) inner.current.scrollTop = inner.current.scrollHeight;
  }, [focused, text, items.length, hasOptions]);
  const [highlight,setHighlight] = useState<{query:string;key:string;index:number;keyboard:boolean}>();
  const requestedHighlight = useRef(highlight);
  useLayoutEffect(() => { requestedHighlight.current = highlight; }, [highlight]);
  function highlightCandidate(option: PositionedCandidate, keyboard: boolean) {
    const next = {query:text,key:option.key,index:option.position,keyboard};
    requestedHighlight.current = next;
    setHighlight(next);
  }
  const [selected,setSelected] = useState(new Map<TagValue,InputTagData>());
  const listId = useId();
  const threshold = Math.max(1,minSearchLength);
  useLayoutEffect(() => {
    if (!disabledByFieldset) return;
    const next = {text, threshold};
    dismissedAtEvent.current = next;
    setDismissed(next);
  }, [disabledByFieldset, text, threshold]);
  if (dismissed && (dismissed.text !== text || dismissed.threshold !== threshold)) setDismissed(undefined);
  function dismissCandidates() { setCandidateDismissal({text,threshold}); }
  const visible = options !== undefined && focused && !dismissed && !blocked && composition === undefined && text.length >= threshold;
  const candidatesAreOpen = useCallback(() => {
    const closed = dismissedAtEvent.current;
    return visible && canUseField() && !(closed?.text === text && closed.threshold === threshold);
  }, [visible, canUseField, text, threshold]);
  const search = useTagSearch(options,text,visible,threshold,searchDelay,candidatesAreOpen,onLoadError);
  useLayoutEffect(() => {
    if (typeof options === "function" && search.options.length) onResolveOptions?.(search.options);
  }, [options, search.options, onResolveOptions]);
  const busy = loading || search.loading;
  const {candidates,groups} = tagCandidates(search.options,fieldNames,typeof options === "function" ? "" : text);
  const enabled = candidates.filter(option=>!option.disabled);
  function activeCandidate(requested: typeof highlight) {
    if (requested?.query !== text) return enabled[0];
    return enabled.find(option => option.key === requested.key && option.position === requested.index) ??
      enabled.find(option => option.key === requested.key) ?? enabled[0];
  }
  const active = activeCandidate(highlight);
  const labels = {options:search.options,cachedOptions:cachedOptions ? new Map([...cachedOptions,...selected]) : selected,fieldNames,fallbackOption,formatLabel};
  const tags = selectedTags(items,labels);
  function getLatestTags() {
    return Object.is(currentTags.current.value, rawValue) ? tags : selectedTags(getItems(currentTags.current.value), labels);
  }
  const retain = typeof retainInputValue === "boolean" ? {create:retainInputValue,blur:retainInputValue} : retainInputValue;
  const searchHandler = useRef(onSearch);
  useLayoutEffect(() => {searchHandler.current = onSearch;},[onSearch]);
  const previousSearch = useRef({text,visible,threshold,focused});
  useEffect(() => {
    const previous = previousSearch.current;
    previousSearch.current = {text,visible,threshold,focused};
    const inputChanged = previous.text !== text || !previous.focused;
    const reopened = !previous.visible && previous.threshold === threshold;
    if (candidatesAreOpen() && (inputChanged || reopened)) searchHandler.current?.(text);
  },[text,visible,threshold,focused,candidatesAreOpen]);
  function select(option:TagCandidate,event:Event) {
    if (!candidatesAreOpen() || latestText.current !== text || busy || option.disabled ||
        (uniqueValue && getLatestTags().some(tag=>tag.value===option.value))) return;
    const data = {...option.raw,value:option.value,label:option.label,[fieldNames?.label ?? "label"]:option.label,closable:true};
    setSelected(previous=>new Map(previous).set(option.value,data));
    dismissCandidates();
    append(option.value,event);
    onSelect?.(option.value,option);
    edit("",event);
  }
  const auto = useRef<(() => void) | undefined>(undefined);
  useLayoutEffect(() => {
    auto.current = visible && !busy && !search.failed && autoCommitSingle && enabled.length === 1
      ? () => select(enabled[0]!,new Event("auto-commit")) : undefined;
  });
  useEffect(() => { auto.current?.(); });
  function append(tag:TagValue,event:Event) {
    const { value, renderedIndices } = currentTags.current;
    update(multiple ? [...getItems(value),tag] : tag, event,
      multiple ? [...renderedIndices, undefined] : [undefined]);
  }
  function update(next:InputTagValue,event:Event,renderedIndices:Array<number | undefined>) {
    if (localModel) currentTags.current = { value: next, renderedIndices };
    if (value === undefined) setLocal(next);
    onChange?.(next,event);
    settings.notify?.("change");
  }
  function edit(next:string,event:Event) {
    if (!canUseField()) return;
    if (inputValue === undefined) {
      latestText.current = next;
      setLocalText(next);
    }
    onInputValueChange?.(next,event);
  }
  function remove(index:number,event:Event,tags = getLatestTags()) {
    const tag = tags[index];
    if (!canUseField() || !tag?.closable) return;
    const next = getItems(currentTags.current.value).filter((_,i) => i !== index);
    update(multiple ? next : next[0] ?? null, event,
      currentTags.current.renderedIndices.filter((_,position) => position !== index));
    onRemove?.(tag.value,event);
  }

  function canHandleKey(event: React.KeyboardEvent<HTMLInputElement>) {
    return canUseField() && acceptEditorEvent(event) && !event.defaultPrevented &&
      !event.nativeEvent.defaultPrevented && !composing.current && !event.nativeEvent.isComposing && event.keyCode !== 229;
  }
  function readCandidateKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") return;
    const candidate = candidatesAreOpen() && !busy ? activeCandidate(requestedHighlight.current) : undefined;
    return JSON.stringify([latestText.current, candidate?.key]);
  }
  function appendText(currentText: string, event: KeyboardEvent) {
    if (!uniqueValue || !getLatestTags().some(tag => tag.value === currentText)) {
      append(currentText,event);
      if (options === undefined) onPressEnter?.(currentText,event);
      if (!retain.create) edit("",event);
    } else if (options === undefined) onPressEnter?.(currentText,event);
  }
  const handleCandidateEnter = useSelectInputKeyDown(visible, readCandidateKey, event => {
    onPressEnter?.(latestText.current, event.nativeEvent);
  }, event => {
    if (!canHandleKey(event)) return;
    event.preventDefault();
    const currentText = latestText.current;
    if (currentText !== text) return;
    const candidate = activeCandidate(requestedHighlight.current);
    if (candidatesAreOpen() && candidate && !busy) {
      select(candidate,event.nativeEvent);
      return;
    }
    if (busy || search.failed || (text.length >= threshold && candidates.length)) return;
    appendText(currentText,event.nativeEvent);
  }, composing);
  function handleFieldKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!canHandleKey(event)) return;
    const showing = candidatesAreOpen();
    if (showing && event.key === "Escape") {
      event.preventDefault();
      dismissCandidates();
      return;
    }
    if (visible && !showing && (event.key === "Enter" || event.key === "ArrowDown" || event.key === "ArrowUp")) return;
    if (showing && !busy && enabled.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      const currentCandidate = activeCandidate(requestedHighlight.current);
      const index = currentCandidate ? enabled.indexOf(currentCandidate) : -1;
      const next = enabled[(index + (event.key === "ArrowDown" ? 1 : -1) + enabled.length) % enabled.length]!;
      highlightCandidate(next,true);
      return;
    }
    const currentText = latestText.current;
    if (event.key === "Enter" && currentText) {
      if (options !== undefined) {
        handleCandidateEnter(event);
        if (!event.nativeEvent.defaultPrevented && canUseField()) event.preventDefault();
        return;
      }
      event.preventDefault();
      appendText(currentText,event.nativeEvent);
    }
    if (event.key === "Backspace" && !currentText) {
      const tags = getLatestTags();
      for (let index = tags.length - 1; index >= 0; index--) {
        if (tags[index]?.closable) { remove(index,event.nativeEvent,tags); break; }
      }
    }
  }
  const handleInputKeyDown = useSelectInputKeyDown(visible, readCandidateKey, onKeyDown, handleFieldKey, composing);
  function canClear(node: HTMLInputElement | null) {
    return !!node && !node.matches(":disabled") && clearable && !blocked && !composing.current &&
      canInteract?.() !== false && getItems(currentTags.current.value).length > 0;
  }
  const finishClear = useRef<((previous: InputTagValue, next: InputTagValue, wasMultiple: boolean, event: Event) => void) | null>(null);
  useLayoutEffect(() => {
    finishClear.current = (previous, next, wasMultiple, event) => {
      if (wasMultiple !== multiple || !canClear(input.current) || !sameEditorSnapshot(previous, currentTags.current.value)) return;
      update(Array.isArray(next) ? [...next] : next, event, getItems(next).map(() => undefined));
      onClear?.(event);
      settings.notify?.("clear");
    };
    return () => { finishClear.current = null; };
  });
  const clear = clearable && !blocked && items.length > 0 && <FieldClearButton label={t("common.clear")} renderIcon={renderClearIcon}
    onClear={event => {
      const node = input.current;
      if (!canClear(node)) return;
      const previous = cloneEditorValue(currentTags.current.value);
      const next = typeof emptyValue === "function" ? emptyValue() : emptyValue === undefined ? (multiple ? [] : null) : emptyValue;
      if (input.current === node && event.currentTarget.isConnected) {
        finishClear.current?.(previous, next, multiple, event.nativeEvent);
      }
    }}/>;
  const field = <div data-form-editor-id={controlId} className={className} style={style} onMouseDown={event => {
    const target = event.target as HTMLElement;
    if (fieldDisabled || fieldsetDisablesControl(input.current) || event.defaultPrevented || event.button !== 0 || !event.currentTarget.contains(target) ||
        target.closest('button,a,input,textarea,select,[role="button"]')) return;
    event.preventDefault();
    input.current?.focus();
  }}>
    <FieldDecorator {...merged} disabled={fieldDisabled} id={controlId} className={["mp-input-tag",items.length > 0 && "mp-input-tag--has-tag",
      prefix != null && "mp-input-tag--has-prefix",suffix != null && "mp-input-tag--has-suffix",readOnly && "mp-input-tag--readonly"].filter(Boolean).join(" ")}
      filled={!!items.length || !!text} focused={focused} composing={composition !== undefined}
      prefix={prefix} suffix={clear || suffix != null || settings.feedbackStatus ? <>{clear}{suffix}<InputFeedback status={settings.feedbackStatus} /></> : undefined}
      placeholder={placeholder} loading={busy} loadingMode={loadingMode}>
    <span ref={mirror} className="mp-input-tag__mirror" aria-hidden="true">{mirrorText}</span>
    <span ref={inner} className="mp-input-tag__inner">
    <SelectedTags tags={tags} blocked={blocked} maxTagCount={maxTagCount} tagNowrap={tagNowrap} renderLabel={renderLabel}
      onRemove={(renderedIndex,event) => remove(currentTags.current.renderedIndices.indexOf(renderedIndex), event)}/>
    <input {...attrs} {...editorEvents} id={controlId} style={{width: inputWidth}} placeholder={items.length || merged.hint ? undefined : placeholder} aria-invalid={merged.status === "danger" ? true : attrs["aria-invalid"]}
      aria-describedby={describe(mergeDescription(attrs["aria-describedby"]))} className="mp-input-tag__input" ref={attachInput} role={options !== undefined ? "combobox" : attrs.role}
      aria-autocomplete={options !== undefined ? "list" : attrs["aria-autocomplete"]} aria-expanded={options !== undefined ? visible : attrs["aria-expanded"]}
      aria-controls={visible ? listId : attrs["aria-controls"]} aria-activedescendant={visible && !busy && active ? listId+"-option-"+active.position : attrs["aria-activedescendant"]}
      aria-busy={busy || attrs["aria-busy"]} onFocus={event => {if (fieldDisabled || fieldsetDisablesControl(event.currentTarget)) return;setFocused(true);setCandidateDismissal(undefined);onFocus?.(event);settings.notify?.("focus");}} disabled={fieldDisabled} readOnly={readOnly} value={composition ?? text}
      onCompositionStart={event => {
        if (!acceptEditorEvent(event)) return;
        if (!blocked && !fieldsetDisablesControl(event.currentTarget)) {composing.current = true; duplicate.current = undefined; setComposition(event.currentTarget.value);}
        attrs.onCompositionStart?.(event);
      }}
      onCompositionEnd={event => {
        if (!acceptEditorEvent(event)) return;
        if (composing.current) {
          composing.current = false; setComposition(undefined);
          if (!blocked) {duplicate.current = event.currentTarget.value; edit(event.currentTarget.value,event.nativeEvent);}
        } else {
          // Some IMEs finish after the owner has replaced or locked the editor.
          duplicate.current = event.currentTarget.value;
          event.currentTarget.value = text;
        }
        if (acceptEditorEvent(event)) attrs.onCompositionEnd?.(event);
      }}
      onChange={event => {
        if (blocked || fieldsetDisablesControl(event.currentTarget) || !acceptEditorEvent(event)) return;
        const next = event.currentTarget.value;
        if (composing.current) {setComposition(next); return;}
        if ((event.nativeEvent as InputEvent).isComposing) return;
        const repeated = duplicate.current === next;
        duplicate.current = undefined;
        if (!repeated) edit(next,event.nativeEvent);
      }}
      onBlur={event => { setFocused(false); if (!blocked && !retain.blur && latestText.current) edit("",event.nativeEvent); onBlur?.(event);settings.notify?.("blur"); }}
      onKeyDown={event => {
        if (acceptEditorEvent(event)) handleInputKeyDown(event);
      }}/>
    </span>
    </FieldDecorator>
  </div>;
  if (options === undefined) return field;
  const list = <CandidateList inline={inlineCandidates} id={listId} groups={groups} busy={Boolean(busy)} active={active} scrollActive={highlight?.query !== text || highlight.keyboard}
    onHighlight={option=>{if (candidatesAreOpen()) highlightCandidate(option,false);}} onSelect={select}/>;
  if (inlineCandidates) return <>{field}{visible && list}</>;
  return <Trigger trigger="focus" placement="bottom-start" unmountOnClose preventFocus autoFitPopupWidth updateAtScroll
    popupOffset={4} closeOnClickReference={false} open={visible} onOpenChange={open=>{if (!open) dismissCandidates();}}
    content={list}>{field}</Trigger>;
});
