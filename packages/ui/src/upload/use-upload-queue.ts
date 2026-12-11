"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {useRef,useState} from "react";
import type {UploadFileItem,UploadStatus} from "./interfaces";

interface QueueOptions {
  value?: UploadFileItem[] | null;
  defaultValue?: UploadFileItem[];
  onValueChange?: (files:UploadFileItem[])=>void;
  onChange?: (files:UploadFileItem[],changed?:UploadFileItem)=>void;
}
const empty:UploadFileItem[]=[];

export function useUploadQueue(options:QueueOptions) {
  const [local,setLocal]=useState(()=>options.defaultValue?.map(item=>({...item})) ?? []);
  const controlled=Object.hasOwn(options,"value");
  const files=controlled ? options.value ?? empty : local;
  const latest=useRef({files,options,controlled});
  const pending=useRef<{base:UploadFileItem[];next:UploadFileItem[]}|null>(null);
  const active=useRef(true);
  const revision=useRef(0);
  useLayoutEffect(()=>{
    latest.current={files,options,controlled};
    if(pending.current?.base!==files) pending.current=null;
  });
  useLayoutEffect(()=>{
    active.current=true;
    return ()=>{active.current=false;pending.current=null;};
  },[]);
  function current() {
    const staged=pending.current;
    return staged && staged.base===latest.current.files ? staged.next : latest.current.files;
  }
  function commit(next:UploadFileItem[],changed?:UploadFileItem) {
    if(!active.current)return;
    const state=latest.current;
    const version=++revision.current;
    const staged={base:state.files,next};
    pending.current=staged;
    if(!state.controlled) {
      latest.current={...state,files:next};
      setLocal(next);
    }
    queueMicrotask(()=>{if(pending.current===staged) pending.current=null;});
    state.options.onValueChange?.(next);
    if(version===revision.current && active.current) latest.current.options.onChange?.(next,changed);
  }
  function patch(uid:string,values:Partial<UploadFileItem>) {
    const list=current(),index=list.findIndex(file=>file.uid===uid);
    if(index<0)return;
    const changed={...list[index],...values};
    const next=list.slice();
    next[index]=changed;
    commit(next,changed);
  }
  function removeWhere(matches:(file:UploadFileItem)=>boolean) {
    const list=current(),first=list.find(matches);
    if(first)commit(list.filter(file=>!matches(file)),{...first,status:"removed"});
  }
  return {
    files,
    getFiles:(status?:UploadStatus)=>current().filter(file=>!status || file.status===status),
    append(items:UploadFileItem[]) {
      if(items.length)commit([...current(),...items],items[0]);
    },
    patch,
    replace(previous:UploadFileItem,replacement:UploadFileItem) {
      const list=current();
      if(list.some(file=>file.uid===previous.uid))
        commit(list.map(file=>file.uid===previous.uid?replacement:file),replacement);
    },
    remove:(file:UploadFileItem)=>removeWhere(item=>item.uid===file.uid),
    clearByStatus:(status:UploadStatus)=>removeWhere(item=>item.status===status),
    reset() {
      if(current().length)commit([]);
      else {revision.current++;pending.current=null;}
    },
  };
}
