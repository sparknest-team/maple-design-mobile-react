"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { elevationClass } from "@maple-design/shared-react";
import { ContainerPortal } from "../utils/ContainerPortal";
import { usePortalDirection } from "../locale-provider/direction";
import { watchCardOwner } from "../card/owner";
import { useThemeScope } from "../theme-provider/ThemeProvider";
import { acquireScrollLock } from "../overlay/scroll-lock";
import { panelAnchors, nearestPanelAnchor, panelDuration } from "./normalize";
import { floatingPanelProps, type FloatingPanelProps, type FloatingPanelInstance } from "./props";

const PanelControl = forwardRef<FloatingPanelInstance, FloatingPanelProps>(function FloatingPanel({ value, defaultValue = 100, anchors: supplied, contentDraggable = true,
  elevation = true, popupContainer, safeArea, header, duration, children, onValueChange, onChange, onHeightChange,
  className, style, dir, ...attrs }, ref) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const [origin, setOrigin] = useState<HTMLSpanElement | null>(null);
  const direction = usePortalDirection(origin, dir);
  const content = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState(0);
  const [local, setLocal] = useState(defaultValue);
  const [draft, setDraft] = useState<number | null>(null);
  const theme = useThemeScope();
  useImperativeHandle(ref, () => node!, [node]);
  const anchors = panelAnchors(supplied, () => viewport);
  const anchor = nearestPanelAnchor(value ?? local, anchors);
  const max = Math.max(...anchors), min = Math.min(...anchors);
  const anchorKey = anchors.join(",");
  const latest = useRef({anchors,onValueChange,onChange,onHeightChange});
  useLayoutEffect(() => { latest.current = {anchors,onValueChange,onChange,onHeightChange}; });
  useLayoutEffect(() => {
    if (!node) return;
    let settledAnchor = anchor;
    return watchCardOwner(node, doc => {
      const view = doc.defaultView!;
      function size() { setViewport(view.innerHeight); }
      size();
      view.addEventListener("resize", size);
      view.addEventListener("orientationchange", size);
      let session: { id:number; start:number; height:number; unlock:()=>void } | undefined;
      function cancel() {
        if (!session) return;
        session.unlock();
        session = undefined;
        setDraft(null);
      }
      function start(e: TouchEvent) {
        const touch = e.touches[0];
        if (!touch || session || (!contentDraggable && content.current?.contains(e.target as Node))) return;
        session = {id:touch.identifier, start:touch.clientY, height:settledAnchor,
          unlock:acquireScrollLock(doc.body,{className:"mp--lock",reserveScrollBar:true})};
        setDraft(settledAnchor);
      }
      function move(e: TouchEvent) {
        if (!session) return;
        const touch = Array.from(e.touches).find(t => t.identifier === session!.id);
        if (!touch) return;
        const dy = touch.clientY - session.start;
        const body = content.current;
        if (body?.contains(e.target as Node) && session.height >= max && !(body.scrollTop <= 0 && dy > 0)) {
          if (dy < 0 && Math.abs(body.scrollHeight - body.scrollTop - body.clientHeight) <= 1 && e.cancelable) e.preventDefault();
          return;
        }
        const height = settledAnchor - dy;
        const limit = Math.max(min,Math.min(max,height));
        session.height = limit + (height - limit) * 0.2;
        setDraft(session.height);
        if (e.cancelable) e.preventDefault();
      }
      function end(e: TouchEvent) {
        if (!session || Array.from(e.touches).some(t => t.identifier === session!.id)) return;
        const {anchors, onValueChange, onChange, onHeightChange} = latest.current;
        const next = nearestPanelAnchor(session.height, anchors);
        cancel();
        if (next === settledAnchor) return;
        if (value === undefined) {
          settledAnchor = next;
          setLocal(next);
        }
        onValueChange?.(next);
        onChange?.(next);
        onHeightChange?.(next);
      }
      function cancelTouch(e: TouchEvent) {
        if (session && !Array.from(e.touches).some(t => t.identifier === session!.id)) cancel();
      }
      node!.addEventListener("touchstart",start);
      node!.addEventListener("touchmove",move,{passive:false});
      node!.addEventListener("touchend",end);
      node!.addEventListener("touchcancel",cancelTouch);
      return () => {
        cancel();
        node!.removeEventListener("touchstart",start);
        node!.removeEventListener("touchmove",move);
        node!.removeEventListener("touchend",end);
        node!.removeEventListener("touchcancel",cancelTouch);
        view.removeEventListener("resize",size);
        view.removeEventListener("orientationchange",size);
      };
    });
  }, [node, anchor, anchorKey, value, min, max, contentDraggable, popupContainer]);
  return <ContainerPortal popupContainer={popupContainer} onAnchorChange={setOrigin}><div {...theme} {...attrs} ref={setNode} dir={direction}
    className={["mp-floating-panel",safeArea && "mp-floating-panel--safe-area",elevationClass(elevation === true ? 3 : elevation),className].filter(Boolean).join(" ")}
    style={{...theme?.style,...style,height:max+"px",transform:`translateY(calc(100% - ${draft ?? anchor}px))`,
      transition:draft !== null ? "none" : `transform ${panelDuration(duration)}ms var(--mp-floating-panel-transition-timing-function), background-color 0.25s`}}>
    {header === undefined ? <div className="mp-floating-panel__header"><div className="mp-floating-panel__header-toolbar" /></div> : header}
    <div ref={content} className="mp-floating-panel__content">{children}</div>
  </div></ContainerPortal>;
});

export const FloatingPanel = withPropsDefaults<FloatingPanelProps, FloatingPanelInstance>(PanelControl, floatingPanelProps);
