"use client";
import { isDevelopment } from "../_utils/development";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { componentSizes, semanticStatuses, type ComponentSize, type SemanticStatus } from "../utils/constants";

export const linkUnderlines = ["always", "hover", "none"] as const;

export const linkProps = {
  href: String,
  target: String,
  rel: String,
  hoverable: { type: Boolean, default: false },
  icon: Boolean,
  loading: Boolean,
  disabled: Boolean,
  size: {type: String, default:"md", validator: (value: unknown) => componentSizes.includes(value as ComponentSize)},
  status: {type: String, default:"default", validator: (value: unknown) => semanticStatuses.includes(value as SemanticStatus)},
  underline: {type: String, default:"none", validator: (value: unknown) => linkUnderlines.includes(value as LinkUnderline)},
} as const;

export type LinkUnderline = (typeof linkUnderlines)[number];
export type LinkSize = ComponentSize;
export type LinkInstance = HTMLAnchorElement;
export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  size?: LinkSize;
  status?: SemanticStatus;
  underline?: LinkUnderline;
  hoverable?: boolean;
  icon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
}

const LinkControl = forwardRef<LinkInstance, LinkProps>(function Link({
  href, target, rel, role, tabIndex, size = "md", status = "default", underline = "none",
  hoverable = false, icon, loading = false, disabled = false, className, onClick, children, ...attrs
}, ref) {
  if (isDevelopment) {
    for (const [name, value] of [["size",size], ["status",status], ["underline",underline]] as const) {
      if (!linkProps[name].validator(value)) console.warn(`[Link] Invalid ${name}: ${String(value)}`);
    }
  }
  const blocked = disabled || loading;
  const showIcon = loading || (icon != null && icon !== false && icon !== "");
  const classes = ["mp-link", "mp-link--size-" + size, "mp-link--status-" + status,
    "mp-link--underline-" + underline, disabled && "mp-link--disabled", loading && "mp-link--loading",
    !hoverable && "mp-link--hoverless", className];
  return <a {...attrs} ref={ref} className={classes.filter(Boolean).join(" ")}
    href={blocked ? undefined : href} target={blocked ? undefined : target} rel={blocked ? undefined : rel}
    role={blocked && href != null ? "link" : role} tabIndex={blocked ? -1 : tabIndex}
    aria-disabled={blocked || attrs["aria-disabled"]} aria-busy={loading || attrs["aria-busy"]}
    onClick={event => {
      if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      if (blocked) event.preventDefault();
      else onClick?.(event);
    }}>
    {showIcon && <span className="mp-link__icon" aria-hidden="true">
      {loading ? <svg className="mp-link__spinner" width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor">
        <path d="M8 1.5a6.5 6.5 0 1 1-6.5 6.5" strokeWidth="2" strokeLinecap="round"/>
      </svg> : icon === true ? <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="m6 10 4-4m-4.8.2L3.5 7.9a3.25 3.25 0 0 0 4.6 4.6l1.7-1.7m1-1L12.5 8A3.25 3.25 0 0 0 8 3.5L6.2 5.2"/>
      </svg> : icon}
    </span>}
    {children}
  </a>;
});

export const Link = withPropsDefaults<LinkProps, LinkInstance>(
  LinkControl, linkProps, { current: {}, identityKeys: ["icon"] },
);
