import { popupContainerProp } from "../_utils/popup-container-prop";
export const navMenuProps={
  activeItem:{type:[String,Number],default:undefined},defaultActiveItem:{type:[String,Number],default:null},
  mode:{type:String,default:"horizontal",validator:(value:string)=>value==="horizontal"},
  size:{type:String,default:"md",validator:(value:string)=>["xs","sm","md","lg","xl"].includes(value)},
  disabled:Boolean,popupContainer: popupContainerProp,popupClass:String,overlay:{type:Boolean,default:true},
  overlayClosable:{type:Boolean,default:true},lockScroll:{type:Boolean,default:true},escToClose:{type:Boolean,default:true},zIndex:Number,
} as const;
export const navMenuItemProps={
  name:[String,Number],label:[String,Number,Object,Array,Function],options:{type:Array,default:()=>[]},
  value:{type:[String,Number],default:undefined},defaultValue:{type:[String,Number],default:null},fieldNames:Object,
  highlight:{type:Boolean,default:undefined},disabled:{type:Boolean,default:undefined},open:{type:Boolean,default:undefined},
  defaultOpen:Boolean,hideOnSelect:{type:Boolean,default:true},unmountOnClose:{type:Boolean,default:false},
  popupContainer:navMenuProps.popupContainer,popupClass:String,popupStyle:Object,popupLayout:{type:String,default:"full-width"},
  optionsMode:{type:String,default:"vertical"},
} as const;
