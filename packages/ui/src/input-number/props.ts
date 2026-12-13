import { textFieldProps } from "../input/text-field-props";
import { fieldLoadingProps } from "../field-decorator/props";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { isValidNumberMax, isValidNumberMin } from "./number-value";

export const inputNumberModes = ["embed","button","input"] as const;
export const inputNumberModelEvents = ["change","input"] as const;
export const inputNumberProps = {
  value: Number, defaultValue: Number, mode: { type: String, default: "embed", validator: (value: typeof inputNumberModes[number]) => inputNumberModes.includes(value) },
  modelEvent: { type: String, default: "change", validator: (value: typeof inputNumberModelEvents[number]) => inputNumberModelEvents.includes(value) },
  step: { type: Number, default: 1, validator: (value: number) => Number.isFinite(value) && value > 0 },
  precision: { type: Number, validator: (value: number) => Number.isInteger(value) && value >= 0 && value <= 100 },
  min: { type: Number, default: -Infinity, validator: (value: number, props: {max?: number} = {}) =>
    isValidNumberMin(value) && (!isValidNumberMax(props.max) || value <= props.max) },
  max: { type: Number, default: Infinity, validator: (value: number, props: {min?: number} = {}) =>
    isValidNumberMax(value) && (!isValidNumberMin(props.min) || value >= props.min) },
  disableInput: Boolean, disableIncrement: Boolean, disableDecrement: Boolean,
  incrementButton: {type:Boolean, default:true}, decrementButton: {type:Boolean, default:true}, press: {type:Boolean, default:true},
  parser: Function, formatter: Function, disabled: {type:Boolean, default:undefined}, readOnly: {type:Boolean, default:undefined},
  error: {type:Boolean, default:undefined}, size: textFieldProps.size, variant: textFieldProps.variant, status: textFieldProps.status, hint: {type:Boolean, default:undefined},
  ...fieldLoadingProps, clearable: Boolean, emptyValue: {default:undefined}, emptyValues: Array,
  placeholder: String, readPretty: {type:Boolean, default:undefined}, emptyText: String, editMode: fieldEditModeProp,
  open: {type:Boolean, default:undefined}, defaultOpen: Boolean, beforeCommit: Function, popupContainer: popupContainerProp,
} as const;
