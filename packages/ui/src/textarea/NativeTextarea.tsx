"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useRef, useState, type CSSProperties, type RefCallback, type TextareaHTMLAttributes } from "react";
import { getSizeStyles, getTextareaAutoSizeStyle, resolveTextareaAutoSize, resolveTextareaRows, type TextareaAutoSizeOptions } from "./sizing";

interface NativeTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "rows" | "value" | "children"> {
  value: string;
  rows?: string | number;
  autoSize?: boolean | TextareaAutoSizeOptions;
  resize?: boolean;
  inputRef?: RefCallback<HTMLTextAreaElement>;
}

export function NativeTextarea({ inputRef, value, autoSize, rows, resize = false, style, className, ...attrs }: NativeTextareaProps) {
  const textarea = useRef<HTMLTextAreaElement>(null);
  const mirror = useRef<HTMLDivElement>(null);
  const attach = useCallback((node: HTMLTextAreaElement | null) => {
    textarea.current = node;
    const detach = inputRef?.(node);
    if (typeof detach === "function") return () => {
      textarea.current = null;
      detach();
    };
  }, [inputRef]);
  const options = resolveTextareaAutoSize(autoSize);
  const enabled = Boolean(options);
  const minRows = typeof options === "object" ? options.minRows : undefined;
  const maxRows = typeof options === "object" ? options.maxRows : undefined;

  const [size, setSize] = useState<CSSProperties>();
  const refresh = useCallback(() => {
    const field = textarea.current;
    const measure = mirror.current;
    const view = field?.ownerDocument.defaultView;
    if (!enabled || !field || !measure || !view) return;
    const styles = getSizeStyles(view.getComputedStyle(field));
    for (const [property, setting] of Object.entries(styles)) measure.style.setProperty(property, setting);
    const next = getTextareaAutoSizeStyle(styles, measure.offsetHeight, { minRows, maxRows });
    setSize(previous => previous?.height === next.height && previous?.minHeight === next.minHeight &&
      previous?.overflow === next.overflow ? previous : next);
  }, [enabled, minRows, maxRows]);

  useLayoutEffect(refresh, [refresh, value, rows, className, style]);
  useLayoutEffect(() => {
    const field = textarea.current;
    const view = field?.ownerDocument.defaultView;
    if (!enabled || !field || !view) return;
    let active = true;
    const onResize = () => { if (active) refresh(); };
    const observer = view.ResizeObserver && new view.ResizeObserver(onResize);
    observer?.observe(field);
    view.addEventListener("resize", onResize);
    return () => {
      active = false;
      observer?.disconnect();
      view.removeEventListener("resize", onResize);
    };
  }, [enabled, refresh]);

  return <>
    {enabled && <div aria-hidden="true" className="mp-textarea__mirror" ref={mirror}>{value + "\n"}</div>}
    <textarea {...attrs} className={["mp-textarea__inner", className].filter(Boolean).join(" ")}
      rows={resolveTextareaRows(rows)} value={value}
      style={{ ...style, ...(enabled ? size : undefined), resize: enabled || !resize ? "none" : "vertical" }}
      ref={attach} />
  </>;
}
