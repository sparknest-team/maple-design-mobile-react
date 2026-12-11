import type { HTMLAttributes } from "react";
import { buttonProps, type ButtonOwnProps } from "./props";
export type ButtonGroupProps = Pick<
  ButtonOwnProps,
  | "status"
  | "size"
  | "variant"
  | "color"
  | "textColor"
  | "disabled"
  | "stacked"
  | "elevation"
> &
  HTMLAttributes<HTMLDivElement> & { vertical?: boolean };

type GroupState = Required<Pick<ButtonGroupProps,
  "status" | "size" | "variant" | "disabled" | "stacked" | "vertical" | "elevation"
>> & Pick<ButtonGroupProps, "color" | "textColor">;

export interface ButtonGroupInstance extends HTMLDivElement {
  readonly buttonGroupProvider: Readonly<GroupState>;
}
export const buttonGroupProps = {
  status: { ...buttonProps.status, default: "default" },
  size: { ...buttonProps.size, default: undefined },
  variant: { ...buttonProps.variant, default: "outline" },
  color: String,
  textColor: String,
  disabled: Boolean,
  stacked: Boolean,
  vertical: Boolean,
  elevation: buttonProps.elevation,
} as const;
