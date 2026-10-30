import type { HTMLAttributes } from "react";
import type { ButtonOwnProps } from "./props";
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
