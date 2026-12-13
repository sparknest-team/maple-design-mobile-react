import { componentSizeProp } from "../_utils/component-size-prop";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { fieldStatusProp, fieldVariantProp } from "../field-decorator/props";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type { MentionProps } from "./Mention";
export type MentionEmits=Pick<MentionProps,"onValueChange"|"onChange"|"onSearch"|"onSelect"|"onClear"|"onLoadError"|"onFocus"|"onBlur"|"onOpenChange">;
export type MentionSlots=Pick<MentionProps,"renderOption"|"renderRead"|"renderClearIcon"|"leading"|"suffix">;

const inherited={type:Boolean,default:undefined} as const;
export const mentionProps={
  minSearchLength:{type:Number,default:0,validator:(n:number)=>Number.isInteger(n)&&n>=0},
  searchDelay:{type:Number,default:0,validator:(n:number)=>Number.isFinite(n)&&n>=0},
  autoCommitSingle:Boolean,readOnly:inherited,disabled:inherited,loading:Boolean,
  placeholder:String,size:componentSizeProp,variant:{...fieldVariantProp,default:undefined},status:fieldStatusProp,error:inherited,
  editMode: fieldEditModeProp,openTriggerTarget:{type:String,default:"field"},readPretty:inherited,emptyText:String,
  emptyValues:Array,beforeCommit:Function,open:inherited,defaultOpen:Boolean,popupContainer: popupContainerProp,
  value:String,defaultValue:{type:String,default:""},emptyValue:{default:undefined},clearable:Boolean,
  type:{type:String,default:"input"},prefix:{type:[String,Array],default:"@"},split:{type:String,default:" "},
  options:[Array,Function],atomic:Boolean,fallbackOption:Function,
} as const satisfies Partial<Record<keyof MentionProps,unknown>>;
