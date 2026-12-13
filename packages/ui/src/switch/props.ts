import { fieldEditModeProp } from "../_components/field-edit-mode";
import { triggerProps } from "../trigger/props";
import { controlShapes, semanticStatuses, type SemanticStatus } from "../utils/constants";
import type { SwitchProps } from "./Switch";

const valueTypes = [String, Number, Boolean] as const;
const optionalBoolean = { type: Boolean, default: undefined } as const;

export const switchProps = {
  value: { type: valueTypes, default: undefined },
  defaultValue: { type: valueTypes, default: undefined },
  checkedValue: { type: valueTypes, default: true },
  uncheckedValue: { type: valueTypes, default: false },
  readOnly: optionalBoolean,
  disabled: optionalBoolean,
  loading: Boolean,
  shape: { type: String, default: "default", validator: (value: string) => controlShapes.includes(value as typeof controlShapes[number]) },
  variant: { type: String, default: "default", validator: (value: string) => ["default", "outline", "tonal", "line"].includes(value) },
  size: { type: String, validator: (value: string) => ["sm", "md", "lg"].includes(value) },
  status: { type: String, validator: (value: SemanticStatus) => semanticStatuses.includes(value) },
  checkedColor: String,
  uncheckedColor: String,
  loadingColor: String,
  beforeChange: Function,
  checkedText: String,
  uncheckedText: String,
  ripple: { type: Boolean, default: true },
  handleElevation: { type: [Boolean, Number], default: true },
  clearable: Boolean,
  emptyValue: { type: [String, Number, Boolean, Object, Array, Function], default: undefined },
  editMode: fieldEditModeProp,
  emptyText: { type: String, default: undefined },
  emptyValues: { type: Array, default: undefined },
  readPretty: optionalBoolean,
  beforeCommit: Function,
  open: optionalBoolean,
  defaultOpen: Boolean,
  popupContainer: triggerProps.popupContainer,
} as const satisfies Partial<Record<keyof SwitchProps, unknown>>;
