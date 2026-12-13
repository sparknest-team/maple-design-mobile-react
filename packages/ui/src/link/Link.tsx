"use client";
import { IconLink } from "@maple-design/icons-react/icon-link";
import { IconLoading } from "@maple-design/icons-react/icon-loading";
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
      {loading ? <IconLoading className="mp-link__spinner" /> : icon === true ? <IconLink /> : icon}
    </span>}
    {children}
  </a>;
});

export const Link = withPropsDefaults<LinkProps, LinkInstance>(
  LinkControl, linkProps, { current: {}, identityKeys: ["icon"] },
);
