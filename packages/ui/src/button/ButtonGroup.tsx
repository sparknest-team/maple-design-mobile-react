"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useImperativeHandle, useMemo, useRef } from "react";
import { createNamespace, elevationClass } from "../utils/constants";
import { ButtonGroupContext } from "./provide";
import { buttonGroupProps, type ButtonGroupProps, type ButtonGroupInstance } from "./group-props";
import { withPropsDefaults } from "../_utils/with-props-defaults";
const { n } = createNamespace("button-group");
const GroupControl = forwardRef<ButtonGroupInstance, ButtonGroupProps>(
  function ButtonGroup(
    {
      status = "default",
      size = "md",
      variant = "outline",
      shape = "default",
      color,
      textColor,
      disabled = false,
      stacked = false,
      vertical = false,
      elevation = false,
      className,
      children,
      ...attrs
    },
    ref,
  ) {
    const provider = useMemo(() => Object.freeze({
      status, size: size, variant, shape, color, textColor, disabled, stacked, vertical, elevation,
    }), [status, size, variant, shape, color, textColor, disabled, stacked, vertical, elevation]);
    const current = useRef(provider);
    const settings = useMemo(() => Object.freeze({
      get status() { return current.current.status; },
      get size() { return current.current.size; },
      get variant() { return current.current.variant; },
      get shape() { return current.current.shape; },
      get color() { return current.current.color; },
      get textColor() { return current.current.textColor; },
      get disabled() { return current.current.disabled; },
      get stacked() { return current.current.stacked; },
      get vertical() { return current.current.vertical; },
      get elevation() { return current.current.elevation; },
    }), []);
    const root = useRef<HTMLDivElement>(null);
    useLayoutEffect(() => { current.current = provider; }, [provider]);
    useImperativeHandle(ref, () => Object.defineProperty(root.current!, "buttonGroupProvider", {
      configurable: true,
      value: settings,
    }) as ButtonGroupInstance, [settings]);
    return (
      <ButtonGroupContext.Provider value={provider}>
        <div
          {...attrs}
          ref={root}
          role={attrs.role ?? "group"}
          className={[
            n(),
            "mp--box",
            n(`--variant-${variant}`),
            shape !== "default" && n(`--shape-${shape}`),
            n(vertical ? "--vertical" : "--horizontal"),
            variant === "default" && !disabled && elevationClass(elevation === false ? false : Number.isFinite(elevation) ? elevation : 1),
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </div>
      </ButtonGroupContext.Provider>
    );
  },
);
export const ButtonGroup = withPropsDefaults<ButtonGroupProps, ButtonGroupInstance>(GroupControl, buttonGroupProps);
export default ButtonGroup;
