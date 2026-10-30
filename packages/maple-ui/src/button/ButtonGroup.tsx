"use client";
import { forwardRef } from "react";
import { createNamespace, elevationClass } from "../utils/constants";
import { ButtonGroupContext } from "./provide";
import type { ButtonGroupProps } from "./group-props";
const { n } = createNamespace("button-group");
export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
  function ButtonGroup(
    {
      status = "default",
      size = "md",
      variant = "default",
      color,
      textColor,
      disabled = false,
      stacked = false,
      vertical = false,
      elevation = true,
      className,
      children,
      ...attrs
    },
    ref,
  ) {
    return (
      <ButtonGroupContext.Provider
        value={{ status, size, variant, color, textColor, disabled, stacked }}
      >
        <div
          {...attrs}
          ref={ref}
          role={attrs.role ?? "group"}
          className={[
            n(),
            n(`--variant-${variant}`),
            n(vertical ? "--vertical" : "--horizontal"),
            variant === "default" && !disabled && elevationClass(elevation),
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
export default ButtonGroup;
