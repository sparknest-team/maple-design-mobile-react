"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useContext,
  useImperativeHandle,
  useRef,
  type HTMLAttributes,
} from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { FormFieldContext } from "../form/context";
import { semanticStatuses, type SemanticStatus } from "../utils/constants";

export interface SignatureProps extends HTMLAttributes<HTMLDivElement> {
  lineWidth?: number | string;
  strokeStyle?: string;
  dataUrlType?: "png" | "jpg";
  status?: SemanticStatus;
  onStart?: () => void;
  onSigning?: () => void;
  onEnd?: () => void;
}
export interface SignatureInstance {
  reset(): void;
  confirm(): string | undefined;
}
export const signatureProps = {
  lineWidth: { type: [Number, String], default: 2 },
  strokeStyle: { type: String, default: "currentColor" },
  dataUrlType: { type: String, default: "png" },
  status: { type: String, validator: (value: SemanticStatus) => semanticStatuses.includes(value) },
} as const;
function exportImage(canvas: HTMLCanvasElement, format: "png" | "jpg") {
  if (!canvas.width || !canvas.height) return "";
  const context = canvas.getContext("2d");
  if (!context) return "";
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  let ink = false;
  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] !== 0) {
      ink = true;
      break;
    }
  }
  if (!ink) return "";
  if (format !== "jpg") return canvas.toDataURL("image/png");
  const image = canvas.ownerDocument.createElement("canvas");
  image.width = canvas.width;
  image.height = canvas.height;
  const output = image.getContext("2d");
  if (!output) return "";
  output.fillStyle = "#fff";
  output.fillRect(0, 0, image.width, image.height);
  output.drawImage(canvas, 0, 0);
  return image.toDataURL("image/jpeg");
}
interface Stroke {
  id: number;
  started: number;
  x: number;
  y: number;
  moved: boolean;
}
const Base = forwardRef<SignatureInstance, SignatureProps>(function Signature(
  {
    lineWidth = 2,
    strokeStyle = "currentColor",
    dataUrlType = "png",
    status,
    onStart,
    onSigning,
    onEnd,
    className,
    ...attrs
  },
  ref,
) {
  const form = useContext(FormFieldContext);
  const resolvedStatus = status ?? form.status;
  const root = useRef<HTMLDivElement>(null),
    pad = useRef<HTMLCanvasElement>(null);
  const bitmap = useRef({ width: 0, height: 0, ratio: 1 });
  const reset = useRef<(() => void) | null>(null);
  const resetOnResume = useRef(false);
  const options = useRef({
    lineWidth,
    strokeStyle,
    dataUrlType,
    onStart,
    onSigning,
    onEnd,
  });
  useLayoutEffect(() => {
    options.current = {
      lineWidth,
      strokeStyle,
      dataUrlType,
      onStart,
      onSigning,
      onEnd,
    };
  });
  useImperativeHandle(
    ref,
    () => ({
      reset() {
        if (reset.current) reset.current();
        else resetOnResume.current = true;
      },
      confirm() {
        return pad.current
          ? exportImage(pad.current, options.current.dataUrlType)
          : undefined;
      },
    }),
    [],
  );
  useLayoutEffect(() => {
    const canvas = pad.current,
      host = root.current,
      win = host?.ownerDocument.defaultView;
    if (!canvas || !host || !win) return;
    const doc = host.ownerDocument;
    let context = canvas.getContext("2d");
    let live = true;
    let stroke: Stroke | undefined;
    function finish(clear?: () => void) {
      const started = !!stroke;
      stroke = undefined;
      try {
        clear?.();
      } finally {
        if (started) options.current.onEnd?.();
      }
    }
    function resize() {
      if (!live) return;
      finish();
      if (!live) return;
      const nextWidth = host!.offsetWidth,
        nextHeight = host!.offsetHeight;
      if (nextWidth <= 0 || nextHeight <= 0) return;
      context ??= canvas!.getContext("2d");
      if (!context) return;
      const dpr = win!.devicePixelRatio,
        nextRatio = Number.isFinite(dpr) && dpr > 0 ? dpr : 1;
      const w = Math.max(1, Math.round(nextWidth * nextRatio)),
        h = Math.max(1, Math.round(nextHeight * nextRatio));
      const { width, height, ratio } = bitmap.current;
      if (
        width === nextWidth &&
        height === nextHeight &&
        ratio === nextRatio &&
        canvas!.width === w &&
        canvas!.height === h
      )
        return;
      let snapshot: HTMLCanvasElement | undefined;
      if (width && height) {
        snapshot = doc.createElement("canvas");
        snapshot.width = canvas!.width;
        snapshot.height = canvas!.height;
        const copy = snapshot.getContext("2d");
        if (!copy) return;
        copy.drawImage(canvas!, 0, 0);
      }
      canvas!.width = w;
      canvas!.height = h;
      bitmap.current = { width: nextWidth, height: nextHeight, ratio: nextRatio };
      context.setTransform(w / nextWidth, 0, 0, h / nextHeight, 0, 0);
      if (snapshot)
        context.drawImage(
          snapshot,
          0,
          0,
          snapshot.width,
          snapshot.height,
          0,
          0,
          nextWidth,
          nextHeight,
        );
    }
    function point(t: Touch) {
      const rect = canvas!.getBoundingClientRect();
      const { width, height } = bitmap.current;
      return {
        x:
          (t.clientX - rect.left) *
          (width && rect.width ? width / rect.width : 1),
        y:
          (t.clientY - rect.top) *
          (height && rect.height ? height / rect.height : 1),
      };
    }
    function start(e: TouchEvent) {
      if (!live || !context || stroke || e.touches.length !== 1) return;
      const t = e.touches[0]!;
      if (e.cancelable) e.preventDefault();
      const { x, y } = point(t);
      stroke = { id: t.identifier, started: e.timeStamp, x, y, moved: false };
      const pen = Number(options.current.lineWidth);
      context.beginPath();
      context.lineWidth = Number.isFinite(pen) && pen > 0 ? pen : 2;
      context.lineJoin = "round";
      context.lineCap = "round";
      context.strokeStyle =
        options.current.strokeStyle === "currentColor"
          ? win!.getComputedStyle(host!).color
          : options.current.strokeStyle;
      context.moveTo(x, y);
      options.current.onStart?.();
    }
    function move(e: TouchEvent) {
      const s = stroke;
      if (!live || !context || !s || e.timeStamp < s.started) return;
      const list = e.changedTouches?.length ? e.changedTouches : e.touches;
      const t = Array.from(list).find((p) => p.identifier === s.id);
      if (!t) return;
      if (e.cancelable) e.preventDefault();
      const { x, y } = point(t);
      if (x !== s.x || y !== s.y) {
        context.beginPath();
        context.moveTo(s.x, s.y);
        context.lineTo(x, y);
        context.stroke();
        s.x = x;
        s.y = y;
        s.moved = true;
      }
      options.current.onSigning?.();
    }
    function end(e: TouchEvent) {
      const s = stroke;
      if (!live || !s || e.timeStamp < s.started) return;
      const changed = Array.from(e.changedTouches ?? []);
      if (changed.length ? !changed.some(t => t.identifier === s.id) : e.touches.length > 0) return;
      if (e.cancelable) e.preventDefault();
      if (e.type === "touchend" && !s.moved && context) {
        context.beginPath();
        context.fillStyle = context.strokeStyle;
        context.arc(s.x, s.y, context.lineWidth / 2, 0, Math.PI * 2);
        context.fill();
      }
      finish();
    }
    function blur() {
      finish();
    }
    function visibility() {
      if (doc.visibilityState === "hidden") finish();
    }
    reset.current = () =>
      finish(() => {
        const { width, height } = bitmap.current;
        context?.clearRect(0, 0, width, height);
        context?.closePath();
      });
    if (resetOnResume.current) {
      resetOnResume.current = false;
      reset.current();
    }
    resize();
    const observer = win.ResizeObserver && new win.ResizeObserver(resize);
    observer?.observe(host);
    canvas.addEventListener("touchstart", start, { passive: false });
    canvas.addEventListener("touchmove", move, { passive: false });
    canvas.addEventListener("touchend", end, { passive: false });
    canvas.addEventListener("touchcancel", end, { passive: false });
    win.addEventListener("blur", blur);
    win.addEventListener("resize", resize);
    doc.addEventListener("visibilitychange", visibility);
    return () => {
      live = false;
      observer?.disconnect();
      reset.current = null;
      canvas.removeEventListener("touchstart", start);
      canvas.removeEventListener("touchmove", move);
      canvas.removeEventListener("touchend", end);
      canvas.removeEventListener("touchcancel", end);
      win.removeEventListener("blur", blur);
      win.removeEventListener("resize", resize);
      doc.removeEventListener("visibilitychange", visibility);
      finish();
    };
  }, []);
  return (
    <div
      {...attrs}
      ref={root}
      aria-invalid={resolvedStatus === "danger" ? true : attrs["aria-invalid"]}
      className={[
        "mp-signature",
        resolvedStatus && "mp-signature--status-" + resolvedStatus,
        form.disabled && "mp-signature--disabled",
        className,
      ].filter(Boolean).join(" ")}
    >
      <canvas ref={pad} width={0} height={0} />
    </div>
  );
});
export const Signature = withPropsDefaults<SignatureProps, SignatureInstance>(
  Base,
  signatureProps,
);
