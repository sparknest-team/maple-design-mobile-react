"use client";
import { useLayoutEffect } from "../../_utils/use-layout-effect";
import {useRef, type MouseEvent, type PointerEvent as ReactPointerEvent, type RefObject} from "react";
import { tableDefaults } from "../../locale/defaults/table";
import { useI18n } from "../../locale/runtime";

interface ResizeHandleProps {
  field: string;
  title: string;
  width?: number;
  requestedWidth?: number;
  direction: "ltr" | "rtl";
  ownerRef: RefObject<HTMLElement | null>;
  setActive:(field:string | null)=>void;
  onWidth: (key:string, width:number)=>void;
}

export function ColumnResizeHandle({field,title,width,requestedWidth,direction,ownerRef,setActive,onWidth}:ResizeHandleProps) {
  const {t}=useI18n(tableDefaults);
  const cancel=useRef<(() => void) | undefined>(undefined);
  const publish=useRef(onWidth);
  useLayoutEffect(()=>{publish.current=onWidth;},[onWidth]);
  useLayoutEffect(()=>()=>cancel.current?.(),[direction,field]);
  const label=t("table.resizeColumn").replace("{0}",()=>title);
  function write(next:number) {
    publish.current(field,Math.max(40,Math.ceil(next)));
  }
  function begin(event:MouseEvent<HTMLSpanElement> | ReactPointerEvent<HTMLSpanElement>) {
    const handle=event.currentTarget;
    const cell=handle.closest("th");
    const win=handle.ownerDocument.defaultView;
    if (!cell || !win || ownerRef.current || event.button!==0) return;
    const pointer="pointerId" in event;
    if (pointer ? event.isPrimary===false : "PointerEvent" in win) return;
    const initial=cell.getBoundingClientRect().width;
    if (!initial) return;
    event.preventDefault();
    const id=pointer ? event.pointerId : undefined;
    const start=event.clientX;
    const body=handle.ownerDocument.body;
    const previousCursor=body.style.cursor;
    const listeners=new win.AbortController();
    const options={signal:listeners.signal};
    ownerRef.current=handle;
    setActive(field);
    body.style.cursor="col-resize";
    function finish() {
      listeners.abort();
      if (ownerRef.current===handle) {
        ownerRef.current=null;
        setActive(null);
      }
      if (body.style.cursor==="col-resize") body.style.cursor=previousCursor;
      cancel.current=undefined;
    }
    cancel.current=finish;
    const move=(next:globalThis.MouseEvent)=>{
      if ("pointerId" in next && next.pointerId!==id) return;
      write(initial+(direction==="rtl" ? -1 : 1)*(next.clientX-start));
    };
    win.addEventListener(pointer ? "pointermove" : "mousemove",move,options);
    if (pointer) {
      const end=(next:globalThis.PointerEvent)=>{if(next.pointerId===id) finish();};
      win.addEventListener("pointerup",end,options);
      win.addEventListener("pointercancel",end,options);
    } else win.addEventListener("mouseup",finish,options);
    win.addEventListener("blur",finish,options);
    win.addEventListener("contextmenu",finish,options);
  }
  return <span className="mp-table-column-handle" role="separator" tabIndex={0}
    aria-label={label} aria-orientation="vertical" aria-valuemin={40} aria-valuenow={requestedWidth ?? width}
    onPointerDown={begin} onMouseDown={begin} onKeyDown={event=>{
      if (!["Home","ArrowLeft","ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const current=requestedWidth ?? event.currentTarget.closest("th")!.getBoundingClientRect().width;
      const forward=direction==="rtl" ? "ArrowLeft" : "ArrowRight";
      write(event.key==="Home" ? 40 : current+(event.key===forward ? 1 : -1)*(event.shiftKey ? 50 : 10));
    }}/>;
}
