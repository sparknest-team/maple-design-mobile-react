"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useCallback } from "react";
import { useRippleRef } from "../ripple";
import { HoverOverlay } from "../hover";
import { useButtonInteraction } from "./use-button-interaction";
import { createNamespace } from "../utils/constants";
import { LoadingIndicator } from "../_components/LoadingIndicator";
import { useButton } from "./use-button";
import { buttonProps, type ButtonProps, type ButtonInstance } from "./props";
import { ButtonGroup } from "./ButtonGroup";
import { withPropsDefaults } from "../_utils/with-props-defaults";
const { n } = createNamespace("button");
const ButtonControl = forwardRef<ButtonInstance, ButtonProps>(
  function Button(props, ref) {
    const {
      component = "button",
      htmlType = "button",
      shape: _shape,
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
      onClick, onClickCapture,
      onKeyDown, onKeyDownCapture, onKeyUp, onKeyUpCapture,
      onTouchStart, onTouchStartCapture,
      onPointerDown, onPointerDownCapture,
      onFocus, onFocusCapture,
      onBlur, onBlurCapture,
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
    const { state, style: computedStyle, blocked } = useButton(props);
    const rippleRef = useRippleRef<ButtonInstance>({ disabled: blocked || !ripple });
    const { root, focusing, hovering, handlers } = useButtonInteraction(component, blocked, {
      onClick, onClickCapture, onPointerDown, onPointerDownCapture, onTouchStart, onTouchStartCapture,
      onFocus, onFocusCapture, onBlur, onBlurCapture,
      onKeyDown, onKeyDownCapture, onKeyUp, onKeyUpCapture,
    });
    useLayoutEffect(() => {
      const node = root.current;
      if (!blocked || !node) return;
      // React skips delegated click handlers on disabled buttons.
      function blockClick(event: MouseEvent) {
        event.preventDefault();
        event.stopPropagation();
      }
      node.addEventListener("click", blockClick);
      return () => node.removeEventListener("click", blockClick);
    }, [blocked, component, root]);
    const nativeAutoFocus = autofocus ?? autoFocus;
    useLayoutEffect(() => {
      // Native dialogs consult the attribute again each time they open.
      root.current?.toggleAttribute("autofocus", Boolean(nativeAutoFocus));
    }, [component, nativeAutoFocus, root]);
    const attach = useCallback((node: ButtonInstance | null) => {
      root.current = node;
      rippleRef(node);
      if (typeof ref === "function") {
        const cleanup: unknown = ref(node);
        if (typeof cleanup === "function") return () => {
          root.current = null;
          rippleRef(null);
          cleanup();
        };
      } else if (ref) ref.current = node;
    }, [ref, rippleRef, root]);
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
      state.shape !== "default" && n(`--shape-${state.shape}`),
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
        <HoverOverlay hovering={hovering} />
        <span className={n("border")} aria-hidden="true" />
        <span className={n("border-state")} aria-hidden="true" />
      </>
    );
    // The root union keeps native handlers and refs specific to button/link at the public boundary.
    const common = {
      className: classes,
      style: { ...computedStyle, ...style },
      tabIndex:
        !focusable || (component === "a" && blocked) ? -1 : attrs.tabIndex,
      autoFocus: nativeAutoFocus,
      "aria-busy": loading || attrs["aria-busy"],
      ...handlers,
    };
    if (component === "a") {
      const anchorAttrs =
        attrs as import("react").AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a
          {...anchorAttrs}
          {...common}
          ref={attach}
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
        ref={attach}
        type={htmlType}
        disabled={blocked}
      >
        {content}
      </button>
    );
  },
);
export const Button = Object.assign(withPropsDefaults<ButtonProps, ButtonInstance>(ButtonControl, buttonProps), { Group: ButtonGroup });
Button.displayName = "Maple Design MobileReactButton";
export default Button;
