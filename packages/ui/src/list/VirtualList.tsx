"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { anchorDirection, observeAnchorDirection } from "../trigger/anchor-direction";
import { cloneElement, forwardRef, Fragment, isValidElement, useCallback, useImperativeHandle, useMemo, useRef, useState,
  type ComponentType, type HTMLAttributes, type ReactElement, type ReactNode, type Ref, type UIEvent } from "react";

type ItemKey = number | string;
export interface ListVirtualListProps<T=unknown> {
  height?:number|string;
  estimatedSize?:number;
  fixedSize?:boolean;
  threshold?:number;
  buffer?:number;
  itemKey?:string | ((item:T)=>ItemKey);
  component?:keyof HTMLElementTagNameMap;
}
export interface ListScrollOptions {index?:number; key?:ItemKey; align?:"auto"|"top"|"bottom"}
export interface ListExpose {scrollIntoView(options:ListScrollOptions):void}
interface Props<T> {
  ref?:Ref<ListExpose>;
  contentRole?:"list"|"presentation";
  data:readonly T[];
  options:ListVirtualListProps<T>;
  renderItem?:(scope:{item:T;index:number})=>ReactNode;
  onScroll?:(event:Event)=>void;
}
function boundary(offsets:number[], value:number) {
  let left=0,right=offsets.length-1;
  while(left<right) {
    const middle=Math.floor((left+right)/2);
    if(offsets[middle]!<value) left=middle+1;
    else right=middle;
  }
  return left;
}
function VirtualListRender<T>({data,options,renderItem,onScroll,contentRole="list"}:Omit<Props<T>, "ref">, ref: Ref<ListExpose>) {
  const {height=200,estimatedSize=30,fixedSize=false,itemKey="key",threshold=0,buffer=10,component="div"}=options;
  const root=useRef<HTMLElement>(null);
  const attachRoot=useCallback((element:HTMLElement|null)=>{root.current=element;},[]);
  const body=useRef<HTMLDivElement>(null);
  const active = useRef(false);
  const direction = useRef<"ltr" | "rtl">("ltr");
  const position = useRef<{ element: HTMLElement; top: number; inline: number } | null>(null);
  const remember = useCallback((element: HTMLElement, trackInline: boolean) => {
    const previous = position.current;
    const inline = trackInline || previous?.element !== element
      ? Math.max(0, direction.current === "rtl" ? -element.scrollLeft : element.scrollLeft)
      : previous.inline;
    position.current = {element, top: element.scrollTop, inline};
  }, []);
  const keys=useMemo(()=>data.map((item,index)=>{
    const key=typeof itemKey==="function" ? itemKey(item) : item && typeof item==="object" ? Reflect.get(item,itemKey) : undefined;
    return typeof key==="number" || typeof key==="string" ? key : index;
  }),[data,itemKey]);
  const [sizes,setSizes]=useState(()=>new Map<ItemKey,number>());
  const [firstAverage,setFirstAverage]=useState(0);
  const estimate=Number.isFinite(estimatedSize) && estimatedSize>0 ? estimatedSize : 30;
  const offsets=useMemo(()=>{
    const values=[0];
    const fallback=estimatedSize===30 && firstAverage>0 ? firstAverage : estimate;
    for(const key of keys) values.push(values[values.length-1]!+(fixedSize ? fallback : (sizes.get(key) ?? fallback)));
    return values;
  },[keys,sizes,estimate,estimatedSize,fixedSize,firstAverage]);
  const [scroll,setScroll]=useState(0);
  const [view,setViewport]=useState(typeof height === "number" && height > 0 ? height : 200);
  const total=offsets[data.length]!, top=Math.max(0,Math.min(scroll,total-view));
  const overscan=Number.isFinite(buffer) && buffer>=0 ? Math.floor(buffer) : 0;
  const enabled=data.length>threshold;
  // Equal offsets can belong to collapsed rows that must remain observable.
  const topBoundary = boundary(offsets, top);
  const firstVisible = offsets[topBoundary] === top ? topBoundary : topBoundary - 1;
  const start = enabled ? Math.max(0, firstVisible - overscan) : 0;
  let boundaryEnd=enabled ? boundary(offsets,top+view) : data.length;
  while (boundaryEnd<data.length && offsets[boundaryEnd+1]===top+view) boundaryEnd++;
  const end=Math.min(data.length,boundaryEnd+overscan);
  const [measuredKeys,setMeasuredKeys]=useState(keys);
  if (measuredKeys!==keys) {
    setMeasuredKeys(keys);
    const allowed=new Set(keys);
    const retained=new Map([...sizes].filter(([key])=>allowed.has(key)));
    if(retained.size!==sizes.size) {
      setSizes(retained);
      if (!retained.size) setFirstAverage(0);
    }
  }
  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    active.current = true;
    direction.current = anchorDirection(element);
    const saved = position.current;
    if (saved?.element === element) {
      element.scrollTop = saved.top;
      element.scrollLeft = direction.current === "rtl" ? -saved.inline : saved.inline;
    }
    remember(element, true);
    setScroll(element.scrollTop);
    const stop = observeAnchorDirection(element, undefined, () => {
      if (!active.current || root.current !== element) return;
      direction.current = anchorDirection(element);
      const saved = position.current;
      if (saved?.element === element) {
        element.scrollLeft = direction.current === "rtl" ? -saved.inline : saved.inline;
        remember(element, true);
      }
    }, true);
    return () => { active.current = false; stop?.(); };
  }, [component, remember]);
  useLayoutEffect(()=>{
    const element=root.current;
    if(!element) return;
    let live = true;
    const resize = () => {
      if (!live || root.current !== element) return;
      const measured = element.clientHeight;
      if (measured > 0) {
        setViewport(measured);
        setScroll(element.scrollTop);
        remember(element, false);
      }
    };
    resize();
    const win=element.ownerDocument.defaultView, observer=win?.ResizeObserver && new win.ResizeObserver(resize);
    observer?.observe(element);
    win?.addEventListener("resize",resize);
    return () => {
      live = false;
      observer?.disconnect();
      win?.removeEventListener("resize", resize);
    };
  }, [component, height, remember]);
  useLayoutEffect(()=>{
    const content=body.current;
    if(!content) return;
    const rows=Array.from(content.children) as HTMLElement[];
    let live=true;
    const measure=()=>{
      if(!live) return;
      const entries=rows.map(row=>[keys[Number(row.dataset.virtualListIndex)]!,row.getBoundingClientRect().height] as const);
      const canMeasureZero=!!root.current?.getClientRects().length;
      const valid=entries.filter(([,size])=>Number.isFinite(size) && (size>0 || (size===0 && canMeasureZero)));
      if (valid.length) {
        const average=valid.reduce((sum,[,size])=>sum+size,0)/valid.length;
        setFirstAverage(previous=>previous || average);
      }
      setSizes(previous=>{
        let next=previous;
        for(const [key,size] of valid) {
          if(previous.get(key)===size) continue;
          if(next===previous) next=new Map(previous);
          next.set(key,size);
        }
        return next;
      });
    };
    measure();
    const win=content.ownerDocument.defaultView, observer=win?.ResizeObserver && new win.ResizeObserver(measure);
    rows.forEach(row=>observer?.observe(row));
    return ()=>{live=false;observer?.disconnect();};
  },[keys,start,end,component]);
  const command = useRef<{
    key: ItemKey;
    align: ListScrollOptions["align"];
    element: HTMLElement;
    top: number;
    keys: ItemKey[];
    offsets: number[];
    view: number;
    awaitingMount: boolean;
  } | null>(null);
  useLayoutEffect(() => {
    command.current = null;
    const element = root.current;
    if (element) {
      setScroll(element.scrollTop);
      remember(element, false);
    }
  }, [fixedSize, estimatedSize, enabled, remember]);
  const alignRow=useCallback((index:number,align:ListScrollOptions["align"])=>{
    const element=root.current;
    if (!active.current || !element) return;
    const current = element.scrollTop;
    const viewport = element.clientHeight || element.offsetHeight || view;
    let from = offsets[index]!;
    let to = offsets[index + 1]!;
    const row = body.current?.querySelector(`:scope > [data-virtual-list-index="${index}"]`) ?? body.current?.children[index - start];
    const rect = row?.getBoundingClientRect();
    if (rect && rect.height > 0 && Number.isFinite(rect.top) && Number.isFinite(rect.bottom)) {
      const origin = element.getBoundingClientRect().top + element.clientTop;
      from = current + rect.top - origin;
      to = current + rect.bottom - origin;
    }
    if (align === "auto" && from >= current && to <= current + viewport) return;
    const next = align === "bottom" || (align === "auto" && from >= current) ? to - viewport : from;
    const target = Math.max(0, Math.min((element.scrollHeight || total) - viewport, next));
    if (current !== target) element.scrollTop = target;
    const top = element.scrollTop;
    remember(element, false);
    if (top !== current || top !== scroll) setScroll(top);
    command.current = {
      key: keys[index]!, align, element, top, keys, offsets, view, awaitingMount: !row,
    };
  },[keys,offsets,total,view,scroll,remember,start]);
  useImperativeHandle(ref,()=>({scrollIntoView({key,index,align="top"}) {
    command.current=null;
    const target=index ?? (key===undefined ? -1 : keys.indexOf(key));
    if (!Number.isInteger(target) || target < 0 || target >= data.length) return;
    alignRow(target,align);
  }}),[keys,data.length,alignRow]);
  useLayoutEffect(()=>{
    const request=command.current;
    if(!request) return;
    const sameOrder=request.keys===keys || (request.keys.length===keys.length && request.keys.every((key,i)=>key===keys[i]));
    if (!sameOrder || root.current !== request.element || request.element.scrollTop !== request.top) {
      command.current = null;
      return;
    }
    const index = keys.indexOf(request.key);
    const mounted = index >= start && index < end;
    if (request.offsets !== offsets || request.view !== view || (request.awaitingMount && mounted)) {
      alignRow(index, request.align);
    }
  }, [keys, offsets, view, start, end, component, alignRow]);
  function handleScroll(event:UIEvent<HTMLElement>) {
    if (!active.current) return;
    const element = event.currentTarget;
    const next = element.scrollTop;
    remember(element, true);
    if(next!==command.current?.top) command.current=null;
    setScroll(next);
    onScroll?.(event.nativeEvent);
  }
  const Container=component as unknown as ComponentType<HTMLAttributes<HTMLElement> & {ref:Ref<HTMLElement>}>;
  return <Container ref={attachRoot} className="mp-virtual-list mp-list__content mp-list--virtual"
    style={{height,overflow:"auto"}} onScroll={handleScroll}>
    <div ref={body} role={contentRole} style={{paddingTop:offsets[start],paddingBottom:total-offsets[end]!}}>
      {data.slice(start,end).map((item,position)=>{
        const index=start+position,key=keys[index]!,rendered=renderItem?.({item,index});
        if (isValidElement(rendered) && rendered.type !== Fragment) {
          return cloneElement(rendered as ReactElement<Record<string, unknown>>, { key: typeof key+":"+key, "data-virtual-list-index": index });
        }
        return <div role="presentation" data-virtual-list-index={index} key={typeof key+":"+key} style={{display:"flow-root"}}>
          {rendered}
        </div>;
      })}
    </div>
  </Container>;
}

export const VirtualList = forwardRef(VirtualListRender) as <T>(props: Props<T>) => ReturnType<typeof VirtualListRender<T>>;
