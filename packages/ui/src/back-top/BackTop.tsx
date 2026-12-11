"use client";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { usePortalDirection } from "../locale-provider/direction";
import { useThemeScope } from "../theme-provider/ThemeProvider";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useCallback, useImperativeHandle, useRef, useState, type ButtonHTMLAttributes } from "react";
import { createFrame } from "../utils/animation-frame";
import { createPortal } from "react-dom";
import { elevationClass } from "@maple-design/shared-react";

export type BackTopEasing = "linear" | "quartOut" | "easeInOutCubic" | ((progress: number) => number);
export type BackTopTarget = string | HTMLElement | (() => HTMLElement | null | undefined);
export interface BackTopProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  popupContainer?: string | HTMLElement | false;
  targetContainer?: BackTopTarget;
  visibleHeight?: number | string;
  easing?: BackTopEasing;
  duration?: number;
  right?: number | string;
  bottom?: number | string;
  elevation?: boolean | number;
  ariaLabel?: string;
}
export interface BackTopInstance { scrollToTop(): void }
export const backTopProps = {
  popupContainer: popupContainerProp, visibleHeight: {type: [Number, String], default: 200}, targetContainer: [String, Object, Function],
  easing: {type: [String, Function], default: "quartOut",
    validator: (value: unknown) => typeof value === "function" || ["linear", "quartOut", "easeInOutCubic"].some(name => name === value)},
  duration: {type: Number, default: 200, validator: (value: number) => Number.isFinite(value) && value >= 0}, right: [Number, String], bottom: [Number, String],
  elevation: {type: [Boolean, Number], default: true}, ariaLabel: {type: String, default: "Back to top"},
} as const;

function resolveElement(doc: Document, source: BackTopTarget) {
  try {
    if (typeof source === "string") return doc.querySelector<HTMLElement>(source);
    return typeof source === "function" ? source() ?? null : source;
  } catch {
    return null;
  }
}
function ease(progress: number, easing: BackTopEasing) {
  if (typeof easing === "function") {
    const value = easing(progress);
    return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : progress;
  }
  if (easing === "linear") return progress;
  if (easing === "easeInOutCubic") return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
  return 1 - (1 - progress) ** 4;
}
function distance(value: number | string | undefined) {
  return typeof value === "string" && value.trim() && Number.isFinite(Number(value)) ? Number(value) : value;
}

const base = "mp-back-top";
const BackTopControl = forwardRef<BackTopInstance, BackTopProps>(function BackTop({
  popupContainer, targetContainer, visibleHeight = 200, easing = "quartOut", duration = 200,
  right, bottom, elevation = true, ariaLabel, children, className, style, onClick, dir, ...attrs
}, ref) {
  const themeScope = useThemeScope();
  const [origin, setOrigin] = useState<HTMLTemplateElement | null>(null);
  const [portal, setPortal] = useState<HTMLElement | null>(null);
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const direction = usePortalDirection(origin, dir);
  const [visible, setVisible] = useState(false);
  const cancelAnimation = useRef<(() => void) | undefined>(undefined);
  const boundTarget = useRef<HTMLElement | null>(null);
  const liveThreshold = useRef(200);
  const animationOptions = useRef({duration, easing});
  const page = targetContainer == null;
  const height = Number(visibleHeight);
  const threshold = Number.isFinite(height) ? Math.max(0, height) : 200;

  // A stable target getter may read a sibling ref that changes during this commit.
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    if (!origin) return;
    const doc = origin.ownerDocument;
    const nextTarget = targetContainer == null
      ? (doc.scrollingElement ?? doc.documentElement) as HTMLElement : resolveElement(doc, targetContainer);
    const nextPortal = popupContainer === false ? null : popupContainer ? resolveElement(doc, popupContainer) ?? doc.body : doc.body;
    if (target !== nextTarget) setTarget(nextTarget);
    if (portal !== nextPortal) setPortal(nextPortal);
    liveThreshold.current = threshold;
    animationOptions.current = {duration, easing};
  });
  useLayoutEffect(() => {
    boundTarget.current = target;
    return () => {
      boundTarget.current = null;
      cancelAnimation.current?.();
    };
  }, [target, page]);
  useLayoutEffect(() => {
    if (!target) { setVisible(false); return; }
    const view = target.ownerDocument.defaultView;
    const listener = page ? view : target;
    let bound = true;
    const measurement = view && createFrame(view);
    const update = () => setVisible(target.scrollTop >= threshold);
    const scroll = () => { if (bound) measurement?.request(update); };
    update();
    listener?.addEventListener("scroll", scroll, {passive: true});
    return () => {
      bound = false;
      listener?.removeEventListener("scroll", scroll);
      measurement?.cancel();
    };
  }, [target, page, threshold]);

  const scrollToTop = useCallback(() => {
    cancelAnimation.current?.();
    const target = boundTarget.current;
    if (!target) return;
    const view = target.ownerDocument.defaultView;
    if (!view) return;
    let active = true;
    const frame = createFrame(view);
    cancelAnimation.current = () => {
      active = false;
      frame.cancel();
    };
    const {duration, easing} = animationOptions.current;
    const start = target.scrollTop;
    if (!active) return;
    const writePosition = (top: number) => {
      // Each frame already has its easing. CSS smooth scrolling would animate it again.
      if (typeof target.scrollTo === "function") target.scrollTo({top, behavior: "instant"});
      else target.scrollTop = top;
    };
    const reduced = () => {
      const media = typeof view.matchMedia === "function" ? view : window;
      return media.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    };
    const begin = view.performance.now();
    const step = (now: number) => {
      if (!active) return;
      const progress = !Number.isFinite(duration) || duration <= 0 || start <= 0 || reduced()
        ? 1 : Math.min(1, Math.max(0, (now - begin) / duration));
      if (!active) return;
      const next = progress === 1 ? 0 : start * (1 - ease(progress, easing));
      if (!active) return;
      writePosition(next);
      if (!active) return;
      setVisible(target.scrollTop >= liveThreshold.current);
      if (progress < 1) frame.request(step);
    };
    const immediate = duration <= 0 || !Number.isFinite(duration) || start <= 0 || reduced();
    if (!active) return;
    if (immediate) {
      writePosition(0);
      if (active) setVisible(target.scrollTop >= liveThreshold.current);
    } else frame.request(step);
  }, []);
  useImperativeHandle(ref, () => ({scrollToTop}), [scrollToTop]);
  const level = elevation === false ? false : Number.isFinite(elevation) ? Number(elevation) : 2;
  const button = <button {...themeScope} {...attrs} type="button" dir={direction} aria-label={ariaLabel ?? attrs["aria-label"] ?? "Back to top"}
    className={[base, elevationClass(level), visible && base + "--active",
      popupContainer === false && base + "--inline", className].filter(Boolean).join(" ")}
    style={{...themeScope?.style, ...style, right: distance(right) ?? style?.right, bottom: distance(bottom) ?? style?.bottom,
      display: visible ? style?.display : "none"}}
    onClick={event => {
      if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      scrollToTop();
      onClick?.(event);
    }}>
    {children ?? <svg aria-hidden="true" className="mp-svg-icon" viewBox="0 0 48 48" width="1em" height="1em"
      fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="butt" strokeLinejoin="miter">
      <path d="M43 7H5M24 20v23M24 13.96 30.453 21H17.546zm.736-.804Z" />
      <path fill="currentColor" stroke="none" d="m24 14-6 7h12z" />
    </svg>}
  </button>;
  return <><template ref={setOrigin} />{portal ? createPortal(button, portal) : button}</>;
});

export const BackTop = withPropsDefaults<BackTopProps, BackTopInstance>(
  BackTopControl, backTopProps,
);
