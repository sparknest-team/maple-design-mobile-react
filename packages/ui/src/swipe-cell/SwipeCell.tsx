"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { inertAttribute } from "../_utils/inert";
import { Loading } from "../loading/Loading";

export type SwipeCellSide = "left" | "right";
export type SwipeCellPosition = SwipeCellSide | "cell" | "outside";
export interface SwipeCellBeforeCloseArgs {
  name: string | number;
  position: SwipeCellPosition;
  event?: Event;
}
export interface SwipeCellProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onClick" | "onClose"
> {
  name?: string | number;
  left?: ReactNode;
  right?: ReactNode;
  leftWidth?: number | string;
  rightWidth?: number | string;
  loading?: boolean;
  disabled?: boolean;
  stopPropagation?: boolean;
  beforeClose?: (
    args: SwipeCellBeforeCloseArgs,
  ) => boolean | void | Promise<boolean | void>;
  onClick?: (position: SwipeCellPosition) => void;
  onOpen?: (args: { name: string | number; position: SwipeCellSide }) => void;
  onClose?: (args: {
    name: string | number;
    position: SwipeCellPosition;
  }) => void;
  onGuardError?: (error: unknown, position: SwipeCellPosition) => void;
}
export interface SwipeCellInstance {
  open: (side: SwipeCellSide) => void;
  close: () => Promise<void>;
}
export const swipeCellProps = {
  loading: Boolean,
  name: { type: [String, Number], default: "" },
  leftWidth: { type: [String, Number], default: "auto" },
  rightWidth: { type: [String, Number], default: "auto" },
  disabled: Boolean,
  stopPropagation: Boolean,
  beforeClose: Function,
} as const;

const SwipeControl = forwardRef<SwipeCellInstance, SwipeCellProps>(
  function SwipeCell(props, ref) {
    const {
      left,
      right,
      children,
      className,
      name,
      loading,
      disabled,
      leftWidth,
      rightWidth,
      stopPropagation: _stopPropagation,
      beforeClose,
      onClick: _onClick,
      onClose: _onClose,
      onOpen: _onOpen,
      onGuardError: _onGuardError,
      ...attrs
    } = props;
    const latest = useRef(props);
    const root = useRef<HTMLDivElement>(null),
      leftEl = useRef<HTMLDivElement>(null),
      rightEl = useRef<HTMLDivElement>(null);
    const api = useRef<
      | (SwipeCellInstance & {
          click: (position: SwipeCellPosition, event: Event) => void;
          sync: () => void;
          configure: () => void;
        })
      | null
    >(null);
    const [display, setDisplay] = useState({
      side: null as SwipeCellSide | null,
      offset: 0,
      dragging: false,
      pending: false,
    });
    useImperativeHandle(
      ref,
      () => ({
        open: (side) => api.current?.open(side),
        close: () => api.current?.close() ?? Promise.resolve(),
      }),
      [],
    );
    useLayoutEffect(() => {
      latest.current = props;
    });
    useLayoutEffect(() => {
      const host = root.current!,
        doc = host.ownerDocument,
        view = doc.defaultView!;
      let alive = true,
        version = 0,
        pending = false,
        side: SwipeCellSide | null = null,
        offset = 0,
        dragging = false,
        locked = false;
      let gesture:
        | {
            id: number;
            x: number;
            y: number;
            base: number;
            direction?: "x" | "y";
          }
        | undefined;
      let timer: number | undefined,
        returnFocus: HTMLElement | null = null;
      let gestureRevision = 0;
      let cancelGuard: (() => void) | undefined;
      function invalidate() {
        version++;
        cancelGuard?.();
        cancelGuard = undefined;
        pending = false;
      }
      function publish() {
        if (alive)
          setDisplay((prev) =>
            prev.side === side &&
            prev.offset === offset &&
            prev.dragging === dragging &&
            prev.pending === pending
              ? prev
              : { side, offset, dragging, pending },
          );
      }
      function width(which: SwipeCellSide) {
        const value =
          which === "left"
            ? latest.current.leftWidth
            : latest.current.rightWidth;
        if (value != null && value !== "" && value !== "auto")
          return Number.isFinite(Number(value))
            ? Math.max(0, Number(value))
            : 0;
        return (
          (which === "left" ? leftEl : rightEl).current?.getBoundingClientRect()
            .width ?? 0
        );
      }
      function snap() {
        offset =
          side === "left"
            ? width("left")
            : side === "right"
              ? -width("right")
              : 0;
      }
      function resetGesture() {
        gestureRevision++;
        view.clearTimeout(timer);
        timer = undefined;
        locked = false;
        gesture = undefined;
        dragging = false;
        snap();
      }
      function restore(which: SwipeCellSide | null, token: number) {
        const action =
          which === "left"
            ? leftEl.current
            : which === "right"
              ? rightEl.current
              : null;
        if (action?.contains(doc.activeElement)) {
          const target =
            returnFocus?.isConnected && returnFocus.ownerDocument === doc
              ? returnFocus
              : host;
          target.focus({ preventScroll: true });
          if (alive && token === version && action.contains(doc.activeElement))
            host.focus({ preventScroll: true });
        }
      }
      function open(which: SwipeCellSide) {
        if (!alive || latest.current.disabled || latest.current.loading) return;
        invalidate();
        const token = version;
        if (gesture) resetGesture();
        else snap();
        const size = width(which);
        if (!alive || token !== version) return;
        if (!size) {
          publish();
          return;
        }
        const previous = side;
        if (previous !== which) restore(previous, token);
        if (!alive || token !== version) return;
        const focused = doc.activeElement;
        if (
          focused instanceof view.HTMLElement &&
          !leftEl.current?.contains(focused) &&
          !rightEl.current?.contains(focused)
        )
          returnFocus = focused;
        side = which;
        offset = which === "left" ? size : -size;
        publish();
        if (previous !== side)
          latest.current.onOpen?.({
            name: latest.current.name ?? "",
            position: which,
          });
      }
      async function close(
        position: SwipeCellPosition = "outside",
        event?: Event,
      ) {
        if (!alive || pending || latest.current.loading || (!side && !offset))
          return;
        const token = ++version,
          previous = side,
          options = latest.current;
        if (gesture) resetGesture();
        else snap();
        if (!alive || token !== version) return;
        if (options.beforeClose) {
          pending = true;
          publish();
          try {
            const cancelled = new Promise<false>((resolve) => {
              cancelGuard = () => resolve(false);
            });
            const allowed = await Promise.race([
              cancelled,
              options.beforeClose({
                name: options.name ?? "",
                position,
                event,
              }),
            ]);
            if (!alive || token !== version) return;
            cancelGuard = undefined;
            pending = false;
            if (allowed === false) {
              publish();
              return;
            }
          } catch (error) {
            if (alive && token === version) {
              cancelGuard = undefined;
              pending = false;
              publish();
              latest.current.onGuardError?.(error, position);
            }
            return;
          }
        }
        if (!alive || token !== version) return;
        restore(previous, token);
        if (!alive || token !== version) return;
        side = null;
        offset = 0;
        publish();
        if (previous)
          latest.current.onClose?.({
            name: latest.current.name ?? "",
            position:
              position === "left" || position === "right" ? previous : position,
          });
      }
      function start(event: TouchEvent) {
        if (!alive || latest.current.disabled || latest.current.loading) return;
        invalidate();
        resetGesture();
        const touch = event.touches[0];
        if (touch && event.touches.length === 1)
          gesture = {
            id: touch.identifier,
            x: touch.clientX,
            y: touch.clientY,
            base: offset,
          };
        publish();
      }
      function move(event: TouchEvent) {
        if (!alive || !gesture || event.touches.length !== 1) return;
        const touch = event.touches[0]!;
        if (touch.identifier !== gesture.id) return;
        const dx = touch.clientX - gesture.x,
          dy = touch.clientY - gesture.y;
        if (!gesture.direction && Math.abs(dx) !== Math.abs(dy))
          gesture.direction = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
        if (gesture.direction !== "x" || Math.abs(dx) < Math.abs(dy)) return;
        if (latest.current.stopPropagation) event.stopPropagation();
        if (event.cancelable) event.preventDefault();
        dragging = true;
        locked = true;
        offset = Math.max(
          -width("right"),
          Math.min(width("left"), gesture.base + dx),
        );
        publish();
      }
      function changedActiveTouch(event: TouchEvent) {
        const id = gesture?.id;
        return alive && id !== undefined && Array.from(event.changedTouches ?? []).some(point => point.identifier === id);
      }
      function end(event: TouchEvent) {
        if (!changedActiveTouch(event)) return;
        const revision = gestureRevision;
        gesture = undefined;
        if (!dragging) return;
        dragging = false;
        if (offset > width("left") * 0.3) open("left");
        else if (offset < -width("right") * 0.3) open("right");
        else void close("cell");
        publish();
        // User callbacks may start another gesture or replace the cell before returning.
        if (!alive || revision !== gestureRevision) return;
        const unlock = view.setTimeout(() => {
          if (!alive || timer !== unlock || revision !== gestureRevision) return;
          timer = undefined;
          locked = false;
        }, 0);
        timer = unlock;
      }
      function cancel(event: TouchEvent) {
        if (!changedActiveTouch(event)) return;
        resetGesture();
        publish();
      }
      function outside(event: TouchEvent) {
        if (
          !latest.current.disabled &&
          side &&
          !event.composedPath().includes(host)
        )
          void close("outside", event);
      }
      function click(position: SwipeCellPosition, event: Event) {
        if (locked) return;
        const token = version;
        latest.current.onClick?.(position);
        if (alive && token === version && side) void close(position, event);
      }
      const config = () => {
        invalidate();
        resetGesture();
        publish();
        if (latest.current.disabled) void close();
      };
      const measure = () => {
        if (alive && !gesture) {
          snap();
          publish();
        }
      };
      const observer = view.ResizeObserver && new view.ResizeObserver(measure);
      function sync() {
        observer?.disconnect();
        if (leftEl.current) observer?.observe(leftEl.current);
        if (rightEl.current) observer?.observe(rightEl.current);
        measure();
      }
      api.current = {
        open,
        close: () => close(),
        click,
        configure: config,
        sync,
      };
      host.addEventListener("touchstart", start, { passive: true });
      host.addEventListener("touchmove", move, { passive: false });
      host.addEventListener("touchend", end);
      host.addEventListener("touchcancel", cancel);
      doc.addEventListener("touchstart", outside, { passive: true });
      return () => {
        alive = false;
        invalidate();
        view.clearTimeout(timer);
        observer?.disconnect();
        api.current = null;
        host.removeEventListener("touchstart", start);
        host.removeEventListener("touchmove", move);
        host.removeEventListener("touchend", end);
        host.removeEventListener("touchcancel", cancel);
        doc.removeEventListener("touchstart", outside);
      };
    }, []);
    useLayoutEffect(() => {
      api.current?.configure();
    }, [disabled, loading, name, beforeClose]);
    useLayoutEffect(() => {
      api.current?.sync();
    }, [left, right, leftWidth, rightWidth]);
    const busy = loading || display.pending;
    const actions = (which: SwipeCellSide, node: ReactNode) => {
      if (node == null) return null;
      const visible =
        display.side === which &&
        (which === "left" ? display.offset > 0 : display.offset < 0);
      return (
        <div
          className={"mp-swipe-cell__" + which}
          ref={which === "left" ? leftEl : rightEl}
          {...(!visible && inertAttribute)}
          aria-hidden={!visible || undefined}
          onClick={(event) => {
            if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
            event.stopPropagation();
            api.current?.click(which, event.nativeEvent);
          }}
        >
          {node}
        </div>
      );
    };
    return (
      <div
        {...attrs}
        tabIndex={attrs.tabIndex ?? -1}
        ref={root}
        aria-busy={busy || attrs["aria-busy"]}
        className={["mp-swipe-cell", "mp--box", className]
          .filter(Boolean)
          .join(" ")}
        onClick={(event) => {
          if (event.nativeEvent.composedPath().includes(event.currentTarget))
            api.current?.click("cell", event.nativeEvent);
        }}
      >
        {busy && (
          <span className="mp-pending-feedback" aria-busy="true">
            <Loading size="sm" />
          </span>
        )}
        <div
          className="mp-swipe-cell__wrapper"
          style={{
            transform: `translate3d(${display.offset}px, 0, 0)`,
            transitionDuration: display.dragging ? "0s" : undefined,
          }}
        >
          {actions("left", left)}
          <div className="mp-swipe-cell__content">{children}</div>
          {actions("right", right)}
        </div>
      </div>
    );
  },
);

export const SwipeCell = withPropsDefaults<SwipeCellProps, SwipeCellInstance>(SwipeControl, swipeCellProps);
