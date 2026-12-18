"use client";
import { useI18n } from "../locale-provider/LocaleProvider";
import { forwardRef, useCallback, useRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { controlShapes, type ComponentSize, type ControlShape, type SemanticStatus } from "../utils/constants";
import { surfaceVariants, type SurfaceVariant } from "../utils/surface-variants";

import { useLayoutEffect } from "../_utils/use-layout-effect";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { closeGlyph } from "../_components/CloseGlyph";
import { useOverlayPhase } from "../overlay/phase";

export const TAG_COLORS = ["red", "orangered", "orange", "gold", "lime", "green", "cyan", "blue", "brand", "purple", "pinkpurple", "magenta", "gray"] as const;
export type TagColor = typeof TAG_COLORS[number];
export const tagVariants = surfaceVariants;
export type TagVariant = SurfaceVariant;
export const tagShapes = controlShapes;
export type TagShape = ControlShape;
export const tagProps = {
  color: String, size: { type: String, default: "md" }, status: { type: String, default: "default" },
  variant: { type: String, default: "tonal", validator: (value: unknown) => tagVariants.includes(value as TagVariant) },
  shape: { type: String, default: "default", validator: (value: unknown) => tagShapes.includes(value as TagShape) },
  show: { type: Boolean, default: undefined }, defaultShow: { type: Boolean, default: true },
  value: { type: Boolean, default: undefined }, defaultValue: { type: Boolean, default: true },
  loading: { type: Boolean, default: false }, closable: { type: Boolean, default: false },
  checkable: { type: Boolean, default: false }, nowrap: { type: Boolean, default: false },
  closeButtonAriaLabel: String, textColor: String,
} as const;
export type TagInstance = HTMLSpanElement;
export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, "defaultValue" | "onChange"> {
  size?: ComponentSize;
  status?: SemanticStatus;
  variant?: TagVariant;
  shape?: TagShape;
  show?: boolean;
  defaultShow?: boolean;
  checkable?: boolean;
  value?: boolean;
  defaultValue?: boolean;
  loading?: boolean;
  closable?: boolean;
  closeButtonAriaLabel?: string;
  nowrap?: boolean;
  textColor?: string;
  icon?: ReactNode;
  closeIcon?: ReactNode;
  onShowChange?: (visible: boolean) => void;
  onValueChange?: (checked: boolean) => void;
  onChange?: (checked: boolean) => void;
  onCheck?: (checked: boolean, event: MouseEvent<HTMLSpanElement>) => void;
  onClose?: (event: MouseEvent<HTMLSpanElement>) => void;
}

export type TagSlots = Pick<TagProps, "children" | "icon" | "closeIcon">;
export type TagEmits = Pick<TagProps, "onShowChange" | "onValueChange" | "onChange" | "onCheck" | "onClose">;

const interactive = 'a[href],button,input,select,textarea,[contenteditable]:not([contenteditable="false"]),[role="button"],[role="link"],[role="checkbox"],[role="switch"]';

const TagControl = forwardRef<TagInstance, TagProps>(function Tag({
  size = "md", status = "default", variant = "tonal", shape = "default", show, defaultShow = true,
  checkable = false, value, defaultValue = true, closable, loading, closeButtonAriaLabel,
  icon, closeIcon, nowrap, color, textColor, onShowChange, onClose, onValueChange, onChange, onCheck,
  children, className, style, onClick, onKeyDown, ...attrs
}, ref) {
  const { t } = useI18n();
  const [localShow, setLocalShow] = useState(defaultShow);
  const [localChecked, setLocalChecked] = useState(defaultValue);
  const latestChecked = useRef(localChecked);
  useLayoutEffect(() => { latestChecked.current = localChecked; }, [localChecked]);
  const close = useRef<HTMLSpanElement | null>(null);
  const attachClose = useCallback((node: HTMLSpanElement | null) => {
    const previous = close.current;
    const root = previous?.parentElement;
    if (!node && previous && root && previous.contains(previous.ownerDocument.activeElement)) {
      queueMicrotask(() => {
        if (root.isConnected && root.getAttribute("aria-busy") === "true" && root.ownerDocument.activeElement === root.ownerDocument.body) root.focus();
      });
    }
    close.current = node;
  }, []);
  const [node, setNode] = useState<HTMLSpanElement | null>(null);
  const attachRoot = useCallback((element: HTMLSpanElement | null) => {
    setNode(element);
    if (typeof ref === "function") {
      const cleanup: unknown = ref(element);
      if (typeof cleanup === "function") return () => { setNode(null); cleanup(); };
    } else if (ref) ref.current = element;
  }, [ref]);
  const visible = show ?? localShow;
  const { phase } = useOverlayPhase(visible, node, {}, "mp-tag-fade", "opacity", false);
  if (phase === "closed") return null;
  const checked = !checkable || (value ?? localChecked);
  const custom = !!color && !TAG_COLORS.includes(color as TagColor);
  const builtInColor = !!color && !custom;
  const palette = color ? custom ? "custom-color" : color : "status-" + status;
  const rootClass = ["mp-tag", "mp-tag--size-" + size, "mp-tag--variant-" + variant, builtInColor && "mp-tag--color-" + color, "mp-tag--" + palette,
    loading && "mp-tag--loading", checkable && "mp-tag--checkable", checked && "mp-tag--checked",
    nowrap && "mp-tag--nowrap", shape !== "default" && "mp-tag--shape-" + shape, className].filter(Boolean).join(" ");
  const colors = custom
    ? variant === "outline"
      ? { borderColor: color, color: textColor || color, background: "transparent" }
      : variant === "text"
        ? { borderColor: "transparent", color: textColor || color, background: "transparent" }
        : variant === "tonal" || variant === "standard"
          ? {
              borderColor: variant === "standard" ? `color-mix(in srgb, ${color} 40%, transparent)` : "transparent",
              color: textColor || color,
              background: `color-mix(in srgb, ${color} 16%, transparent)`,
            }
          : { borderColor: color, color: textColor, background: color }
    : textColor
      ? { color: textColor }
      : {};
  return <span {...attrs} ref={attachRoot} className={rootClass} style={{ ...colors, ...style }}
    role={checkable ? "checkbox" : attrs.role} aria-checked={checkable ? checked : attrs["aria-checked"]}
    aria-busy={loading || attrs["aria-busy"]} aria-disabled={(checkable && loading) || attrs["aria-disabled"]}
    tabIndex={checkable ? 0 : loading ? -1 : attrs.tabIndex}
    onClick={event => {
      onClick?.(event);
      if (!visible || event.defaultPrevented || !checkable || loading || !event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      const target = (event.target as Element).closest?.(interactive);
      if (target && target !== event.currentTarget && event.currentTarget.contains(target)) return;
      const next = !(value ?? latestChecked.current);
      latestChecked.current = next;
      setLocalChecked(next);
      onValueChange?.(next);
      onChange?.(next);
      onCheck?.(next, event);
    }}
    onKeyDown={event => {
      onKeyDown?.(event);
      if (!event.defaultPrevented && checkable && !loading && event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        event.currentTarget.click();
      }
    }}>
    {icon != null && <span className="mp-tag__icon">{icon}</span>}
    {nowrap ? <span className="mp-tag__text">{children}</span> : children}
    {closable && !loading && <span ref={attachClose} role="button" tabIndex={0}
      aria-label={closeButtonAriaLabel ?? t("common.close", "Close")} className="mp-tag__close-btn"
      onKeyDown={event => {
        if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault(); event.stopPropagation(); event.currentTarget.click();
        }
      }}
      onClick={event => {
        if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
        event.stopPropagation();
        if (!visible || loading) return;
        setLocalShow(false);
        onShowChange?.(false);
        onClose?.(event);
      }}>{closeIcon ?? closeGlyph}</span>}
    {loading && <span className="mp-tag__loading-icon" aria-hidden="true"><svg className="mp-svg-icon" viewBox="0 0 48 48" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true" role="img"><path d="M42 24c0 9.941-8.059 18-18 18S6 33.941 6 24 14.059 6 24 6" /></svg></span>}
  </span>;
});
export const Tag = withPropsDefaults<TagProps, TagInstance>(TagControl, tagProps);
