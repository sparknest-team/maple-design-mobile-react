import { popupContainerProp } from "../_utils/popup-container-prop";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import type { PopupProps } from "../popup";
import type { PickerColumns, PickerFieldNames, PickerSelection, PickerValue } from "./selection";
export interface PickerInstance { confirm(): void; cancel(): void }
export interface PickerProps extends Omit<HTMLAttributes<HTMLDivElement>,"onChange"|"onCancel"|"defaultValue"|"onOpen"|"onClose"|"children">,
  Pick<PopupProps,"popupContainer"|"open"|"defaultOpen"|"overlayClosable"|"escToClose"|"onOpenChange"|"onClickOverlay"|"onKeyEscape"|"onOpen"|"onClose"|"onOpened"|"onClosed"> {
  ref?: Ref<PickerInstance>;
  value?: readonly PickerValue[];
  defaultValue?: readonly PickerValue[];
  columns?: PickerColumns;
  fieldNames?: PickerFieldNames;
  toolbar?: boolean;
  disabled?: boolean;
  selectedValues?: readonly PickerValue[];
  cascade?: boolean;
  columnLabels?: readonly string[];
  optionHeight?: string | number;
  optionCount?: string | number;
  columnsCount?: string | number;
  confirmButtonText?: string;
  cancelButtonText?: string;
  confirmButtonTextColor?: string;
  cancelButtonTextColor?: string;
  dynamic?: boolean;
  safeArea?: boolean;
  renderTitle?: () => ReactNode;
  renderConfirm?: () => ReactNode;
  renderCancel?: () => ReactNode;
  onValueChange?: (values: PickerValue[]) => void;
  onChange?: (...picked:PickerSelection) => void;
  onConfirm?: (...picked:PickerSelection) => void;
  onCancel?: (...picked:PickerSelection) => void;
}
export type PickerEmits = Pick<PickerProps,
  "onValueChange" | "onChange" | "onConfirm" | "onCancel" | "onOpenChange" |
  "onOpen" | "onOpened" | "onClose" | "onClosed" | "onClickOverlay" | "onKeyEscape"
>;
export type PickerSlots = Pick<PickerProps, "renderTitle" | "renderCancel" | "renderConfirm">;

export const pickerProps = {value:Array,defaultValue:{type:Array,default:()=>[]},columns:{type:Array,default:()=>[]},
  title:String,fieldNames:Object,toolbar:{type:Boolean,default:true},disabled:Boolean,selectedValues:{type:Array,default:()=>[]},
  cascade:Boolean,columnLabels:Array,optionHeight:{type:[Number,String],default:44},optionCount:{type:[Number,String],default:6},columnsCount:[String,Number],
  confirmButtonText:String,cancelButtonText:String,confirmButtonTextColor:String,cancelButtonTextColor:String,dynamic:Boolean,
  open:{type:Boolean,default:undefined},defaultOpen:Boolean,overlayClosable:{type:Boolean,default:true},escToClose:{type:Boolean,default:true},
  popupContainer: popupContainerProp,safeArea:Boolean} as const;
