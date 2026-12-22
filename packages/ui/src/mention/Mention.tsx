"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { mentionProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { forwardRef, useImperativeHandle,useMemo,useRef,useState,type ReactNode } from "react";
import { useFormField,FormFieldContext,mergeDescription,useFieldEmptyValues } from "../form/context";
import { FieldEditor,type EditorOptions,type FieldEditorHandle } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { useInputGroup } from "../input/context";
import { optionCatalog,optionKey } from "../select/options";
import { parseMentionParts } from "./token-codec";
import { projectMentionParts } from "./token-edit";
import { MentionControl,type ControlProps,type MentionInstance } from "./MentionControl";
import { useMentionSource } from "./useMentionSource";

export interface MentionProps extends Omit<ControlProps,"value"|"onChange">,EditorOptions<string|null> {
  value?:string|null;
  defaultValue?:string;
  readPretty?:boolean;
  emptyText?:string;
  emptyValues?:readonly unknown[];
  renderRead?:(scope:{value:string|null;text:string})=>ReactNode;
  onValueChange?:(value:string|null)=>void;
  onChange?:(value:string|null)=>void;
}
const MentionComponent = forwardRef<MentionInstance, MentionProps>(function Mention({onValueChange,...props}, ref) {
  const {settings,controlId}=useFormField(props.id);
  useFieldEmptyValues(settings, props.emptyValues);
  const {disabled,readOnly,size}=useInputGroup(props);
  const mode=props.editMode ?? settings.editMode ?? "direct";
  const pretty=props.readPretty ?? settings.readPretty;
  const [fieldReference,setFieldReference]=useState<HTMLElement | null>(null);
  const disabledByFieldset=useFieldsetDisabled(pretty ? null : fieldReference);
  const [local,setLocal]=useState<string|null>(props.defaultValue ?? "");
  const value=props.value===undefined ? local : props.value;
  const editor=useRef<FieldEditorHandle>(null),control=useRef<MentionInstance>(null);
  const [localOpen,setLocalOpen]=useState(!!props.defaultOpen);
  const open=props.open ?? localOpen;
  const editorOpen=mode!=="direct" && open && !disabled && !disabledByFieldset && !readOnly && !pretty;
  const wasEditorOpen=useRef(editorOpen);
  const [requested,setRequested]=useState<string|null>();
  const minSearchLength=props.minSearchLength ?? 0;
  const query=requested===undefined ? (minSearchLength===0 ? "" : undefined) : requested ?? undefined;
  // Reset refresh to the initial query even when it is too short to load candidates.
  const sourceQuery=editorOpen && requested===undefined ? "" : query;
  const sourceBlocked=!!(disabled || disabledByFieldset || readOnly || pretty || !fieldReference);
  const source=useMentionSource(props.options,sourceQuery,props.searchDelay ?? 0,minSearchLength,sourceBlocked,props.onLoadError,
    () => !fieldsetDisablesControl(fieldReference));
  const {refresh}=source;
  const catalog=useMemo(()=>optionCatalog(source.items),[source.items]);
  const [cache,setCache]=useState(()=>new Map<string,string>());
  const [proposal,setProposal]=useState<{value:string|null;labels:Map<string,string>}>();
  const parts=useMemo(()=>props.atomic ? parseMentionParts(value ?? "") : [],[value,props.atomic]);
  const retained=new Map<string,string>();
  for (const part of parts) if (part.type==="mention") {
    const key=optionKey(part.value);
    const label=catalog.byKey.get(key)?.label ?? (proposal?.value===value ? proposal.labels.get(key) : undefined) ?? cache.get(key);
    if (label!==undefined) retained.set(key,label);
  }
  if (cache.size!==retained.size || [...retained].some(([key,label])=>cache.get(key)!==label)) setCache(retained);
  if (proposal) setProposal(undefined);
  const text=props.atomic ? projectMentionParts(parts,id=>catalog.byKey.get(optionKey(id))?.label ??
    props.fallbackOption?.(id)?.label ?? retained.get(optionKey(id)) ?? String(id)).map(span=>span.text).join("") : value ?? "";
  const draftLabels=useRef<Map<string,string> | undefined>(undefined);
  useLayoutEffect(() => {
    if (wasEditorOpen.current===editorOpen) return;
    wasEditorOpen.current=editorOpen;
    if (editorOpen) {
      setRequested(undefined);
    } else {
      draftLabels.current=undefined;
      setRequested(previous=>previous ? null : previous);
    }
  },[editorOpen]);
  const request=useMemo(()=> (next:string|undefined)=>setRequested(next ?? null),[]);
  const owner={source,query,request};
  const shared={...props,ref:control,id:controlId,disabled,readOnly,cachedLabels:cache,sourceOwner:owner,
    "aria-labelledby":props["aria-labelledby"] ?? settings.labelId,
    "aria-describedby":mergeDescription(props["aria-describedby"],settings.descriptionId)};
  useImperativeHandle(ref,()=>({focus(){
    if (pretty || disabled) return;
    if (control.current) control.current.focus(); else editor.current?.requestOpen();
  },blur(){control.current?.blur();},refresh}),[pretty,disabled,refresh]);
  function publish(next:string|null,labels?:Map<string,string>) {
    if (labels) setProposal({value:next,labels});
    if (props.value===undefined) setLocal(next);
    onValueChange?.(next);
    props.onChange?.(next);
    settings.notify?.("change");
  }
  function onOpenChange(open:boolean) {
    setLocalOpen(open);
    if (!open) {
      draftLabels.current=undefined;
      setRequested(previous=>previous ? null : previous);
    }
    props.onOpenChange?.(open);
  }
  const fieldSettings={...settings,register:undefined,registerEmptyValues:undefined,notify:undefined};
  if (pretty) {
    const empty=props.emptyValues ?? settings.emptyValues ?? ["",null,undefined];
    const readingText=empty.includes(value) ? props.emptyText ?? settings.emptyText ?? "-" : text;
    return <div className={fieldReadClass(size, settings.size, props.className)} style={props.style} id={controlId} aria-label={props["aria-label"]}
      aria-labelledby={shared["aria-labelledby"]} aria-describedby={shared["aria-describedby"]} aria-busy={shared.loading || undefined}>
      {props.renderRead ? props.renderRead({value,text:readingText}) : readingText}</div>;
  }
  if (mode==="direct") return <FormFieldContext.Provider value={fieldSettings}>
    <MentionControl {...shared} value={value} onChange={publish}
      onFieldChange={setFieldReference} disabledByFieldset={disabledByFieldset}
      onFocus={e=>{props.onFocus?.(e);settings.notify?.("focus");}} onBlur={e=>{props.onBlur?.(e);settings.notify?.("blur");}}
      onClear={e=>{props.onClear?.(e);settings.notify?.("clear");}}/>
  </FormFieldContext.Provider>;
  return <div ref={setFieldReference} className={["mp-mention", `mp-mention--${mode}`, "mp-field-presentation-host", props.className].filter(Boolean).join(" ")} style={props.style}>
    <FieldEditor intent="input" id={controlId} editorRef={editor} options={{...shared,editMode:mode,open,onOpenChange}} value={value} text={text}
      blocked={disabled || readOnly}
      publish={next=>publish(next,draftLabels.current)}
      renderField={(draft,update,pending,_confirm,_error,_select,_actions,_readDraft,canInteract)=><FormFieldContext.Provider value={{...fieldSettings,status:undefined,feedbackStatus:undefined}}>
        <MentionControl {...shared} className={undefined} style={undefined} inlineCandidates value={draft}
          disabled={disabled || pending} canInteract={canInteract} onChange={(next,labels)=>{draftLabels.current=labels;update(next);}}/>
      </FormFieldContext.Provider>}/>
  </div>;
});

export const Mention = withPropsDefaults<MentionProps, MentionInstance>(
  MentionComponent, mentionProps,
);
