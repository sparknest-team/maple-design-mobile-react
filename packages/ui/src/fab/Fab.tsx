"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { inertAttribute } from "../_utils/inert";
import { forwardRef, Children, Fragment, isValidElement, useId, useImperativeHandle, useRef, useState, type ReactNode } from "react";
import Drag, { type DragInstance } from "../drag";
import Button from "../button";
import Icon from "../icon";
import { useI18n } from "../locale-provider/LocaleProvider";
import { watchCardOwner } from "../card/owner";
import { useOverlayPhase } from "../overlay/phase";
import { fabProps, type FabInstance, type FabProps, type FabTriggerProps } from "./props";

function flatten(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap(child => isValidElement<{children?:ReactNode}>(child) && child.type === Fragment
    ? flatten(child.props.children) : [child]);
}
function inset(value: string | number | undefined) {
  return typeof value === "string" && value.trim() && Number.isFinite(Number(value)) ? Number(value) : value;
}
const FabControl = forwardRef<FabInstance, FabProps>(function Fab({open, defaultOpen = false, visible = true, drag = false, status = "primary",
  position = "bottom-right", placement = "top", trigger = "click", disabled = false, color,
  closedIcon = "plus", openIcon = "close", closedIconSize, openIconSize, fixed = true, zIndex = 90,
  top,bottom,left,right,elevation = true,safeArea,popupContainer,renderTrigger,children,
  onClick,onOpenChange,onOpen,onClose,onOpened,onClosed,style,className,
  "aria-label":label,"aria-labelledby":labelledBy,...attrs}, ref) {
  const [local,setLocal] = useState(defaultOpen);
  const shown = open ?? local;
  const [host,setHost] = useState<HTMLDivElement | null>(null);
  const [actions,setActions] = useState<HTMLDivElement | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null), inside = useRef(false), draggable = useRef<DragInstance>(null);
  const items = flatten(children), hasActions = items.length > 0;
  const actionsAvailable = shown && hasActions && visible;
  const id = "fab-actions-" + useId();
  const {t} = useI18n();
  useImperativeHandle(ref,()=>host!,[host]);
  const initial = useRef(shown && hasActions);
  const {phase} = useOverlayPhase(shown && hasActions, actions, {
    onOpened() { if (!initial.current && actions) onOpened?.(actions); },
    onClosed() { if (actions) onClosed?.(actions); },
  }, "mp-fab--actions-transition-"+placement);
  useLayoutEffect(()=>{ if (!shown || !hasActions) initial.current=false; },[shown,hasActions]);
  function request(next:boolean) {
    if (next === shown) return;
    if (open === undefined) setLocal(next);
    onOpenChange?.(next);
  }
  const previous = useRef({trigger,disabled});
  useLayoutEffect(()=>{
    if (previous.current.trigger !== trigger || previous.current.disabled !== disabled) request(false);
    previous.current = {trigger,disabled};
  });
  useLayoutEffect(()=>{ draggable.current?.reset(); },[position,fixed,top,bottom,left,right]);
  useLayoutEffect(()=>{
    if (!host || !shown || !visible || disabled || trigger !== "click") return;
    function outside(event:Event) {
      if (!event.composedPath().includes(host!)) { request(false); onClose?.(); }
    }
    return watchCardOwner(host, doc => {
      doc.addEventListener("click",outside);
      return () => doc.removeEventListener("click",outside);
    });
  });
  function hover(next:boolean) {
    inside.current=next;
    if (!next && host?.contains(host.ownerDocument.activeElement)) return;
    if (trigger !== "hover" || !visible || disabled || !hasActions) return;
    request(next);
    if (next) onOpen?.(); else onClose?.();
  }
  const triggerProps: FabTriggerProps = {"aria-label":label,"aria-labelledby":labelledBy,
    ...(hasActions && {"aria-expanded":shown,"aria-controls":id})};
  const icon = shown ? openIcon : closedIcon;
  return <Drag {...attrs} ref={draggable} {...(typeof drag === "object" ? drag : {})}
    disabled={disabled || !drag || !fixed} popupContainer={popupContainer} zIndex={zIndex}
    className={["mp-fab--position-"+position,!fixed && "mp-fab--absolute",className].filter(Boolean).join(" ")}
    style={{top:inset(top),bottom:inset(bottom),left:inset(left),right:inset(right),...style}}
    onClick={event=>{
      event.stopPropagation();
      if (!visible || disabled || (trigger !== "click" && event.detail !== 0)) return;
      if (!hasActions) { onClick?.(shown,event); return; }
      request(!shown); onClick?.(!shown,event);
      if (shown) onClose?.(); else onOpen?.();
    }}>
    <div ref={setHost} style={visible ? undefined : {display:"none"}} className={["mp-fab","mp-fab--direction-"+placement,safeArea && "mp-fab--safe-area"].filter(Boolean).join(" ")}
      onMouseEnter={()=>hover(true)} onMouseLeave={()=>hover(false)}
      onFocus={e=>{
        if (e.nativeEvent.composedPath().includes(e.currentTarget) && !actions?.contains(e.target))
          lastTrigger.current=e.target;
      }}
      onBlur={e=>{
        if (visible && !disabled && trigger==="hover" && !inside.current && shown &&
            e.nativeEvent.composedPath().includes(e.currentTarget) && !e.currentTarget.contains(e.relatedTarget)) {
          request(false);
          onClose?.();
        }
      }}
      onKeyDown={e=>{
        if (e.key!=="Escape" || !visible || !shown || disabled || !e.nativeEvent.composedPath().includes(e.currentTarget)) return;
        e.stopPropagation();
        request(false);
        onClose?.();
        if (actions?.contains(e.target as Node)) lastTrigger.current?.focus({preventScroll:true});
      }}>
      {renderTrigger ? renderTrigger({open:shown,triggerProps}) :
        <Button {...triggerProps} aria-label={label ?? (labelledBy ? undefined : t("fab.actions","Actions"))}
          mp-fab-cover="" className="mp-fab__trigger" status={status} color={color} disabled={disabled} elevation={elevation} variant="tonal"
          icon={<Icon mp-fab-cover="" className={"mp-fab__trigger-"+(shown?"active":"inactive")+"-icon"} name={icon} size={shown?openIconSize:closedIconSize}
            transition={200} animationClass="mp-fab--trigger-icon-animation">{(icon==="plus" || icon==="close") ? <svg aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d={icon==="plus"?"M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z":"M13.46,12L19,17.54V19H17.54L12,13.46L6.46,19H5V17.54L10.54,12L5,6.46V5H6.46L12,10.54L17.54,5H19V6.46L13.46,12Z"} /></svg> : undefined}</Icon>} />}
      <div ref={setActions} id={id} className="mp-fab__actions" role="presentation"
        aria-hidden={!actionsAvailable || undefined} {...(!actionsAvailable && inertAttribute)}
        style={phase==="closed"?{display:"none"}:undefined}
        onClick={e=>{if (e.nativeEvent.composedPath().includes(e.currentTarget)) e.stopPropagation();}}>
        {items.map((child,i)=><div className="mp-fab__action" key={isValidElement(child)?child.key??i:i}>{child}</div>)}
      </div>
    </div>
  </Drag>;
});

export const Fab = withPropsDefaults<FabProps, FabInstance>(FabControl, fabProps);
