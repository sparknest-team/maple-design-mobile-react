"use client";
import { IconMore } from "@maple-design/icons-react/icon-more";
import { IconChevronDown } from "@maple-design/icons-react/icon-chevron-down";
import { isDevelopment } from "../_utils/development";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { Children, Fragment, cloneElement, createContext, createElement, forwardRef, isValidElement, useContext, useEffect, useId, useState,
  type AnchorHTMLAttributes, type HTMLAttributes, type MouseEvent, type PointerEvent, type ReactElement, type ReactNode } from "react";
import { Menu, type MenuProps } from "../menu";
import { breadcrumbDefaults } from "../locale/defaults/breadcrumb";
import { useI18n } from "../locale/runtime";

export interface BreadcrumbRoute { label: string; path: string; children?: BreadcrumbRoute[] }
export interface BreadcrumbMoreIconSlotProps { omittedItems: BreadcrumbRoute[]; count: number; start: number; end: number }
type SelectRoute = (route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void;
export interface BreadcrumbProps extends Omit<HTMLAttributes<HTMLDivElement>,"onSelect"> {
  maxCount?: number;
  routes?: BreadcrumbRoute[];
  separator?: ReactNode;
  itemRender?: (scope:{route:BreadcrumbRoute; routes:BreadcrumbRoute[]; paths:string[]}) => ReactNode;
  moreIcon?: (scope:BreadcrumbMoreIconSlotProps) => ReactNode;
  onSelect?: SelectRoute;
}
export interface BreadcrumbItemProps extends Omit<AnchorHTMLAttributes<HTMLElement>,"onSelect"> {
  index?: number;
  separator?: ReactNode;
  droplist?: BreadcrumbRoute[];
  dropdownContent?: ReactNode;
  dropdownProps?: Omit<MenuProps,"children" | "content">;
  onSelect?: SelectRoute;
}
export type BreadcrumbInstance = HTMLDivElement;
export type BreadcrumbItemInstance = HTMLElement;
export const breadcrumbProps = {maxCount:{type:Number,default:0,validator:(v:number)=>Number.isInteger(v)&&v>=0},
  routes:{type:Array},separator:{type:[String,Number],default:"/"}} as const;
export const breadcrumbItemProps = {index:Number,separator:{type:[String,Number]},droplist:{type:Array},dropdownProps:{type:Object},href:String} as const;
const base = "mp-breadcrumb-item";
const part = (name:string) => base + "__" + name;
const Position = createContext<{index:number;total:number;separator:ReactNode;more:boolean;icon?:ReactNode} | null>(null);
function flatten(nodes:ReactNode, parent=""): {key:string; node:ReactElement}[] {
  return Children.toArray(nodes).flatMap(node => {
    if (!isValidElement<{children?:ReactNode}>(node)) return [];
    const key = JSON.stringify([parent,node.key]);
    return node.type === Fragment ? flatten(node.props.children,key) : [{key,node}];
  });
}
function arrow(active:boolean) {
  return <IconChevronDown aria-hidden="true" className={[part("dropdown-icon"),active && base+"--dropdown-icon-active"].filter(Boolean).join(" ")} />;
}
const BreadcrumbItemControl = forwardRef<BreadcrumbItemInstance,BreadcrumbItemProps>(function BreadcrumbItem({
  index,separator,droplist,dropdownContent,dropdownProps = {},onSelect,href,children,id,onClick,className,
  onPointerDown,onPointerUp,onPointerCancel,onLostPointerCapture,onKeyDown,...attrs
},ref) {
  const context = useContext(Position), uid = useId(), {t} = useI18n(breadcrumbDefaults);
  const [open,setOpen] = useState(false), [pressed,setPressed] = useState(false);
  const more = !!context?.more, last = !!context && (index ?? context.index) === context.total-1;
  const dropdown = !more && (!!droplist?.length || dropdownContent != null), split = dropdown && !!href;
  const link = !more && !!href, interactive = !more && (link || dropdown || !!onClick);
  const linkId = id || "breadcrumb-link-"+uid, labelId = "breadcrumb-actions-"+uid;
  const main = createElement(link ? "a" : interactive ? "button" : "div",{
    ...attrs,ref,id:split ? linkId : id,href:link ? href : undefined,type:interactive && !link ? "button" : undefined,
    className:[part("content"),pressed && base+"--pressed",className].filter(Boolean).join(" "),
    "aria-current":attrs["aria-current"] ?? (last ? "page" : undefined),
    "aria-label":attrs["aria-label"] ?? (more ? t("breadcrumb.ellipsis") : undefined),
    onClick:more || !onClick ? undefined : (event: MouseEvent<HTMLElement>) => {
      if (event.nativeEvent.composedPath().includes(event.currentTarget)) onClick(event);
    },
    onKeyDown,
    onPointerDown:(e:PointerEvent<HTMLElement>)=>{onPointerDown?.(e);if(interactive && e.pointerType!=="mouse" && e.button===0){setPressed(true);e.currentTarget.setPointerCapture?.(e.pointerId);}},
    onPointerUp:(e:PointerEvent<HTMLElement>)=>{setPressed(false);onPointerUp?.(e);},
    onPointerCancel:(e:PointerEvent<HTMLElement>)=>{setPressed(false);onPointerCancel?.(e);},
    onLostPointerCapture:(e:PointerEvent<HTMLElement>)=>{setPressed(false);onLostPointerCapture?.(e);},
  },more ? context?.icon ?? <IconMore aria-hidden="true"/> : children,dropdown && !split && arrow(open));
  const reference = split ? <button type="button" className={part("dropdown-trigger")} aria-labelledby={linkId+" "+labelId}
    ><span id={labelId} className={part("dropdown-label")}>{t("splitButton.moreActions","More actions")}</span>{arrow(open)}</button> : main;
  return <><div className={[base,dropdown && base+"--with-dropdown",split && base+"--split-dropdown"].filter(Boolean).join(" ")}>
    {split && main}{dropdown ? <Menu {...dropdownProps} open={open} onOpenChange={value=>{setOpen(value);dropdownProps.onOpenChange?.(value);}}
      options={droplist?.map(route=>({label:route.label,value:route.path}))} content={dropdownContent}
      onSelect={(value,option,event)=>{
        const route=droplist?.find(item=>item.path===value);
        if(route)onSelect?.(route,event);
        dropdownProps.onSelect?.(value,option,event);
      }}>{reference}</Menu> : main}
  </div>{!last && <div aria-hidden="true" className={part("separator")}>{separator ?? context?.separator ?? "/"}</div>}</>;
});
const BreadcrumbRoot = forwardRef<BreadcrumbInstance,BreadcrumbProps>(function Breadcrumb({
  maxCount=0,routes,separator="/",itemRender,moreIcon,onSelect,children,className,...attrs
},ref) {
  const {t} = useI18n(breadcrumbDefaults);
  useEffect(() => {
    if (isDevelopment && !breadcrumbProps.maxCount.validator(maxCount)) console.warn(`[Breadcrumb] Invalid maxCount: ${maxCount}`);
  }, [maxCount]);
  const routeList = routes?.length ? routes : undefined;
  const childItems = routeList ? [] : flatten(children);
  const total = routeList?.length ?? childItems.length;
  const limit = Number.isFinite(maxCount) && maxCount>0 ? Math.max(2,Math.floor(maxCount)) : 0;
  const end = limit && total>limit+1 ? total-limit : 0;
  function renderPosition(key: string, index: number, node: ReactNode) {
    const more = end > 0 && index === 1;
    const item = isValidElement<BreadcrumbItemProps>(node) && node.type === BreadcrumbItem
      ? cloneElement(node, { index })
      : node;
    return <Position.Provider key={key} value={{index,total,separator,more,icon:more ? moreIcon?.({
      omittedItems:routeList?.slice(1,end+1) ?? [],count:end,start:1,end}) : undefined}}>{item}</Position.Provider>;
  }
  return <div role="navigation" aria-label={t("breadcrumb.label","Breadcrumb")} {...attrs} ref={ref}
    className={["mp-breadcrumb",className].filter(Boolean).join(" ")}>
    {routeList ? routeList.map((route,index) => {
      if (index > 1 && index <= end) return null;
      const more = end > 0 && index === 1;
      const label = more ? null : itemRender?.({route,routes:routeList,paths:routeList.slice(0,index+1).map(r=>(r.path || "").replace(/^\//,""))}) ?? route.label;
      return renderPosition(route.path+"-"+index, index, <BreadcrumbItem droplist={route.children} onSelect={onSelect}
        href={itemRender || index===total-1 ? undefined : route.path}>{label}</BreadcrumbItem>);
    }) : childItems.map(({key,node},index) => index > 1 && index <= end ? null : renderPosition(key,index,node))}
  </div>;
});
export const BreadcrumbItem = withPropsDefaults<BreadcrumbItemProps, BreadcrumbItemInstance>(
  BreadcrumbItemControl, breadcrumbItemProps,
);
export const Breadcrumb = Object.assign(
  withPropsDefaults<BreadcrumbProps, BreadcrumbInstance>(BreadcrumbRoot, breadcrumbProps),
  { Item: BreadcrumbItem },
);
