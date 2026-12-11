import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef } from "react";

interface Snapshot {
  value:string|null;
  caret:number;
  labels:Map<string,string>;
}
type Action = "edit" | "undo" | "redo";

export function useMentionHistory(value:string|null, atomic:boolean) {
  const undo=useRef<Snapshot[]>([]);
  const redo=useRef<Snapshot[]>([]);
  const previous=useRef({value,atomic});
  const request=useRef<{from:Snapshot;next:string|null;action:Action} | undefined>(undefined);
  useLayoutEffect(()=>{
    const last=previous.current, proposed=request.current;
    previous.current={value,atomic};
    request.current=undefined;
    if (last.atomic===atomic && last.value===value) return;
    if (!atomic || last.atomic!==atomic || !proposed || proposed.from.value!==last.value || proposed.next!==value) {
      undo.current=[]; redo.current=[]; return;
    }
    const {action,from}=proposed;
    if (action==="redo") redo.current.pop();
    if (action==="undo") undo.current.pop();
    const target=action==="undo" ? redo.current : undo.current;
    target.push(from);
    if (target.length>100) target.shift();
    if (action==="edit") redo.current=[];
  });
  return {
    record(from:Snapshot,next:string|null,action:Action="edit") {
      request.current={from,next,action};
    },
    peek(forward:boolean) { return (forward ? redo.current : undo.current).at(-1); },
  };
}
