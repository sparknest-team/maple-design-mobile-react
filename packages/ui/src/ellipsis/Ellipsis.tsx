"use client";
import { isDevelopment } from "../_utils/development";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { Tooltip, type TooltipProps } from "../tooltip";

export type EllipsisExpandTrigger = "click";
export type EllipsisInstance = HTMLDivElement;
export interface EllipsisProps extends HTMLAttributes<HTMLDivElement> {
  expand?: boolean;
  defaultExpand?: boolean;
  expandTrigger?: EllipsisExpandTrigger;
  lineClamp?: number | string;
  tooltip?: boolean | Omit<TooltipProps, "children">;
  tooltipContent?: ReactNode;
  onExpandChange?: (expanded: boolean) => void;
}
function validClamp(value: unknown) {
  return (typeof value === "number" || typeof value === "string" && value.trim() !== "") &&
    Number.isFinite(Number(value)) && Number(value) >= 1;
}
export const ellipsisProps = {
  expand: {type: Boolean, default: undefined}, defaultExpand: {type: Boolean, default: false},
  expandTrigger: {type: String, validator: (value: string) => value === "click"},
  lineClamp: {type: [Number, String], validator: validClamp},
  tooltip: {type: [Object, Boolean], default: true},
} as const;
const base = "mp-ellipsis";
const EllipsisControl = forwardRef<EllipsisInstance, EllipsisProps>(function Ellipsis({
  expand, defaultExpand = false, expandTrigger, lineClamp, tooltip = true, tooltipContent,
  onExpandChange, className, style, children, onClick, onKeyDown, ...attrs
}, ref) {
  const [internal, setInternal] = useState(defaultExpand);
  const latestInternal = useRef(internal);
  const expanded = expand ?? internal;
  const interactive = expandTrigger === "click";
  const clamp = validClamp(lineClamp) ? Math.floor(Number(lineClamp)) : undefined;
  useEffect(() => {
    if (!isDevelopment) return;
    if (lineClamp !== undefined && !validClamp(lineClamp)) console.warn("[Ellipsis] lineClamp must be a finite number of at least 1.");
    if (expandTrigger !== undefined && expandTrigger !== "click") console.warn("[Ellipsis] expandTrigger must be click.");
  }, [lineClamp, expandTrigger]);
  function toggle() {
    if (!interactive) return;
    const next = !(expand ?? latestInternal.current);
    if (expand === undefined) {
      latestInternal.current = next;
      setInternal(next);
    }
    onExpandChange?.(next);
  }
  const options = typeof tooltip === "object" ? tooltip : tooltip ? {} : {disabled: true, open: false};
  const content = tooltipContent !== undefined ? tooltipContent : options.content !== undefined ? options.content : children;
  return <Tooltip {...options} content={content}>
    <div {...attrs} ref={ref} className={[base, base+(clamp ? "--clamp" : "--line"), interactive && base+"--cursor",
      expanded && base+"--expand", className].filter(Boolean).join(" ")}
      style={{...style, WebkitLineClamp: expanded ? undefined : clamp}}
      role={interactive ? "button" : attrs.role} tabIndex={attrs.tabIndex ?? (interactive || tooltip !== false ? 0 : undefined)}
      aria-expanded={interactive ? expanded : attrs["aria-expanded"]}
      onClick={event => {
        if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
        onClick?.(event);
        if (!event.defaultPrevented) toggle();
      }}
      onKeyDown={event => {
        if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
        onKeyDown?.(event);
        if (!interactive || event.defaultPrevented || event.target !== event.currentTarget || !["Enter"," "].includes(event.key)) return;
        event.preventDefault();
        toggle();
      }}><span>{children}</span></div>
  </Tooltip>;
});

export const Ellipsis = withPropsDefaults<EllipsisProps, EllipsisInstance>(
  EllipsisControl, ellipsisProps,
);
