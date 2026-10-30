"use client";
import {
  forwardRef,
  useState,
  type MouseEvent,
  type TouchEvent,
  type PointerEvent,
  type FocusEvent,
  type Ref,
} from "react";
import { useRipple } from "@maple-design/use-react";
import { createNamespace } from "../utils/constants";
import { LoadingIndicator } from "../_components/LoadingIndicator";
import { useButton } from "./use-button";
import type { ButtonProps, ButtonInstance } from "./props";
const { n } = createNamespace("button");
export const Button = forwardRef<ButtonInstance, ButtonProps>(
  function Button(props, ref) {
    const {
      component = "button",
      htmlType = "button",
      round,
      block,
      loading = false,
      loadingType = "circle",
      loadingMode = "default",
      loadingSize,
      loadingColor = "currentColor",
      ripple = true,
      focusable = true,
      autofocus,
      autoFocus,
      icon,
      children,
      className,
      style,
      onClick,
      onTouchStart,
      onPointerDown,
      onFocus,
      onBlur,
      onMouseEnter,
      onMouseLeave,
      status: _status,
      variant: _variant,
      size: _size,
      disabled: _disabled,
      stacked: _stacked,
      color: _color,
      textColor: _textColor,
      elevation: _elevation,
      ...attrs
    } = props;
    const { state, style: computedStyle, blocked, invoking } = useButton(props);
    const [focusing, setFocusing] = useState(false);
    const [hovering, setHovering] = useState(false);
    const { waves, onPointerDown: startRipple } = useRipple(blocked || !ripple);
    const indicatorSize = loadingSize ?? state.size;
    const pixels =
      typeof indicatorSize === "number"
        ? indicatorSize
        : { xs: 12, sm: 14, md: 16, lg: 18, xl: 20 }[indicatorSize];
    const hasIcon = icon !== undefined && icon !== null && icon !== false;
    const hasContent =
      children !== undefined &&
      children !== null &&
      typeof children !== "boolean";
    const classes = [
      n(),
      n(`--size-${state.size}`),
      n(`--status-${state.status}`),
      n(`--variant-${state.variant}`),
      block && n("--block"),
      round && n("--round"),
      state.stacked && n("--stacked"),
      hasIcon && !hasContent && n("--icon-only"),
      state.variant === "default" && state.elevation,
      loading && n("--loading"),
      loading && n(`--loading-${loadingMode}`),
      state.disabled && n("--disabled"),
      !blocked && focusing && focusable && n("--focus"),
      !blocked && hovering && n("--hovering"),
      className,
    ]
      .filter(Boolean)
      .join(" ");
    const indicator = (
      <span
        className={n("loading")}
        aria-hidden="true"
        style={{ color: loadingColor }}
      >
        {loadingMode === "line" ? (
          <span className={n("loading-line")} />
        ) : (
          <LoadingIndicator
            type={loadingType}
            size={pixels}
            color={loadingColor}
          />
        )}
      </span>
    );
    const content = (
      <>
        {loading && !(loadingMode === "default" && hasIcon) && indicator}
        {hasIcon && (
          <span
            className={[
              n("--icon"),
              loading && loadingMode === "fill" && n("--hidden"),
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {icon}
            {loading && loadingMode === "default" && indicator}
          </span>
        )}
        {hasContent && (
          <span
            className={[
              n("content"),
              loading && loadingMode === "fill" && n("--hidden"),
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {children}
          </span>
        )}
        <span className="mp-hover-overlay" aria-hidden="true" />
        {waves.length > 0 && (
          <span className="mp-button__ripples" aria-hidden="true">
            {waves.map((wave) => (
              <span
                className="mp-button__ripple"
                key={wave.id}
                style={wave.style}
              />
            ))}
          </span>
        )}
      </>
    );
    // The root union keeps native handlers and refs specific to button/link at the public boundary.
    const common = {
      className: classes,
      style: { ...computedStyle, ...style },
      tabIndex:
        !focusable || (component === "a" && blocked) ? -1 : attrs.tabIndex,
      autoFocus: autofocus ?? autoFocus,
      "aria-busy": loading || undefined,
      onClick: (event: MouseEvent<ButtonInstance>) => {
        if (blocked || invoking.current) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        invoking.current = true;
        try {
          (
            onClick as ((event: MouseEvent<ButtonInstance>) => void) | undefined
          )?.(event);
        } finally {
          invoking.current = false;
        }
      },
      onTouchStart: (event: TouchEvent<ButtonInstance>) => {
        if (!blocked)
          (
            onTouchStart as
              ((event: TouchEvent<ButtonInstance>) => void) | undefined
          )?.(event);
      },
      onPointerDown: (event: PointerEvent<ButtonInstance>) => {
        if (blocked) return;
        (
          onPointerDown as
            ((event: PointerEvent<ButtonInstance>) => void) | undefined
        )?.(event);
        if (!event.defaultPrevented) startRipple(event);
      },
      onFocus: (event: FocusEvent<ButtonInstance>) => {
        setFocusing(true);
        (
          onFocus as ((event: FocusEvent<ButtonInstance>) => void) | undefined
        )?.(event);
      },
      onBlur: (event: FocusEvent<ButtonInstance>) => {
        setFocusing(false);
        (onBlur as ((event: FocusEvent<ButtonInstance>) => void) | undefined)?.(
          event,
        );
      },
      onMouseEnter: (event: MouseEvent<ButtonInstance>) => {
        setHovering(true);
        (
          onMouseEnter as
            ((event: MouseEvent<ButtonInstance>) => void) | undefined
        )?.(event);
      },
      onMouseLeave: (event: MouseEvent<ButtonInstance>) => {
        setHovering(false);
        (
          onMouseLeave as
            ((event: MouseEvent<ButtonInstance>) => void) | undefined
        )?.(event);
      },
    };
    if (component === "a") {
      const anchorAttrs =
        attrs as import("react").AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a
          {...anchorAttrs}
          {...common}
          ref={ref as Ref<HTMLAnchorElement>}
          href={blocked ? undefined : anchorAttrs.href}
          role={blocked ? "link" : attrs.role}
          aria-disabled={blocked || attrs["aria-disabled"]}
        >
          {content}
        </a>
      );
    }
    return (
      <button
        {...(attrs as import("react").ButtonHTMLAttributes<HTMLButtonElement>)}
        {...common}
        ref={ref as Ref<HTMLButtonElement>}
        type={htmlType}
        disabled={blocked}
      >
        {content}
      </button>
    );
  },
);
Button.displayName = "Maple Design MobileReactButton";
export default Button;
