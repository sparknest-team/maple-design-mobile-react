import { popupContainerProp } from "../_utils/popup-container-prop";
import type { AriaAttributes, HTMLAttributes, MouseEvent, ReactNode, Ref } from "react";
import type { DragProps } from "../drag";
import type { SemanticStatus } from "../utils/constants";
export type FabPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";
export type FabPlacement = "top" | "right" | "bottom" | "left";
export type FabTrigger = "click" | "hover";
export type FabDrag = boolean | Pick<DragProps,"axis" | "attraction" | "boundary">;
export type FabTriggerProps = Pick<AriaAttributes,"aria-label" | "aria-labelledby" | "aria-expanded" | "aria-controls">;
export type FabInstance = HTMLDivElement;
export interface FabProps extends Omit<HTMLAttributes<HTMLDivElement>, "onClick" | "onOpen" | "onClose"> {
  ref?: Ref<FabInstance>; open?: boolean; defaultOpen?: boolean; visible?: boolean;
  drag?: FabDrag; status?: SemanticStatus; position?: FabPosition; placement?: FabPlacement;
  trigger?: FabTrigger; disabled?: boolean; color?: string; closedIcon?: string; openIcon?: string;
  closedIconSize?: number | string; openIconSize?: number | string; fixed?: boolean;
  zIndex?: number | string; top?: number | string; bottom?: number | string; left?: number | string; right?: number | string;
  elevation?: boolean | number; safeArea?: boolean; popupContainer?: DragProps["popupContainer"];
  renderTrigger?: (scope:{open:boolean;triggerProps:FabTriggerProps}) => ReactNode;
  onClick?: (open:boolean,event:MouseEvent<HTMLDivElement>) => void;
  onOpenChange?: (open:boolean) => void; onOpen?: () => void; onClose?: () => void;
  onOpened?: (element:HTMLElement) => void; onClosed?: (element:HTMLElement) => void;
}
export const fabProps = {
  open:{type:Boolean,default:undefined},defaultOpen:Boolean,visible:{type:Boolean,default:true},drag:{type:[Boolean,Object],default:false},
  status:{type:String,default:"primary"},position:{type:String,default:"bottom-right"},placement:{type:String,default:"top"},
  trigger:{type:String,default:"click"},disabled:Boolean,color:String,closedIcon:{type:String,default:"plus"},openIcon:{type:String,default:"close"},
  closedIconSize:[Number,String],openIconSize:[Number,String],fixed:{type:Boolean,default:true},zIndex:{type:[Number,String],default:90},
  top:[Number,String],bottom:[Number,String],left:[Number,String],right:[Number,String],elevation:{type:[Number,Boolean],default:true},
  safeArea:Boolean,popupContainer: popupContainerProp,
} as const;
