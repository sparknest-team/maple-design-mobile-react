"use client";
import { isDevelopment } from "../_utils/development";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useImperativeHandle, useRef, useState, type CSSProperties, type HTMLAttributes } from "react";
import { resolveTarget } from "../utils/scroll-target";
import { isAffixOffset, isJsAffixOffset, readAffixOffset, toCssAffixOffset } from "./offset";


export type AffixTarget = string | HTMLElement | Window;
export interface AffixProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  offsetTop?: number | string;
  offsetBottom?: number | string;
  target?: AffixTarget;
  targetContainer?: AffixTarget;
  zIndex?: number | string;
  disabled?: boolean;
  cssMode?: boolean;
  onChange?: (fixed: boolean, offset: number) => void;
}
export interface AffixInstance { updatePosition(): Promise<void> }
export const affixProps = {
  offsetTop: {type: [Number, String], default: 0, validator: isAffixOffset},
  offsetBottom: {type: [Number, String], validator: isAffixOffset},
  target: [String, Object], targetContainer: [String, Object],
  zIndex: {type: [Number, String], default: 10}, disabled: Boolean, cssMode: Boolean,
} as const;

interface FixedLayout { width: number; height: number; wrapperWidth: number; wrapperHeight: number; left: number; top: number }
const base = "mp-affix";
function resolve(root: HTMLElement, target?: AffixTarget) {
  return target && typeof target !== "string" ? target : resolveTarget(root, target || undefined);
}
const AffixControl = forwardRef<AffixInstance, AffixProps>(function Affix({
  offsetTop = 0, offsetBottom, target, targetContainer, zIndex = 10, disabled = false,
  cssMode = false, onChange, children, className, style, ...attrs
}, ref) {
  const root = useRef<HTMLDivElement>(null), wrapper = useRef<HTMLDivElement>(null);
  const [fixed, setFixed] = useState<FixedLayout | null>(null);
  const last = useRef(false);
  const change = useRef(onChange);
  useLayoutEffect(() => { change.current = onChange; }, [onChange]);
  useLayoutEffect(() => {
    if (!isDevelopment || cssMode) return;
    for (const [name, value] of [["offsetTop", offsetTop], ["offsetBottom", offsetBottom]] as const) {
      if (typeof value === "string" && isAffixOffset(value) && !isJsAffixOffset(value)) {
        console.warn(`[Affix] ${name}: JS mode supports numbers, px, rem and viewport units; falling back to 0:`, value);
      }
    }
  }, [cssMode, offsetTop, offsetBottom]);
  const update = useRef<() => Promise<void>>(() => Promise.resolve());
  useImperativeHandle(ref, () => ({updatePosition: () => update.current()}), []);
  useLayoutEffect(() => {
    const element = root.current!, inner = wrapper.current!, view = element.ownerDocument.defaultView!;
    let scroller: Window | HTMLElement = view;
    let listeners = new Set<Window | HTMLElement>();
    let active = true;
    let frame: number | undefined;
    let complete: (() => void) | undefined;
    function measure() {
      // Scroll and resize observers must not restore fixed dimensions before remeasurement.
      if (!active || frame !== undefined) return;
      const bounds = element.getBoundingClientRect();
      const scrollBounds = "getBoundingClientRect" in scroller ? scroller.getBoundingClientRect() : undefined;
      const top = scrollBounds?.top ?? 0, bottom = scrollBounds?.bottom ?? view.innerHeight;
      const threshold = readAffixOffset(offsetBottom ?? offsetTop, element);
      const distance = offsetBottom == null ? bounds.top - top : bottom - bounds.bottom;
      const attached = !disabled && distance <= threshold;
      if (!active) return;
      if (attached && !cssMode) {
        const layout = {width:element.offsetWidth, height:element.offsetHeight, wrapperWidth:inner.offsetWidth,
          wrapperHeight:inner.offsetHeight, left:bounds.left,
          top:offsetBottom == null ? top + threshold : bottom - threshold - inner.offsetHeight};
        setFixed(old => old && old.width === layout.width && old.height === layout.height &&
          old.wrapperWidth === layout.wrapperWidth && old.wrapperHeight === layout.wrapperHeight &&
          old.left === layout.left && old.top === layout.top ? old : layout);
      } else setFixed(null);
      if (last.current !== attached) {
        last.current = attached;
        change.current?.(attached, disabled ? 0 : attached ? threshold : distance);
      }
    }
    function bind() {
      const nextScroller = resolve(element, target) ?? view;
      if (nextScroller !== scroller) {
        if ("getBoundingClientRect" in scroller && scroller !== element && scroller !== inner) observer?.unobserve(scroller);
        scroller = nextScroller;
        if ("getBoundingClientRect" in scroller) observer?.observe(scroller);
      }
      const next = new Set<Window | HTMLElement>([view, scroller]);
      if (targetContainer) {
        const extra = resolve(element, targetContainer);
        if (extra) next.add(extra);
      }
      for (const item of listeners) if (!next.has(item)) item.removeEventListener("scroll", measure);
      for (const item of next) if (!listeners.has(item)) item.addEventListener("scroll", measure, {passive:true});
      listeners = next;
    }
    function cancel() {
      if (frame !== undefined) view.cancelAnimationFrame(frame);
      frame = undefined;
      complete?.();
      complete = undefined;
    }
    function resize() {
      cancel();
      setFixed(null);
      return new Promise<void>(resolve => {
        complete = resolve;
        frame = view.requestAnimationFrame(() => {
          if (!active || complete !== resolve) return;
          frame = undefined;
          complete = undefined;
          bind();
          measure();
          resolve();
        });
      });
    }
    const observer = view.ResizeObserver && new view.ResizeObserver(measure);
    update.current = resize;
    void resize();
    view.addEventListener("resize", resize);
    observer?.observe(element);
    observer?.observe(inner);
    return () => {
      active = false;
      cancel();
      update.current = () => Promise.resolve();
      view.removeEventListener("resize", resize);
      observer?.disconnect();
      for (const item of listeners) item.removeEventListener("scroll", measure);
    };
  }, [target, targetContainer, offsetTop, offsetBottom, cssMode, disabled]);
  const sticky = !disabled && cssMode;
  const layout = !disabled && !cssMode ? fixed : null;
  const level = Number(zIndex);
  const rootStyle: CSSProperties = {...style, zIndex: Number.isFinite(level) ? level : undefined};
  if (sticky && offsetBottom == null) rootStyle.top = toCssAffixOffset(offsetTop);
  if (sticky && offsetBottom != null) rootStyle.bottom = toCssAffixOffset(offsetBottom);
  if (layout) { rootStyle.width = layout.width; rootStyle.height = layout.height; }
  return <div {...attrs} ref={root} className={[base, sticky && base + "--css-mode", className].filter(Boolean).join(" ")} style={rootStyle}>
    <div ref={wrapper} className={base + "__wrapper"} style={{zIndex:rootStyle.zIndex, ...(layout && {
      position:"fixed", width:layout.wrapperWidth, height:layout.wrapperHeight, left:layout.left, top:layout.top,
    })}}>{children}</div>
  </div>;
});

export const Affix = withPropsDefaults<AffixProps, AffixInstance>(
  AffixControl, affixProps,
);
