import type { HTMLAttributes, ReactNode } from "react";

export type SkeletonSize = number | string;
export type SkeletonShapeSize = "sm" | "md" | "lg";
export type SkeletonShapeType = "square" | "circle";
export type SkeletonInstance = HTMLDivElement;
export type SkeletonShapeInstance = HTMLDivElement;
export type SkeletonLineInstance = HTMLUListElement;

export interface SkeletonProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  loading?: boolean;
  animation?: boolean;
  title?: boolean;
  card?: boolean;
  avatar?: boolean;
  fullscreen?: boolean;
  fullscreenZIndex?: SkeletonSize;
  titleWidth?: SkeletonSize;
  cardHeight?: SkeletonSize;
  avatarSize?: SkeletonSize;
  rows?: SkeletonSize;
  rowsWidth?: SkeletonSize[];
  template?: ReactNode;
}
export interface SkeletonLineProps extends HTMLAttributes<HTMLUListElement> {
  rows?: number;
  widths?: SkeletonSize[];
  lineHeight?: number;
  lineSpacing?: number;
}
export interface SkeletonShapeProps extends HTMLAttributes<HTMLDivElement> {
  shape?: SkeletonShapeType;
  size?: SkeletonShapeSize;
}
export const skeletonProps = {
  loading: { type: Boolean, default: true },
  animation: { type: Boolean, default: true },
  title: { type: Boolean, default: false },
  card: { type: Boolean, default: false },
  avatar: { type: Boolean, default: false },
  fullscreen: { type: Boolean, default: false },
  fullscreenZIndex: { type: [Number, String], default: 100 },
  titleWidth: [Number, String],
  cardHeight: [Number, String],
  avatarSize: [Number, String],
  rows: { type: [Number, String], default: 3 },
  rowsWidth: { type: Array, default: (): SkeletonSize[] => [] },
} as const;
export const skeletonLineProps = {
  rows: { type: Number, default: 1 },
  widths: { type: Array, default: (): SkeletonSize[] => [] },
  lineHeight: { type: Number, default: 20 },
  lineSpacing: { type: Number, default: 15 },
} as const;
export const skeletonShapeProps = {
  shape: { type: String, default: "square" },
  size: { type: String, default: "md" },
} as const;
