"use client";
import {
  forwardRef,
  useRef,
  useImperativeHandle,
  useCallback,
  type HTMLAttributes,
  type ReactNode,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { Icon, iconProps } from "../icon";
import { useRippleRef } from "../ripple";
import { withPropsDefaults } from "../_utils/with-props-defaults";
export interface CellSlots {
  children?: ReactNode;
  iconContent?: ReactNode;
  descriptionContent?: ReactNode;
  extra?: ReactNode;
}
export type CellEmits = { click: [event: MouseEvent<HTMLDivElement>] };
export interface CellProps extends HTMLAttributes<HTMLDivElement>, CellSlots {
  icon?: string;
  description?: string;
  border?: boolean;
  borderOffset?: string | number;
  iconClass?: string;
  titleClass?: string;
  descriptionClass?: string;
  extraClass?: string;
  ripple?: boolean;
  clickable?: boolean;
  actionAriaLabel?: string;
}
export type CellInstance = HTMLDivElement;
export const cellProps = {
  title: String,
  icon: iconProps.name,
  description: String,
  border: Boolean,
  borderOffset: {
    type: [Number, String],
    validator: (v: unknown) =>
      typeof v === "string" || (typeof v === "number" && Number.isFinite(v)),
  },
  iconClass: String,
  titleClass: String,
  descriptionClass: String,
  extraClass: String,
  ripple: Boolean,
  clickable: { type: Boolean, default: undefined },
  actionAriaLabel: String,
};
const base = "mp-cell";
const classes = (...values: (string | undefined | false)[]) =>
  values.filter(Boolean).join(" ");
function activate(e: KeyboardEvent<HTMLDivElement>, target: HTMLDivElement | null) {
  if (
    !e.defaultPrevented &&
    target === e.target &&
    (e.key === "Enter" || e.key === " ")
  ) {
    e.preventDefault();
    target.click();
  }
}
const CellBase = forwardRef<CellInstance, CellProps>(function Cell(
  {
    title,
    icon,
    description,
    border,
    borderOffset,
    iconClass,
    titleClass,
    descriptionClass,
    extraClass,
    ripple = false,
    clickable,
    actionAriaLabel,
    children,
    iconContent,
    descriptionContent,
    extra,
    role,
    className,
    style,
    onKeyDown,
    ...attrs
  },
  ref,
) {
  const root = useRef<HTMLDivElement | null>(null);
  const action = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => root.current!, []);
  const rippleRef = useRippleRef<HTMLDivElement>({ disabled: !ripple });
  const bind = useCallback(
    (el: HTMLDivElement | null) => {
      root.current = el;
      rippleRef(el);
    },
    [rippleRef],
  );
  const interactive = clickable ?? ripple,
    rootButton = role === "button",
    actionButton = interactive && !rootButton;
  const offset =
    borderOffset == null ||
    (typeof borderOffset === "number" && !Number.isFinite(borderOffset))
      ? undefined
      : typeof borderOffset === "number" || /^[-+]?\d+$/.test(borderOffset)
        ? borderOffset + "px"
        : borderOffset;
  const borders =
    offset === undefined
      ? undefined
      : { "--mp-cell-border-left": offset, "--mp-cell-border-right": offset };
  return (
    <div
      {...attrs}
      ref={bind}
      role={role}
      className={classes(
        base,
        border && base + "--border",
        (interactive || rootButton) && base + "--cursor",
        className,
      )}
      style={{ ...borders, ...style } as CSSProperties}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (rootButton) activate(e, e.currentTarget);
        else if (actionButton) activate(e, action.current);
      }}
    >
      <div
        ref={action}
        className={base + "__action"}
        role={actionButton ? "button" : undefined}
        tabIndex={actionButton ? 0 : undefined}
        aria-label={
          actionButton ? (actionAriaLabel ?? attrs["aria-label"]) : undefined
        }
      >
        {(icon || iconContent != null) && (
          <div className={classes(base + "__icon", iconClass)}>
            {iconContent ?? <Icon name={icon} />}
          </div>
        )}
        <div className={base + "__content"}>
          {children ??
            (title && (
              <div className={classes(base + "__title", titleClass)}>
                {title}
              </div>
            ))}
          {descriptionContent ??
            (description && (
              <div
                className={classes(base + "__description", descriptionClass)}
              >
                {description}
              </div>
            ))}
        </div>
      </div>
      {extra != null && (
        <div className={classes(base + "__extra", extraClass)}>{extra}</div>
      )}
    </div>
  );
});
export const Cell = withPropsDefaults<CellProps, CellInstance>(
  CellBase,
  cellProps,
);
