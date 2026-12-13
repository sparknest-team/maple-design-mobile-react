import { componentSizeProp } from "../_utils/component-size-prop";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { fieldLoadingProps, fieldStatusProp, fieldVariantProp } from "../field-decorator/props";
import { triggerProps } from "../trigger/props";
import type { ReactNode } from "react";
import type { SelectProps, SelectInstance, SelectSlots } from "../select";
import type { OptionsLoader } from "../utils/use-option-source";

export interface PeopleSelectOption {
  value: string;
  label: string;
  avatar?: string;
  mobile?: string;
  disabled?: boolean;
}
export type PeopleSelectValue = string | string[] | null;
export type PeopleSelectOptionsLoader = OptionsLoader<PeopleSelectOption>;
export type PeopleSelectInstance = SelectInstance;
export type PeopleSelectAction = (person: PeopleSelectOption) => void | Promise<unknown>;
export type PeopleSelectFallbackOption = boolean | ((value: string) => PeopleSelectOption);
export interface PeopleSelectActionScope { person: PeopleSelectOption; disabled: boolean }
export type PeopleSelectRenderActions = (scope: PeopleSelectActionScope) => ReactNode;
export interface PeopleSelectReadScope {
  value: PeopleSelectValue;
  person: PeopleSelectOption;
  people?: readonly PeopleSelectOption[];
  text: string;
}
export interface PeopleSelectProps extends Omit<SelectProps, "options" | "value" | "defaultValue" | "onValueChange" | "onChange" | "onLoadError" |
  "fallbackOption" | "renderRead" | "renderLabel" | "renderOption" | "fieldNames" | "creatable" | "emptyValue"> {
  options?: readonly PeopleSelectOption[] | PeopleSelectOptionsLoader;
  value?: PeopleSelectValue;
  defaultValue?: PeopleSelectValue;
  emptyValue?: PeopleSelectValue | (() => PeopleSelectValue);
  onValueChange?: (value: PeopleSelectValue) => void;
  onChange?: (value: PeopleSelectValue) => void;
  onLoadError?: (error: unknown, source: "options") => void;
  isLabel?: boolean;
  label?: string;
  defaultText?: string;
  fallbackOption?: PeopleSelectFallbackOption;
  showAvatar?: boolean;
  showPhone?: boolean;
  showChat?: boolean;
  call?: PeopleSelectAction;
  chat?: PeopleSelectAction;
  onActionError?: (error: unknown, action: "call" | "chat") => void;
  renderActions?: PeopleSelectRenderActions;
  renderRead?: (scope: PeopleSelectReadScope) => ReactNode;
  renderLabel?: (person: PeopleSelectOption) => ReactNode;
  renderOption?: (person: PeopleSelectOption) => ReactNode;
}

export type PeopleSelectExpose = PeopleSelectInstance;
export type PeopleSelectEmits = Pick<PeopleSelectProps,
  "onValueChange" | "onChange" | "onOpenChange" | "onClear" | "onSearch" | "onLoadError" | "onActionError"
>;
export type PeopleSelectSlots = Pick<PeopleSelectProps, keyof SelectSlots | "renderActions">;

const inheritedBoolean = { type: Boolean, default: undefined } as const;
export const peopleSelectProps = {
  ...fieldLoadingProps,
  needConfirm: inheritedBoolean,
  editMode: fieldEditModeProp,
  readPretty: inheritedBoolean,
  emptyValues: { type: Array, default: undefined },
  emptyText: { type: String, default: undefined },
  emptyValue: { type: [String, Number, Boolean, Object, Array, Function], default: undefined },
  beforeCommit: Function,
  open: inheritedBoolean,
  defaultOpen: Boolean,
  popupContainer: triggerProps.popupContainer,
  fallbackOption: { type: [Boolean, Function], default: true },
  renderActions: Function,
  showPhone: Boolean,
  showChat: Boolean,
  call: Function,
  chat: Function,
  showAvatar: { type: Boolean, default: true },
  disabled: inheritedBoolean,
  readOnly: inheritedBoolean,
  size: componentSizeProp,
  variant: { ...fieldVariantProp, default: undefined },
  status: fieldStatusProp,
  error: inheritedBoolean,
  options: { type: [Array, Function], default: undefined },
  filterable: { type: Boolean, default: true },
  filterOption: { type: [Boolean, Function], default: undefined },
  caseSensitive: { type: Boolean, default: false },
  searchFields: { type: Array, default: (): ["label"] => ["label"] },
  searchDelay: { type: Number, default: 500, validator: (delay: number) => Number.isFinite(delay) && delay >= 0 },
  name: { type: String },
  defaultText: { type: String, default: "-" },
  multiple: { type: Boolean, default: false },
  value: { type: [String, Array], default: undefined },
  defaultValue: { type: [String, Array], default: ({ multiple = false } = {}): string | string[] => multiple ? [] : "" },
  isLabel: { type: Boolean, default: false },
  clearable: { type: Boolean, default: false },
  label: { type: String, default: "" },
  placeholder: { type: String },
} as const satisfies Partial<Record<keyof PeopleSelectProps, unknown>>;
