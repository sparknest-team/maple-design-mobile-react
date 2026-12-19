"use client";
import { usePortalDirection } from "../locale-provider/direction";
import { useRippleRef } from "../ripple";
import { componentSizeProp } from "../_utils/component-size-prop";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { cloneElement, createContext, forwardRef, useCallback, useContext, useId, useImperativeHandle, useRef, useState,
  type HTMLAttributes, type MouseEvent, type ReactElement, type ReactNode } from "react";
import { offsetPixels } from "../utils/offset-pixels";
import { InternalTrigger as Trigger } from "../trigger/Trigger";
import { type TriggerReference, type TriggerPlacement, type TriggerProps, type TriggerInstance } from "../trigger";
import { elevationClass } from "@maple-design/shared-react";
import type { ComponentSize } from "../utils/constants";

export type MenuPlacement = TriggerPlacement;
export type MenuReference = TriggerReference;
export type MenuSize = ComponentSize;
export type MenuStrategy = NonNullable<TriggerProps["strategy"]>;
export type MenuSubmenuTrigger = "click" | "hover";
export type MenuValue = string | number | boolean | object | undefined;
export interface MenuFieldNames {label?:string;value?:string;children?:string;disabled?:string}
export interface MenuRenderContext {option:MenuOptionData;active:boolean;level:number}
export type MenuOptionLabelRender = (context:MenuRenderContext) => ReactNode;
export type MenuContent = ReactNode | MenuOptionLabelRender;
export type MenuOptionLabel = MenuContent;
export interface MenuOptionData {
  [key:string]:unknown;
  type?:"item"|"group"|"divider";label?:MenuContent;icon?:MenuContent;extra?:MenuContent;value?:MenuValue;
  disabled?:boolean;show?:boolean;ripple?:boolean;children?:MenuOptionData[];props?:HTMLAttributes<HTMLElement>;
}
export interface MenuSlots {
  children?: ReactElement<HTMLAttributes<HTMLElement>>;
  content?:ReactNode;footer?:ReactNode;empty?:ReactNode;
  optionLabel?:MenuOptionLabelRender;optionIcon?:MenuOptionLabelRender;optionExtra?:MenuOptionLabelRender;
}
export interface MenuOptionSlots { children?:MenuContent;icon?:MenuContent;suffix?:MenuContent }
export interface MenuProps extends Omit<TriggerProps,"content"|"children">, MenuSlots {
  options?:MenuOptionData[];fieldNames?:MenuFieldNames;modelValue?:MenuValue;defaultValue?:MenuValue;
  onModelValueChange?:(value:MenuValue)=>void;
  onSelect?:(value:MenuValue, option:MenuOptionData, event:MouseEvent<HTMLElement>)=>void;
  size?:MenuSize;submenuTrigger?:MenuSubmenuTrigger;offsetX?:number|string;offsetY?:number|string;popupMaxHeight?:boolean|number;
  hideOnSelect?:boolean;elevation?:number|boolean;onKeyEscape?:()=>void;
}
export interface MenuOptionProps extends Omit<HTMLAttributes<HTMLButtonElement>,"children">,MenuOptionSlots {
  label?:MenuContent; value?:MenuValue; disabled?:boolean; ripple?:boolean; option?:MenuOptionData;
  childrenTrigger?:boolean; highlight?:boolean; uninjectContext?:boolean;
}
export interface MenuInstance {
  open:()=>void;close:()=>void;resize:()=>void;focusReference:()=>void;setReference:(reference?:TriggerReference)=>void;
  readonly menu: TriggerInstance | null;
  readonly panel:HTMLDivElement|null;readonly computedOpen:boolean;
}
export interface MenuOptionInstance extends HTMLButtonElement {
  readonly root: HTMLButtonElement;
  readonly isFocusing: boolean;
  readonly optionSelected: boolean;
  handleClick(event: MouseEvent<HTMLButtonElement>): void;
  handleSelect(event: MouseEvent<HTMLButtonElement>): void;
}
export const menuOptionProps = {label:{default:undefined},value:{default:undefined},disabled:Boolean,ripple:{type:Boolean,default:true},
  option:Object,childrenTrigger:Boolean,highlight:Boolean,uninjectContext:Boolean} as const;
export const menuProps = { options:{type:Array,default:():MenuOptionData[]=>[]},fieldNames:Object,modelValue:{default:undefined},
  defaultValue:{default:undefined},size:{...componentSizeProp,default:"md"},open:{type:Boolean,default:undefined},defaultOpen:Boolean,unmountOnClose:{default:false},
  trigger:{default:"click"},submenuTrigger:{type:String,default:"click",validator:(value: unknown) => value === "hover" || value === "click"},placement:{default:"bottom"},reference:{default:undefined},
  strategy:{default:"absolute"},popupContainer: popupContainerProp,popupClass:[String,Array,Object],offsetX:{default:0},offsetY:{default:0},
  mouseEnterDelay:{default:100},mouseLeaveDelay:{default:100},closeOnClickReference:{default:false},cover:Boolean,
  popupMaxHeight:{default:true},hideOnSelect:{default:true},autoFitPopupWidth:Boolean,disabled:Boolean,alignPoint:Boolean,elevation:{default:true}
} as const;
interface Selection {
  selected:MenuValue;disabled:boolean;size:MenuSize;
  select:(value:MenuValue,option:MenuOptionData,event:MouseEvent<HTMLElement>)=>void;
}
const SelectionContext=createContext<Selection|null>(null);
const Depth=createContext(0);
function renderContent(content:MenuContent, context:MenuRenderContext) {
  return typeof content==="function" ? content(context) : content;
}
const optionBase="mp-menu-option";
const OptionControl=forwardRef<MenuOptionInstance,MenuOptionProps>(function MenuOption({
  label,value,disabled=false,ripple=true,option,childrenTrigger,highlight,uninjectContext,children,icon,suffix,className,onClick,onFocus,onBlur,...attrs
},ref) {
  const selection=useContext(SelectionContext),level=useContext(Depth);
  const ctx=uninjectContext?null:selection;
  const key=value!==undefined?value:typeof label==="string"||typeof label==="number"?label:typeof children==="string"?children:undefined;
  const active=key!==undefined&&Object.is(key,ctx?.selected),blocked=!!(disabled||ctx?.disabled);
  const raw=option??{label,value:key,disabled,ripple};
  const data={option:raw,active,level};
  const root = useRef<HTMLButtonElement>(null);
  const rippleRef = useRippleRef<HTMLButtonElement>({disabled: blocked || !ripple});
  const bindOption = useCallback((button: HTMLButtonElement | null) => {
    root.current = button;
    rippleRef(button);
  }, [rippleRef]);
  const [focused, setFocused] = useState(false);
  function handleSelect(event: MouseEvent<HTMLButtonElement>) {
    if (blocked || childrenTrigger || event.defaultPrevented) return;
    const selectedValue = key ?? (typeof label === "function" ? undefined : root.current?.textContent ?? undefined);
    ctx?.select(selectedValue, option ?? { ...raw, value: selectedValue }, event);
  }
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (blocked) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
    handleSelect(event);
  }
  useImperativeHandle(ref, () => {
    const button = root.current!;
    return Object.defineProperties(button, {
      root: { configurable: true, value: button },
      isFocusing: { configurable: true, get: () => button.ownerDocument.activeElement === button },
      optionSelected: { configurable: true, get: () => active },
      handleClick: { configurable: true, value: handleClick },
      handleSelect: { configurable: true, value: handleSelect },
    }) as MenuOptionInstance;
  });
  const classes=[optionBase,optionBase+"--"+(ctx?.size??"md"),active&&optionBase+"--selected-color",blocked&&optionBase+"--disabled",(highlight||focused)&&optionBase+"--active",className];
  return <button type="button" role="menuitem" tabIndex={-1} {...attrs} ref={bindOption} data-menu-item="" aria-disabled={blocked||undefined}
    className={classes.filter(Boolean).join(" ")} onClick={handleClick}
    onFocus={event => { setFocused(true); onFocus?.(event); }}
    onBlur={event => { setFocused(false); onBlur?.(event); }}>
    {icon!=null&&<span className={optionBase+"__icon"}>{renderContent(icon,data)}</span>}
    <span className={optionBase+"__text"}>{renderContent(children??label,data)}</span>
    {suffix!=null&&<span className={optionBase+"__suffix"}>{renderContent(suffix,data)}</span>}
  </button>;
});

export const MenuOption = withPropsDefaults<MenuOptionProps, MenuOptionInstance>(OptionControl, menuOptionProps, {
  current: {}, identityKeys: ["value"],
});

const objectKeys=new WeakMap<object,number>();
let serial=0;
function identity(value:unknown,option:MenuOptionData) {
  const key=value===undefined?option:value;
  if(key===null||typeof key!=="object"&&typeof key!=="function")return typeof key+":"+String(key);
  if(!objectKeys.has(key))objectKeys.set(key,++serial);
  return "object:"+objectKeys.get(key);
}
function optionsIn(panel:HTMLElement|null) {
  return [...(panel?.querySelectorAll<HTMLElement>("[data-menu-item]")??[])].filter(item=>
    item.closest("[data-menu-panel]")===panel&&item.getAttribute("aria-disabled")!=="true");
}
interface LevelProps extends MenuProps {depth:number; inheritedDisabled?:boolean;rootClose?:()=>void}
const MenuLevel=forwardRef<MenuInstance,LevelProps>(function MenuLevelView({
  depth,options=[],fieldNames={},content,children,footer,empty,optionLabel,optionIcon,optionExtra,disabled=false,inheritedDisabled,
  modelValue,defaultValue,onSelect,onModelValueChange,size="md",submenuTrigger="click",open:controlled,defaultOpen=false,onOpenChange,
  hideOnSelect=true,rootClose,offsetX=0,offsetY=0,popupMaxHeight=true,elevation=true,onKeyEscape,onOpened,
  unmountOnClose=false,closeOnClickReference=false,placement,trigger="click",...rest
},ref) {
  const id=useId(), triggerRef=useRef<TriggerInstance>(null), panel=useRef<HTMLDivElement>(null);
  const [anchor, setAnchor] = useState<HTMLElement | SVGElement>();
  const direction = usePortalDirection(anchor ?? null, rest.dir);
  const bindTrigger = useCallback((instance: TriggerInstance | null) => {
    triggerRef.current = instance;
    if (instance) setAnchor(instance.getReference());
  }, []);
  const parent=useContext(SelectionContext);
  const [localOpen,setOpen]=useState(defaultOpen),[localValue,setValue]=useState<MenuValue>(defaultValue);
  const isOpen=controlled??localOpen;
  const requestedOpen = useRef(localOpen);
  const opening = useRef<object | undefined>(undefined);
  useLayoutEffect(() => { requestedOpen.current = localOpen; });
  useLayoutEffect(() => {
    opening.current = isOpen ? {} : undefined;
    return () => { opening.current = undefined; };
  }, [isOpen]);
  const readUncontrolledOpen = useCallback(() => requestedOpen.current, []);
  const [branch,setBranch]=useState<string|null>(null);
  useLayoutEffect(()=>{if(!isOpen)setBranch(null);},[isOpen]);
  const focusEdge=useRef<"first"|"last"|null>(null);
  function changeOpen(value: boolean) {
    if (controlled === undefined) {
      if (requestedOpen.current !== value) opening.current = value ? {} : undefined;
      requestedOpen.current = value;
      setOpen(value);
    }
    onOpenChange?.(value);
  }
  function closeRoot(){if(rootClose)rootClose();else{triggerRef.current?.close();triggerRef.current?.focusReference();}}
  const selected=modelValue===undefined?localValue:modelValue;
  const ctx:Selection=depth&&parent?parent:{selected,disabled,size,select:(value,option,event)=>{
    if(disabled||option.disabled)return;
    const session = opening.current;
    if(modelValue===undefined)setValue(()=>value);
    onModelValueChange?.(value);
    onSelect?.(value,option,event);
    if(hideOnSelect && session && opening.current === session)closeRoot();
  }};
  useImperativeHandle(ref, () => ({
    open: () => triggerRef.current?.open(),
    close: () => triggerRef.current?.close(),
    focusReference: () => triggerRef.current?.focusReference(),
    resize: () => triggerRef.current?.resize(),
    setReference: target => triggerRef.current?.setReference(target),
    get menu() { return triggerRef.current; },
    get panel() { return panel.current; },
    get computedOpen() { return opening.current !== undefined; },
  }), []);
  const focus = () => {
    if(!focusEdge.current)return;
    const el=optionsIn(panel.current).at(focusEdge.current==="last"?-1:0);
    if(el){el.focus();focusEdge.current=null;}
  };
  useLayoutEffect(()=>{if(isOpen)focus();else focusEdge.current=null;},[isOpen]);
  useLayoutEffect(() => {
    const view = anchor?.ownerDocument.defaultView;
    if (!anchor || !view || disabled) return;
    const handleReferenceKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (event.defaultPrevented || event.isComposing || event.keyCode === 229 ||
          !(target instanceof view.Element) || !anchor.contains(target)) return;
      const rtl = direction === "rtl";
      const editable = target.closest('input, textarea, [contenteditable="true"], [role="textbox"]');
      const keys = depth ? [rtl ? "ArrowLeft" : "ArrowRight"] : ["ArrowDown", "ArrowUp"];
      if (isOpen) {
        if (!triggerRef.current?.isTopLayer(event)) return;
        if (event.key === "Tab") { triggerRef.current.close(); return; }
        if (depth && event.key === (rtl ? "ArrowRight" : "ArrowLeft")) {
          event.preventDefault();
          triggerRef.current.close();
          triggerRef.current.focusReference();
          return;
        }
        keys.push("ArrowUp", "ArrowDown");
        if (!editable) keys.push("Home", "End");
      } else if (!editable) keys.push("Enter", " ");
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      focusEdge.current = event.key === "ArrowUp" || event.key === "End" ? "last" : "first";
      if (isOpen) focus();
      else triggerRef.current?.open();
    }
    view.addEventListener("keydown", handleReferenceKey);
    return () => view.removeEventListener("keydown", handleReferenceKey);
  });
  const names={value:"value",label:"label",children:"children",disabled:"disabled",...fieldNames};
  function rows(list:MenuOptionData[],blocked:boolean):ReactNode {
    return list.filter(option=>option.show!==false).map(option=>{
      const label=option[names.label] as MenuContent, value=(option[names.value]??(typeof label==="function"?undefined:label)) as MenuValue;
      const key=identity(option[names.value],option), isDisabled=blocked||!!option[names.disabled];
      const nested=option[names.children] as MenuOptionData[]|undefined;
      const data={option,level:depth,active:value!==undefined&&Object.is(value,ctx.selected)};
      if(option.type==="divider")return <div key={key} role="separator" className="mp-menu-divider"/>;
      if(option.type==="group")return <div key={key} role="group" aria-label={typeof label==="string"?label:undefined}>
        <div className="mp-menu-group-label">{renderContent(label,data)}</div>{nested&&rows(nested,isDisabled)}</div>;
      const hasChildren=nested?.some(child=>child.show!==false);
      const row=<MenuOption ripple={option.ripple} {...option.props} option={option} value={value} label={optionLabel??label}
        icon={optionIcon??option.icon} suffix={optionExtra??option.extra??(hasChildren?"›":undefined)} disabled={isDisabled} childrenTrigger={hasChildren}/>;
      return hasChildren ? <MenuLevel key={key} depth={depth+1} options={nested} open={isOpen && branch===key}
        onOpenChange={visible=>setBranch(current=>visible?key:current===key?null:current)}
        fieldNames={fieldNames} optionLabel={optionLabel}
        optionExtra={optionExtra} optionIcon={optionIcon} rootClose={closeRoot} disabled={isDisabled} size={size}
        trigger={submenuTrigger} submenuTrigger={submenuTrigger} popupContainer={false} strategy={rest.strategy} popupMaxHeight={popupMaxHeight}
        unmountOnClose closeOnClickReference={false}>{row}</MenuLevel> : cloneElement(row,{key});
    });
  }
  const getReferenceSemantics = (shown: boolean): HTMLAttributes<HTMLElement> => ({
    "aria-haspopup": "menu",
    "aria-expanded": shown,
    "aria-controls": shown ? id : undefined,
  });
  const panelClass=["mp-menu__panel",typeof elevation==="number"&&elevationClass(elevation),elevation===false&&"mp-menu-no-elevation"].filter(Boolean).join(" ");
  const body=<div ref={panel} id={id} role="menu" data-menu-panel="" className={panelClass}
    style={{maxHeight:typeof popupMaxHeight==="number"?popupMaxHeight:popupMaxHeight?"min(70vh, 480px)":undefined,overflowY:"auto"}}
    onKeyDown={event=>{
      const target = event.target;
      const view = event.currentTarget.ownerDocument.defaultView;
      if (event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229 ||
          !view || !(target instanceof view.Element) ||
          target.closest("[data-menu-panel]") !== panel.current) return;
      const items = optionsIn(panel.current);
      const index = items.findIndex(item => item.contains(target));
      const editable = target.closest('input, textarea, [contenteditable="true"], [role="textbox"]');
      if (editable && ["Home", "End", "Enter", " "].includes(event.key)) return;
      let next: number | undefined;
      switch (event.key) {
        case "ArrowDown": next = (index + 1) % items.length; break;
        case "ArrowUp": next = index < 0 ? items.length - 1 : (index - 1 + items.length) % items.length; break;
        case "Home": next = 0; break;
        case "End": next = items.length - 1; break;
      }
      if (next !== undefined && items.length) { event.preventDefault(); items[next].focus(); }
      if (depth && event.key === (direction === "rtl" ? "ArrowRight" : "ArrowLeft")) {
        event.preventDefault();
        triggerRef.current?.close();
        triggerRef.current?.focusReference();
      }
      if(event.key==="Tab")closeRoot();
    }}>
    {rows(options,!!(disabled||inheritedDisabled))}{content}
    {content == null && !options.some(option => option.show !== false) && empty}{footer}
  </div>;
  return <SelectionContext.Provider value={ctx}><Depth.Provider value={depth}><Trigger {...rest} ref={bindTrigger} getReferenceSemantics={getReferenceSemantics} open={isOpen} onEscape={onKeyEscape}
    readUncontrolledOpen={controlled === undefined ? readUncontrolledOpen : undefined}
    disabled={disabled} trigger={trigger} placement={placement ?? (depth ? direction === "rtl" ? "left-start" : "right-start" : "bottom")} popupOffset={rest.popupOffset??0}
    popupTranslate={rest.popupTranslate??[offsetPixels(offsetX,anchor),offsetPixels(offsetY,anchor)]} unmountOnClose={unmountOnClose}
    closeOnClickReference={closeOnClickReference} onOpenChange={changeOpen} onOpened={()=>{focus();onOpened?.();}} content={body}>
    {children}</Trigger></Depth.Provider></SelectionContext.Provider>;
});
const MenuRoot=forwardRef<MenuInstance,MenuProps>(function Menu(props,ref){return <MenuLevel {...props} depth={0} ref={ref}/>;});
export const Menu = Object.assign(withPropsDefaults<MenuProps, MenuInstance>(MenuRoot, menuProps, {
  current: {}, identityKeys: ["modelValue", "defaultValue"],
}), { Option: MenuOption });
