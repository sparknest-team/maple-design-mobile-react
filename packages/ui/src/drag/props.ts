import { popupContainerProp } from "../_utils/popup-container-prop";
import type { HTMLAttributes, Ref } from "react";
import { isDragAxis, isDragBoundary, type DragAxis, type DragAttraction, type DragBoundary } from "./geometry";
export type { DragAxis, DragAttraction, DragBoundary };
export interface DragInstance { reset(): void; resize(): void }
export interface DragProps extends HTMLAttributes<HTMLDivElement> {
  ref?: Ref<DragInstance>;
  axis?: DragAxis;
  attraction?: DragAttraction;
  boundary?: DragBoundary;
  zIndex?: number | string;
  disabled?: boolean;
  popupContainer?: false | string | HTMLElement;
}
export const dragProps = {
  axis: { type: String, default: "xy", validator: isDragAxis },
  attraction: { type: String, validator: isDragAxis },
  boundary: { type: Object, default: () => ({ top: 0, bottom: 0, left: 0, right: 0 }), validator: isDragBoundary },
  disabled: Boolean, zIndex: { type: [Number, String], default: 90 }, popupContainer: popupContainerProp,
} as const;
