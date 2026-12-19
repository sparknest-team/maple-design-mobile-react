"use client";
import { isFile } from "./utils/file-types";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {useCallback,useEffect,useInsertionEffect,useReducer,useRef} from "react";
import type {ChangeEvent, DragEvent} from "react";
import type {UploadBeforeRead,UploadBeforeRemove,UploadCreateThumbnailUrl,UploadFileItem,UploadRejectedFile,UploadResolveType,UploadPreviewEvent} from "./interfaces";
import {usePendingFeedback} from "./use-pending-feedback";
import {useVideoDurations} from "./use-video-durations";
import {useUploadQueue} from "./use-upload-queue";
import {useUploadRequests,type UploadTransportProps} from "./use-upload-requests";
import {isAcceptedFile} from "./utils/accept";
import {createUploadUid} from "./utils/uid";
import {resolveThumbnailUrl} from "./utils/thumbnail";

export interface UploadUseUploaderOptions extends UploadTransportProps {
  value?:UploadFileItem[]|null;
  defaultValue?:UploadFileItem[];
  multiple?:boolean;
  directory?:boolean;
  autoUpload?:boolean;
  maxFiles?:number;
  resolveType?:UploadResolveType;
  createThumbnailUrl?:UploadCreateThumbnailUrl;
  beforeAdd?:(files:File[])=>File[]|Promise<File[]>;
  beforeRead?:UploadBeforeRead;
  beforeRemove?:UploadBeforeRemove;
  onPreview?:(file:UploadFileItem,event:UploadPreviewEvent,isCurrent:()=>boolean)=>void;
  onRead?:(file:UploadFileItem)=>void;
  onExceed?:(files:File[],current:UploadFileItem[])=>void;
  onReplace?:(file:UploadFileItem,previous:UploadFileItem)=>void;
  onRemove?:(file:UploadFileItem)=>void;
  onChange?:(files:UploadFileItem[],changed?:UploadFileItem)=>void;
  onValueChange?:(files:UploadFileItem[])=>void;
}

export function useUploader(options:UploadUseUploaderOptions) {
  return useUploadControl(options,true);
}

type FileIdentity = Pick<UploadFileItem, "uid" | "file" | "url">;
function matchesFile(item: FileIdentity, target: FileIdentity) {
  return item.uid === target.uid && item.file === target.file && item.url === target.url;
}

export function useUploadControl(options:UploadUseUploaderOptions & {canInteract?: () => boolean},active:boolean,keepUrl?:(url:string)=>boolean) {
  const queue=useUploadQueue(options);
  useVideoDurations(queue,active);
  const guards=usePendingFeedback();
  const preparation=usePendingFeedback();
  const requests=useUploadRequests(queue,{...options,beforeUpload:options.beforeUpload &&
    (file=>guards.track(()=>options.beforeUpload!(file)))});

  const latest=useRef({queue,requests,options,keepUrl});
  const generation=useRef(0),live=useRef(true);
  const serial=useRef(Promise.resolve());
  const inputRef = useRef<HTMLInputElement>(null) as { current: HTMLInputElement | null };
  const replacing=useRef<UploadFileItem|undefined>(undefined);
  const removing=useRef(new Map<string,FileIdentity>());
  const owned=useRef(new Map<string,string>());
  // The parent may accept a controlled proposal in a later render.
  const proposals=useRef(new Map<string,UploadFileItem>());
  const [,reconcile]=useReducer((count:number)=>count+1,0);
  const leases=useRef(new Map<string,number>());
  const previewRevision=useRef(0);
  const auto=useRef(new Set<string>());
  useLayoutEffect(()=>{
    latest.current={queue,requests,options,keepUrl};
    const visible=new Map(queue.files.map(item=>[item.uid,item]));
    for (const [uid, removal] of removing.current) {
      const item = visible.get(uid);
      if (!item || !matchesFile(item, removal)) removing.current.delete(uid);
    }
    for(const uid of visible.keys())proposals.current.delete(uid);
    for(const [uid,url] of owned.current) {
      const item=visible.get(uid);
      if(item?.url===url || item?.thumbnailUrl===url || proposals.current.has(uid) || leases.current.has(uid))continue;
      URL.revokeObjectURL(url);
      owned.current.delete(uid);
    }
    if (!queue.files.some(file => auto.current.has(file.uid))) return;
    const epoch = generation.current;
    // An owner can commit the proposal before onRead has run.
    queueMicrotask(() => {
      if (!live.current || generation.current !== epoch) return;
      const {queue, requests, options} = latest.current;
      for (const file of queue.files) {
        if (auto.current.delete(file.uid) && file.status === "ready" && (options.autoUpload ?? true))
          void requests.submit(file);
      }
    });
  });
  function blocked(){
    const options = latest.current.options;
    return !live.current || options.disabled || options.readOnly || options.canInteract?.() === false;
  }
  const cancelGuards=guards.cancel, cancelPreparation=preparation.cancel;
  const invalidate=useCallback(()=>{
    generation.current++;
    cancelGuards();
    cancelPreparation();
    serial.current=Promise.resolve();
    replacing.current=undefined;
    auto.current.clear();
    proposals.current.clear();
    removing.current.clear();
  },[cancelGuards,cancelPreparation]);
  useLayoutEffect(()=>{
    live.current=true;
    return ()=>{
      live.current=false;
      invalidate();
    };
  },[invalidate]);
  const removed=useRef(false);
  const disposeUrls=useCallback(()=>{
    const urls=owned.current;
    const retain=latest.current.keepUrl;
    for(const url of urls.values())if(!retain?.(url))URL.revokeObjectURL(url);
    urls.clear();
  },[]);
  // Activity disconnects layout and passive effects while retaining the queue.
  // Use insertion cleanup to identify deletion, including deletion while hidden.
  useInsertionEffect(()=>{
    removed.current=false;
    return ()=>{
      removed.current=true;
      queueMicrotask(disposeUrls);
    };
  },[disposeUrls]);
  // The parent commits the accepted list before passive cleanup transfers URLs.
  useEffect(()=>()=>{if(removed.current)disposeUrls();},[disposeUrls]);
  useLayoutEffect(()=>{
    if(active)return;
    invalidate();
    for(const item of latest.current.queue.getFiles())latest.current.requests.detach(item.uid);
    if(owned.current.size)reconcile();
  },[active,invalidate]);
  function sameTarget(previous:FileIdentity) {
    return latest.current.queue.getFiles().some(item=>matchesFile(item,previous));
  }
  function fileLimit(file: File, existing: UploadFileItem[], config: UploadUseUploaderOptions): UploadRejectedFile["reason"] | undefined {
    if (!isAcceptedFile(file, config.accept)) return "accept";
    if (config.maxFileSize !== undefined && file.size > config.maxFileSize) return "max-file-size";
    const total = existing.reduce((sum, item) => sum + (item.size ?? 0), 0);
    if (config.maxTotalSize !== undefined && file.size + total > config.maxTotalSize) return "max-total-size";
    if (config.maxFiles && config.maxFiles > 0 && existing.length >= config.maxFiles) return "max-files";
  }
  async function prepare(files:File[],epoch:number,previous?:UploadFileItem,initialRejected:UploadRejectedFile[] = []) {
    const valid=()=>!blocked() && generation.current===epoch;
    if(!valid())return;
    const rejected=[...initialRejected];
    const stagedUrls=new Map<string,string>();
    let candidates=files;
    try {
      if(latest.current.options.beforeAdd){
        try {
          candidates=await guards.track(()=>latest.current.options.beforeAdd!(files));
          for(const file of files)if(!candidates.includes(file))rejected.push({file,reason:"before-add"});
        } catch {
          const failures = [...rejected, ...files.map(file => ({file, reason: "before-add" as const}))];
          if(valid() && failures.length)latest.current.options.onRejected?.(failures);
          return;
        }
      }
      if(!valid())return;
      if(previous && (!sameTarget(previous) || candidates.length!==1)){
        latest.current.options.onRejected?.([...rejected,...candidates.map(file=>({file,reason:"max-files" as const}))]);
        return;
      }
      const items:(UploadFileItem & {file:File})[]=[];
      for(let file of candidates) {
        if(!valid())return;
        try {
          const result=await guards.track(()=>latest.current.options.beforeRead?.(file));
          if(result===false){rejected.push({file,reason:"before-read"});continue;}
          if(isFile(result))file=result;
        }catch{rejected.push({file,reason:"before-read"});continue;}
        if(!valid())return;
        const {options:config,queue:current}=latest.current;
        const existing=current.getFiles().filter(item=>item.uid!==previous?.uid);
        const reason=fileLimit(file,[...existing,...items],config);
        if(reason){rejected.push({file,reason});continue;}
        const item: UploadFileItem & {file: File} = {
          uid:createUploadUid(),name:file.name,size:file.size,type:file.type,file,status:"ready",percent:0,
        };
        try {
          item.url=await resolveThumbnailUrl({file,fileItem:item,resolveType:config.resolveType ?? "object-url",
            createThumbnailUrl:config.createThumbnailUrl,onOwnedUrl:url=>stagedUrls.set(item.uid,url)});
          if(file.type.startsWith("image/"))item.thumbnailUrl=item.url;
          items.push(item);
        }catch{rejected.push({file,reason:"read-error"});}
      }
      if(!valid())return;
      if(rejected.length)latest.current.options.onRejected?.(rejected);
      if(!valid())return;
      if(rejected.some(item=>item.reason==="max-files"))latest.current.options.onExceed?.(candidates,latest.current.queue.getFiles());
      if(!valid() || !items.length)return;
      if(previous) {
        if(!sameTarget(previous))return;
        try {if(await guards.track(()=>latest.current.options.beforeRemove?.(previous,latest.current.queue.getFiles()))===false)return;}catch{return;}
        if(!valid() || !sameTarget(previous))return;
      }
      // Thumbnail preparation and removal guards can outlive the queue or limit configuration they started with.
      const {queue: current, options: config} = latest.current;
      const existing = current.getFiles().filter(item => item.uid !== previous?.uid);
      const accepted: UploadFileItem[] = [];
      const lateRejections: UploadRejectedFile[] = [];
      for (const item of items) {
        const reason = fileLimit(item.file, [...existing, ...accepted], config);
        if (reason) lateRejections.push({file: item.file, reason});
        else accepted.push(item);
      }
      if (lateRejections.length) config.onRejected?.(lateRejections);
      if (!valid()) return;
      if (lateRejections.some(item => item.reason === "max-files"))
        latest.current.options.onExceed?.(candidates, latest.current.queue.getFiles());
      if (!valid() || !accepted.length || (previous && !sameTarget(previous))) return;
      for(const item of accepted){
        const url = stagedUrls.get(item.uid);
        if (url !== undefined) {
          owned.current.set(item.uid, url);
          stagedUrls.delete(item.uid);
        }
        proposals.current.set(item.uid,item);
        auto.current.add(item.uid);
      }
      if(previous){
        latest.current.queue.replace(previous,accepted[0]);
        if(valid())latest.current.options.onReplace?.(accepted[0],previous);
      }else latest.current.queue.append(accepted);
      for(const item of accepted)if(valid())latest.current.options.onRead?.(item);
      if(live.current)reconcile();
    }finally{for(const url of stagedUrls.values())URL.revokeObjectURL(url);}
  }
  function enqueue(files:File[],previous?:UploadFileItem,initialRejected?:UploadRejectedFile[]) {
    const epoch=generation.current;
    const task=Promise.resolve(preparation.track(()=>serial.current.then(()=>prepare(files,epoch,previous,initialRejected))));
    serial.current=task.catch(()=>{});
    return task;
  }
  function choose(previous?:UploadFileItem) {
    if(!blocked()){
      replacing.current=previous;
      const input=inputRef.current;
      if(input){
        const config=latest.current.options;
        input.multiple=!previous && !!(config.multiple || config.directory);
        input.toggleAttribute("webkitdirectory",!previous && !!config.directory);
        input.click();
      }
    }
  }
  function handleInputChange(event:ChangeEvent<HTMLInputElement>) {
    const files=Array.from(event.currentTarget.files ?? []),previous=replacing.current;
    event.currentTarget.value="";
    receivePickedFiles(files,previous);
  }
  function handleDrop(event: DragEvent<HTMLElement>) {
    if(blocked())return;
    event.preventDefault();
    receivePickedFiles(Array.from(event.dataTransfer?.files ?? []));
  }
  function receivePickedFiles(files: File[], previous?: UploadFileItem) {
    replacing.current=undefined;
    if (blocked() || !files.length) return;
    const accept = latest.current.options.accept;
    const accepted: File[] = [];
    const rejected: UploadRejectedFile[] = [];
    for (const file of files) {
      if (isAcceptedFile(file, accept)) accepted.push(file);
      else rejected.push({file, reason: "accept"});
    }
    void enqueue(accepted, previous, rejected);
  }
  async function remove(file:UploadFileItem) {
    if(blocked())return;
    if(!sameTarget(file)){
      const proposal=proposals.current.get(file.uid);
      if(proposal && proposal.file===file.file && proposal.url===file.url){
        proposals.current.delete(file.uid);
        auto.current.delete(file.uid);
        reconcile();
      }
      return;
    }
    const epoch=generation.current;
    const removal = {uid: file.uid, file: file.file, url: file.url};
    const pending = removing.current.get(removal.uid);
    if (pending && matchesFile(pending, removal)) return;
    removing.current.set(removal.uid, removal);
    const ownsRemoval = () => removing.current.get(removal.uid) === removal && sameTarget(removal);
    try{
      try {if(await guards.track(()=>latest.current.options.beforeRemove?.(file,latest.current.queue.getFiles()))===false)return;}catch{return;}
      if(blocked() || epoch!==generation.current || !ownsRemoval())return;
      latest.current.requests.detach(removal.uid);
      if (!live.current || epoch !== generation.current || !ownsRemoval()) return;
      auto.current.delete(removal.uid);
      proposals.current.delete(removal.uid);
      latest.current.queue.remove(file);
      reconcile();
      if(live.current && epoch===generation.current)latest.current.options.onRemove?.(file);
    }finally{
      if (removing.current.get(removal.uid) === removal) removing.current.delete(removal.uid);
    }
  }
  function retainUrls(uids:string[]) {
    const held=new Set(uids.filter(uid=>owned.current.has(uid)));
    for(const uid of held)leases.current.set(uid,(leases.current.get(uid) ?? 0)+1);
    return ()=>{
      for(const uid of held) {
        const count=leases.current.get(uid) ?? 0;
        if(count>1)leases.current.set(uid,count-1);
        else leases.current.delete(uid);
      }
      if(held.size && live.current)reconcile();
      held.clear();
    };
  }
  function preview(file:UploadFileItem,originalEvent?:MouseEvent) {
    if(!live.current || latest.current.options.disabled || latest.current.options.canInteract?.() === false)return;
    const revision=++previewRevision.current,epoch=generation.current;
    let prevented=false;
    latest.current.options.onPreview?.(file,{
      originalEvent,get defaultPrevented(){return prevented;},preventDefault(){prevented=true;},
    },()=>live.current && generation.current===epoch && previewRevision.current===revision && !latest.current.options.disabled && latest.current.options.canInteract?.() !== false);
  }
  function abort(file?: UploadFileItem) {
    if (blocked()) return;
    if (file) auto.current.delete(file.uid);
    else auto.current.clear();
    latest.current.requests.abort(file);
  }
  function reset() {
    if(blocked())return;
    const hasProposals=proposals.current.size>0;
    invalidate();
    for(const item of latest.current.queue.getFiles())latest.current.requests.detach(item.uid);
    latest.current.queue.reset();
    if(hasProposals)reconcile();
  }
  return {guardPending:guards.pending,editorPending:guards.pending || preparation.pending,fileList:queue.files,preview,retainUrls,inputRef,handleInputChange,handleDrop,cancelChoose:()=>{replacing.current=undefined;},addFiles:(files:File[])=>enqueue(files),
    chooseFile:async()=>choose(),replace:async(file:UploadFileItem,replacement?:File)=>{
      if(!blocked() && sameTarget(file)){if(replacement)await enqueue([replacement],file);else choose(file);}
    },submit:requests.submit,abort,retry:requests.retry,remove,reset,getFiles:queue.getFiles,
    clearSuccess:()=>{if(!blocked())latest.current.queue.clearByStatus("success");},
    clearError:()=>{if(!blocked())latest.current.queue.clearByStatus("error");}};
}
