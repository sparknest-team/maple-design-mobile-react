"use client";
import {Loading} from "../loading/Loading";
import {elevationClass, type SemanticStatus} from "../utils/constants";
import {useRippleRef} from "../ripple";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {Fragment,forwardRef,useCallback,useImperativeHandle,useRef,useState,type AriaAttributes,type ReactNode,type Ref} from "react";
import {useFormField,mergeDescription,useFormErrorDescription} from "../form/context";
import {fieldReadClass} from "../_components/field-edit-mode";
import {useI18n} from "../locale-provider/LocaleProvider";
import {ImagePreviewGroup} from "../image";
import {Popup,type PopupProps} from "../popup";
import {formatVideoDuration,isVideo} from "./utils/video-duration";
import {useUploadTrigger} from "./use-upload-trigger";
import {useUploadControl,type UploadUseUploaderOptions} from "./use-uploader";
import type {UploadCapture,UploadItemSlotProps,UploadExpose,UploadFileItem,UploadListType,UploadImageFit,UploadPreviewEvent,UploadRequestChoose,UploadStyleProps,UploadTriggerPosition,UploadTriggerSlotProps} from "./interfaces";

export interface DirectUploadProps extends Omit<UploadUseUploaderOptions,"onPreview">,UploadStyleProps,AriaAttributes {
  id?:string;
  ref?:Ref<UploadExpose>;
  status?:SemanticStatus;
  readPretty?:boolean;
  emptyText?:string;
  emptyValues?:readonly unknown[];
  renderRead?:(scope:{value:UploadFileItem[]|null;text:string})=>ReactNode;
  preview?:boolean;
  showPreviewButton?:boolean;
  listType?:UploadListType;
  imageFit?:UploadImageFit;
  popupContainer?:PopupProps["popupContainer"];
  onPreview?:(file:UploadFileItem,event:UploadPreviewEvent)=>void;
  capture?:UploadCapture;
  draggable?:boolean;
  elevation?:boolean|number;
  ripple?:boolean;
  reupload?:boolean;
  requestChoose?:UploadRequestChoose;
  initialTriggerInteractive?:boolean;
  renderTrigger?:(scope:UploadTriggerSlotProps)=>ReactNode;
  triggerPosition?:UploadTriggerPosition;
  showFileList?:boolean;
  showUploadButton?:boolean;
  showCancelButton?:boolean;
  showRemoveButton?:boolean;
  renderRemoveButton?:(scope:UploadItemSlotProps)=>ReactNode;
  showRetryButton?:boolean;
  showDownloadButton?:boolean;
  renderItem?:(scope:UploadItemSlotProps)=>ReactNode;
}
type PreviewState = (
  {kind:"video";src?:string} | {kind:"images";images:string[];index:number;revision:number}
);
function isImage(file:UploadFileItem) {
  return !!(file.thumbnailUrl || file.type?.startsWith("image/") || file.url?.startsWith("data:image/") ||
    /\.(png|jpe?g|gif|webp|svg|avif|bmp)(?:[?#]|$)/i.test(file.url ?? ""));
}
function formatSize(size?:number) {
  if(size===undefined)return "";
  if(size<1024)return size+" B";
  if(size<1048576)return (size/1024).toFixed(1)+" KB";
  return (size/1048576).toFixed(1)+" MB";
}

interface DirectUploadControlProps extends DirectUploadProps {
  canInteract?: () => boolean;
  keepUrl?:(url:string)=>boolean;
  onEditorPending?:(pending:boolean)=>void;
}

export const DirectUpload = forwardRef<UploadExpose, DirectUploadControlProps>(function DirectUpload(props, ref) {
  const {settings,controlId}=useFormField(props.id);
  const {describe}=useFormErrorDescription();
  const {t}=useI18n();
  const reading=props.readPretty ?? settings.readPretty ?? false;
  const disabled=reading || (props.disabled ?? settings.disabled);
  const readOnly=props.readOnly ?? settings.readOnly;
  const status=props.status ?? settings.status;
  const blocked=!!(disabled || readOnly);
  const [media,setMedia]=useState<PreviewState|null>(null);
  const lease=useRef<(()=>void)|undefined>(undefined);
  const revision=useRef(0);
  function closePreview(){
    revision.current++;
    lease.current?.();
    lease.current=undefined;
    setMedia(null);
  }
  const uploader=useUploadControl({...props,disabled,readOnly,onPreview:(file,event,isCurrent)=>{
    const version=revision.current;
    props.onPreview?.(file,event);
    if(event.defaultPrevented || props.preview===false || !isCurrent() || version!==revision.current)return;
    closePreview();
    if(isVideo(file)){
      lease.current=uploader.retainUrls([file.uid]);
      setMedia({kind:"video",src:file.url});
      return;
    }
    if(!file.url)return;
    const images=uploader.getFiles().filter(item=>item.url && !isVideo(item) && isImage(item));
    const selected=images.findIndex(item=>item.uid===file.uid);
    const listed=selected>=0;
    lease.current=uploader.retainUrls(listed ? images.map(item=>item.uid) : [file.uid]);
    setMedia({
      kind:"images", revision:revision.current,
      images:listed ? images.map(item=>item.thumbnailUrl || item.url!) : [file.url],
      index:listed ? selected+1 : 1,
    });
  },onChange:(files,file)=>{
    props.onChange?.(files,file);settings.notify?.("change");
  }},!reading,props.keepUrl);
  const pendingChanged = props.onEditorPending;
  useLayoutEffect(()=>{pendingChanged?.(uploader.editorPending);},[pendingChanged,uploader.editorPending]);
  useLayoutEffect(()=>()=>pendingChanged?.(false),[pendingChanged]);
  if(reading && media)setMedia(null);
  useLayoutEffect(()=>{
    if(reading){
      revision.current++;
      lease.current?.();
      lease.current=undefined;
    }
  },[reading]);
  useLayoutEffect(()=>{
    const input=uploader.inputRef.current;
    if(!input)return;
    input.addEventListener("cancel",uploader.cancelChoose);
    return ()=>input.removeEventListener("cancel",uploader.cancelChoose);
  },[uploader.inputRef,uploader.cancelChoose]);
  const [dragOver,setDragOver]=useState(false);
  const atLimit=!!props.maxFiles && props.maxFiles>0 && uploader.fileList.length>=props.maxFiles;
  const showTrigger=props.showUploadButton!==false && !atLimit;
  const canDrop=showTrigger && !!props.draggable && !blocked;
  const custom=!!props.renderTrigger;
  useLayoutEffect(()=>{setDragOver(false);},[canDrop,custom]);
  const triggerEvents=useUploadTrigger(custom && props.initialTriggerInteractive);
  const customTrigger=!!props.renderTrigger;
  const rippleRef=useRippleRef({disabled:blocked || (customTrigger && triggerEvents.hasInteractive) || props.ripple===false});
  const setTriggerRoot=triggerEvents.setRoot;
  const triggerRef=useCallback((node:HTMLElement|null)=>{
    setTriggerRoot(customTrigger ? node : null);
    rippleRef(node);
  },[customTrigger,rippleRef,setTriggerRoot]);
  const elevation=elevationClass(props.elevation ?? false);
  const chooseFile=()=>triggerEvents.once(uploader.chooseFile)();
  useImperativeHandle(ref,()=>({
    preview:uploader.preview,closePreview,chooseFile,replace:uploader.replace,submit:uploader.submit,retry:uploader.retry,
    abort:uploader.abort,remove:uploader.remove,reset:uploader.reset,clearSuccess:uploader.clearSuccess,
    clearError:uploader.clearError,getFiles:status=>reading?uploader.getFiles(status).map(file=>({...file})):uploader.getFiles(status),
  }));
  const description=describe(mergeDescription(props["aria-describedby"]));
  const aria=Object.fromEntries(Object.entries(props).filter(([name])=>name.startsWith("aria-")));
  if(reading) {
    const value=Object.hasOwn(props,"value") ? props.value ?? null : uploader.fileList;
    const isEmpty=!value?.length || (props.emptyValues ?? settings.emptyValues)?.includes(value);
    const names=value?.map(file=>file.name ?? "").filter(Boolean).join(", ");
    const text=isEmpty || !names ? props.emptyText ?? settings.emptyText ?? "-" : names;
    return <div {...aria} id={controlId} role="group" className={fieldReadClass(undefined, settings.size, props.className)}
      style={props.style} aria-labelledby={props["aria-labelledby"] ?? (props["aria-label"]?undefined:settings.labelId)}
      aria-describedby={description}>{props.renderRead ? props.renderRead({value,text}) : text}</div>;
  }
  async function choose(action:()=>Promise<void>,event:Event,ownKey=false){
    if(blocked || props.canInteract?.() === false || triggerEvents.isClaimed(event) || (!ownKey && event.defaultPrevented))return;
    const invoke=triggerEvents.once(action,event);
    try {if(props.requestChoose)await props.requestChoose(invoke,event);else await invoke();}
    catch { /* A rejected chooser leaves the file list intact. */ }
  }
  const Trigger=props.renderTrigger?"div":"button";
  const trigger=showTrigger && <Trigger key="trigger" ref={triggerRef}
    type={props.renderTrigger?undefined:"button"} disabled={!props.renderTrigger && blocked}
    role={props.renderTrigger?(triggerEvents.hasInteractive?(description?"group":undefined):"button"):undefined}
    tabIndex={props.renderTrigger && !triggerEvents.hasInteractive && !blocked?0:undefined}
    aria-disabled={props.renderTrigger?blocked:undefined}
    onClickCapture={event=>triggerEvents.capture(event.nativeEvent)}
    onKeyDown={event=>{
      if(!props.renderTrigger || triggerEvents.hasInteractive || blocked || props.canInteract?.() === false || event.defaultPrevented || event.target!==event.currentTarget)return;
      if(event.key==="Enter" || event.key===" "){event.preventDefault();void choose(uploader.chooseFile,event.nativeEvent,true);}
    }} aria-describedby={description}
    aria-invalid={status === "danger" ? true : props["aria-invalid"]}
    className={["mp-upload__trigger",elevation,props.draggable && "mp-upload__trigger--draggable",dragOver && "mp-upload__trigger--dragover"].filter(Boolean).join(" ")}
    onClick={event=>{
      if (eventOriginatesWithin(event)) void choose(uploader.chooseFile,event.nativeEvent);
    }}
    onDragOver={event=>{
      if (!canDrop || props.canInteract?.() === false || !event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      const handled = event.defaultPrevented;
      if (!handled) event.preventDefault();
      setDragOver(!handled);
    }}
    onDragLeave={event=>{
      if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      const ownerWindow = event.currentTarget.ownerDocument.defaultView;
      if (ownerWindow && event.relatedTarget instanceof ownerWindow.Node && event.currentTarget.contains(event.relatedTarget)) return;
      setDragOver(false);
    }}
    onDrop={event=>{
      if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      setDragOver(false);
      if (canDrop && !event.defaultPrevented) uploader.handleDrop(event);
    }}>{props.renderTrigger?props.renderTrigger({chooseFile,dragOver,disabled:blocked,describedBy:description}):
      <><span aria-hidden="true">＋</span>{t(props.draggable?"upload.drag":"upload.buttonText")}</>}</Trigger>;
  const list=props.showFileList!==false && <div key="list" className="mp-upload__list">{uploader.fileList.map((file,index)=>{
    const picture=!!props.listType && props.listType!=="text";
    const duration=isVideo(file)?formatVideoDuration(file.duration):"";
    const scope={file,index,remove:()=>uploader.remove(file),retry:()=>uploader.retry(file),
      abort:()=>uploader.abort(file),replace:()=>uploader.replace(file)};
    return <Fragment key={file.uid}>{props.renderItem?props.renderItem(scope):
      <div className={["mp-upload__item","mp-upload__item--"+file.status,elevation].filter(Boolean).join(" ")}>
        {picture && <button type="button" className="mp-upload__thumb" disabled={disabled || props.preview===false}
          aria-label={t("upload.preview")} onClick={event=>uploader.preview(file,event.nativeEvent)}>
          {isImage(file) && (file.thumbnailUrl || file.url) ? <img src={file.thumbnailUrl || file.url} alt={file.name}
            style={{objectFit:file.fit ?? props.imageFit ?? "cover"}}/> : <span>{file.name?.slice(0,1) || "F"}</span>}
          {duration && <span className="mp-upload__duration" aria-label={t("upload.duration")+" "+duration}>{duration}</span>}
        </button>}
        <div className="mp-upload__meta"><span className="mp-upload__name">{file.name}</span>
          <span className="mp-upload__size">{formatSize(file.size)}</span>
          {!picture && duration && <span aria-label={t("upload.duration")+" "+duration}>{duration}</span>}
          {file.status==="uploading" && <progress className="mp-upload__progress" max={100} value={file.percent} aria-label={file.name}/>}
          {file.status==="error" && <span role="status">{t("upload.retry")}</span>}
        </div>
        <div className="mp-upload__actions">
          {props.showPreviewButton!==false && props.preview!==false && file.url && <button type="button" className="mp-upload__action"
            disabled={disabled} onClick={event=>uploader.preview(file,event.nativeEvent)}>{t("upload.preview")}</button>}
          {props.showDownloadButton && file.url && <a className="mp-upload__action" href={disabled?undefined:file.url}
            role={disabled?"link":undefined} tabIndex={disabled?-1:undefined} aria-disabled={disabled || undefined}
            onClick={disabled ? event => event.preventDefault() : undefined} download={file.name}>{t("upload.download")}</a>}
          {props.showCancelButton!==false && file.status==="uploading" && <button type="button" disabled={blocked} className="mp-upload__action" onClick={scope.abort}>{t("upload.cancel")}</button>}
          {props.showRetryButton!==false && (file.status==="error" || file.status==="canceled") && <button type="button" disabled={blocked} className="mp-upload__action" onClick={scope.retry}>{t("upload.retry")}</button>}
          {props.reupload && <button type="button" disabled={blocked} className="mp-upload__action" onClick={e=>choose(scope.replace,e.nativeEvent)}>{t("upload.replace")}</button>}
          {props.showRemoveButton!==false && (props.renderRemoveButton
            ? props.renderRemoveButton(scope)
            : <button type="button" disabled={blocked} className="mp-upload__action" onClick={scope.remove}>{t("upload.delete")}</button>)}
        </div>
      </div>}</Fragment>;
  })}</div>;
  return <div {...aria} aria-busy={uploader.guardPending || props["aria-busy"]} role="group" aria-labelledby={props["aria-labelledby"] ?? (props["aria-label"]?undefined:settings.labelId)}
    aria-describedby={description} className={["mp-upload","mp-upload--"+(props.listType ?? "text"),status && "mp-upload--status-"+status,disabled && "mp-upload--disabled",props.className].filter(Boolean).join(" ")} style={props.style}>
    <input id={controlId} ref={uploader.inputRef} className="mp-upload__input" type="file" disabled={blocked}
      aria-describedby={description} aria-invalid={status === "danger" ? true : props["aria-invalid"]} accept={props.accept} capture={props.capture || undefined} multiple={props.multiple || props.directory}
      {...(props.directory?{webkitdirectory:""}:{})} onChange={uploader.handleInputChange}/>
    <div className="mp-upload__content">{uploader.guardPending && <Loading size="sm" className="mp-pending-feedback" aria-busy="true"/>}{props.triggerPosition==="before"?[trigger,list]:[list,trigger]}</div>
    {media?.kind==="images" && <ImagePreviewGroup key={media.revision} open images={media.images} defaultValue={media.index}
      popupContainer={props.popupContainer} onOpenChange={open=>{if(!open)closePreview();}}/>}
    {media?.kind==="video" && <Popup open placement="center" popupContainer={props.popupContainer} aria-label={t("upload.preview")}
      onOpenChange={open=>{if(!open)closePreview();}}>
      <video controls playsInline src={media.src} style={{width:"100%",maxHeight:"70vh"}}/>
    </Popup>}
  </div>;
});
