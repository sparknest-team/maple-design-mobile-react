import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { inputProps } from "../input/props";
import { fieldLoadingProps } from "../field-decorator/props";
import type { SelectTriggerOptions } from "../select/DirectSelect";
import type { AutoCompleteInstance, AutoCompleteProps } from "./AutoComplete";

export type AutoCompleteExpose = AutoCompleteInstance;
export type AutoCompleteTriggerOptions = SelectTriggerOptions;
export type AutoCompleteEmits = Pick<AutoCompleteProps, "onKeyDown" | "onLoadError" | "onInput" | "onValueChange" | "onChange" |
  "onCommit" | "onSearch" | "onSelect" | "onClear" | "onFocus" | "onBlur" | "onOpenChange" |
  "onDropdownScroll" | "onDropdownReachBottom">;
export type AutoCompleteSlots = Pick<AutoCompleteProps, "renderEmpty" | "renderOption" | "footer" |
  "prefix" | "suffix" | "renderClearIcon" | "renderRead">;
const inherit = {type:Boolean,default:undefined} as const;
export const autoCompleteProps = {
  ...fieldLoadingProps, needConfirm:inherit, searchDelay:{type:Number,default:250},
  editMode: fieldEditModeProp, openTriggerTarget:{type:String,default:"field"}, readPretty:inherit, emptyValues:Array,
  emptyText:String, open:inherit, defaultOpen:Boolean, beforeCommit:Function,
  emptyValue:{default:undefined}, value:String, defaultValue:{type:String,default:""},
  options:[Array,Function], fieldNames:Object, filterOption:{type:[Boolean,Function],default:undefined},
  caseSensitive:Boolean, searchFields:{type:Array,default:()=>["label"]}, popupContainer: popupContainerProp,
  shouldOpen:{type:Function,default:(text:string)=>text.length>0}, triggerProps:Object, virtualListProps:Object,
  variant:inputProps.variant, size:inputProps.size, hint:inputProps.hint, line:inputProps.line,
  textColor:String, focusColor:String, blurColor:String, enterKeyHint:String, ariaLabel:String,
  clearable:inputProps.clearable, disabled:inherit, readOnly:inherit, error:inherit, placeholder:String,
  maxLength:inputProps.maxLength, showWordLimit:inputProps.showWordLimit, wordLength:Function, wordSlice:Function,
} as const satisfies Partial<Record<keyof AutoCompleteProps,unknown>>;
