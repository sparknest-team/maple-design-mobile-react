"use client";
import { useControlledWarning } from "../_utils/use-controlled-warning";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
} from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { Icon } from "../icon";
import { acquireScrollLock } from "./scroll-lock";

export type PullRefreshStatus =
  "default" | "pulling" | "loosing" | "loading" | "success";
export type PullRefreshInstance = HTMLDivElement;
export interface PullRefreshProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> {
  value?: boolean;
  defaultValue?: boolean;
  disabled?: boolean;
  animationDuration?: number | string;
  successDuration?: number | string;
  bgColor?: string;
  successBgColor?: string;
  color?: string;
  successColor?: string;
  target?: string | HTMLElement;
  onChange?: (loading: boolean) => void;
  onRefresh?: () => void;
}
function validDuration(value: number | string) {
  return (
    !(typeof value === "string" && !value.trim()) &&
    Number.isFinite(Number(value)) &&
    Number(value) >= 0
  );
}
export const pullRefreshProps = {
  value: { type: Boolean, default: undefined },
  defaultValue: Boolean,
  disabled: Boolean,
  animationDuration: {
    type: [Number, String],
    default: 300,
    validator: validDuration,
  },
  successDuration: {
    type: [Number, String],
    default: 2000,
    validator: validDuration,
  },
  bgColor: String,
  successBgColor: String,
  color: String,
  successColor: String,
  target: [String, Object],
};
type Scroller = HTMLElement | Window;
function isWindow(scroller: Scroller): scroller is Window {
  return (scroller as Window).window === scroller;
}
function scrollTop(scroller: Scroller) {
  return isWindow(scroller) ? scroller.scrollY : scroller.scrollTop;
}
function parentScroller(node: Element, win: Window): Scroller {
  for (
    let el = node.parentElement;
    el &&
    el !== node.ownerDocument.body &&
    el !== node.ownerDocument.documentElement;
    el = el.parentElement
  ) {
    const style = win.getComputedStyle(el);
    if (/auto|scroll/.test(style.overflowY + " " + style.overflow)) return el;
  }
  return win;
}
interface Visual {
  status: PullRefreshStatus;
  distance: number | string;
  ended: boolean;
  ready: boolean;
}
const prefix = "mp-pull-refresh";
const Base = forwardRef<PullRefreshInstance, PullRefreshProps>(
  function PullRefresh(
    {
      value,
      defaultValue = false,
      disabled = false,
      animationDuration = 300,
      successDuration = 2000,
      bgColor,
      successBgColor,
      color,
      successColor,
      target,
      onChange,
      onRefresh,
      children,
      className,
      ...attrs
    },
    ref,
  ) {
    const root = useRef<HTMLDivElement>(null),
      indicator = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => root.current!, []);
    const [local, setLocal] = useState(defaultValue);
    useControlledWarning({
      component: "PullRefresh",
      controlled: value !== undefined,
      hasOnChange: Boolean(onChange),
      interactive: !disabled,
    });
    const loading = value ?? local;
    const [visual, setVisual] = useState<Visual>(() => ({
      status: loading ? "loading" : "default",
      distance: loading ? 0 : "-125%",
      ended: loading,
      ready: false,
    }));
    const duration = validDuration(animationDuration)
        ? Number(animationDuration)
        : 300,
      successTime = validDuration(successDuration)
        ? Number(successDuration)
        : 2000;
    const options = useRef({
      loading,
      value,
      onChange,
      onRefresh,
      successTime,
      duration,
    });
    useLayoutEffect(() => {
      options.current = {
        loading,
        value,
        onChange,
        onRefresh,
        successTime,
        duration,
      };
    });
    const modelUpdate = useRef<((loading: boolean) => void) | null>(null);
    useLayoutEffect(() => {
      const host = root.current,
        control = indicator.current,
        win = host?.ownerDocument.defaultView;
      if (!host || !control || !win) return;
      const scroller =
        typeof target === "string"
          ? host.ownerDocument.querySelector<HTMLElement>(target)
          : (target ?? parentScroller(host, win));
      if (!scroller)
        throw Error("PullRefresh target element not found: " + target);
      let live = true,
        version = 0,
        rest = 0,
        release: (() => void) | undefined,
        refreshQueued = false;
      let model = options.current.loading;
      let state: Visual = {
        status: model ? "loading" : "default",
        distance: model ? 0 : "-125%",
        ended: model,
        ready: false,
      };
      let touch:
        | {
            x: number;
            y: number;
            start?: number;
            id: number;
            inner: Scroller;
            direction?: "vertical" | "horizontal";
          }
        | undefined;
      const timers = new Set<number>();
      function paint(next: Partial<Visual>) {
        if (!live) return;
        state = { ...state, ...next };
        setVisual(state);
      }
      function unlock() {
        release?.();
        release = undefined;
      }
      function cancel() {
        version++;
        refreshQueued = false;
        touch = undefined;
        unlock();
        for (const id of timers) win!.clearTimeout(id);
        timers.clear();
      }
      function later(fn: () => void, delay: number) {
        const revision = version,
          id = win!.setTimeout(() => {
            if (!timers.delete(id) || !live || revision !== version) return;
            fn();
          }, delay);
        timers.add(id);
      }
      function settle() {
        paint({
          status: model ? "loading" : "default",
          distance: model ? -rest * 0.6 : rest || "-125%",
          ended: model,
          ready: false,
        });
      }
      function measure() {
        if (!live) return;
        const width = control!.getBoundingClientRect().width;
        if (!live || !Number.isFinite(width) || width <= 0) return;
        const previous = rest;
        rest = -width * 1.25;
        if (state.status === "success" || state.status === "loading")
          paint({ distance: -rest * 0.6 });
        else if (touch && typeof state.distance === "number")
          paint({ distance: state.distance + rest - previous });
        else paint({ distance: rest });
      }
      measure();
      settle();
      const observer = win.ResizeObserver && new win.ResizeObserver(measure);
      observer?.observe(control);
      modelUpdate.current = (next) => {
        if (next === model) return;
        model = next;
        if (next && refreshQueued) {
          if (state.status !== "loading") settle();
          return;
        }
        cancel();
        if (next || disabled) {
          settle();
          return;
        }
        paint({ status: "success", ended: true, ready: false });
        later(() => {
          paint({ distance: rest });
          later(settle, options.current.duration);
        }, options.current.successTime);
      };
      function start(event: TouchEvent) {
        if (
          !live ||
          disabled ||
          refreshQueued ||
          state.status === "loading" ||
          state.status === "success"
        )
          return;
        cancel();
        settle();
        const p = event.touches[0];
        if (event.touches.length !== 1 || !p) return;
        if (!rest) measure();
        if (!live) return;
        touch = {
          x: p.clientX,
          y: p.clientY,
          id: p.identifier,
          inner: parentScroller(event.target as Element, win!),
        };
      }
      function move(event: TouchEvent) {
        const gesture = touch;
        if (!live || !gesture) return;
        if (event.touches.length > 1) {
          cancel();
          settle();
          return;
        }
        const p = event.touches[0];
        if (!p || p.identifier !== gesture.id) return;
        const dx = p.clientX - gesture.x,
          dy = p.clientY - gesture.y;
        if (!gesture.direction && Math.abs(dx) !== Math.abs(dy))
          gesture.direction =
            Math.abs(dy) > Math.abs(dx) ? "vertical" : "horizontal";
        if (gesture.direction !== "vertical" || dy <= 0 || !rest) return;
        if (
          scrollTop(gesture.inner) > 0 ||
          scrollTop(scroller!) > 0 ||
          !live ||
          gesture !== touch
        )
          return;
        if (event.cancelable) event.preventDefault();
        gesture.start ??= p.clientY;
        const distance = Math.min(
          -2 * rest,
          (p.clientY - gesture.start) / 2 + rest,
        );
        if (distance > rest && !release)
          release = acquireScrollLock(
            isWindow(scroller!) ? win!.document.body : scroller!,
            prefix + "--lock",
          );
        paint({
          status: "pulling",
          distance,
          ready: distance >= -rest * 0.4,
          ended: false,
        });
      }
      function changedActiveTouch(event: TouchEvent) {
        const id = touch?.id;
        return live && id !== undefined && Array.from(event.changedTouches ?? []).some(point => point.identifier === id);
      }
      function end(event: TouchEvent) {
        if (!changedActiveTouch(event)) return;
        touch = undefined;
        if (state.status !== "pulling") {
          unlock();
          return;
        }
        if (!state.ready) {
          paint({ status: "loosing", distance: rest, ended: true });
          later(() => {
            unlock();
            paint({ ended: false });
          }, options.current.duration);
          return;
        }
        unlock();
        refreshQueued = true;
        const revision = version;
        if (options.current.value === undefined) {
          paint({ status: "loading", distance: -rest * 0.6, ended: true });
          setLocal(true);
        } else {
          paint({ status: "loosing", distance: rest, ended: true, ready: false });
        }
        const { onChange } = options.current;
        onChange?.(true);
        queueMicrotask(() => {
          if (!live || revision !== version || !refreshQueued) return;
          refreshQueued = false;
          options.current.onRefresh?.();
        });
      }
      function abort(event: TouchEvent) {
        if (changedActiveTouch(event)) {
          cancel();
          settle();
        }
      }
      host.addEventListener("touchstart", start, { passive: true });
      host.addEventListener("touchmove", move, { passive: false });
      host.addEventListener("touchend", end);
      host.addEventListener("touchcancel", abort);
      return () => {
        live = false;
        cancel();
        observer?.disconnect();
        modelUpdate.current = null;
        host.removeEventListener("touchstart", start);
        host.removeEventListener("touchmove", move);
        host.removeEventListener("touchend", end);
        host.removeEventListener("touchcancel", abort);
      };
    }, [target, disabled]);
    useLayoutEffect(() => {
      modelUpdate.current?.(loading);
    }, [loading]);
    const success = visual.status === "success",
      spin = visual.status === "loading";
    const path = success
      ? "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M7 12l3 3 7-7"
      : spin || visual.ready
        ? "M20 8a8 8 0 1 0 0 8 M20 3v5h-5"
        : "M12 4v16 M5 13l7 7 7-7";
    return (
      <div
        {...attrs}
        ref={root}
        className={[prefix, "mp--box", className].filter(Boolean).join(" ")}
      >
        <div
          ref={indicator}
          className={[
            prefix + "__control",
            "mp-elevation--2",
            success && prefix + "__control--success",
          ]
            .filter(Boolean)
            .join(" ")}
          style={{
            transform:
              "translate3d(0px, " +
              (typeof visual.distance === "number"
                ? visual.distance + "px"
                : visual.distance) +
              ", 0px) translate(-50%, 0)",
            transition: visual.ended
              ? "transform " + duration + "ms"
              : undefined,
            background: success ? successBgColor : bgColor,
            color: success ? successColor : color,
          }}
        >
          <Icon
            transition={150}
            aria-hidden="true"
            className={[prefix + "__icon", spin && prefix + "__icon--spin"]
              .filter(Boolean)
              .join(" ")}
          >
            <svg viewBox="0 0 24 24" width="1em" height="1em">
              <path
                d={path}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Icon>
        </div>
        {children}
      </div>
    );
  },
);
export const PullRefresh = withPropsDefaults<
  PullRefreshProps,
  PullRefreshInstance
>(Base, pullRefreshProps);
