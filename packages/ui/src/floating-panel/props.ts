import { popupContainerProp } from "../_utils/popup-container-prop";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import { isPanelHeight, isPanelDuration } from "./normalize";
export type FloatingPanelInstance = HTMLDivElement;
export interface FloatingPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  ref?: Ref<FloatingPanelInstance>;
  value?: number;
  defaultValue?: number;
  anchors?: readonly number[];
  duration?: string | number;
  contentDraggable?: boolean;
  elevation?: number | boolean;
  safeArea?: boolean;
  popupContainer?: string | HTMLElement | false;
  header?: ReactNode;
  onValueChange?: (height: number) => void;
  onChange?: (height: number) => void;
  onHeightChange?: (height: number) => void;
}
export const floatingPanelProps = {
  value: {type:Number, validator:isPanelHeight}, defaultValue:{type:Number,default:100,validator:isPanelHeight},
  anchors:{type:Array,validator:(values:readonly number[])=>values.every(isPanelHeight)},
  contentDraggable:{type:Boolean,default:true}, duration:{type:[Number,String],default:300,validator:isPanelDuration},
  elevation:{type:[Boolean,Number],default:true}, popupContainer: popupContainerProp, safeArea:Boolean,
} as const;
