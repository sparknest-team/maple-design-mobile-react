"use client";
import {IconClose,IconDownload,IconEye,IconPlus,IconRefresh,IconUpload} from "@maple-design/icons-react";
import {Loading} from "../loading/Loading";
import {elevationClass, type SemanticStatus} from "../utils/constants";
import {useRippleRef} from "../ripple";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {Fragment,forwardRef,useCallback,useEffect,useImperativeHandle,useRef,useState,type AriaAttributes,type ReactNode,type Ref} from "react";
import {useFormField,mergeDescription,useFormErrorDescription} from "../form/context";
import {fieldReadClass} from "../_components/field-edit-mode";
import { uploadDefaults } from "../locale/defaults/upload";
import { useI18n } from "../locale/runtime";
import {ImagePreviewGroup, type ImagePreviewGroupProps} from "../image";
import {Popup,type PopupProps} from "../popup";
import {formatVideoDuration,isVideo} from "./utils/video-duration";
import {usePendingFeedback} from "./use-pending-feedback";
import {useUploadTrigger} from "./use-upload-trigger";
import {useUploadControl,type UploadUseUploaderOptions} from "./use-uploader";
import type {
  UploadActionUrlContext,
  UploadBeforeDownload,
  UploadBeforePreview,
  UploadCapture,
  UploadExpose,
  UploadFileItem,
  UploadImageFit,
  UploadIsImage,
  UploadItemSlotProps,
  UploadListType,
  UploadPreviewEvent,
  UploadResolveUrl,
  UploadStyleProps,
  UploadTriggerPosition,
  UploadTriggerSlotProps,
} from "./interfaces";

export interface DirectUploadProps extends Omit<UploadUseUploaderOptions,"onPreview">,UploadStyleProps,AriaAttributes {
  id?:string;
  ref?:Ref<UploadExpose>;
  status?:SemanticStatus;
  readPretty?:boolean;
  emptyText?:string;
  emptyValues?:readonly unknown[];
  renderRead?:(scope:{value:UploadFileItem[]|null;text:string})=>ReactNode;
  preview?:boolean;
  previewProps?:Partial<ImagePreviewGroupProps>;
  showPreviewButton?:boolean;
  listType?:UploadListType;
  isImage?:UploadIsImage;
  imageFit?:UploadImageFit;
  popupContainer?:PopupProps["popupContainer"];
  resolveUrl?:UploadResolveUrl;
  beforePreview?:UploadBeforePreview;
  beforeDownload?:UploadBeforeDownload;
  onPreview?:(file:UploadFileItem,event:UploadPreviewEvent)=>void;
  onDownload?:(file:UploadFileItem,context:UploadActionUrlContext)=>void;
  capture?:UploadCapture;
  draggable?:boolean;
  elevation?:boolean|number;
  ripple?:boolean;
  reupload?:boolean;
  beforeChoose?:(event:Event)=>boolean|void|Promise<boolean|void>;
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
type PreviewState =
  | {kind:"video";src?:string}
  | {
      kind:"images";
      images:string[];
      files:UploadFileItem[];
      index:number;
      revision:number;
      preResolvedUrl?:string;
      consumedInitialPreview:{current:boolean};
    };

const IMAGE_EXT_RE = /\.(png|jpe?g|gif|webp|svg|avif|bmp|ico|jfif|heic|heif)$/i;
function invokeResolver<T>(fn:()=>T|Promise<T>):Promise<T> {
  try {return Promise.resolve(fn());}
  catch(err) {return Promise.reject(err);}
}
function classifyExt(input:string,isUrl:boolean):"image"|"non-image"|"unknown" {
  const clean=input.split(/[?#]/)[0] || "";
  const pathOnly=isUrl && /^[a-z][a-z0-9+.-]*:\/\//i.test(clean)
    ? clean.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]*/i,"")
    : clean;
  const base=pathOnly.split("/").pop() || "";
  if(IMAGE_EXT_RE.test(base))return "image";
  if(base.indexOf(".")>0 && /\.[a-z][a-z0-9]{0,7}$/i.test(base))return "non-image";
  return "unknown";
}
function fileSignature(file:UploadFileItem) {
  return `${file.url ?? ""}|${file.thumbnailUrl ?? ""}|${file.name ?? ""}|${file.type ?? ""}|${String(file.isImage)}`;
}
function evaluateIsImage(
  file:UploadFileItem,
  isImageProp:UploadIsImage|undefined,
  pictureList:boolean,
  candidates:readonly (string|undefined)[],
  failedThumbs:Readonly<Record<string,string>>,
):boolean {
  if(isVideo(file))return false;
  if(typeof file.isImage==="boolean")return file.isImage;
  if(typeof isImageProp==="boolean")return isImageProp;
  if(typeof isImageProp==="function")return Boolean(isImageProp(file));
  if(file.thumbnailUrl)return true;
  if(file.type)return file.type.startsWith("image/");
  const urls=candidates.filter((u):u is string=>Boolean(u));
  for(const u of urls){
    if(u.startsWith("data:"))return u.startsWith("data:image/");
  }
  if(file.name){
    const c=classifyExt(file.name,false);
    if(c==="image")return true;
    if(c==="non-image")return false;
  }
  for(const u of urls){
    const c=classifyExt(u,true);
    if(c==="image")return true;
    if(c==="non-image")return false;
  }
  return pictureList ? failedThumbs[file.uid]!==fileSignature(file) : false;
}
function isFileReady(file:UploadFileItem) {
  return !["reading","uploading","error","canceled"].includes(file.status);
}
function withEventUrl(event:UploadPreviewEvent,url:string|undefined):UploadPreviewEvent {
  return {
    originalEvent:event.originalEvent,
    get defaultPrevented(){return event.defaultPrevented;},
    url,
    preventDefault(){event.preventDefault();},
  };
}
function formatSize(size?:number) {
  if(size===undefined)return "";
  if(size<1024)return size+" B";
  if(size<1048576)return (size/1024).toFixed(1)+" KB";
  return (size/1048576).toFixed(1)+" MB";
}

interface DirectUploadControlProps extends DirectUploadProps {
  canInteract?: () => boolean;
  getSession?: () => number;
  sessionEpoch?: number;
  keepUrl?:(url:string)=>boolean;
  onEditorPending?:(pending:boolean)=>void;
}

export const DirectUpload = forwardRef<UploadExpose, DirectUploadControlProps>(function DirectUpload(props, ref) {
  const {settings,controlId}=useFormField(props.id);
  const {describe}=useFormErrorDescription();
  const {t}=useI18n(uploadDefaults);
  const reading=props.readPretty ?? settings.readPretty ?? false;
  const disabled=reading || (props.disabled ?? settings.disabled);
  const readOnly=props.readOnly ?? settings.readOnly;
  const status=props.status ?? settings.status;
  const blocked=!!(disabled || readOnly);
  const blockedRef=useRef(blocked);
  blockedRef.current=blocked;
  const pictureList=!!props.listType && props.listType!=="text";
  const [media,setMedia]=useState<PreviewState|null>(null);
  const [resolvedThumbs,setResolvedThumbs]=useState<Record<string,string>>({});
  const resolvedThumbsRef=useRef(resolvedThumbs);
  useLayoutEffect(()=>{resolvedThumbsRef.current=resolvedThumbs;},[resolvedThumbs]);
  const [failedThumbs,setFailedThumbs]=useState<Record<string,string>>({});
  const failedThumbsRef=useRef(failedThumbs);
  useLayoutEffect(()=>{failedThumbsRef.current=failedThumbs;},[failedThumbs]);
  const attemptedThumbsRef=useRef(new Map<string,string>());
  const retriedThumbsRef=useRef(new Map<string,string>());
  const resolvedPreviewsRef=useRef(new Map<string,{sig:string;url:string}>());
  const handedToPreviewGroupRef=useRef(new Map<string,string>());
  const thumbEpochRef=useRef(0);
  const [prevResolverConfig,setPrevResolverConfig]=useState(()=>({
    resolveUrl:props.resolveUrl,
    isImage:props.isImage,
    epoch:0,
  }));
  if(prevResolverConfig.resolveUrl!==props.resolveUrl || prevResolverConfig.isImage!==props.isImage){
    setPrevResolverConfig({
      resolveUrl:props.resolveUrl,
      isImage:props.isImage,
      epoch:prevResolverConfig.epoch+1,
    });
    setResolvedThumbs({});
    setFailedThumbs({});
  }
  useLayoutEffect(()=>{
    thumbEpochRef.current=prevResolverConfig.epoch;
    failedThumbsRef.current={};
    attemptedThumbsRef.current.clear();
    retriedThumbsRef.current.clear();
    resolvedPreviewsRef.current.clear();
    handedToPreviewGroupRef.current.clear();
  },[prevResolverConfig.epoch]);
  function getCachedPreviewUrl(item:UploadFileItem) {
    const cached=resolvedPreviewsRef.current.get(item.uid);
    return cached && cached.sig===fileSignature(item) ? cached.url : undefined;
  }
  function setCachedPreviewUrl(item:UploadFileItem,url:string) {
    resolvedPreviewsRef.current.set(item.uid,{sig:fileSignature(item),url});
  }
  function checkIsImage(item:UploadFileItem,extraUrl?:string) {
    return evaluateIsImage(
      item,
      props.isImage,
      pictureList,
      [extraUrl,resolvedThumbsRef.current[item.uid],getCachedPreviewUrl(item),item.url],
      failedThumbsRef.current,
    );
  }
  function markThumbFailed(uid:string,sig:string) {
    failedThumbsRef.current={...failedThumbsRef.current,[uid]:sig};
    setFailedThumbs(prev=>prev[uid]===sig ? prev : {...prev,[uid]:sig});
  }
  const [downloadingUids,setDownloadingUids]=useState<Set<string>>(()=>new Set());
  const downloadingUidsRef=useRef(new Set<string>());
  const [previewingUid,setPreviewingUid]=useState<string|null>(null);
  const previewingUidRef=useRef<string|null>(null);
  const mountedRef=useRef(true);
  useLayoutEffect(()=>{
    mountedRef.current=true;
    return ()=>{mountedRef.current=false;};
  },[]);
  const previewFeedback=usePendingFeedback();
  const chooseFeedback=usePendingFeedback();
  useLayoutEffect(()=>{
    if(props.sessionEpoch)chooseFeedback.cancel();
  },[props.sessionEpoch,chooseFeedback]);
  const lease=useRef<(()=>void)|undefined>(undefined);
  const revision=useRef(0);
  function closePreview(){
    revision.current++;
    handedToPreviewGroupRef.current.clear();
    previewingUidRef.current=null;
    setPreviewingUid(null);
    previewFeedback.cancel();
    lease.current?.();
    lease.current=undefined;
    setMedia(null);
  }
  const uploader=useUploadControl({...props,disabled,readOnly,onPreview:(file,event,isCurrent)=>{
    const initialUrl=file.url || file.thumbnailUrl || resolvedThumbsRef.current[file.uid];
    if(!props.resolveUrl && !props.beforePreview){
      const version=revision.current;
      const previewEvent=withEventUrl(event,initialUrl);
      props.onPreview?.(file,previewEvent);
      if(previewEvent.defaultPrevented || props.preview===false || !isCurrent() || version!==revision.current)return;
      closePreview();
      if(isVideo(file)){
        lease.current=uploader.retainUrls([file.uid]);
        setMedia({kind:"video",src:file.url});
        return;
      }
      const targetSrc=file.url || file.thumbnailUrl;
      if(!targetSrc)return;
      if(!checkIsImage(file,targetSrc)){
        if(typeof window!=="undefined")window.open(targetSrc,"_blank","noopener,noreferrer");
        return;
      }
      const images=uploader.getFiles().filter(item=>Boolean(item.url || item.thumbnailUrl) && !isVideo(item) && checkIsImage(item));
      const selected=images.findIndex(item=>item.uid===file.uid);
      const listed=selected>=0;
      const galleryFiles=listed ? images : [file];
      lease.current=uploader.retainUrls(galleryFiles.map(item=>item.uid));
      setMedia({
        kind:"images", revision:revision.current,
        files:galleryFiles,
        images:listed ? images.map(item=>(item.url || item.thumbnailUrl)!) : [targetSrc],
        index:listed ? selected : 0,
        consumedInitialPreview:{current:true},
      });
      return;
    }

    if(previewingUidRef.current===file.uid)return;
    const version=revision.current;
    previewingUidRef.current=file.uid;
    setPreviewingUid(file.uid);
    void Promise.resolve(previewFeedback.track(async()=>{
      const videoTarget=isVideo(file);
      const cachedPreview=!videoTarget && checkIsImage(file) ? getCachedPreviewUrl(file) : undefined;
      let resolvedUrl=cachedPreview ?? initialUrl;
      if(props.resolveUrl && !cachedPreview){
        try {
          const next=await props.resolveUrl(file,{action:"preview"});
          if(!isCurrent() || version!==revision.current)return;
          if(typeof next==="string" && next.length>0){
            resolvedUrl=next;
            if(!videoTarget && checkIsImage(file,next))setCachedPreviewUrl(file,next);
          }
        } catch {
          return;
        }
      }
      if(props.beforePreview){
        try {
          const allowed=await props.beforePreview(file,{url:resolvedUrl});
          if(allowed===false || !isCurrent() || version!==revision.current)return;
        } catch {
          return;
        }
      }
      const previewEvent=withEventUrl(event,resolvedUrl);
      props.onPreview?.(file,previewEvent);
      if(previewEvent.defaultPrevented || props.preview===false || !isCurrent() || version!==revision.current)return;
      closePreview();
      if(videoTarget){
        lease.current=uploader.retainUrls([file.uid]);
        setMedia({kind:"video",src:resolvedUrl});
        return;
      }
      if(!checkIsImage(file,resolvedUrl)){
        if(resolvedUrl && typeof window!=="undefined")window.open(resolvedUrl,"_blank","noopener,noreferrer");
        return;
      }
      if(!resolvedUrl && !props.resolveUrl)return;
      const thumbs=resolvedThumbsRef.current;
      const images=uploader.getFiles().filter(item=>
        !isVideo(item) &&
        checkIsImage(item,item.uid===file.uid ? resolvedUrl : undefined) &&
        Boolean(item.url || item.thumbnailUrl || thumbs[item.uid] || getCachedPreviewUrl(item) || (props.resolveUrl && isFileReady(item))),
      );
      const selected=images.findIndex(item=>item.uid===file.uid);
      const listed=selected>=0;
      if(!listed && !resolvedUrl)return;
      const galleryFiles=listed ? images : [file];
      lease.current=uploader.retainUrls(galleryFiles.map(item=>item.uid));
      setMedia({
        kind:"images",
        revision:revision.current,
        files:galleryFiles,
        images:listed
          ? images.map((item,idx)=>idx===selected ? (resolvedUrl ?? getCachedPreviewUrl(item) ?? item.url ?? item.thumbnailUrl ?? thumbs[item.uid] ?? "") : (getCachedPreviewUrl(item) || item.url || item.thumbnailUrl || thumbs[item.uid] || ""))
          : [resolvedUrl!],
        index:listed ? selected : 0,
        preResolvedUrl:resolvedUrl,
        consumedInitialPreview:{current:false},
      });
    })).finally(()=>{
      if(previewingUidRef.current===file.uid){
        previewingUidRef.current=null;
        if(mountedRef.current)setPreviewingUid(null);
      }
    });
  },onChange:(files,file)=>{
    props.onChange?.(files,file);settings.notify?.("change");
  }},!reading,props.keepUrl);

  useEffect(()=>{
    const visible=new Map(uploader.fileList.map(item=>[item.uid,fileSignature(item)]));
    for(const [uid,sig] of attemptedThumbsRef.current){
      if(visible.get(uid)!==sig)attemptedThumbsRef.current.delete(uid);
    }
    for(const [uid,sig] of retriedThumbsRef.current){
      if(visible.get(uid)!==sig)retriedThumbsRef.current.delete(uid);
    }
    for(const [uid,entry] of resolvedPreviewsRef.current){
      if(visible.get(uid)!==entry.sig){
        resolvedPreviewsRef.current.delete(uid);
        handedToPreviewGroupRef.current.delete(uid);
      }
    }
    for(const [uid,sig] of Object.entries(failedThumbsRef.current)){
      if(visible.get(uid)!==sig)delete failedThumbsRef.current[uid];
    }
    setFailedThumbs(prev=>{
      let changed=false;
      const next:Record<string,string>={};
      for(const [uid,sig] of Object.entries(prev)){
        if(visible.get(uid)===sig)next[uid]=sig;
        else changed=true;
      }
      return changed ? next : prev;
    });
    setResolvedThumbs(prev=>{
      let changed=false;
      const next:Record<string,string>={};
      for(const [uid,val] of Object.entries(prev)){
        if(visible.has(uid))next[uid]=val;
        else changed=true;
      }
      return changed ? next : prev;
    });
    if(reading || !pictureList || !props.resolveUrl)return;
    const resolver=props.resolveUrl;
    const epoch=thumbEpochRef.current;
    for(const item of uploader.fileList){
      const sig=visible.get(item.uid)!;
      if(
        (item.status==="ready" || item.status==="success") &&
        !item.thumbnailUrl &&
        !item.url &&
        !resolvedThumbsRef.current[item.uid] &&
        evaluateIsImage(
          item,
          props.isImage,
          pictureList,
          [resolvedThumbsRef.current[item.uid],getCachedPreviewUrl(item),item.url],
          failedThumbsRef.current,
        ) &&
        attemptedThumbsRef.current.get(item.uid)!==sig
      ){
        attemptedThumbsRef.current.set(item.uid,sig);
        invokeResolver(()=>resolver(item,{action:"thumbnail"})).then(nextUrl=>{
          if(!mountedRef.current || thumbEpochRef.current!==epoch)return;
          if(typeof nextUrl==="string" && nextUrl.length>0){
            setResolvedThumbs(prev=>prev[item.uid]===nextUrl ? prev : {...prev,[item.uid]:nextUrl});
          }
        },()=>{});
      }
    }
  },[uploader.fileList,reading,pictureList,props.resolveUrl,props.isImage]);

  async function handleManagedDownload(file:UploadFileItem,ownerDoc:Document|null){
    if(disabled || !mountedRef.current || downloadingUidsRef.current.has(file.uid))return;
    downloadingUidsRef.current.add(file.uid);
    setDownloadingUids(new Set(downloadingUidsRef.current));
    try {
      let targetUrl=file.url;
      if(props.resolveUrl){
        const next=await props.resolveUrl(file,{action:"download"});
        if(!mountedRef.current)return;
        if(typeof next==="string" && next.length>0)targetUrl=next;
      }
      if(props.beforeDownload){
        const allowed=await props.beforeDownload(file,{url:targetUrl});
        if(allowed===false || !mountedRef.current)return;
      }
      if(targetUrl && mountedRef.current){
        const doc=ownerDoc ?? document;
        const a=doc.createElement("a");
        a.href=targetUrl;
        a.download=file.name ?? "";
        a.target="_blank";
        a.rel="noopener noreferrer";
        a.click();
        props.onDownload?.(file,{url:targetUrl});
      }
    } catch {
      // Rejected resolveUrl or beforeDownload vetoes built-in download without firing onDownload.
    } finally {
      downloadingUidsRef.current.delete(file.uid);
      if(mountedRef.current)setDownloadingUids(new Set(downloadingUidsRef.current));
    }
  }

  const pendingChanged = props.onEditorPending;
  const editorBusy = uploader.editorPending || previewFeedback.pending || chooseFeedback.pending;
  useLayoutEffect(()=>{pendingChanged?.(editorBusy);},[pendingChanged,editorBusy]);
  useLayoutEffect(()=>()=>pendingChanged?.(false),[pendingChanged]);
  if(reading && media)setMedia(null);
  useLayoutEffect(()=>{
    if(reading){
      revision.current++;
      previewingUidRef.current=null;
      setPreviewingUid(null);
      previewFeedback.cancel();
      chooseFeedback.cancel();
      lease.current?.();
      lease.current=undefined;
    }
  },[reading,previewFeedback,chooseFeedback]);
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
    abort:uploader.abort,remove:uploader.remove,reset:()=>{
      failedThumbsRef.current={};
      setFailedThumbs({});
      setResolvedThumbs({});
      attemptedThumbsRef.current.clear();
      retriedThumbsRef.current.clear();
      resolvedPreviewsRef.current.clear();
      handedToPreviewGroupRef.current.clear();
      chooseFeedback.cancel();
      closePreview();
      uploader.reset();
    },clearSuccess:uploader.clearSuccess,
    clearError:uploader.clearError,getFiles:status=>reading?uploader.getFiles(status).map(file=>({...file})):uploader.getFiles(status),
  }));
  const description=describe(mergeDescription(props["aria-describedby"]));
  const aria=Object.fromEntries(Object.entries(props).filter(([name])=>name.startsWith("aria-")));
  if(reading) {
    const value=props.value!==undefined ? props.value ?? null : uploader.fileList;
    const isEmpty=!value?.length || (props.emptyValues ?? settings.emptyValues)?.includes(value);
    const names=value?.map(file=>file.name ?? "").filter(Boolean).join(", ");
    const text=isEmpty || !names ? props.emptyText ?? settings.emptyText ?? "-" : names;
    return <div {...aria} id={controlId} role="group" className={fieldReadClass(undefined, settings.size, props.className)}
      style={props.style} aria-labelledby={props["aria-labelledby"] ?? (props["aria-label"]?undefined:settings.labelId)}
      aria-describedby={description}>{props.renderRead ? props.renderRead({value,text}) : text}</div>;
  }
  async function choose(action:()=>Promise<void>,event:Event,ownKey=false){
    if(blockedRef.current || chooseFeedback.pending || props.canInteract?.() === false || triggerEvents.isClaimed(event) || (!ownKey && event.defaultPrevented))return;
    const session=props.getSession?.();
    const invoke=triggerEvents.once(action,event);
    try {
      if(props.beforeChoose){
        const allowed=await chooseFeedback.track(()=>props.beforeChoose!(event));
        if(allowed===false || !mountedRef.current || blockedRef.current || props.canInteract?.() === false || (session!==undefined && props.getSession?.()!==session))return;
      }
      await invoke();
    }
    catch { /* A rejected chooser leaves the file list intact. */ }
  }
  const trigger=showTrigger && <div key="trigger" ref={triggerRef}
    role={triggerEvents.hasInteractive?(description?"group":undefined):"button"}
    tabIndex={!triggerEvents.hasInteractive && !blocked?0:undefined}
    aria-disabled={blocked}
    onClickCapture={event=>triggerEvents.capture(event.nativeEvent)}
    onKeyDown={event=>{
      if(triggerEvents.hasInteractive || blocked || props.canInteract?.() === false || event.defaultPrevented || event.target!==event.currentTarget)return;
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
      <>{props.listType==="picture-card" && !props.draggable
        ? <IconPlus className="mp-upload__trigger-icon"/>
        : <IconUpload className="mp-upload__trigger-icon"/>}<span className="mp-upload__trigger-text">{t(props.draggable?"upload.drag":"upload.buttonText")}</span></>}</div>;
  const list=props.showFileList!==false && <div key="list" className="mp-upload__list">{uploader.fileList.map((file,index)=>{
    const videoFile=isVideo(file);
    const duration=videoFile?formatVideoDuration(file.duration):"";
    const resolvedThumb=resolvedThumbs[file.uid];
    const thumbSrc=videoFile ? (resolvedThumb || file.thumbnailUrl) : (resolvedThumb || file.thumbnailUrl || file.url);
    const showThumbImg=videoFile
      ? Boolean(thumbSrc)
      : (evaluateIsImage(file,props.isImage,pictureList,[resolvedThumb,file.url],failedThumbs) && Boolean(thumbSrc));
    const fileReady=isFileReady(file);
    const showPreviewAction=props.showPreviewButton!==false && props.preview!==false &&
      Boolean(file.url || file.thumbnailUrl || resolvedThumb || (fileReady && (props.resolveUrl || props.beforePreview || props.onPreview)));
    const showDownloadAction=Boolean(props.showDownloadButton) &&
      Boolean(file.url || (fileReady && (props.resolveUrl || props.beforeDownload)));
    const managedDownload=Boolean(props.resolveUrl || props.beforeDownload);
    const isPreviewingThis=previewingUid===file.uid;
    const isDownloadingThis=downloadingUids.has(file.uid);
    const scope={file,index,remove:()=>uploader.remove(file),retry:()=>uploader.retry(file),
      abort:()=>uploader.abort(file),replace:()=>uploader.replace(file)};
    return <Fragment key={file.uid}>{props.renderItem?props.renderItem(scope):
      <div className={["mp-upload__item","mp-upload__item--"+file.status,elevation].filter(Boolean).join(" ")}>
        {pictureList && <button type="button" className="mp-upload__thumb" disabled={disabled || props.preview===false || isPreviewingThis}
          aria-label={t("upload.preview")} onClick={event=>uploader.preview(file,event.nativeEvent)}>
          {showThumbImg ? <img src={thumbSrc} alt={file.name}
            style={{objectFit:file.fit ?? props.imageFit ?? "cover"}}
            onError={()=>{
              const sig=fileSignature(file);
              if(!props.resolveUrl || retriedThumbsRef.current.get(file.uid)===sig){
                markThumbFailed(file.uid,sig);
                return;
              }
              retriedThumbsRef.current.set(file.uid,sig);
              const resolver=props.resolveUrl;
              const epoch=thumbEpochRef.current;
              const failedSrc=thumbSrc;
              invokeResolver(()=>resolver(file,{action:"thumbnail"})).then(nextUrl=>{
                if(!mountedRef.current || thumbEpochRef.current!==epoch)return;
                if(typeof nextUrl==="string" && nextUrl.length>0 && nextUrl!==failedSrc){
                  setResolvedThumbs(prev=>({...prev,[file.uid]:nextUrl}));
                } else {
                  markThumbFailed(file.uid,sig);
                }
              },()=>{
                if(!mountedRef.current || thumbEpochRef.current!==epoch)return;
                markThumbFailed(file.uid,sig);
              });
            }}/> : <span>{file.name?.slice(0,1) || "F"}</span>}
          {duration && <span className="mp-upload__duration" aria-label={t("upload.duration")+" "+duration}>{duration}</span>}
        </button>}
        <div className="mp-upload__meta"><span className="mp-upload__name">{file.name}</span>
          <span className="mp-upload__size">{formatSize(file.size)}</span>
          {!pictureList && duration && <span aria-label={t("upload.duration")+" "+duration}>{duration}</span>}
          {file.status==="uploading" && <progress className="mp-upload__progress" max={100} value={file.percent} aria-label={file.name}/>}
          {file.status==="error" && <span role="status">{t("upload.retry")}</span>}
        </div>
        <div className="mp-upload__actions">
          {showPreviewAction && <button type="button" className="mp-upload__action"
            disabled={disabled || isPreviewingThis} aria-label={t("upload.preview")} onClick={event=>uploader.preview(file,event.nativeEvent)}><IconEye/></button>}
          {showDownloadAction && (managedDownload
            ? <button type="button" className="mp-upload__action" disabled={disabled || isDownloadingThis}
                aria-label={t("upload.download")}
                onClick={event=>void handleManagedDownload(file,event.currentTarget.ownerDocument)}><IconDownload/></button>
            : <a className="mp-upload__action" href={disabled?undefined:file.url}
                role={disabled?"link":undefined} tabIndex={disabled?-1:undefined} aria-disabled={disabled || undefined}
                aria-label={t("upload.download")}
                onClick={disabled ? event => event.preventDefault() : () => props.onDownload?.(file,{url:file.url})} download={file.name}><IconDownload/></a>)}
          {props.showCancelButton!==false && file.status==="uploading" && <button type="button" disabled={blocked} aria-label={t("upload.cancel")} className="mp-upload__action" onClick={scope.abort}><IconClose/></button>}
          {props.showRetryButton!==false && (file.status==="error" || file.status==="canceled") && <button type="button" disabled={blocked} aria-label={t("upload.retry")} className="mp-upload__action" onClick={scope.retry}><IconRefresh/></button>}
          {props.reupload && <button type="button" disabled={blocked} aria-label={t("upload.replace")} className="mp-upload__action" onClick={e=>choose(scope.replace,e.nativeEvent)}><IconRefresh/></button>}
          {props.showRemoveButton!==false && (props.renderRemoveButton
            ? props.renderRemoveButton(scope)
            : <button type="button" disabled={blocked} aria-label={t("upload.delete")} className="mp-upload__action" onClick={scope.remove}><IconClose/></button>)}
        </div>
      </div>}</Fragment>;
  })}</div>;
  const guardOrPreviewBusy = uploader.guardPending || previewFeedback.pending || chooseFeedback.pending;
  return <div {...aria} aria-busy={guardOrPreviewBusy || props["aria-busy"]} role="group" aria-labelledby={props["aria-labelledby"] ?? (props["aria-label"]?undefined:settings.labelId)}
    aria-describedby={description} className={["mp-upload","mp-upload--"+(props.listType ?? "text"),status && "mp-upload--status-"+status,disabled && "mp-upload--disabled",props.className].filter(Boolean).join(" ")} style={props.style}>
    <input id={controlId} ref={uploader.inputRef} className="mp-upload__input" type="file" disabled={blocked}
      aria-describedby={description} aria-invalid={status === "danger" ? true : props["aria-invalid"]} accept={props.accept} capture={props.capture || undefined} multiple={props.multiple || props.directory}
      {...(props.directory?{webkitdirectory:""}:{})} onChange={uploader.handleInputChange}/>
    <div className="mp-upload__content">{guardOrPreviewBusy && <Loading size="sm" className="mp-pending-feedback" aria-busy="true"/>}{props.triggerPosition==="before"?[trigger,list]:[list,trigger]}</div>
    {media?.kind==="images" && <ImagePreviewGroup {...props.previewProps} key={media.revision} open={props.previewProps?.open ?? true}
      images={media.images} defaultValue={media.index}
      popupContainer={props.previewProps?.popupContainer ?? props.popupContainer}
      resolveUrl={
        props.resolveUrl || props.previewProps?.resolveUrl
          ? ({src,index,action}) => {
              const targetFile=media.files[index];
              if(action==="preview"){
                const cached=targetFile ? getCachedPreviewUrl(targetFile) : undefined;
                if(targetFile && cached){
                  if(handedToPreviewGroupRef.current.get(targetFile.uid)!==cached){
                    handedToPreviewGroupRef.current.set(targetFile.uid,cached);
                    if(index===media.index)media.consumedInitialPreview.current=true;
                    return cached;
                  }
                } else if(index===media.index && media.preResolvedUrl && !media.consumedInitialPreview.current){
                  media.consumedInitialPreview.current=true;
                  return media.preResolvedUrl;
                }
              }
              if(props.resolveUrl && targetFile){
                const epoch=thumbEpochRef.current;
                return invokeResolver(()=>props.resolveUrl!(targetFile,{action})).then(
                  nextUrl=>{
                    if(action==="preview" && mountedRef.current && thumbEpochRef.current===epoch){
                      if(typeof nextUrl==="string" && nextUrl.length>0){
                        setCachedPreviewUrl(targetFile,nextUrl);
                        handedToPreviewGroupRef.current.set(targetFile.uid,nextUrl);
                      } else {
                        resolvedPreviewsRef.current.delete(targetFile.uid);
                        handedToPreviewGroupRef.current.delete(targetFile.uid);
                      }
                    }
                    return nextUrl;
                  },
                  err=>{
                    if(action==="preview"){
                      resolvedPreviewsRef.current.delete(targetFile.uid);
                      handedToPreviewGroupRef.current.delete(targetFile.uid);
                    }
                    throw err;
                  },
                );
              }
              return props.previewProps?.resolveUrl?.({src,index,action});
            }
          : undefined
      }
      beforeDownload={
        props.beforeDownload || props.previewProps?.beforeDownload
          ? async ({url,index}) => {
              const targetFile=media.files[index];
              if(props.beforeDownload && targetFile){
                const res=await props.beforeDownload(targetFile,{url});
                if(res===false)return false;
              }
              if(props.previewProps?.beforeDownload){
                return props.previewProps.beforeDownload({url,index});
              }
            }
          : undefined
      }
      onDownload={({url,index})=>{
        const targetFile=media.files[index];
        if(targetFile)props.onDownload?.(targetFile,{url});
        props.previewProps?.onDownload?.({url,index});
      }}
      onOpenChange={open=>{
        props.previewProps?.onOpenChange?.(open);
        if(!open)closePreview();
      }}/>}
    {media?.kind==="video" && <Popup open placement="center" popupContainer={props.popupContainer} aria-label={t("upload.preview")}
      onOpenChange={open=>{if(!open)closePreview();}}>
      <video controls playsInline src={media.src} style={{width:"100%",maxHeight:"70vh"}}/>
    </Popup>}
  </div>;
});
