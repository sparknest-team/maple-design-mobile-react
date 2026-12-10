import { useLayoutEffect } from "../_utils/use-layout-effect";
import {useRef} from "react";
import type {useUploadQueue} from "./use-upload-queue";
import {isVideo,readVideoDuration} from "./utils/video-duration";

interface MetadataRead {
  file:File;
  controller:AbortController;
}

export function useVideoDurations(queue:ReturnType<typeof useUploadQueue>,active:boolean) {
  const reads=useRef(new Map<string,MetadataRead>());
  useLayoutEffect(()=>{
    const registered=reads.current;
    return ()=>{
      for(const read of registered.values())read.controller.abort();
      registered.clear();
    };
  },[]);
  useLayoutEffect(()=>{
    const items=new Map((active?queue.files:[]).map(item=>[item.uid,item]));
    for(const [uid,read] of reads.current) {
      const item=items.get(uid);
      if(!item || item.file!==read.file || item.duration!==undefined || !isVideo(item)) {
        reads.current.delete(uid);
        read.controller.abort();
      }
    }
    for(const item of items.values()) {
      const file=item.file;
      if(!file || item.duration!==undefined || !isVideo(item) || reads.current.has(item.uid))continue;
      const controller=new AbortController();
      reads.current.set(item.uid,{file,controller});
      void readVideoDuration(file,controller.signal).then(duration=>{
        if(controller.signal.aborted || duration===undefined)return;
        const current=queue.getFiles().find(entry=>entry.uid===item.uid);
        if(current && current.file===file && current.duration===undefined)queue.patch(item.uid,{duration});
      },()=>{ /* Unreadable metadata leaves the file available for upload. */ });
    }
  },[queue,active]);
}
