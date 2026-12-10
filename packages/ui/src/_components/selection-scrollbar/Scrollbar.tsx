"use client";
import { useLayoutEffect } from "../../_utils/use-layout-effect";
import { forwardRef, useCallback, useRef, useState, type CSSProperties, useImperativeHandle, type HTMLAttributes, type Ref, type RefObject } from "react";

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
interface TrackProps {
  vertical: boolean;
  reversed?: boolean;
  geometry: Axis;
  setScroll(value: number): void;
  style: CSSProperties;
}

function Track({ vertical, reversed = false, geometry, setScroll, style }: TrackProps) {
  const orientation = vertical ? "vertical" : "horizontal";
  const { track, thumb, offset, range } = geometry;
  const trackNode = useRef<HTMLDivElement>(null);
  const thumbNode = useRef<HTMLDivElement>(null);
  const stopDrag = useRef<(() => void) | null>(null);
  const latest = useRef({ geometry, setScroll });
  const [dragging, setDragging] = useState(false);

  useLayoutEffect(() => { latest.current = { geometry, setScroll }; });
  useLayoutEffect(() => () => stopDrag.current?.(), [vertical, reversed, track, thumb, range]);

  function scrollFromOffset(pixel: number) {
    const { geometry: axis, setScroll: scroll } = latest.current;
    const travel = axis.track - axis.thumb;
    if (travel > 0) scroll(Math.min(1, Math.max(0, pixel / travel)) * axis.range);
  }

  return <div ref={trackNode} className={prefix + "-track " + prefix + "-track-direction-" + orientation} style={style}
    onPointerDown={event => {
      if (event.target !== event.currentTarget || event.button !== 0 || event.isPrimary === false || !thumbNode.current) return;
      event.preventDefault();
      stopDrag.current?.();
      const thumbBounds = thumbNode.current.getBoundingClientRect();
      const forward = vertical ? event.clientY > thumbBounds.top : event.clientX > thumbBounds.left;
      scrollFromOffset(offset + (forward ? thumb : -thumb));
    }}>
    <div ref={thumbNode}
      className={[prefix + "-thumb", prefix + "-thumb-direction-" + orientation, dragging && prefix + "-thumb-dragging"].filter(Boolean).join(" ")}
      style={vertical ? { height: thumb, width: "100%", top: offset, touchAction: "none" } :
        { width: thumb, height: "100%", left: offset, touchAction: "none" }}
      onPointerDown={event => {
        if (event.button !== 0 || event.isPrimary === false || stopDrag.current) return;
        const node = event.currentTarget;
        const view = node.ownerDocument.defaultView;
        if (!view) return;
        event.preventDefault();
        const pointerId = event.pointerId;
        const rect = node.getBoundingClientRect();
        const inset = vertical ? event.clientY - rect.top : event.clientX - rect.left;

        function move(pointer: PointerEvent) {
          if (pointer.pointerId !== pointerId || stopDrag.current !== finish) return;
          const bounds = trackNode.current?.getBoundingClientRect();
          if (!bounds) return;
          const pixel = vertical ? pointer.clientY - bounds.top : pointer.clientX - bounds.left;
          scrollFromOffset(pixel - inset);
        }

        function end(pointer: PointerEvent) {
          if (pointer.pointerId === pointerId) finish();
        }

        function finish() {
          if (stopDrag.current !== finish) return;
          stopDrag.current = null;
          view!.removeEventListener("pointermove", move);
          view!.removeEventListener("pointerup", end);
          view!.removeEventListener("pointercancel", end);
          view!.removeEventListener("blur", finish);
          view!.removeEventListener("contextmenu", finish);
          node.removeEventListener("lostpointercapture", end);
          setDragging(false);
          try { if (node.hasPointerCapture?.(pointerId)) node.releasePointerCapture(pointerId); }
          catch { /* The browser may have already released capture. */ }
        }

        stopDrag.current = finish;
        view.addEventListener("pointermove", move);
        view.addEventListener("pointerup", end);
        view.addEventListener("pointercancel", end);
        view.addEventListener("blur", finish);
        view.addEventListener("contextmenu", finish);
        node.addEventListener("lostpointercapture", end);
        setDragging(true);
        try { node.setPointerCapture?.(pointerId); }
        catch { /* Owner-window events keep the drag working when capture fails. */ }
      }}>
      <div className={prefix + "-thumb-bar"} />
    </div>
  </div>;
}
const initial={left:0,top:0,width:0,height:0,contentWidth:0,contentHeight:0,x:0,y:0,rtl:false,thickness:15};
export interface ScrollbarInstance {
  readonly containerRef:HTMLDivElement | null;
  scrollTo(options?: number | ScrollToOptions, y?: number): void;
  scrollTop(top: number): void;
  scrollLeft(left: number): void;
}
export interface ScrollbarProps extends Omit<HTMLAttributes<HTMLDivElement>, "onScroll">, ListScrollbarProps {
  ref?: Ref<ScrollbarInstance>;
  viewportRef?: RefObject<HTMLDivElement | null>;
  onScroll?: (event: Event) => void;
}
export const Scrollbar = forwardRef<ScrollbarInstance, ScrollbarProps>(function Scrollbar({ type = "embed", hide, disableHorizontal, disableVertical,
  outerClass, outerStyle, viewportRef, onScroll, children, className, style, ...attrs}, ref) {
  const viewport = useRef<HTMLDivElement>(null);
  const attachViewport = useCallback((element: HTMLDivElement | null) => {
    viewport.current = element;
    if (viewportRef) viewportRef.current = element;
  }, [viewportRef]);
  useImperativeHandle(ref, () => ({
    get containerRef() {return viewport.current;},
    scrollTo(options, y) {
      if (typeof options === "object") viewport.current?.scrollTo(options);
      else if (options !== undefined || y !== undefined) viewport.current?.scrollTo(options ?? 0, y ?? 0);
    },
    scrollTop(top) { viewport.current?.scrollTo({top}); },
    scrollLeft(left) { viewport.current?.scrollTo({left}); },
  }), []);
  const [box,setBox]=useState(initial);
  const read=useCallback(()=>{
    const el=viewport.current, win=el?.ownerDocument.defaultView;
    if(!el || !win) return;
    const style=win.getComputedStyle(el);
    const rtl=style.direction==="rtl";
    const next={left:el.offsetLeft,top:el.offsetTop,width:el.clientWidth,height:el.clientHeight,contentWidth:el.scrollWidth,contentHeight:el.scrollHeight,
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
  useLayoutEffect(read);
  const horizontal=!disableHorizontal && box.width>0 && box.contentWidth>box.width;
  const vertical=!disableVertical && box.height>0 && box.contentHeight>box.height;
  const both=horizontal && vertical,space=box.thickness;
  const h=axis(box.width,box.contentWidth,Math.max(0,box.width-(both && type==="embed"?space:0)),box.x);
  const v=axis(box.height,box.contentHeight,Math.max(0,box.height-(both && type==="embed"?space:0)),box.y);
  return <div className={[prefix,prefix+"-type-"+type,both && prefix+"-both",classes(outerClass)].filter(Boolean).join(" ")}
    style={{paddingRight:vertical && type==="track"?space:undefined,paddingBottom:horizontal && type==="track"?space:undefined,...outerStyle}}>
    <div {...attrs} ref={attachViewport} className={[prefix+"-container",className].filter(Boolean).join(" ")} style={{overflow:"auto",...style}}
      onScroll={event=>{read();onScroll?.(event.nativeEvent);}}>{children}</div>
    {!hide && horizontal && <Track vertical={false} reversed={box.rtl} geometry={h} style={{left:box.left,width:h.track,top:box.top+Math.max(0,box.height-(type==="embed"?space:0)),right:"auto",bottom:"auto"}}
      setScroll={x=>{if(viewport.current) viewport.current.scrollLeft=box.rtl?x-h.range:x;}}/>}
    {!hide && vertical && <Track vertical geometry={v} style={{top:box.top,height:v.track,left:box.left+Math.max(0,box.width-(type==="embed"?space:0)),right:"auto",bottom:"auto"}}
      setScroll={y=>{if(viewport.current) viewport.current.scrollTop=y;}}/>}
  </div>;
});
