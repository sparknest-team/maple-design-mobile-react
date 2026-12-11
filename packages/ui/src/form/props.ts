import { fieldEditModeProp } from "../_components/field-edit-mode";
import { componentSizes, type ComponentSize } from "../utils/constants";
import type { FormProps, FormItemProps } from "./Form";

const inherited = { type: Boolean, default: undefined } as const;
const layoutProps = {
  layout: String,
  contentAlign: String,
  labelAlign: String,
  labelColProps: Object,
  wrapperColProps: Object,
  labelColStyle: Object,
  wrapperColStyle: Object,
  labelColFlex: [Number, String],
} as const;

const fieldProps = {
  editMode: fieldEditModeProp,
  readPretty: inherited,
  emptyValues: { type: Array, default: undefined },
  emptyText: { type: String, default: undefined },
  readOnly: inherited,
  disabled: inherited,
  size: { type: String, validator: (value: ComponentSize) => componentSizes.includes(value) },
} as const;

function isRule(value: unknown) {
  return typeof value === "function" || (value !== null && typeof value === "object" &&
    "safeParseAsync" in value && typeof value.safeParseAsync === "function");
}
function isRuleList(value: unknown) {
  return Array.isArray(value) ? value.every(isRule) : isRule(value);
}
function isRuleMap(value: unknown) {
  return !!value && typeof value === "object" && !Array.isArray(value) && Object.values(value).every(isRuleList);
}

export const formProps = {
  ...fieldProps,
  ...layoutProps,
  layout: { type: String, default: "vertical" },
  contentAlign: { type: String, default: "start" },
  labelAlign: { type: String, default: "end" },
  labelColProps: { type: Object, default: () => ({ span: 5, offset: 0 }) },
  wrapperColProps: { type: Object, default: () => ({ span: 19, offset: 0 }) },
  autoLabelWidth: { type: Boolean, default: false },
  itemDivider: Boolean,
  model: Object,
  rules: { type: Object, validator: isRuleMap },
  id: String,
  scrollToError: String,
  scrollToErrorOffsetY: { type: [String, Number], default: 0 },
} as const satisfies Partial<Record<keyof FormProps, unknown>>;

export const formItemProps = {
  ...fieldProps,
  ...layoutProps,
  tooltip: String,
  showColon: { type: Boolean, default: false },
  contentClass: [String, Array, Object],
  contentFlex: { type: Boolean, default: true },
  labelComponent: { type: String, default: "label" },
  htmlFor: String,
  asteriskPosition: { type: String, default: "start" },
  field: { type: String, default: "" },
  label: String,
  noStyle: Boolean,
  help: String,
  extra: String,
  required: Boolean,
  rules: { type: [Array, Function, Object], validator: isRuleList },
  validateStatus: String,
  validateTrigger: { type: [String, Array], default: "change" },
  hideLabel: Boolean,
  hideAsterisk: Boolean,
  rowProps: Object,
  rowClass: [String, Array, Object],
  feedback: Boolean,
} as const satisfies Partial<Record<keyof FormItemProps, unknown>>;
