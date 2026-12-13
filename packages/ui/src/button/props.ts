import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { buttonShapes, componentSizes, semanticStatuses, type ButtonShape, type ComponentSize, type SemanticStatus } from "../utils/constants";
import { surfaceVariants } from "../utils/surface-variants";
export { buttonShapes };
export type { ButtonShape };
export const buttonVariants = surfaceVariants;
export const buttonLoadingModes = ["default", "fill", "line"] as const;
export type ButtonVariant = (typeof buttonVariants)[number];
export type ButtonLoadingMode = (typeof buttonLoadingModes)[number];
import type { LoadingType } from "../loading/props";
export type { LoadingType } from "../loading/props";
export interface ButtonOwnProps {
  status?: SemanticStatus;
  variant?: ButtonVariant;
  size?: ComponentSize;
  htmlType?: "button" | "submit" | "reset";
  shape?: ButtonShape;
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

const buttonHtmlTypes = ["button", "submit", "reset"] as const;
const buttonComponents = ["button", "a"] as const;

export const buttonProps = {
  status: { type: String, validator: (v: SemanticStatus) => semanticStatuses.includes(v) },
  variant: { type: String, validator: (v: ButtonVariant) => buttonVariants.includes(v) },
  size: { type: String, validator: (v: ComponentSize) => componentSizes.includes(v) },
  htmlType: { type: String, default: "button", validator: (v: typeof buttonHtmlTypes[number]) => buttonHtmlTypes.includes(v) },
  component: { type: String, default: "button", validator: (v: typeof buttonComponents[number]) => buttonComponents.includes(v) },
  shape: { type: String, validator: (v: ButtonShape) => buttonShapes.includes(v) },
  block: Boolean,
  loading: Boolean,
  loadingType: { type: String, default: "circle" },
  loadingMode: { type: String, default: "default", validator: (v: ButtonLoadingMode) => buttonLoadingModes.includes(v) },
  loadingSize: [String, Number],
  loadingColor: { type: String, default: "currentColor" },
  disabled: { type: Boolean, default: undefined },
  ripple: { type: Boolean, default: true },
  focusable: { type: Boolean, default: true },
  autofocus: Boolean,
  textColor: String,
  color: String,
  elevation: { type: [Boolean, Number], default: false },
  stacked: { type: Boolean, default: undefined },
} as const;
