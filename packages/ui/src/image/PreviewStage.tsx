"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

export interface PreviewTransform {
  scale: number;
  rotate: number;
  translateX: number;
  translateY: number;
  moving: boolean;
}
export interface StageControls {
  zoomTo(value: number): void;
  zoomIn(): void;
  zoomOut(): void;
  rotateLeft(): void;
  rotateRight(): void;
  reset(): void;
  cancelGesture(): void;
}
interface Props {
  src?: string;
  open: boolean;
  rtl?: boolean;
  desktop: boolean;
  keyboard?: boolean;
  wheelZoom?: boolean;
  draggable?: boolean;
  keepDragOffset?: boolean;
  overlayClosable?: boolean;
  defaultScale?: number;
  minScale?: number;
  maxScale?: number;
  scaleStep?: number;
  onPrev?(): void;
  onNext?(): void;
  onClose?(): void;
  onLongPress?(): void;
  isTopLayer(event: Event): boolean;
  children(state: PreviewTransform): ReactNode;
}
const interactive =
  "button,a,input,select,textarea,[role='button'],[data-image-preview-interactive],[data-image-preview-toolbar]";
const editable =
  '[contenteditable]:not([contenteditable="false"]),[role="textbox"],[role="slider"],[role="spinbutton"],[role="combobox"],[role="menuitem"]';
function within(target: EventTarget | null, selector: string) {
  return !!(target as Element | null)?.closest?.(selector);
}
function positive(value: number | undefined, fallback: number) {
  return value !== undefined && Number.isFinite(value) && value > 0
    ? value
    : fallback;
}
interface Drag {
  id: number;
  element: HTMLElement;
  x: number;
  y: number;
  originX: number;
  originY: number;
  image: boolean;
  moved: boolean;
}
export const PreviewStage = forwardRef<StageControls, Props>(
  function PreviewStage(props, ref) {
    const min = positive(props.minScale, 0.5);
    const max = Math.max(min, positive(props.maxScale, 8));
    const clamp = (value: number) => Math.min(max, Math.max(min, value));
    const initial = () => ({
      scale: clamp(positive(props.defaultScale, 1)),
      rotate: 0,
      translateX: 0,
      translateY: 0,
      moving: false,
    });
    const step = positive(props.scaleStep, 0.5);
    const [state, setState] = useState<PreviewTransform>(initial);
    const current = useRef(state);
    const drag = useRef<Drag | null>(null);
    const gestureRevision = useRef(0);
    const tap = useRef<{ at: number; x: number; y: number } | null>(null);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const suppressClick = useRef(false);
    const [stage, setStage] = useState<HTMLDivElement | null>(null);
    function update(patch: Partial<PreviewTransform>) {
      current.current = { ...current.current, ...patch };
      setState(current.current);
    }
    function zoomTo(value: number) {
      if (!Number.isFinite(value)) return;
      const scale = clamp(value);
      update(
        scale <= 1 && !props.keepDragOffset
          ? { scale, translateX: 0, translateY: 0 }
          : { scale },
      );
    }
    const zoomIn = () => zoomTo(current.current.scale + step);
    const zoomOut = () => zoomTo(current.current.scale - step);
    const reset = () => update(initial());
    const toggleZoom = () => (current.current.scale > 1 ? zoomTo(1) : zoomIn());
    useImperativeHandle(ref, () => ({
      zoomTo,
      zoomIn,
      zoomOut,
      reset,
      cancelGesture,
      rotateLeft: () => update({ rotate: current.current.rotate - 90 }),
      rotateRight: () => update({ rotate: current.current.rotate + 90 }),
    }));
    function release() {
      const revision = ++gestureRevision.current;
      clearTimeout(timer.current);
      timer.current = undefined;
      const d = drag.current;
      drag.current = null;
      if (d?.element.hasPointerCapture?.(d.id))
        d.element.releasePointerCapture?.(d.id);
      return revision;
    }
    function cancelGesture() {
      tap.current = null;
      suppressClick.current = false;
      const revision = release();
      if (revision === gestureRevision.current && current.current.moving) {
        update({ moving: false });
      }
    }
    const latest = useRef({ props, zoomIn, zoomOut, reset, zoomTo });
    useLayoutEffect(() => {
      latest.current = { props, zoomIn, zoomOut, reset, zoomTo };
    });
    useLayoutEffect(() => {
      latest.current.reset();
    }, [props.src, props.open]);
    useLayoutEffect(() => {
      if (current.current.scale < min || current.current.scale > max)
        latest.current.zoomTo(current.current.scale);
    }, [min, max]);
    useLayoutEffect(() => {
      update({
        moving: false,
        ...(current.current.scale <= 1 ? { translateX: 0, translateY: 0 } : {}),
      });
      return () => {
        release();
        tap.current = null;
        suppressClick.current = false;
      };
    }, [props.src, props.open, props.draggable, props.rtl, stage]);
    useLayoutEffect(() => {
      if (!stage || !props.open) return;
      const doc = stage.ownerDocument;
      const keydown = (event: KeyboardEvent) => {
        const { props: p, zoomIn, zoomOut, reset } = latest.current;
        if (
          !(p.keyboard ?? p.desktop) ||
          event.defaultPrevented ||
          event.isComposing ||
          event.keyCode === 229 ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          !p.isTopLayer(event) ||
          within(event.target, interactive + "," + editable)
        )
          return;
        if (event.key === (p.rtl ? "ArrowRight" : "ArrowLeft")) p.onPrev?.();
        else if (event.key === (p.rtl ? "ArrowLeft" : "ArrowRight"))
          p.onNext?.();
        else if (["ArrowUp", "ArrowDown", " "].includes(event.key)) {
          event.preventDefault();
          if (event.key === "ArrowUp") zoomIn();
          else if (event.key === "ArrowDown") zoomOut();
          else reset();
        }
      };
      const wheel = (event: WheelEvent) => {
        const { props: p, zoomIn, zoomOut } = latest.current;
        if (!(p.wheelZoom ?? p.desktop)) return;
        event.preventDefault();
        if (event.deltaY < 0) zoomIn();
        else zoomOut();
      };
      doc.addEventListener("keydown", keydown);
      stage.addEventListener("wheel", wheel, { passive: false });
      return () => {
        doc.removeEventListener("keydown", keydown);
        stage.removeEventListener("wheel", wheel);
      };
    }, [stage, props.open]);
    function down(e: ReactPointerEvent<HTMLDivElement>) {
      if (!props.open) return;
      suppressClick.current = false;
      if (within(e.target, interactive)) {
        cancelGesture();
        return;
      }
      if (props.draggable === false || e.button !== 0) return;
      if (drag.current) {
        tap.current = null;
        if (release() !== gestureRevision.current) return;
      }
      const revision = ++gestureRevision.current;
      const d: Drag = {
        id: e.pointerId,
        element: e.currentTarget,
        x: e.clientX,
        y: e.clientY,
        originX: current.current.translateX,
        originY: current.current.translateY,
        image: within(e.target, "[data-image-preview-image]"),
        moved: false,
      };
      drag.current = d;
      update({ moving: true });
      if (revision !== gestureRevision.current) return;
      d.element.setPointerCapture?.(d.id);
      if (revision !== gestureRevision.current || e.pointerType !== "touch") return;
      const pending = setTimeout(() => {
        if (timer.current !== pending || drag.current !== d || d.moved) return;
        timer.current = undefined;
        latest.current.props.onLongPress?.();
      }, 500);
      timer.current = pending;
    }
    function move(e: ReactPointerEvent) {
      const d = drag.current;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x,
        dy = e.clientY - d.y;
      if (Math.abs(dx) + Math.abs(dy) > 8) {
        d.moved = true;
        clearTimeout(timer.current);
      }
      update(
        current.current.scale > 1
          ? { translateX: d.originX + dx, translateY: d.originY + dy }
          : { translateX: dx },
      );
    }
    function end(e: ReactPointerEvent, cancel: boolean) {
      const d = drag.current;
      if (!d || d.id !== e.pointerId) return;
      if (release() !== gestureRevision.current) return;
      suppressClick.current = d.moved || d.image;
      if (cancel) {
        tap.current = null;
        update({ moving: false, translateX: d.originX, translateY: d.originY });
        return;
      }
      const dx = e.clientX - d.x;
      update({
        moving: false,
        ...(current.current.scale <= 1 ? { translateX: 0, translateY: 0 } : {}),
      });
      if (current.current.scale <= 1 && Math.abs(dx) > 48) {
        tap.current = null;
        if (dx > 0 !== !!props.rtl) props.onPrev?.();
        else props.onNext?.();
      } else if (!d.moved && d.image && e.pointerType === "touch") {
        const previous = tap.current;
        const at = Date.now();
        if (
          previous &&
          at - previous.at < 320 &&
          Math.hypot(e.clientX - previous.x, e.clientY - previous.y) <= 24
        ) {
          tap.current = null;
          toggleZoom();
        } else tap.current = { at, x: e.clientX, y: e.clientY };
      }
    }
    return (
      <div
        ref={setStage}
        className="mp-image-preview__stage"
        tabIndex={-1}
        data-image-preview-stage=""
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={(e) => end(e, false)}
        onPointerCancel={(e) => end(e, true)}
        onLostPointerCapture={(e) => end(e, true)}
        onDoubleClick={(e) => {
          if (!props.open) return;
          if (within(e.target, interactive) || !within(e.target, "[data-image-preview-image]")) {
            tap.current = null;
            return;
          }
          toggleZoom();
        }}
        onClick={(e) => {
          const ignore = suppressClick.current;
          suppressClick.current = false;
          if (
            props.open &&
            props.overlayClosable !== false &&
            !ignore &&
            !within(e.target, interactive + ",[data-image-preview-image]")
          )
            props.onClose?.();
        }}
      >
        {props.children(state)}
      </div>
    );
  },
);
