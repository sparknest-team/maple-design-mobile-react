"use client";
import { popupClassName } from "../trigger/class-value";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { tooltipProps } from "./props";
import { forwardRef, type ReactNode } from "react";
import { AnchoredPopup, type AnchoredPopupProps, type PopupInstance } from "../trigger/AnchoredPopup";
import { referenceValue } from "../trigger/reference-ownership";
import { hasContent } from "../trigger/has-content";

export type TooltipSize = "xs" | "md";
export type TooltipStatus = "default" | "primary" | "info" | "success" | "warning" | "danger";
export type TooltipInstance = PopupInstance;
export interface TooltipProps extends AnchoredPopupProps {
  content?: ReactNode;
  status?: TooltipStatus;
  size?: TooltipSize;
  color?: string;
  textColor?: string;
}

const TooltipControl = forwardRef<TooltipInstance, TooltipProps>(function Tooltip({
  content, status = "default", size = "md", color, textColor, hideEmpty = true,
  arrowClass, arrowStyle, contentClass, contentStyle, trigger = ["hover", "focus"], placement = "top", unmountOnClose = true, ...props
}, ref) {
  const available = !hideEmpty || hasContent(content);
  const statusClass = status === "default" ? undefined : "mp-tooltip--status-" + status;
  return <AnchoredPopup trigger={trigger} placement={placement} unmountOnClose={unmountOnClose} {...props} ref={ref}
    baseClass="mp-tooltip" hideEmpty={hideEmpty} hasContent={available}
    arrowClass={[statusClass, popupClassName(arrowClass)].filter(Boolean).join(" ")} arrowStyle={{backgroundColor: color, ...arrowStyle}}
    semanticAttrs={(id, shown, attrs) => ({
      "aria-describedby": referenceValue("aria-describedby", shown && available ? [id] : [], attrs["aria-describedby"] ?? null) ?? undefined,
    })}
    renderPanel={id => <div id={id} role="tooltip"
      className={["mp-tooltip__content", statusClass, "mp-tooltip--size-" + size, popupClassName(contentClass)].filter(Boolean).join(" ")}
      style={{backgroundColor: color, color: textColor, ...contentStyle}}>{content}</div>} />;
});

export const Tooltip = withPropsDefaults<TooltipProps, TooltipInstance>(TooltipControl, tooltipProps);
