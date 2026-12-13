import { controlShapes, type ControlShape } from "../utils/constants";
import { fieldLoadingProps } from "../field-decorator/props";
import { inputProps } from "../input/props";
import type { SearchField } from "./useSearchControl";

export const searchShapes = controlShapes;
export type SearchShape = ControlShape;
export const searchProps = {
  ...fieldLoadingProps,
  readPretty: inputProps.readPretty,
  emptyValues: inputProps.emptyValues,
  emptyText: inputProps.emptyText,
  emptyValue: inputProps.emptyValue,
  value: inputProps.value,
  defaultValue: inputProps.defaultValue,
  field: String,
  defaultField: String,
  model: Object,
  selectStyle: Object,
  recentSearches: { type: Array, default: (): string[] => [] },
  maxSearchHistoryCount: { type: Number, default: 5 },
  editMode: { type: String, default: "direct", validator: (mode: string) => mode === "direct" || mode === "popup" },
  fields: { type: Array, default: (): SearchField[] => [] },
  searchButton: { type: Boolean, default: false },
  buttonText: String,
  buttonProps: Object,
  label: String,
  shape: { type: String, default: "default", validator: (value: SearchShape) => searchShapes.includes(value) },
  background: String,
  inputBackground: String,
  actionText: String,
  actionType: { type: String, default: "cancel" },
  showAction: Boolean,
  searchIcon: { type: String, default: "search" },
  modelModifiers: inputProps.modelModifiers,
  type: inputProps.type,
  ariaLabel: inputProps.ariaLabel,
  placeholder: inputProps.placeholder,
  maxLength: inputProps.maxLength,
  readOnly: inputProps.readOnly,
  disabled: inputProps.disabled,
  autoFocus: inputProps.autoFocus,
  enterKeyHint: inputProps.enterKeyHint,
  size: inputProps.size,
  variant: { ...inputProps.variant, default: "outline" },
  status: inputProps.status,
  clearable: inputProps.clearable,
  error: inputProps.error,
} as const;
