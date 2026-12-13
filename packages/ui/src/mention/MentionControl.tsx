"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { fieldsetDisablesControl } from "../_utils/use-fieldset-disabled";
import { forwardRef, useCallback, useId, useImperativeHandle, useMemo, useRef, useState, type AriaAttributes, type CSSProperties, type ClipboardEvent, type FocusEvent, type CompositionEvent, type ReactNode, type Ref, type SyntheticEvent, type KeyboardEvent } from "react";
import { TextEditorContext } from "../_components/text-editor-events";
import { Input,type InputProps } from "../input";
import { Textarea } from "../textarea";
import { useInputGroup } from "../input/context";
import { Trigger,type TriggerInstance } from "../trigger";
import { SelectMenu } from "../select/SelectMenu";
import { filterOptions, optionCatalog, optionKey, type OptionEntry, type OptionInfo } from "../select/options";
import { useSelectInputKeyDown } from "../select/use-select-input-key-down";
import { useSelectNavigation } from "../select/useSelectNavigation";
import { useMentionSource, type MentionOptions } from "./useMentionSource";
import { MentionMeasure } from "./MentionMeasure";
import { AtomicSelection } from "./AtomicSelection";
import { AtomicOverlay } from "./AtomicOverlay";
import { useMentionHistory } from "./useMentionHistory";
import { findMentionQuery, insertAtomicMention, insertPlainMention, type MentionQuery } from "./query";
import { isMentionFieldFocused } from "./field-focus";
import { parseMentionParts, serializeMentionParts, type MentionPart, type MentionTokenValue } from "./token-codec";
import { diffMentionText, projectMentionParts, replaceMentionRange, sliceMentionRange, remapMentionOffset, type MentionSpan } from "./token-edit";

type Field = HTMLInputElement | HTMLTextAreaElement;
export interface MentionInstance {focus():void; blur():void; refresh():Promise<void>}
export interface ControlProps extends AriaAttributes, Pick<InputProps, "name" | "form" | "required" | "size" | "variant" | "status" | "error"> {
  ref?: Ref<MentionInstance>;
  id?:string;
  className?:string;
  style?:CSSProperties;
  placeholder?:string;
  leading?:ReactNode;
  suffix?:ReactNode;
  renderClearIcon?:InputProps["renderClearIcon"];
  renderOption?:(info:OptionInfo)=>ReactNode;
  onFocus?:(event:FocusEvent<Field>)=>void;
  onBlur?:(event:FocusEvent<Field>)=>void;
  onKeyDown?:(event:KeyboardEvent<Field>)=>void;
  value: string | null;
  options?: MentionOptions;
  searchDelay?: number;
  autoCommitSingle?: boolean;
  onLoadError?: (error:unknown)=>void;
  prefix?: string | string[];
  split?: string;
  atomic?: boolean;
  fallbackOption?: (value:MentionTokenValue)=>{label?:string} | null | undefined;
  type?: "input" | "textarea";
  minSearchLength?: number;
  disabled?: boolean;
  readOnly?: boolean;
  loading?: boolean;
  clearable?: boolean;
  emptyValue?: string | null | (()=>string | null);
  "aria-label"?: string;
  onChange(value:string|null,labels?:Map<string,string>):void;
  onSelect?(value:OptionInfo["value"]):void;
  onSearch?(text:string,prefix:string):void;
  onClear?(event:Event):void;
}
function enabledOptions(entries: readonly OptionEntry[]): OptionInfo[] {
  return entries.flatMap(entry=>"options" in entry ? enabledOptions(entry.options) : entry.disabled ? [] : [entry]);
}
interface InternalProps extends ControlProps {
  canInteract?: (allowComposition?: boolean) => boolean;
  cachedLabels?:Map<string,string>;
  inlineCandidates?: boolean;
  onFieldChange?: (field: Field | null) => void;
  disabledByFieldset?: boolean;
  popupContainer?:string|HTMLElement|false;
  sourceOwner?:{source:ReturnType<typeof useMentionSource>;query:string|undefined;request:(query:string|undefined)=>void};
}
export const MentionControl = forwardRef<MentionInstance, InternalProps>(function MentionControl(props, ref) {
  const {value,options,atomic=false,prefix="@",split=" ",minSearchLength=0,type="input"}=props;
  const field=useRef<Field>(null);
  const {canInteract,inlineCandidates,onFieldChange,disabledByFieldset}=props;
  const attachField=useCallback((node:Field | null)=>{
    field.current=node;
    onFieldChange?.(node);
  },[onFieldChange]);
  function disabledAtEvent() { return fieldsetDisablesControl(field.current); }
  const textEditor=canInteract ? {input:attachField,canEdit:()=>canInteract(true)} : undefined;
  const [marker,setMarker]=useState<HTMLSpanElement|null>(null);
  const trigger=useRef<TriggerInstance>(null);
  const [isComposing,setIsComposing]=useState(false);
  const composing=useRef(false);
  const compositionRange=useRef<{model:string;display:string;spans:MentionSpan[];start:number;end:number} | undefined>(undefined);
  const [pendingQuery,setQuery]=useState<(MentionQuery & {model:string}) | null>();
  const invalidatedQuery=useRef<MentionQuery | undefined>(undefined);
  const [viewport,setViewport]=useState<HTMLDivElement|null>(null);
  const caret=useRef<{model:string;offset:number} | undefined>(undefined);
  const history=useMentionHistory(value,atomic);
  const clearEvent=useRef<Event|undefined>(undefined);
  const navigated=useRef(false);
  const {disabled:configuredDisabled,readOnly}=useInputGroup(props);
  const disabled=disabledByFieldset || configuredDisabled;
  useLayoutEffect(()=>{
    if (!disabledByFieldset) return;
    invalidatedQuery.current=undefined;
    composing.current=false;
    compositionRange.current=undefined;
    caret.current=undefined;
    setQuery(null);
    setIsComposing(false);
  },[disabledByFieldset]);
  const id=useId();
  const model=value ?? "";
  const query=pendingQuery?.model===model && pendingQuery.text.length>=minSearchLength ? pendingQuery : undefined;
  const owner=props.sourceOwner;
  const requested=disabledByFieldset ? undefined : query?.text ?? (pendingQuery===undefined && minSearchLength===0 ? owner ? owner.query : "" : undefined);
  const localSource=useMentionSource(owner ? undefined : options,requested,props.searchDelay ?? 0,minSearchLength,!!(disabled || readOnly),props.onLoadError);
  const source=owner?.source ?? localSource;
  const request=owner?.request;
  useLayoutEffect(()=>{request?.(requested);},[request,requested]);
  useImperativeHandle(ref,()=>({focus:()=>field.current?.focus(),blur:()=>field.current?.blur(),refresh:source.refresh}),[source.refresh]);
  const busy=!!props.loading || source.loading || !!(owner && source.remote && owner.query!==requested);
  const catalog=useMemo(()=>optionCatalog(source.items),[source.items]);
  const [labels,setLabels]=useState(()=>new Map<string,string>(props.cachedLabels));
  const {fallbackOption}=props;
  const spans=useMemo(()=>atomic ? projectMentionParts(parseMentionParts(model),id=>{
    const key=optionKey(id);
    return catalog.byKey.get(key)?.label ?? fallbackOption?.(id)?.label ?? labels.get(key) ?? String(id);
  }) : [],[atomic,model,catalog,fallbackOption,labels]);
  const display=atomic ? spans.map(span=>span.text).join("") : model;
  {
    const retained=new Map<string,string>();
    for (const span of spans) if (span.part.type==="mention") {
      const key=optionKey(span.part.value);
      const label=catalog.byKey.get(key)?.label ?? labels.get(key);
      if (label!==undefined) retained.set(key,label);
    }
    if (retained.size!==labels.size || [...retained].some(([key,label])=>labels.get(key)!==label)) setLabels(retained);
  }
  useLayoutEffect(()=>{
    const pending=caret.current;
    caret.current=undefined;
    if (pending?.model===model && isMentionFieldFocused(field.current))
      field.current?.setSelectionRange(pending.offset,pending.offset);
  });
  const entries=useMemo(()=>filterOptions(catalog.entries,query?.text ?? "",!source.remote,["label","value"]),[catalog,query,source.remote]);
  const open=!!query && !disabled && !readOnly && (!!entries.length || busy);
  function closeQuery() {
    invalidatedQuery.current=query;
    setQuery(null);
  }
  function updateQuery(next:string,offset:number,nextSpans=spans,expectedModel=next) {
    if (disabledAtEvent()) return;
    invalidatedQuery.current=query;
    const found=findMentionQuery(next,offset,prefix,split,minSearchLength,nextSpans);
    setQuery(found ? {...found,model:expectedModel} : null);
    navigated.current=false;
    if (found) props.onSearch?.(found.text,found.prefix);
  }
  function snapshot() { return {value,caret:field.current?.selectionStart ?? 0,labels}; }
  function project(parts:readonly MentionPart[],remembered=labels) {
    return projectMentionParts(parts,id=>catalog.byKey.get(optionKey(id))?.label ??
      fallbackOption?.(id)?.label ?? remembered.get(optionKey(id)) ?? String(id));
  }
  function writeParts(parts:MentionPart[],offset:number) {
    if (disabledAtEvent()) return;
    const updated=serializeMentionParts(parts);
    if (updated===model) return;
    history.record(snapshot(),updated);
    caret.current={model:updated,offset};
    props.onChange(updated,labels);
    const nextSpans=project(parts);
    updateQuery(nextSpans.map(span=>span.text).join(""),offset,nextSpans,updated);
  }
  function copy(event:ClipboardEvent<Field>,cut:boolean) {
    if (!atomic || !event.clipboardData || cut && (readOnly || disabled || disabledAtEvent() || canInteract?.() === false)) return;
    const start=event.currentTarget.selectionStart ?? 0,end=event.currentTarget.selectionEnd ?? start;
    if (start===end) return;
    const parts=sliceMentionRange(spans,start,end);
    event.clipboardData.setData("text/plain",project(parts).map(span=>span.text).join(""));
    event.clipboardData.setData("application/x-cedar-mention",serializeMentionParts(parts));
    event.preventDefault();
    if (cut) {
      const edit=replaceMentionRange(spans,start,end,[]);
      writeParts(edit.parts,edit.start);
    }
  }
  function paste(event:ClipboardEvent<Field>) {
    if (!atomic || readOnly || disabled || disabledAtEvent() || canInteract?.() === false || !event.clipboardData) return;
    const start=event.currentTarget.selectionStart ?? 0,end=event.currentTarget.selectionEnd ?? start;
    const markup=event.clipboardData.getData("application/x-cedar-mention");
    if (!markup && !spans.some(span=>span.part.type==="mention" && start<span.end && end>span.start)) return;
    const text=event.clipboardData.getData("text/plain");
    const parts:MentionPart[]=markup ? parseMentionParts(markup) : text ? [{type:"text",text}] : [];
    const edit=replaceMentionRange(spans,start,end,parts);
    event.preventDefault();
    writeParts(edit.parts,edit.start+project(parts).reduce((sum,span)=>sum+span.text.length,0));
  }
  function change(next:string|null,event:SyntheticEvent<HTMLElement>) {
    if (disabled || readOnly || disabledAtEvent() || canInteract?.(true) === false) return;
    if (event.currentTarget.tagName==="BUTTON") {
      if (atomic) history.record(snapshot(),next);
      closeQuery();
      props.onChange(next,labels);
      if (clearEvent.current) props.onClear?.(clearEvent.current);
      clearEvent.current=undefined;
      return;
    }
    const text=next ?? "";
    if (!atomic) {
      updateQuery(text,field.current?.selectionStart ?? text.length);
      props.onChange(next);
      return;
    }
    const range=compositionRange.current;
    compositionRange.current=undefined;
    if (range && range.model!==model) return;
    const previous=range?.display ?? display;
    const diff=diffMentionText(previous,text);
    const suffix=range ? previous.slice(range.end) : "";
    const matched=range && text.startsWith(previous.slice(0,range.start)) && text.endsWith(suffix);
    const start=matched ? range.start : diff.start,end=matched ? range.end : diff.end;
    const inserted=matched ? text.slice(start,text.length-suffix.length) : diff.text;
    const oldSpans=range?.spans ?? spans;
    const edit=replaceMentionRange(oldSpans,start,end,inserted ? [{type:"text",text:inserted}] : []);
    let offset=edit.start+inserted.length;
    if (range) {
      const before=projectMentionParts(edit.parts,id=>{
        const entry=oldSpans.find(span=>span.part.type==="mention" && Object.is(span.part.value,id));
        return entry?.part.type==="mention" ? entry.text.slice((entry.part.prefix ?? "@").length) : String(id);
      });
      offset=remapMentionOffset(before,project(edit.parts),offset);
    }
    writeParts(edit.parts,offset);
  }
  function choose(option:OptionInfo) {
    if (!query || query===invalidatedQuery.current || disabled || readOnly || busy || option.disabled || disabledAtEvent() || props.canInteract?.() === false) return;
    const id=option.value;
    if (atomic && (id===undefined || typeof id==="object" || (typeof id==="number" && !Number.isFinite(id)))) return;
    const next=atomic ? insertAtomicMention(spans,query,id as MentionTokenValue,option.label)
      : insertPlainMention(display,query,String(id),split);
    if (atomic) {
      history.record(snapshot(),next.model);
      setLabels(previous=>new Map(previous).set(option.key,option.label));
    }
    closeQuery();
    caret.current={model:next.model,offset:next.caret};
    props.onSelect?.(id);
    props.onChange(next.model,atomic ? new Map(labels).set(option.key,option.label) : undefined);
  }
  useLayoutEffect(()=>{
    const node=field.current;
    if (!props.autoCommitSingle || !open || busy || !query || !node || composing.current ||
      !isMentionFieldFocused(node) || node.selectionStart!==query.end || node.selectionEnd!==query.end) return;
    const enabled=enabledOptions(entries);
    if (enabled.length!==1) return;
    let current=true;
    queueMicrotask(()=>{
      if (current && !composing.current && isMentionFieldFocused(node) &&
        node.selectionStart===query.end && node.selectionEnd===query.end) choose(enabled[0]);
    });
    return ()=>{current=false;};
  });
  const previousMinimum=useRef(minSearchLength);
  useLayoutEffect(()=>{
    if (previousMinimum.current===minSearchLength) return;
    previousMinimum.current=minSearchLength;
    const node=field.current;
    if (!node || composing.current || disabled || readOnly || !isMentionFieldFocused(node)) return;
    const offset=node.selectionStart ?? 0;
    let current=true;
    queueMicrotask(()=>{if (current) updateQuery(display,offset,spans,model);});
    return ()=>{current=false;};
  });
  const nav=useSelectNavigation({entries,open,loading:busy,disabled:disabled||readOnly,enterToOpen:false,
    listId:id,viewport,onChoose:choose,onOpenChange:next=>{if(!next)closeQuery();}});
  function restoreHistory(forward:boolean) {
    const entry=history.peek(forward);
    if (entry) {
      history.record(snapshot(),entry.value,forward ? "redo" : "undo");
      setLabels(entry.labels);
      const next=entry.value ?? "";
      caret.current={model:next,offset:entry.caret};
      props.onChange(entry.value,entry.labels);
      const restored=project(parseMentionParts(next),entry.labels);
      updateQuery(restored.map(span=>span.text).join(""),entry.caret,restored,next);
    }
  }
  useLayoutEffect(()=>{
    const node=field.current;
    if (!node || !atomic || disabled || readOnly) return;
    function beforeInput(native:Event) {
      const event=native as InputEvent;
      if (disabledAtEvent() || canInteract?.(true) === false) {
        event.preventDefault();
        return;
      }
      if (!node || !event.cancelable || event.defaultPrevented || event.isComposing || composing.current) return;
      if (event.inputType==="historyUndo" || event.inputType==="historyRedo") {
        event.preventDefault();
        restoreHistory(event.inputType==="historyRedo");
        return;
      }
      const deleting=event.inputType.startsWith("delete");
      const inserting=event.inputType==="insertText" && event.data!==null;
      if (!deleting && !inserting) return;
      let start=node.selectionStart ?? 0,end=node.selectionEnd ?? start;
      if (start===end && (event.inputType==="deleteContentBackward" || event.inputType==="deleteContentForward")) {
        const token=spans.find(span=>span.part.type==="mention" && (event.inputType==="deleteContentBackward" ?
          span.start<start && start<=span.end : span.start<=start && start<span.end));
        if (token) {start=token.start;end=token.end;}
      }
      if (!spans.some(span=>span.part.type==="mention" && start<span.end && end>span.start)) return;
      event.preventDefault();
      const text=inserting ? event.data ?? "" : "";
      const edit=replaceMentionRange(spans,start,end,text ? [{type:"text",text}] : []);
      writeParts(edit.parts,edit.start+text.length);
    }
    node.addEventListener("beforeinput",beforeInput);
    return ()=>node.removeEventListener("beforeinput",beforeInput);
  });
  function exactOption(event: KeyboardEvent<Field>) {
    if (event.key !== "Enter" || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      !open || busy || source.remote || navigated.current) return;
    const matches = [...catalog.byKey.values()].filter(option =>
      !option.disabled && String(option.value).toLowerCase() === query?.text.toLowerCase());
    return matches.length === 1 ? matches[0] : undefined;
  }
  function keyDown(event:KeyboardEvent<Field>) {
    if (disabled || readOnly || disabledAtEvent() || event.defaultPrevented || canInteract?.() === false) return;
    if (atomic) {
      const key=event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && (key==="z" || key==="y")) {
        event.preventDefault();
        const forward=key==="y" || event.shiftKey;
        restoreHistory(forward);
        return;
      }
      const node=event.currentTarget,start=node.selectionStart ?? 0;
      const erase=key==="backspace" || key==="delete";
      const arrow=(key==="arrowleft" || key==="arrowright") && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey;
      if (start===node.selectionEnd && (erase || arrow)) {
        const rtl=arrow && node.ownerDocument.defaultView?.getComputedStyle(node).direction==="rtl";
        const backward=erase ? key==="backspace" : (key==="arrowleft")!==rtl;
        const token=spans.find(span=>span.part.type==="mention" &&
          (backward ? span.start<start && start<=span.end : span.start<=start && start<span.end));
        if (token) {
          event.preventDefault();
          if (erase) {
            const edit=replaceMentionRange(spans,token.start,token.end,[]);
            writeParts(edit.parts,edit.start);
          } else {
            const offset=backward ? token.start : token.end;
            node.setSelectionRange(offset,offset);
          }
          return;
        }
      }
    }
    if (query===invalidatedQuery.current) return;
    if (query?.text && atomic && !entries.length && !busy && event.key==="Enter" &&
      !event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey && fallbackOption) {
      const record=fallbackOption(query.text);
      if (record) {
        event.preventDefault();
        const option=optionCatalog([{value:query.text,label:record.label ?? query.text}]).entries[0];
        if ("key" in option) choose(option);
      }
      return;
    }
    if (!open) return;
    if (event.key==="ArrowDown" || event.key==="ArrowUp") navigated.current=true;
    const exact = exactOption(event);
    if (exact) {
      event.preventDefault();
      choose(exact);
      return;
    }
    nav.keyDown(event);
  }
  const handleInputKeyDown = useSelectInputKeyDown(open, event => exactOption(event)?.key ?? nav.readActiveKey(), props.onKeyDown, keyDown, composing);
  function handleFieldKeyDown(event: KeyboardEvent<Field>) {
    if (disabledAtEvent() || canInteract?.(true) === false) return;
    handleInputKeyDown(event);
  }
  const shared={value:display,id:props.id,placeholder:props.placeholder,disabled,readOnly,size:props.size,variant:props.variant,status:props.status,error:props.error,clearable:props.clearable,renderClearIcon:props.renderClearIcon,emptyValue:props.emptyValue,loading:busy,
    name:props.name,form:props.form,required:props.required,
    "aria-invalid":props["aria-invalid"],"aria-errormessage":props["aria-errormessage"],"aria-required":props["aria-required"],
    editMode:"direct" as const,onChange:change,onClear:(e:SyntheticEvent<HTMLElement>)=>{clearEvent.current=e.nativeEvent;},
    onCopy:(e:ClipboardEvent<Field>)=>copy(e,false),onCut:(e:ClipboardEvent<Field>)=>copy(e,true),onPaste:paste,
    onCompositionStart:(e:CompositionEvent<Field>)=>{
      composing.current=true;
      if (atomic) {
        setIsComposing(true);
        const start=e.currentTarget.selectionStart ?? 0;
        compositionRange.current={model,display,spans,start,end:e.currentTarget.selectionEnd ?? start};
      }
    },onCompositionEnd:()=>{composing.current=false;setIsComposing(false);},
    onFocus:props.onFocus,onBlur:(e:FocusEvent<Field>)=>{closeQuery();props.onBlur?.(e);},onKeyDown:handleFieldKeyDown,"aria-label":props["aria-label"],"aria-labelledby":props["aria-labelledby"],"aria-describedby":props["aria-describedby"],"aria-autocomplete":"list" as const,
    "aria-haspopup":"listbox" as const,"aria-controls":open?id:undefined,"aria-activedescendant":open&&!busy?nav.activeId:undefined};
  const showOverlay=atomic && !isComposing && spans.some(span=>span.part.type==="mention");
  const candidates = <div className={inlineCandidates ? "mp-select-dropdown mp-input-editor__candidates" : "mp-select-dropdown mp-mention-dropdown"}
    onMouseDown={event=>event.preventDefault()}>
    <SelectMenu renderOptionInfo={props.renderOption} id={id} entries={entries} selected={new Set()} activeKey={nav.activeKey} onActive={nav.setActive}
      onChoose={choose} presentation={{}} scrollActive={nav.scrollActive} busy={busy}
      viewportRef={setViewport} onInteract={nav.cancelInitialScroll}/>
  </div>;
  const control = <div className={["mp-mention",atomic && "mp-mention-atomic",showOverlay && "mp-mention-atomic--overlay",disabled && atomic && "mp-mention-atomic--disabled",props.className].filter(Boolean).join(" ")} style={props.style}>
      <TextEditorContext.Provider value={textEditor}>
        {type==="input" ? <Input {...shared} prefix={props.leading} suffix={props.suffix} ref={attachField} role="combobox" aria-expanded={open}/>
          : <Textarea {...shared} ref={attachField} role="textbox" aria-multiline/>}
      </TextEditorContext.Provider>
      {!inlineCandidates && type==="textarea" && open && query && <MentionMeasure field={field} trigger={trigger} marker={setMarker}
        text={display} start={query.start} prefix={query.prefix}/>}
      {atomic && <AtomicSelection field={field} model={model} spans={spans} composing={isComposing}/>}
      {showOverlay && <AtomicOverlay spans={spans} field={field}/>}
    </div>;
  if (inlineCandidates) return <>{control}{open && candidates}</>;
  return <Trigger ref={trigger} reference={type==="textarea" && marker ? marker : undefined}
    popupOffset={4} updateAtScroll preventFocus popupContainer={props.popupContainer} trigger={[]} open={open}
    placement="bottom-start" onOpenChange={next=>{if(!next)closeQuery();}}
    autoFitPopupWidth={type==="input"} content={candidates}>
    {control}
  </Trigger>;
});
