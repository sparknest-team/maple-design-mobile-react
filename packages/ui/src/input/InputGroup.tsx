"use client";
import { forwardRef, type HTMLAttributes } from "react";
import { InputGroupContext, useInputGroup } from "./context";
import type { InputGroupProps } from "./props";
export const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(
  function InputGroup(
    { children, className, size, variant, status, disabled, readOnly, hint, ...attrs },
    ref,
  ) {
    const merged = useInputGroup({ size, variant, status, disabled, readOnly, hint });
    return (
      <InputGroupContext.Provider value={merged}>
        <div
          {...attrs}
          ref={ref}
          role={attrs.role ?? "group"}
          className={[
            "mp-input-group",
            `mp-input-group--size-${merged.size}`,
            `mp-input-group--variant-${merged.variant}`,
            merged.disabled && "mp-input-group--disabled",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </div>
      </InputGroupContext.Provider>
    );
  },
);
export const InputGroupLabel = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement>
>(function InputGroupLabel({ className, ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={["mp-input-group-label", className].filter(Boolean).join(" ")}
    />
  );
});
export default InputGroup;
