import type { HTMLAttributes } from "react";
import { controlShapes, type ControlShape } from "../utils/constants";
import { buttonProps, type ButtonOwnProps } from "./props";
export const buttonGroupShapes = controlShapes;
export type ButtonGroupShape = ControlShape;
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
  HTMLAttributes<HTMLDivElement> & { shape?: ButtonGroupShape; vertical?: boolean };

type GroupState = Required<Pick<ButtonGroupProps,
  "status" | "size" | "variant" | "shape" | "disabled" | "stacked" | "vertical" | "elevation"
>> & Pick<ButtonGroupProps, "color" | "textColor">;

export interface ButtonGroupInstance extends HTMLDivElement {
  readonly buttonGroupProvider: Readonly<GroupState>;
}
export const buttonGroupProps = {
  status: { ...buttonProps.status, default: "default" },
  size: { ...buttonProps.size, default: undefined },
  variant: { ...buttonProps.variant, default: "outline" },
  shape: { type: String, default: "default", validator: (v: ButtonGroupShape) => buttonGroupShapes.includes(v) },
  color: String,
  textColor: String,
  disabled: Boolean,
  stacked: Boolean,
  vertical: Boolean,
  elevation: buttonProps.elevation,
} as const;
