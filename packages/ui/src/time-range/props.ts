import { timeProps, timePickerProps } from "../time/props";
import type { TimeRangeProps } from "./TimeRange";
import type { TimeRangePickerProps } from "./TimeRangePicker";

const rangeGrouping = {type:String,default:"part"} as const;
export const timeRangePickerProps = {
  ...timePickerProps, rangeGrouping, value:Array, defaultValue:Array,
  presentation:{type:String,default:"picker"}, showNextDay:Boolean,
} as const satisfies Partial<Record<keyof TimeRangePickerProps,unknown>>;
const {timePickerProps:_singlePanel,...common}=timeProps;
export const timeRangeProps = {
  ...common, rangeGrouping, value:Array, defaultValue:Array, showNextDay:Boolean, panelType:{type:String,default:"picker"},
  timeRangePickerProps:Object, placeholder:[String,Array], separator:{type:String,default:" ~ "},
} as const satisfies Partial<Record<keyof TimeRangeProps,unknown>>;
