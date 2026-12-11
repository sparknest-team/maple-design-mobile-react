"use client";
import { isBlob, isFile } from "./utils/file-types";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import {useRef} from "react";
import type {UploadBeforeUpload,UploadCustomRequest,UploadFileItem,UploadProgressEvent,UploadRejectedFile,UploadRequest,UploadRequestOptions} from "./interfaces";
import type {useUploadQueue} from "./use-upload-queue";
import {isAcceptedFile} from "./utils/accept";
import {uploadRequest} from "./utils/request";

type Queue=ReturnType<typeof useUploadQueue>;
export interface UploadTransportProps extends Partial<Pick<UploadRequestOptions,
  "action"|"data"|"headers"|"name"|"method"|"withCredentials"|"isSuccessResponse">> {
  disabled?:boolean;
  readOnly?:boolean;
  accept?:string;
  maxFileSize?:number;
  maxTotalSize?:number;
  beforeUpload?:UploadBeforeUpload;
  customRequest?:UploadCustomRequest;
  onRejected?:(files:UploadRejectedFile[])=>void;
  onProgress?:(file:UploadFileItem,event:UploadProgressEvent)=>void;
  onSuccess?:(file:UploadFileItem)=>void;
  onError?:(file:UploadFileItem)=>void;
}
interface Attempt {
  original?:File;
  originalUrl?:string;
  prepared?:File;
  reservedSize?:number;
  request?:UploadRequest;
}
function matchesSource(attempt: Attempt, item: UploadFileItem) {
  return item.file
    ? item.file === attempt.original || item.file === attempt.prepared
    : attempt.original === undefined && item.url === attempt.originalUrl;
}
function stop(request?:UploadRequest) {
  try {request?.abort?.();} catch { /* The attempt has already been detached. */ }
}

export function useUploadRequests(queue:Queue,props:UploadTransportProps & {canInteract?: () => boolean}) {
  const state=useRef({queue,props});
  const attempts=useRef(new Map<string,Attempt>());
  const interrupted=useRef(new Map<string,{attempt:Attempt;status:UploadFileItem["status"]}>());
  const mounted=useRef(true);
  function detach(uid:string) {
    const attempt=attempts.current.get(uid);
    attempts.current.delete(uid);
    stop(attempt?.request);
  }
  useLayoutEffect(()=>{
    state.current={queue,props};
    for(const [uid,attempt] of attempts.current) {
      const item=queue.getFiles().find(file=>file.uid===uid);
      if(!item || !matchesSource(attempt,item))detach(uid);
    }
  });
  useLayoutEffect(()=>{
    const registered=attempts.current;
    mounted.current=true;
    const canceled=interrupted.current;
    // Activity retains state when it disconnects effects. Outright unmount
    // has no subsequent setup, so it never publishes a model update here.
    for(const [uid,{attempt,status}] of canceled) {
      canceled.delete(uid);
      const item=state.current.queue.getFiles().find(file=>file.uid===uid);
      if(item && item.status===status && status!=="canceled" &&
        matchesSource(attempt,item)) {
        state.current.queue.patch(uid,{status:"canceled",percent:0});
      }
    }
    return ()=>{
      mounted.current=false;
      const files=new Map(state.current.queue.files.map(file=>[file.uid,file]));
      for(const [uid,attempt] of registered) {
        const item=files.get(uid);
        if(item && item.status!=="success" && item.status!=="removed") {
          canceled.set(uid,{attempt,status:item.status});
        }
        detach(uid);
      }
    };
  },[]);
  function blocked() {
    const {props} = state.current;
    return !mounted.current || props.disabled || props.readOnly || props.canInteract?.() === false;
  }
  async function start(file:UploadFileItem) {
    if(blocked() || attempts.current.has(file.uid))return;
    const attempt:Attempt={original:file.file,originalUrl:file.url};
    attempts.current.set(file.uid,attempt);
    let item=file;
    let dispatched=false;
    let completed=false;
    function queuedItem() {
      return state.current.queue.getFiles().find(entry =>
        entry.uid === file.uid && matchesSource(attempt,entry));
    }
    function current() {
      if (mounted.current && attempts.current.get(file.uid) === attempt) return queuedItem();
    }
    function settle(status:"error"|"success",payload?:unknown) {
      if(!current())return;
      completed=true;
      attempts.current.delete(file.uid);
      const fields=status==="success"?{status,percent:100,response:payload}:{status,percent:0,error:payload};
      state.current.queue.patch(file.uid,fields);
      const updated = queuedItem();
      // Publishing the queue update can synchronously start a replacement attempt.
      if (blocked() || attempts.current.has(file.uid) || updated?.status !== status || updated.file !== item.file) return;
      const notify = status === "success" ? state.current.props.onSuccess : state.current.props.onError;
      notifyService(globalThis.document, notify, {...updated});
    }
    try {
      const prepared=await state.current.props.beforeUpload?.(file);
      if(!current() || blocked() || prepared===false)return;
      const config=state.current.props;
      const previous=state.current.queue.getFiles().find(entry=>entry.uid===file.uid);
      if(!previous)return;
      item=previous;
      const transformed:Partial<UploadFileItem>={};
      if(isBlob(prepared)) {
        const raw=isFile(prepared) ? prepared : new File([prepared],file.name ?? "file",{type:prepared.type});
        const others=state.current.queue.getFiles().reduce((sum,entry)=>sum+(entry.uid===file.uid ? 0 :
          attempts.current.get(entry.uid)?.reservedSize ?? entry.size ?? 0),0);
        const reason=!isAcceptedFile(raw,config.accept)?"accept":
          config.maxFileSize!==undefined && raw.size>config.maxFileSize?"max-file-size":
          config.maxTotalSize!==undefined && raw.size+others>config.maxTotalSize?"max-total-size":undefined;
        if(reason){config.onRejected?.([{file:raw,reason}]);return;}
        attempt.prepared=raw;
        attempt.reservedSize=raw.size;
        Object.assign(transformed,{file:raw,type:raw.type,size:raw.size});
        item={...previous,...transformed};
      }
      state.current.queue.patch(file.uid,{...transformed,status:"uploading",percent:0,error:undefined});
      if(!current())return;
      const transport=state.current.props;
      if (blocked() || !(transport.action || transport.customRequest)) {
        const latest=state.current.queue.getFiles().find(entry=>entry.uid===file.uid);
        if(latest?.status==="uploading"){
          const original=attempt.prepared && latest.file===attempt.prepared
            ? {file:previous.file,type:previous.type,size:previous.size}
            : {};
          state.current.queue.patch(file.uid,{...original,status:previous.status,percent:previous.percent,error:previous.error});
        }
        return;
      }
      const send=transport.customRequest ?? uploadRequest;
      dispatched=true;
      const request=await send({
        action:transport.action,method:transport.method ?? "post",name:transport.name ?? "file",
        headers:transport.headers,data:transport.data,withCredentials:!!transport.withCredentials,isSuccessResponse:transport.isSuccessResponse,
        file:item,onSuccess:response=>settle("success",response),onError:error=>settle("error",error),
        onProgress:event=>{
          if(!current())return;
          state.current.queue.patch(file.uid,{status:"uploading",percent:event.percent});
          const updated = current();
          if (!blocked() && updated?.status === "uploading" && Object.is(updated.percent, event.percent))
            notifyService(globalThis.document, state.current.props.onProgress, {...updated}, event);
        },
      });
      if(request) {
        if(current())attempt.request=request;
        else if(!completed)stop(request);
      }
      return;
    } catch(error) {settle("error",error);}
    finally {
      if(attempts.current.get(file.uid)===attempt &&
        (!dispatched || !current()))
        detach(file.uid);
    }
  }
  async function submit(file?:UploadFileItem) {
    const {queue,props}=state.current;
    if(blocked() || !(props.action || props.customRequest))return;
    const targets=queue.getFiles().filter(item=>file ? item.uid===file.uid : ["ready","canceled","error"].includes(item.status));
    await Promise.all(targets.map(start));
  }
  function abort(file?:UploadFileItem) {
    if(blocked())return;
    const targets = file ? [[file.uid, attempts.current.get(file.uid)] as const] : [...attempts.current];
    const files = new Map(state.current.queue.getFiles().map(item => [item.uid, item]));
    for (const [uid, attempt] of targets) {
      const target = files.get(uid);
      if (!target) continue;
      const stillQueued = () => state.current.queue.getFiles().some(item =>
        item.uid === uid && item.file === target.file && item.url === target.url);
      if (!stillQueued() || attempts.current.get(uid) !== attempt) continue;
      detach(uid);
      // A transport abort can synchronously replace the item or start another request.
      if (mounted.current && !attempts.current.has(uid) && stillQueued())
        state.current.queue.patch(uid,{status:"canceled",percent:0});
    }
  }
  return {submit,abort,retry:submit,detach};
}
