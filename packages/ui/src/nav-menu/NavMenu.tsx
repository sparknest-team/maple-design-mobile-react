"use client";
import {inertAttribute} from "../_utils/inert";
import {withPropsDefaults} from "../_utils/with-props-defaults";
import {navMenuProps, navMenuItemProps} from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {forwardRef,  createContext, useContext, useId, useSyncExternalStore, useImperativeHandle, useMemo, useCallback, useRef, useState,
  type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { Overlay, type OverlayProps } from "../overlay";
import { useOverlayPhase } from "../overlay/phase";
import { createPortal } from "react-dom";
import { usePopupZIndex } from "../context/z-index";
import { CardAncestors } from "../card/floating";
import { PopupParent } from "../trigger/popup-scope";
import {
  createNavMenuSurfaceStore, getInitialNavMenuSurface, NavMenuPanelOutlet, useNavMenuBounds, type NavMenuPanelHost,
} from "./surface";
import type { ComponentSize } from "../utils/constants";
import { createFocusRequest } from "./focus";
import { createNameRegistry } from "./item-names";
import { createNavMenuTree } from "./tree";
import type { NavMenuContent, NavMenuExposed, NavMenuFieldNames, NavMenuKey, NavMenuMode, NavMenuNode,
  NavMenuOption, NavMenuPopupLayout, NavMenuRenderContext } from "./types";

const base="mp-nav-menu";
const noSubscription=()=>()=>{};
const serverSnapshot=()=>true;
const clientSnapshot=()=>false;
const emptyOptions:NavMenuOption[]=[];
type Key=NavMenuKey | null;
type Surface=Pick<OverlayProps,"popupContainer"|"lockScroll"|"overlayClosable"|"escToClose"|"zIndex">;
export interface NavMenuProps extends HTMLAttributes<HTMLDivElement>,Surface {
  ref?:Ref<NavMenuExposed>; activeItem?:Key; defaultActiveItem?:Key; onActiveItemChange?:(key:Key)=>void;
  mode?:NavMenuMode; size?:ComponentSize; disabled?:boolean; overlay?:boolean; popupClass?:string;
}
export interface NavMenuItemSlotContext {
  value:Key; selectedOption?:NavMenuOption; active:boolean; open:boolean;
  select:(value:Key,event?:Event)=>void; close:()=>void;
}
export interface NavMenuItemExposed { close():void; select(key:Key,event?:Event):void; setOpen(open:boolean):void }
export interface NavMenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>,"name"|"value"|"defaultValue"|"onSelect"|"onChange"|"children"> {
  ref?:Ref<NavMenuItemExposed>; name?:NavMenuKey; value?:Key; defaultValue?:Key; label?:NavMenuContent;
  options?:NavMenuOption[]; fieldNames?:NavMenuFieldNames; highlight?:boolean; open?:boolean; defaultOpen?:boolean;
  hideOnSelect?:boolean; unmountOnClose?:boolean; popupContainer?:OverlayProps["popupContainer"];
  popupClass?:string; popupStyle?:CSSProperties; popupLayout?:NavMenuPopupLayout; optionsMode?:"vertical"|"horizontal";
  onValueChange?:(value:Key)=>void; onChange?:(value:Key)=>void; onSelect?:(value:Key,option?:NavMenuOption,event?:Event)=>void; onOpenChange?:(open:boolean)=>void;
  children?:ReactNode | ((scope:NavMenuItemSlotContext)=>ReactNode);
  renderIcon?:(scope:NavMenuItemSlotContext)=>ReactNode;
  renderOptionLabel?:(scope:NavMenuRenderContext)=>ReactNode;
  renderOptionIcon?:(scope:NavMenuRenderContext)=>ReactNode;
  renderOptionExtra?:(scope:NavMenuRenderContext)=>ReactNode;
  renderLabel?:(scope:NavMenuItemSlotContext)=>ReactNode; renderContent?:(scope:NavMenuItemSlotContext)=>ReactNode;
}
type PanelState = { shown: boolean; container: OverlayProps["popupContainer"] };
interface Host {
  settings:Pick<NavMenuProps,"size"|"disabled"|"overlay"|"popupClass"|"popupContainer"|"lockScroll"|"escToClose"|"overlayClosable"|"zIndex">; active:Key; select:(value:Key)=>void;
  registerName:ReturnType<typeof createNameRegistry>;
  serverName?:ReturnType<typeof createNameRegistry>;
  initialOpen:(id:string, hydrating:boolean)=>boolean;
  register:(id:string,fn:NavMenuItemExposed)=>()=>void; activate:(id:string)=>boolean;
  reportPanel:(id:string, panel:PanelState | null)=>void; surface:ReturnType<typeof createNavMenuSurfaceStore>;
}
const Context=createContext<Host|null>(null);
function navigate(event:KeyboardEvent<HTMLElement>,options:boolean) {
  if(event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode===229)return;
  const enabled=Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>(options ? "[data-nav-option]:not(:disabled)" : "[data-nav-item]:not(:disabled)"));
  const candidates=options ? enabled : enabled.filter(item=>item.closest("."+base+"__bar")===event.currentTarget && item.closest("."+base+"__popup")===event.currentTarget.closest("."+base+"__popup"));
  const i=candidates.findIndex(node=>node===event.target);
  if(i<0)return;
  const rtl=event.currentTarget.ownerDocument.defaultView?.getComputedStyle(event.currentTarget).direction==="rtl";
  let next:number;
  if(event.key==="Home")next=0;
  else if(event.key==="End")next=candidates.length-1;
  else if(event.key===(rtl?"ArrowLeft":"ArrowRight") || options && event.key==="ArrowDown")next=(i+1)%candidates.length;
  else if(event.key===(rtl?"ArrowRight":"ArrowLeft") || options && event.key==="ArrowUp")next=(i+candidates.length-1)%candidates.length;
  else return;
  event.preventDefault();event.stopPropagation();candidates[next].focus();
}
function createActivationRequest() {
  let pending=false;
  return {mark(){pending=true;},consume(){const result=pending;pending=false;return result;}};
}
function createReservation() {
  let first:string | undefined;
  return (id:string)=>{first ??= id;return first===id;};
}
function useCommittedCommands<T>(commands: T) {
  const current = useRef<T | null>(null);
  useLayoutEffect(() => { current.current = commands; });
  useLayoutEffect(() => () => { current.current = null; }, []);
  return current;
}
const Root=forwardRef<NavMenuExposed,NavMenuProps>(function Root(props,ref) {
  const {activeItem,defaultActiveItem=null,onActiveItemChange,mode,size,disabled,overlay,popupClass,popupContainer,lockScroll,
    escToClose,overlayClosable,zIndex,className,children,...attrs}=props;
  const [local,setLocal]=useState<Key>(defaultActiveItem),[anchor,setAnchor]=useState<HTMLDivElement|null>(null);
  const mounted=useRef(false);
  const attachRoot=useCallback((node:HTMLDivElement | null)=>{
    mounted.current=!!node;
    setAnchor(node);
  },[]);
  const [revision,bump]=useState(0);
  const [panels,setPanels]=useState(() => new Map<string,PanelState>());
  const [outlet,setOutlet]=useState<NavMenuPanelHost | null>(null);
  const reportPanel=useCallback((id:string, panel:PanelState | null) => {
    setPanels(current => {
      if (!panel && !current.has(id)) return current;
      const previous=current.get(id);
      if (previous && panel && previous.shown===panel.shown && previous.container===panel.container) return current;
      const next=new Map(current);
      if (panel) next.set(id,panel);
      else next.delete(id);
      return next;
    });
  },[]);
  const visible=[...panels.values()].find(panel=>panel.shown);
  const groupOpen=!!visible;
  const bounds=useNavMenuBounds(anchor,groupOpen,revision);
  const allocatedLevel=usePopupZIndex(groupOpen,3);
  const level=zIndex ?? allocatedLevel;
  const [surface]=useState(createNavMenuSurfaceStore);
  useLayoutEffect(()=>surface.publish({outlet,bounds,level}),[surface,outlet,bounds,level]);
  const entries=useRef(new Map<string,NavMenuItemExposed>());
  const generation=useRef(0);
  const [register]=useState(()=> (id:string,item:NavMenuItemExposed)=>{entries.current.set(id,item);return ()=>{entries.current.delete(id);};});
  const [reserve]=useState(createReservation);
  const [registerName]=useState(createNameRegistry);
  const hydrating=useSyncExternalStore(noSubscription,clientSnapshot,serverSnapshot);
  const [initialHydration]=useState(hydrating);
  const [serverName]=useState(createNameRegistry);
  const initialOpen=useCallback((id:string, hydrating:boolean)=>(!hydrating && mounted.current) || reserve(id),[reserve]);
  const active=activeItem===undefined ? local : activeItem;
  const select=useCallback((value:Key)=>{
    if (active===value) return;
    if (activeItem===undefined) setLocal(value);
    onActiveItemChange?.(value);
  },[active,activeItem,onActiveItemChange]);
  const coordinate=useCallback((id?:string) => {
    const request=++generation.current;
    for(const [key,item] of new Map(entries.current)){
      if(generation.current!==request)return false;
      if(key===id || entries.current.get(key)!==item)continue;
      if(id===undefined)item.close();else item.setOpen(false);
    }
    return generation.current===request;
  },[]);
  const committed = useCommittedCommands<NavMenuExposed>({
    close: () => { coordinate(); },
    resize: () => bump(n => n + 1),
    setActiveItem: select,
  });
  useImperativeHandle(ref, () => ({
    close: () => committed.current?.close(),
    resize: () => committed.current?.resize(),
    setActiveItem: key => committed.current?.setActiveItem(key),
  }), [committed]);
  // Layout and portal updates can happen before a suspense boundary finishes hydrating.
  const context=useMemo<Host>(()=>({
    settings:{size,disabled,overlay,popupClass,popupContainer,lockScroll,escToClose,overlayClosable,zIndex},
    active,select,register,initialOpen,registerName,serverName,reportPanel,surface,activate:coordinate,
  }),[active,select,register,initialOpen,registerName,serverName,reportPanel,surface,coordinate,
    size,disabled,overlay,popupClass,popupContainer,lockScroll,escToClose,overlayClosable,zIndex]);
  return <Context.Provider value={context}>
    <div {...attrs} className={[base,className].filter(Boolean).join(" ")} ref={attachRoot}>
      <div role="group" data-mode={mode ?? "horizontal"} className={base+"__bar"} onKeyDown={event=>navigate(event,false)}>{children}</div>
      {initialHydration && !outlet && <div className={base+"__initial-backdrop"} aria-hidden="true"
        style={{zIndex:level,background:overlay===false ? "transparent" : undefined}}/>}
      <Overlay open={groupOpen} onOpenChange={next=>{if(!next)coordinate();}}
        lockScroll={lockScroll} escToClose={escToClose} overlayClosable={overlayClosable}
        popupContainer={visible?.container ?? popupContainer} zIndex={level} unmountOnClose={false}
        className={base+"__overlay"+(overlay===false ? " "+base+"__overlay--transparent" : "")} style={bounds}>
        <NavMenuPanelOutlet attach={setOutlet}/>
      </Overlay>
    </div>
  </Context.Provider>;
});
function content(value:NavMenuContent,scope:NavMenuRenderContext) {return typeof value==="function" ? value(scope) : value;}
const ItemControl=forwardRef<NavMenuItemExposed,NavMenuItemProps>(function NavMenuItem({name,value,defaultValue=null,label,options=emptyOptions,fieldNames,highlight,open,defaultOpen=false,
  hideOnSelect=true,unmountOnClose=false,popupContainer,popupClass,popupStyle,popupLayout="full-width",optionsMode="vertical",
  onValueChange,onChange,onSelect,onOpenChange,children,renderContent,renderLabel,renderIcon,renderOptionLabel,renderOptionIcon,renderOptionExtra,disabled,className,onClick,onKeyDown,id,...attrs},ref) {
  const inheritedAncestry=useContext(CardAncestors),inheritedPopup=useContext(PopupParent);
  const host=useContext(Context),uid=useId(),panelId=uid+"-panel",entryId=id ?? uid;
  const trigger=useRef<HTMLButtonElement>(null),panel=useRef<HTMLDivElement>(null);
  const [panelNode,setPanelNode]=useState<HTMLDivElement | null>(null);
  const grouped=host!==null;
  const blocked=!!(disabled || host?.settings.disabled),hasPopup=!!renderContent || options.length>0;
  const [local,setLocal]=useState<Key>(defaultValue);
  const hydrating=useSyncExternalStore(noSubscription,clientSnapshot,serverSnapshot);
  const [localOpen,setLocalOpen]=useState(()=>{
    const candidate=(open ?? defaultOpen) && !blocked && hasPopup;
    const eligible=candidate && (host?.initialOpen(uid,hydrating) ?? true);
    return open===undefined ? eligible : defaultOpen;
  });
  const [top,setTop]=useState<number|string>("var(--mp-nav-menu-height)");
  const groupSurface=useSyncExternalStore(host?.surface.subscribe ?? noSubscription,
    host?.surface.getSnapshot ?? getInitialNavMenuSurface,getInitialNavMenuSurface);
  const registerName=host?.registerName;
  if(hydrating && name!==undefined)host?.serverName?.(name,uid);
  useLayoutEffect(()=>name===undefined ? undefined : registerName?.(name,uid),[registerName,name,uid]);
  const container=popupContainer ?? host?.settings.popupContainer;
  const model=value===undefined ? local : value;
  const tree=useMemo(()=>createNavMenuTree(options,fieldNames),[options,fieldNames]);
  const selected=model===null ? undefined : tree.byKey.get(model);
  const active=name!==undefined && host ? host.active===name : selected?.type==="item";
  const shown=!blocked && hasPopup && (open ?? localOpen);
  const [inlineHydration]=useState(() => hydrating && !!host && container===false && shown);
  const reportPanel=host?.reportPanel;
  useLayoutEffect(()=>{reportPanel?.(uid,{ shown, container });},[reportPanel,uid,shown,container]);
  useLayoutEffect(()=>()=>reportPanel?.(uid,null),[reportPanel,uid]);
  const panelPhase=useOverlayPhase(grouped && shown,panelNode,{},base+"__panel");
  const [ever,setEver]=useState(shown);
  const [closed,setClosed]=useState(!shown);
  if(shown && closed)setClosed(false);
  if(shown && !ever)setEver(true);
  const [focus]=useState(createFocusRequest);
  const attachTrigger=useCallback((node:HTMLButtonElement|null)=>{trigger.current=node;focus.attach(node);},[focus]);
  const path=()=>optionsMode==="vertical" ? tree.ancestors(model).filter(node=>!node.disabled).map(node=>node.key) : [];
  const [expanded,setExpanded]=useState(path);
  const [previous,setPrevious]=useState({tree,model,optionsMode});
  if(previous.model!==model || previous.tree!==tree || previous.optionsMode!==optionsMode){
    setPrevious({tree,model,optionsMode});
    setExpanded([...new Set([...expanded.filter(key=>tree.byKey.get(key)?.children.length),...path()])]);
  }
  const attachPanel=useCallback((node:HTMLDivElement|null)=>{
    panel.current=node;
    if(grouped)setPanelNode(node);
    if(node)focus.apply("open",node);
  },[focus,grouped]);
  const [activation]=useState(createActivationRequest);
  const [notifying]=useState(()=>new Set<boolean>());
  function requestOpen(next:boolean) {
    if(notifying.has(next))return;
    if(next && (blocked || !hasPopup))return;
    if(next){if(host && !host.activate(uid))return;activation.mark();}
    if(next===shown)return;
    if(open===undefined)setLocalOpen(next);
    notifying.add(next);
    try {onOpenChange?.(next);} finally {notifying.delete(next);}
  }
  function setOpen(next:boolean){focus.cancel();requestOpen(next);}
  function close() {
    if (!shown) return;
    const expireFocus = focus.request("close");
    try { requestOpen(false); } finally { expireFocus?.(); }
  }
  function select(key:Key,event?:Event) {
    const node=key===null ? undefined : tree.byKey.get(key);
    if(blocked || node && (node.disabled || node.type!=="item" || node.children.length))return;
    if(value===undefined)setLocal(key);
    if(name!==undefined)host?.select(name);
    if (!committed.current) return;
    onValueChange?.(key);
    if (!committed.current) return;
    onChange?.(key);
    if (!committed.current) return;
    onSelect?.(key,node?.option,event);
    if(hideOnSelect)api.close();
  }
  const committed = useCommittedCommands<NavMenuItemExposed>({select,close,setOpen});
  const [api] = useState<NavMenuItemExposed>(() => ({
    select: (key, event) => committed.current?.select(key, event),
    close: () => committed.current?.close(),
    setOpen: next => committed.current?.setOpen(next),
  }));
  useImperativeHandle(ref,()=>api,[api]);
  const register=host?.register;
  useLayoutEffect(()=>register?.(uid,api),[register,uid,api]);
  const wasShown=useRef(false);
  useLayoutEffect(()=>{
    const requested=activation.consume();
    if(shown && !wasShown.current && !requested)host?.activate(uid);
    wasShown.current=shown;
  });
  useLayoutEffect(()=>{
    if(host || !shown)return;
    const bar=trigger.current;
    const win=bar?.ownerDocument.defaultView;
    if(!bar || !win)return;
    const resize=()=>setTop(Math.max(0,bar.getBoundingClientRect().bottom));
    resize();win.addEventListener("resize",resize);win.addEventListener("scroll",resize,true);
    const observer=win.ResizeObserver && new win.ResizeObserver(resize);observer?.observe(bar);
    return ()=>{observer?.disconnect();win.removeEventListener("resize",resize);win.removeEventListener("scroll",resize,true);};
  },[shown,host]);
  useLayoutEffect(()=>{if(shown)focus.apply("open",panel.current);else focus.apply("close");});
  const scope={value:model,selectedOption:selected?.option,active:!!active,open:shown,close:api.close,select:api.select};
  function row(node:NavMenuNode):ReactNode {
    const key=typeof node.key+":"+node.key;
    const info={option:node.option,level:node.level,expanded:expanded.includes(node.key),active:model===node.key && node.type==="item"};
    if(node.type==="divider")return <li key={key} role="separator" className={base+"__divider"}/>;
    const text=renderOptionLabel?.(info) ?? content(node.option[tree.names.label] as NavMenuContent,info);
    if(node.type==="group")return <li key={key} role="none"><div className={base+"__group"}>{text}</div><ul className={base+"__options"}>{node.children.map(row)}</ul></li>;
    return <li key={key} role="none"><button {...node.option.props} type="button" data-nav-option="" disabled={node.disabled}
      aria-pressed={node.children.length ? undefined : info.active} aria-expanded={node.children.length ? info.expanded : undefined}
      className={[base+"__option",info.active && base+"--active",node.option.props?.className].filter(Boolean).join(" ")}
      onClick={e=>{node.option.props?.onClick?.(e);if(e.defaultPrevented)return;
        if(node.children.length)setExpanded(info.expanded ? expanded.filter(k=>k!==node.key) : [...expanded,node.key]);else select(node.key,e.nativeEvent);}}>
      {renderOptionIcon?.(info) ?? content(node.option.icon,info)}<span className={base+"__label"}>{text}</span>{renderOptionExtra?.(info) ?? content(node.option.extra,info)}
      {!!node.children.length && <span aria-hidden className={base+"__arrow"+(info.expanded ? " "+base+"--expanded" : "")}/>}
    </button>{info.expanded && !!node.children.length && <ul className={base+"__options"}>{node.children.map(row)}</ul>}</li>;
  }
  const closing=grouped ? panelPhase.phase==="closing" : !closed;
  const rendered=shown || ever && (!unmountOnClose || closing);
  const panelContents = rendered && <div id={panelId} ref={attachPanel} hidden={!shown} {...(!shown && inertAttribute)} aria-hidden={!shown || undefined}
    tabIndex={-1} role={renderContent ? "group" : undefined} aria-labelledby={renderContent ? attrs["aria-labelledby"] || entryId : undefined}
    className={[base+"__popup",base+"--"+(host?.settings.size ?? "md"),base+"__panel--"+popupLayout,renderContent && base+"__panel--custom",popupClass ?? host?.settings.popupClass].filter(Boolean).join(" ")} style={popupStyle}>
    {renderContent ? renderContent(scope) : <ul className={base+"__options "+base+"__options--"+optionsMode} onKeyDown={e=>navigate(e,true)}>{tree.roots.map(row)}</ul>}
  </div>;
  let surface: ReactNode;
  if (!host) {
    surface = <Overlay open={shown} onOpenChange={next=>{if(!next)close();}} onClosed={()=>setClosed(true)}
      popupContainer={container} unmountOnClose={unmountOnClose} className={base+"__overlay"} style={{top}}>
      {panelContents}
    </Overlay>;
  } else {
    const {outlet,bounds,level}=groupSurface;
    const popupScope=outlet?.popup ?? inheritedPopup;
    const panelScope=popupScope && { scope:popupScope.scope, open:shown && popupScope.open };
    const scopedPanel=<CardAncestors.Provider value={outlet?.ancestry ?? inheritedAncestry}>
      <PopupParent.Provider value={panelScope}>{panelContents}</PopupParent.Provider>
    </CardAncestors.Provider>;
    if (inlineHydration) {
      // Keep an inline server panel mounted, including drafts edited before hydration.
      surface = <div className={outlet ? base+"__hydrated-panel" : "mp-overlay "+base+"__overlay "+base+"__initial-panel"}
        hidden={!shown} style={{...bounds,zIndex:(outlet ? level : host.settings.zIndex ?? level)+1}}>
        <div className="mp-overlay__content">{scopedPanel}</div>
      </div>;
    } else if (outlet) {
      surface = createPortal(scopedPanel,outlet.node);
    }
  }
  const display=selected ? selected.option[tree.names.label] as NavMenuContent : label;
  return <div className={base+"__node"}><button {...attrs} id={entryId} type="button" ref={attachTrigger} data-nav-item="" disabled={blocked}
    aria-disabled={blocked || undefined} aria-expanded={hasPopup ? shown : undefined} aria-controls={rendered && hasPopup && (!hydrating || container===false) ? panelId : undefined}
    className={[base+"__item",base+"--"+(host?.settings.size ?? "md"),(highlight ?? active) && base+"--active",className].filter(Boolean).join(" ")}
    onClick={e=>{if(hasPopup)setOpen(!shown);else if(!host || host.activate(uid)){if(name!==undefined)host?.select(name);}onClick?.(e);}}
    onKeyDown={e=>{onKeyDown?.(e);if(e.target===e.currentTarget && !e.defaultPrevented && !e.nativeEvent.isComposing && e.keyCode!==229 && e.key==="ArrowDown" && hasPopup){
      e.preventDefault();
      const expireFocus = focus.request("open");
      try {requestOpen(true);} finally {expireFocus?.();}
      if(shown)focus.apply("open",panel.current);}}}>
    {typeof children==="function" ? children(scope) : children ?? <>{renderIcon?.(scope)}<span className={base+"__label"}>{renderLabel ? renderLabel(scope) :
      content(display,{option:selected?.option ?? {},level:0,active:!!selected,expanded:shown})}</span>
      {hasPopup && <span aria-hidden className={base+"__arrow"+(shown ? " "+base+"--expanded" : "")}/>}</>}
  </button>
    {surface}
  </div>;
});
export const NavMenuItem=withPropsDefaults<NavMenuItemProps,NavMenuItemExposed>(ItemControl,navMenuItemProps);
export const NavMenu=Object.assign(withPropsDefaults<NavMenuProps,NavMenuExposed>(Root,navMenuProps),{Item:NavMenuItem});
