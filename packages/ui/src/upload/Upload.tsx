"use client";
import { useControlledWarning } from "../_utils/use-controlled-warning";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {forwardRef,useCallback,useContext,useId,useImperativeHandle,useInsertionEffect,useRef,useState} from "react";
import {FieldEditor,type EditorOptions} from "../_components/FieldEditor";
import {FormFieldContext,mergeDescription,useFieldEmptyValues} from "../form/context";
import {DirectUpload,type DirectUploadProps} from "./DirectUpload";
import type {UploadExpose,UploadFileItem} from "./interfaces";

import {withPropsDefaults} from "../_utils/with-props-defaults";
import {uploadProps} from "./props";

type Files=UploadFileItem[] | null;
type UploadFieldProps = Omit<DirectUploadProps,"onChange"> & EditorOptions<Files> & {clearable?:boolean};
export type UploadProps = UploadFieldProps & (
  | ({emptyValue?:undefined} & Pick<DirectUploadProps,"onChange">)
  | {emptyValue:Files | (()=>Files); onChange?:(files:Files,changed?:UploadFileItem)=>void}
);
const empty:UploadFileItem[]=[];
function containsUrl(files:Files,url:string) {
  return !!files?.some(file=>file.url===url || file.thumbnailUrl===url);
}

const UploadControl=forwardRef<UploadExpose,UploadProps>(function UploadControl({editMode,readPretty,open,defaultOpen,onOpenChange,beforeCommit,openTriggerTarget,
  placeholder,clearable,...props},ref) {
  const form=useContext(FormFieldContext);
  useFieldEmptyValues(form, props.emptyValues);
  const controlled=props.value!==undefined;
  const [local,setLocal]=useState<Files>(()=>props.defaultValue ?? empty);
  const value=controlled ? props.value ?? null : local;
  const mode=editMode ?? form.editMode ?? "direct";
  const pretty=readPretty ?? form.readPretty ?? false;
  const disabled=props.disabled ?? form.disabled, readOnly=props.readOnly ?? form.readOnly;
  useControlledWarning({
    component: "Upload",
    controlled,
    hasOnChange: Boolean(props.onChange),
    interactive: !disabled && !readOnly && !pretty,
  });
  const deferred=mode!=="direct" && !pretty;
  const direct=useRef<UploadExpose>(null);
  const [preparing,setPreparing]=useState(false);
  const sessionRef=useRef(0);
  const [sessionEpoch,setSessionEpoch]=useState(0);
  const getSession=useCallback(()=>sessionRef.current,[]);
  const generated=useId(), id=props.id ?? generated;
  const register=form.register;
  useLayoutEffect(()=>deferred ? register?.(id) : undefined,[deferred,id,register]);

  // An accepted blob can outlive its draft control. Keep it until the
  // committed list drops it or the whole field unmounts.
  const current=useRef(value);
  const retained=useRef(new Set<string>());
  const live=useRef(true);
  const keepUrl=useCallback((url:string)=>{
    if(!live.current || !containsUrl(current.current,url))return false;
    retained.current.add(url);
    return true;
  },[]);
  useLayoutEffect(()=>{
    current.current=value;
    for(const url of retained.current)if(!containsUrl(value,url)){
      URL.revokeObjectURL(url);
      retained.current.delete(url);
    }
  });
  // The owner of accepted URLs survives Activity's layout-effect cleanup.
  useInsertionEffect(()=>{
    live.current=true;
    const urls=retained.current;
    return ()=>{
      live.current=false;
      for(const url of urls)URL.revokeObjectURL(url);
      urls.clear();
    };
  },[]);
  useImperativeHandle(ref,()=>({
    chooseFile:async()=>{await direct.current?.chooseFile();},
    replace:async(file,replacement)=>{await direct.current?.replace(file,replacement);},
    submit:async(file)=>{await direct.current?.submit(file);},
    retry:async(file)=>{await direct.current?.retry(file);},
    remove:async(file)=>{await direct.current?.remove(file);},
    abort:file=>direct.current?.abort(file),reset:()=>direct.current?.reset(),
    clearSuccess:()=>direct.current?.clearSuccess(),clearError:()=>direct.current?.clearError(),
    preview:file=>direct.current?.preview(file),closePreview:()=>direct.current?.closePreview(),
    getFiles:status=>direct.current?.getFiles(status) ??
      (current.current ?? []).filter(file=>!status || file.status===status).map(file=>({...file})),
  }),[]);
  function publish(files:UploadFileItem[],changed?:UploadFileItem) {
    if(!controlled)setLocal(files);
    props.onChange?.(files,changed);
  }
  if(!deferred)return <DirectUpload {...props} {...(!controlled && pretty && local===null ? {value:null} : {})} id={id} ref={direct} readPretty={pretty} keepUrl={keepUrl}
    defaultValue={local ?? empty} onChange={publish}/>;
  const text=(props.emptyValues ?? form.emptyValues)?.includes(value) ? props.emptyText ?? form.emptyText ?? "-" : value?.map(file=>file.name).filter(Boolean).join(", ") || props.emptyText || form.emptyText || placeholder;
  return <div className={["mp-upload", `mp-upload--${mode}`, "mp-field-presentation-host", props.className].filter(Boolean).join(" ")} style={props.style}><FieldEditor<Files> id={id} value={value} text={text} blocked={!!(disabled || readOnly)}
    options={{editMode:mode,open,defaultOpen,onOpenChange:next=>{
      if(!next){
        sessionRef.current+=1;
        setSessionEpoch(sessionRef.current);
      }
      onOpenChange?.(next);
    },beforeCommit,openTriggerTarget,placeholder,
      popupContainer:props.popupContainer,"aria-label":props["aria-label"],
      "aria-labelledby":props["aria-labelledby"] ?? (props["aria-label"] ? undefined : form.labelId),
      "aria-describedby":mergeDescription(props["aria-describedby"],form.descriptionId)}}
    valid={()=>!preparing} clear={clearable ? ()=>{
      const next=typeof props.emptyValue==="function" ? props.emptyValue() : props.emptyValue;
      return next===null ? null : next?.slice() ?? [];
    } : undefined} publish={candidate=>{
      if(candidate===null && props.emptyValue!==undefined) {
        if(!controlled)setLocal(null);
        props.onChange?.(null);
        form.notify?.("change");
        return;
      }
      const files=candidate ?? [];
      publish(files);
      form.notify?.("change");
    }}
    renderField={(draft,update,pending,_confirm,_error,_select,_actions,_readDraft,canInteract)=><FormFieldContext.Provider value={{descriptionId:form.descriptionId}}>
      <DirectUpload {...props} id={id} ref={direct} value={draft}
        disabled={pending} canInteract={canInteract} getSession={getSession} sessionEpoch={sessionEpoch} readOnly={false} readPretty={false} onChange={files => update(files)}
        onEditorPending={setPreparing} keepUrl={keepUrl}/>
    </FormFieldContext.Provider>}/></div>;
});
export const Upload=withPropsDefaults<UploadProps,UploadExpose>(UploadControl,uploadProps);
