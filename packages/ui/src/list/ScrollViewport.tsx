"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useRef, useState, type CSSProperties, type ReactNode } from "react";

type OuterClass = string | Record<string,boolean> | readonly OuterClass[];
export interface ListScrollbarProps {
  type?:"track"|"embed";
  hide?:boolean;
  disableHorizontal?:boolean;
  disableVertical?:boolean;
  outerClass?:OuterClass;
  outerStyle?:CSSProperties;
}
function classes(value?:OuterClass):string {
  if (!value) return "";
  if (typeof value==="string") return value;
  if (Array.isArray(value)) return value.map(classes).filter(Boolean).join(" ");
  return Object.entries(value).filter(([,enabled])=>enabled).map(([key])=>key).join(" ");
}
const prefix="mp-scrollbar";
interface Axis {
  track:number;
  thumb:number;
  offset:number;
  range:number;
}
function axis(client:number,content:number,track:number,scroll:number):Axis {
  const thumb=Math.max(0,Math.min(track,Math.max(20,Math.round(track*client/(content || 1)))));
  const range=Math.max(0,content-client);
  const offset=range ? Math.round(Math.min(range,Math.max(0,scroll))*(track-thumb)/range) : 0;
  return {track,thumb,offset,range};
}
function Track({vertical,geometry,setScroll,style}:{vertical:boolean;geometry:Axis;setScroll:(value:number)=>void;style:CSSProperties}) {
  const orientation=vertical?"vertical":"horizontal";
  const {track,thumb,offset,range}=geometry;
  const grab=useRef<{id:number;inset:number}|null>(null);
  const [dragging,setDragging]=useState(false);
  const trackNode=useRef<HTMLDivElement>(null);
  function move(client:number,inset:number) {
    const rect=trackNode.current?.getBoundingClientRect();
    if (!rect || track<=thumb) return;
    const pixel=client-(vertical?rect.top:rect.left)-inset;
    setScroll(Math.min(1,Math.max(0,pixel/(track-thumb)))*range);
  }
  return <div ref={trackNode} className={prefix+"-track "+prefix+"-track-direction-"+orientation} style={style}
    onPointerDown={event=>{
      if (event.target===event.currentTarget && event.button===0) {
        event.preventDefault();
        move(vertical?event.clientY:event.clientX,thumb/2);
      }
    }}>
    <div className={[prefix+"-thumb",prefix+"-thumb-direction-"+orientation,dragging && prefix+"-thumb-dragging"].filter(Boolean).join(" ")}
      style={vertical?{height:thumb,width:"100%",top:offset,touchAction:"none"}:{width:thumb,height:"100%",left:offset,touchAction:"none"}}
      onPointerDown={event=>{
        if(event.button!==0 || grab.current) return;
        event.preventDefault();
        const rect=event.currentTarget.getBoundingClientRect();
        grab.current={id:event.pointerId,inset:vertical?event.clientY-rect.top:event.clientX-rect.left};
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
      }}
      onPointerMove={event=>{if(grab.current?.id===event.pointerId) move(vertical?event.clientY:event.clientX,grab.current.inset);}}
      onLostPointerCapture={()=>{grab.current=null;setDragging(false);}}>
      <div className={prefix+"-thumb-bar"}/>
    </div>
  </div>;
}
const initial={width:0,height:0,contentWidth:0,contentHeight:0,x:0,y:0,rtl:false,thickness:15};
export function ScrollViewport({options,maxHeight,onScroll,children}:{options:ListScrollbarProps;maxHeight:string;
  onScroll?:(event:Event)=>void;children:ReactNode}) {
  const viewport=useRef<HTMLDivElement>(null);
  const [box,setBox]=useState(initial);
  const read=useCallback(()=>{
    const el=viewport.current, win=el?.ownerDocument.defaultView;
    if(!el || !win) return;
    const style=win.getComputedStyle(el);
    const rtl=style.direction==="rtl";
    const next={width:el.clientWidth,height:el.clientHeight,contentWidth:el.scrollWidth,contentHeight:el.scrollHeight,
      rtl,x:rtl?el.scrollWidth-el.clientWidth+el.scrollLeft:el.scrollLeft,y:el.scrollTop,
      thickness:parseFloat(style.getPropertyValue("--mp-scrollbar-track-size"))||15};
    setBox(old=>Object.keys(next).every(k=>old[k as keyof typeof old]===next[k as keyof typeof next])?old:next);
  },[]);
  useLayoutEffect(()=>{
    const el=viewport.current;
    if(!el) return;
    const win=el.ownerDocument.defaultView;
    const observer=win?.ResizeObserver && new win.ResizeObserver(read);
    function observe() {
      observer?.disconnect();
      if(!el) return;
      observer?.observe(el);
      for(const child of el.children) observer?.observe(child);
      read();
    }
    observe();
    const mutation=win?.MutationObserver && new win.MutationObserver(observe);
    mutation?.observe(el,{subtree:true,childList:true,characterData:true,attributes:true});
    win?.addEventListener("resize",read);
    return ()=>{observer?.disconnect();mutation?.disconnect();win?.removeEventListener("resize",read);};
  },[read]);
  const horizontal=!options.disableHorizontal && box.width>0 && box.contentWidth>box.width;
  const vertical=!options.disableVertical && box.height>0 && box.contentHeight>box.height;
  const both=horizontal && vertical,type=options.type ?? "embed",space=box.thickness;
  const h=axis(box.width,box.contentWidth,Math.max(0,box.width-(both && type==="embed"?space:0)),box.x);
  const v=axis(box.height,box.contentHeight,Math.max(0,box.height-(both && type==="embed"?space:0)),box.y);
  return <div className={[prefix,prefix+"-type-"+type,both && prefix+"-both",classes(options.outerClass)].filter(Boolean).join(" ")}
    style={{paddingRight:vertical && type==="track"?space:undefined,paddingBottom:horizontal && type==="track"?space:undefined,...options.outerStyle}}>
    <div ref={viewport} className={prefix+"-container mp-list__viewport"} style={{maxHeight:maxHeight||undefined,overflow:"auto"}}
      onScroll={event=>{read();onScroll?.(event.nativeEvent);}}>{children}</div>
    {!options.hide && horizontal && <Track vertical={false} geometry={h} style={{left:0,width:h.track,top:box.height-(type==="embed"?space:0)}}
      setScroll={x=>{if(viewport.current) viewport.current.scrollLeft=box.rtl?x-h.range:x;}}/>}
    {!options.hide && vertical && <Track vertical geometry={v} style={{top:0,height:v.track,left:box.width-(type==="embed"?space:0)}}
      setScroll={y=>{if(viewport.current) viewport.current.scrollTop=y;}}/>}
  </div>;
}
