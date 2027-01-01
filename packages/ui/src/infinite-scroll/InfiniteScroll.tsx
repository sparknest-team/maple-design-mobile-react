"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useImperativeHandle, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { Loading } from "../loading";
import { loadingDefaults } from "../locale/defaults/loading";
import { useI18n } from "../locale/runtime";
import { bottomReached } from "./geometry";
import { resolveTarget } from "../utils/scroll-target";

export type InfiniteScrollStatus = "idle" | "loading" | "error" | "finished";
export interface InfiniteScrollExpose { check(): void; retry(): void }
export type InfiniteScrollInstance = InfiniteScrollExpose;
export interface InfiniteScrollProps extends Omit<HTMLAttributes<HTMLDivElement>, "onLoad" | "target"> {
  status?: InfiniteScrollStatus;
  bottomOffset?: number | string;
  immediate?: boolean;
  disabled?: boolean;
  target?: string | HTMLElement;
  loading?: ReactNode;
  finished?: ReactNode;
  error?: ReactNode | ((retry: () => void) => ReactNode);
  onLoad?: () => void;
  onRetry?: () => void;
  onStatusChange?: (value: InfiniteScrollStatus) => void;
}
export const infiniteScrollProps = {
  status: {type: String, default: "idle"}, bottomOffset: {type: [String, Number], default: 0},
  immediate: {type: Boolean, default: true}, disabled: {type: Boolean, default: false}, target: [String, Object],
} as const;
const base = "mp-infinite-scroll";
const InfiniteScrollControl = forwardRef<InfiniteScrollInstance, InfiniteScrollProps>(function InfiniteScroll({
  status = "idle", bottomOffset = 0, immediate = true, disabled = false, target,
  loading, finished, error, onLoad, onRetry, onStatusChange, children, className, ...attrs
}, ref) {
  const { t } = useI18n(loadingDefaults);
  const root = useRef<HTMLDivElement>(null), detector = useRef<HTMLDivElement>(null), probe = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(status);
  const [scroller, setScroller] = useState<HTMLElement | Window | null>();
  const state = useRef(status);
  const latest = useRef({disabled, bottomOffset, immediate, onLoad, onRetry, onStatusChange});
  const binding = useRef<{check(): void; schedule(): void} | null>(null);
  const mounted = useRef(false);
  const request = useRef(0);
  const hasBound = useRef(false);
  const last = useRef({status, disabled, bottomOffset});
  const lastScroller = useRef<HTMLElement | Window | null>(undefined);

  function start(kind: "load" | "retry") {
    if (!mounted.current || latest.current.disabled || state.current !== (kind === "load" ? "idle" : "error")) return;
    const requestId = ++request.current;
    const owner = binding.current;
    state.current = "loading";
    latest.current.onStatusChange?.("loading");
    if (request.current !== requestId || state.current !== "loading") return;
    if (!mounted.current || binding.current !== owner || latest.current.disabled) {
      state.current = last.current.status;
      return;
    }
    setShown("loading");
    if (kind === "retry") latest.current.onRetry?.();
    else latest.current.onLoad?.();
  }
  const retry = () => start("retry");
  useImperativeHandle(ref, () => ({check: () => binding.current?.check(), retry}), []);
  useLayoutEffect(() => {
    latest.current = {disabled, bottomOffset, immediate, onLoad, onRetry, onStatusChange};
    const previous = last.current;
    if (status !== previous.status) {
      state.current = status;
      setShown(status);
    }
    if ((status !== previous.status && status === "idle") || (previous.disabled && !disabled) || bottomOffset !== previous.bottomOffset) {
      binding.current?.schedule();
    }
    last.current = {status, disabled, bottomOffset};
  }, [disabled, bottomOffset, immediate, onLoad, onRetry, onStatusChange, status]);

  // A selector can match a different element after React commits the children.
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    const next = resolveTarget(root.current!, target);
    if (next !== scroller) setScroller(next);
  });

  useLayoutEffect(() => {
    mounted.current = true;
    const el = root.current!, doc = el.ownerDocument, view = doc.defaultView!;
    const changed = lastScroller.current !== undefined && lastScroller.current !== scroller;
    lastScroller.current = scroller;
    if (!scroller) return () => { mounted.current = false; };
    let active = true;
    const checkOnBind = hasBound.current || changed || latest.current.immediate;
    // StrictMode replays the first binding in the same turn. Treat a later reveal as a reactivation.
    view.queueMicrotask(() => { if (active) hasBound.current = true; });
    let cancel: (() => void) | undefined;
    const check = () => {
      if (!active || latest.current.disabled || state.current !== "idle") return;
      const reached = bottomReached(el, detector.current!, probe.current!, scroller, latest.current.bottomOffset);
      if (active && reached) start("load");
    };
    const schedule = () => {
      if (!active || cancel) return;
      const run = () => {
        if (!active || cancel !== release) return;
        cancel = undefined;
        check();
      };
      const raf = typeof view.requestAnimationFrame === "function";
      const id = raf ? view.requestAnimationFrame(run) : view.setTimeout(run, 0);
      const release = () => raf ? view.cancelAnimationFrame(id) : view.clearTimeout(id);
      cancel = release;
    };
    binding.current = {check, schedule};
    const visible = () => { if (doc.visibilityState === "visible") schedule(); };
    scroller.addEventListener("scroll", schedule, {passive:true});
    view.addEventListener("resize", schedule);
    doc.addEventListener("visibilitychange", visible);
    let skipResize = !checkOnBind;
    const resize = view.ResizeObserver && new view.ResizeObserver(() => {
      if (skipResize) skipResize = false;
      else schedule();
    });
    resize?.observe(el);
    if (scroller !== view && scroller !== el) resize?.observe(scroller as HTMLElement);
    const observer = view.MutationObserver && new view.MutationObserver(schedule);
    observer?.observe(el, {childList:true, characterData:true, subtree:true});
    for (let parent = el.parentElement; parent && parent !== doc.body; parent = parent.parentElement) {
      observer?.observe(parent, {attributes:true, attributeFilter:["class", "style", "hidden", "aria-hidden"]});
    }
    if (checkOnBind) schedule();
    return () => {
      active = false;
      mounted.current = false;
      binding.current = null;
      cancel?.();
      observer?.disconnect();
      resize?.disconnect();
      scroller.removeEventListener("scroll", schedule);
      view.removeEventListener("resize", schedule);
      doc.removeEventListener("visibilitychange", visible);
    };
  }, [scroller]);
  return <div {...attrs} ref={root} className={[base, "mp--box", className].filter(Boolean).join(" ")}>
    {children}
    <div ref={detector} className={base + "__detector"} aria-hidden="true" />
    {shown === "loading" && <div role="status" className={base + "__status " + base + "__loading"}>
      {loading ?? <><Loading size="xs" /><span className={base + "__loading-text"}>{t("infiniteScrollLoadingText")}</span></>}
    </div>}
    {shown === "error" && <div className={base + "__status " + base + "__error"}>
      {typeof error === "function" ? error(retry) : error ?? <button type="button" className={base + "__retry"} onClick={retry}>{t("infiniteScrollErrorText")}</button>}
    </div>}
    {shown === "finished" && <div role="status" className={base + "__status " + base + "__finished"}>{finished ?? t("infiniteScrollFinishedText")}</div>}
    <div aria-hidden="true" ref={probe} style={{position:"absolute",visibility:"hidden",pointerEvents:"none",height:0,overflow:"hidden"}} />
  </div>;
});

export const InfiniteScroll = withPropsDefaults<InfiniteScrollProps, InfiniteScrollInstance>(
  InfiniteScrollControl, infiniteScrollProps,
);
