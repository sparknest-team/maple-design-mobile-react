"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useRef, useImperativeHandle, Fragment, isValidElement, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { positiveLength } from "../utils/size-length";
import { ScrollViewport, type ListScrollbarProps } from "./ScrollViewport";
import { VirtualList, type ListExpose, type ListVirtualListProps } from "./VirtualList";
import { Empty } from "../empty";
import { Loading } from "../loading";

export type ListSize = "sm" | "md" | "lg";
export interface ListProps<T = unknown> extends Omit<HTMLAttributes<HTMLDivElement>,"onScroll"> {
  ref?:Ref<ListExpose>;
  scrollbar?:boolean|ListScrollbarProps;
  virtualListProps?:ListVirtualListProps<T>;
  data?: readonly T[];
  renderItem?: (scope:{item:T;index:number})=>ReactNode;
  header?:ReactNode;
  footer?:ReactNode;
  empty?:ReactNode;
  size?:ListSize;
  bordered?:boolean;
  split?:boolean;
  loading?:boolean;
  maxHeight?:number|string;
  onScroll?:(event:Event)=>void;
}
export interface ListItemProps extends Omit<HTMLAttributes<HTMLDivElement>,"prefix"> {
  prefix?:ReactNode;
  suffix?:ReactNode;
  ref?:Ref<HTMLDivElement>;
}
export const listProps = {
  data:Array, size:{type:String,default:"md",validator:(size:string)=>["sm","md","lg"].includes(size)},
  bordered:{type:Boolean,default:true}, split:{type:Boolean,default:true}, loading:Boolean,
  maxHeight:{type:[Number,String],default:0}, virtualListProps:Object, scrollbar:{type:[Boolean,Object],default:true},
} as const;
const ListItemControl = forwardRef<HTMLDivElement, ListItemProps>(function ListItem({prefix,suffix,className,children,...attrs}, ref) {
  return <div role="listitem" {...attrs} ref={ref} className={["mp-list-item",className].filter(Boolean).join(" ")}>
    {prefix!=null && <div className="mp-list-item__prefix">{prefix}</div>}
    <div className="mp-list-item__main">{children}</div>
    {suffix!=null && <div className="mp-list-item__suffix">{suffix}</div>}
  </div>;
});
export const ListItem = withPropsDefaults<ListItemProps, HTMLDivElement>(ListItemControl, {prefix: Object, suffix: Object});
function ListRoot<T>({data,renderItem,header,footer,empty,size="md",bordered=true,split=true,loading=false,
  virtualListProps,scrollbar=true,maxHeight,onScroll,className,children,...attrs}:Omit<ListProps<T>, "ref">, ref: Ref<ListExpose>) {
  
  const height=positiveLength(maxHeight,"");
  const virtual=useRef<ListExpose>(null);
  useImperativeHandle(ref,()=>({scrollIntoView:options=>virtual.current?.scrollIntoView(options)}),[]);
  const virtualMode=!!virtualListProps && children==null;
  const viewportKind = virtualMode ? "virtual" : scrollbar ? "scrollbar" : "native";
  const active = useRef(false);
  const position = useRef<{ element: HTMLElement; top: number; left: number; kind: typeof viewportKind } | null>(null);
  useLayoutEffect(() => {
    active.current = true;
    const saved = position.current;
    if (saved?.kind === viewportKind && saved.element.isConnected) {
      saved.element.scrollTop = saved.top;
      saved.element.scrollLeft = saved.left;
    } else {
      position.current = null;
    }
    return () => { active.current = false; };
  }, [viewportKind]);
  function handleViewportScroll(event: Event) {
    if (!active.current) return;
    const element = event.target as HTMLElement | null;
    if (element?.isConnected) {
      position.current = { element, top: element.scrollTop, left: element.scrollLeft, kind: viewportKind };
    }
    onScroll?.(event);
  }
  const content=virtualMode && data?.length ? undefined : children ?? (data?.length ? data.map((item,index)=>{
    const row=renderItem?.({item,index});
    return isValidElement(row) && row.key!=null ? row : <Fragment key={index}>{row}</Fragment>;
  }) : !loading && <div className="mp-list__empty">{empty ?? <Empty/>}</div>);
  const body=<>
        {header!=null && <div className="mp-list__header">{header}</div>}
        {virtualMode && data?.length ? <VirtualList ref={virtual} data={data} renderItem={renderItem} onScroll={onScroll}
          options={{...virtualListProps,height:virtualListProps.height ?? (height || undefined)}}/> :
          <div role="list" className="mp-list__content">{content}</div>}
        {footer!=null && <div className="mp-list__footer">{footer}</div>}
  </>;
  return <div {...attrs} aria-busy={loading || attrs["aria-busy"] || false}
    className={["mp-list","mp-list--"+size,bordered && "mp-list--bordered",split && "mp-list--split",className].filter(Boolean).join(" ")}>
    <Loading loading={loading} className="mp-list__loading">
      {!virtualMode && scrollbar ? <ScrollViewport options={typeof scrollbar==="object"?scrollbar:{}} maxHeight={height} onScroll={handleViewportScroll}>
        {body}
      </ScrollViewport> :
      <div className="mp-list__viewport" style={!virtualMode && height ? {maxHeight:height,overflowY:"auto"} : undefined} onScroll={virtualMode ? undefined : event=>handleViewportScroll(event.nativeEvent)}>
        {body}
      </div>}
    </Loading>
  </div>;
}
const ListControl = withPropsDefaults<ListProps, ListExpose>(forwardRef(ListRoot), listProps);
type GenericList = <T = unknown>(props: ListProps<T>) => ReturnType<typeof ListRoot<T>>;
export const List = Object.assign(ListControl as GenericList & Pick<typeof ListControl, "setPropsDefaults">, {Item: ListItem});
