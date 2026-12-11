import type { HTMLAttributes, ReactNode } from "react";
import type { ComponentSize } from "../utils/constants";

export type LoadingType = "circle" | "wave" | "cube" | "rect" | "disappear";
export type LoadingSize = ComponentSize | number;
export type LoadingInstance = HTMLDivElement;
export interface LoadingProps extends HTMLAttributes<HTMLDivElement> {
  type?: LoadingType;
  size?: LoadingSize;
  radius?: string | number;
  loading?: boolean;
  tip?: ReactNode;
  hideIcon?: boolean;
  icon?: ReactNode;
}

export const loadingProps = {
  type: { type: String, default: "circle" },
  size: { type: [String, Number], default: "md" },
  radius: [String, Number],
  color: String,
  loading: Boolean,
  tip: String,
  hideIcon: Boolean,
} as const;
