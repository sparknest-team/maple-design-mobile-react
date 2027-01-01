"use client";
import { commonDefaults } from "../locale/defaults/common";
import { useI18n } from "../locale/runtime";
import { motionCompletion } from "../_utils/motion-duration";
import { forwardRef, useCallback, useEffect, useRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { elevationClass } from "@maple-design/shared-react";

import { surfaceVariants, type SurfaceVariant } from "../utils/surface-variants";
import { alertIcons } from "./icons";
import { withPropsDefaults } from "../_utils/with-props-defaults";

export const alertProps = {
  status: { type: String, default: "info" },
  variant: { type: String, default: "standard", validator: (value: SurfaceVariant) => surfaceVariants.includes(value) },
  title: String,
  message: String,
  showIcon: { type: Boolean, default: true },
  closable: { type: Boolean, default: false },
  banner: { type: Boolean, default: false },
  center: { type: Boolean, default: false },
  color: String,
  elevation: { type: [Boolean, Number], default: false },
} as const;

export type AlertStatus = "info" | "success" | "warning" | "danger" | "default";
export type AlertVariant = SurfaceVariant;
export type AlertInstance = HTMLDivElement;
export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  status?: AlertStatus;
  variant?: AlertVariant;
  title?: ReactNode;
  message?: string;
  icon?: ReactNode;
  action?: ReactNode;
  closeIcon?: ReactNode;
  showIcon?: boolean;
  closable?: boolean;
  banner?: boolean;
  center?: boolean;
  elevation?: boolean | number;
  onClose?: (event: MouseEvent<HTMLDivElement>) => void;
  onClosed?: () => void;
}

const AlertControl = forwardRef<AlertInstance, AlertProps>(function Alert({
  status = "info", variant = "standard", title, message, showIcon = true, closable, banner, center,
  elevation = false, icon, action, closeIcon, children, onClose, onClosed, color, className, style, ...attrs
}, ref) {
  const { t } = useI18n(commonDefaults);
  const [phase, setPhase] = useState<"visible" | "leaving" | "closed">("visible");
  const closing = useRef(false);
  const notified = useRef(false);
  const rootNode = useRef<HTMLDivElement>(null);
  const attach = useCallback((node: HTMLDivElement | null) => {
    rootNode.current = node;
    if (typeof ref === "function") return ref(node);
    if (ref) ref.current = node;
  }, [ref]);
  useEffect(() => {
    if (phase === "closed" && !notified.current) {
      notified.current = true;
      onClosed?.();
    }
  }, [phase, onClosed]);
  useEffect(() => {
    if (phase !== "leaving") return;
    const root = rootNode.current;
    const view = root?.ownerDocument.defaultView;
    const motion = root && view ? motionCompletion(view.getComputedStyle(root)) : undefined;
    const finish = () => setPhase("closed");
    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.target === root && !event.pseudoElement && motion?.endsWithTransition(event.propertyName)) finish();
    };
    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.target === root && !event.pseudoElement && motion?.endsWithAnimation(event.animationName)) finish();
    };
    root?.addEventListener("transitionend", onTransitionEnd);
    root?.addEventListener("animationend", onAnimationEnd);
    const timeout = setTimeout(finish, motion?.duration ?? 0);
    return () => {
      clearTimeout(timeout);
      root?.removeEventListener("transitionend", onTransitionEnd);
      root?.removeEventListener("animationend", onAnimationEnd);
    };
  }, [phase]);
  const hasTitle = title != null && title !== "" && typeof title !== "boolean";
  const hasAction = action != null && action !== "" && typeof action !== "boolean";
  const level = elevation === false ? false : Number.isFinite(elevation) ? elevation : 2;
  if (phase === "closed") return null;
  return <div role="alert" {...attrs} ref={attach}
    className={["mp-alert", "mp-alert--status-" + status, "mp-alert--variant-" + variant, "mp-alert--" + status,
      variant !== "default" && variant !== "text" && "mp-alert--" + variant, hasTitle && "mp-alert--with-title",
      banner && "mp-alert--banner", center && "mp-alert--center", elevationClass(level),
      phase === "leaving" && "mp-alert-leave-leave-active mp-alert-leave-leave-to", className].filter(Boolean).join(" ")}
    style={{ ...(color ? {backgroundColor: color} : {}), ...style }}>
    {showIcon && <div className="mp-alert__icon">{icon ?? alertIcons[status === "default" ? "info" : status] ?? alertIcons.info}</div>}
    <div className="mp-alert__body">
      {hasTitle && <div className="mp-alert__title">{title}</div>}
      <div className="mp-alert__content">{children ?? message}</div>
    </div>
    {hasAction && <div className="mp-alert__action">{action}</div>}
    {closable && <div role="button" tabIndex={0} aria-label={t("common.close", "Close")} className="mp-alert__close-btn"
      onKeyDown={event => {
        if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click(); }
      }}
      onClick={event => {
        if (closing.current || !event.nativeEvent.composedPath().includes(event.currentTarget)) return;
        closing.current = true;
        setPhase("leaving");
        onClose?.(event);
      }}>{closeIcon ?? <span>{alertIcons.close}</span>}</div>}
  </div>;
});
export const Alert = withPropsDefaults<AlertProps, AlertInstance>(AlertControl, alertProps);
