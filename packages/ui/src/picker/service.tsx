"use client";
import { createRoot } from "react-dom/client";
import { PickerComponent } from "./base";
import type { PickerProps } from "./props";
import type { PickerColumns, PickerSelection } from "./selection";
export type PickerOptions = Omit<PickerProps, "ref" | "open" | "defaultOpen" | "dynamic">;
export type PickerResolvedState = "confirm" | "cancel" | "close";
export type PickerResolvedData = {state:"close"} | {
  state:"confirm" | "cancel"; values:PickerSelection[0]; indexes:PickerSelection[1]; options:PickerSelection[2];
};
let current: {close():void; dispose():void} | undefined;
function show(options:PickerOptions | PickerColumns = {}): Promise<PickerResolvedData> {
  if (typeof document==="undefined" || !document.body) return Promise.resolve({state:"close"});
  current?.dispose();
  const props: PickerOptions = Array.isArray(options) ? { columns: options } : { ...options as PickerOptions };
  const host=document.createElement("div");
  document.body.append(host);
  const root=createRoot(host,{identifierPrefix:"mp-picker-service-"});
  return new Promise(resolve=>{
    let disposed=false, closing=false, mounted=false;
    function dispose() {
      if(disposed)return;
      disposed=true;
      if(current===owner)current=undefined;
      resolve({state:"close"});
      queueMicrotask(()=>{try {root.unmount();} finally {host.remove();}});
    }
    function close() {
      if(disposed || closing)return;
      closing=true;
      resolve({state:"close"});
      if(mounted)render(false); else dispose();
    }
    const owner={close,dispose};
    current=owner;
    function select(state:"confirm"|"cancel",picked:PickerSelection) {
      if(disposed || closing)return;
      const [values,indexes,items]=picked;
      resolve({state,values,indexes,options:items});
      close();
      (state==="confirm"?props.onConfirm:props.onCancel)?.(...picked);
    }
    function render(open:boolean) {
      root.render(<PickerComponent {...props} dynamic open={open} popupContainer={props.popupContainer??"body"}
        ref={instance=>{mounted=!!instance;}}
        onConfirm={(...picked)=>select("confirm",picked)} onCancel={(...picked)=>select("cancel",picked)}
        onOpenChange={next=>{if(!next)close();props.onOpenChange?.(next);}}
        onClose={()=>{if(!disposed)props.onClose?.();}}
        onClosed={()=>{if(!disposed)try {props.onClosed?.();} finally {dispose();}}} />);
    }
    render(true);
  });
}
export const showPicker=Object.assign(show,{Component:PickerComponent,setPropsDefaults:PickerComponent.setPropsDefaults,close(){current?.close();}});
