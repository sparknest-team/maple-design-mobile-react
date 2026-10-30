import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import type { ComponentSize, SemanticStatus } from "../utils/constants";
export const buttonVariants = ["default", "text", "outline", "tonal"] as const;
export const buttonLoadingModes = ["default", "fill", "line"] as const;
export type ButtonVariant = (typeof buttonVariants)[number];
export type ButtonLoadingMode = (typeof buttonLoadingModes)[number];
export type LoadingType = "circle" | "wave" | "cube" | "rect" | "disappear";
export interface ButtonOwnProps {
  status?: SemanticStatus;
  variant?: ButtonVariant;
  size?: ComponentSize;
  htmlType?: "button" | "submit" | "reset";
  round?: boolean;
  block?: boolean;
  loading?: boolean;
  loadingType?: LoadingType;
  loadingMode?: ButtonLoadingMode;
  loadingSize?: ComponentSize | number;
  loadingColor?: string;
  disabled?: boolean;
  ripple?: boolean;
  focusable?: boolean;
  autofocus?: boolean;
  textColor?: string;
  color?: string;
  elevation?: boolean | number;
  stacked?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
}
type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  keyof ButtonOwnProps | "type"
>;
type NativeAnchorProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  keyof ButtonOwnProps
>;
export type ButtonProps = ButtonOwnProps &
  (
    | ({ component?: "button" } & NativeButtonProps)
    | ({ component: "a" } & NativeAnchorProps)
  );
export type ButtonInstance = HTMLButtonElement | HTMLAnchorElement;
