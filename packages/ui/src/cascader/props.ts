import { inputProps } from "../input/props";
import { selectProps } from "../select/props";
import { fieldLoadingProps } from "../field-decorator/props";
import type { CascaderModel } from "./use-panel";
import type { CascaderOption } from "./options";
import type { CascaderProps } from "./Cascader";
import type { CascaderPanelProps } from "./CascaderPanel";

const flag = { type: Boolean, default: false } as const;

export const cascaderPanelProps = {
  pathMode: flag,
  multiple: flag,
  value: { type: [String, Number, Object, Array] },
  defaultValue: {
    type: [String, Number, Object, Array],
    default: ({ multiple = false, pathMode = false } = {}): CascaderModel | undefined =>
      multiple ? [] : pathMode ? undefined : "",
  },
  options: { type: Array, default: (): CascaderOption[] => [] },
  expandTrigger: { type: String, default: "click" },
  checkStrictly: flag,
  loadMore: Function,
  fieldNames: Object,
  expandChild: flag,
} as const satisfies Partial<Record<keyof CascaderPanelProps, unknown>>;

export const cascaderProps = {
  ...cascaderPanelProps,
  ...fieldLoadingProps,
  options: { type: [Array, Function], default: undefined },
  needConfirm: selectProps.needConfirm,
  openTriggerTarget: selectProps.openTriggerTarget,
  caseSensitive: flag,
  searchFields: selectProps.searchFields,
  clearable: flag,
  editMode: selectProps.editMode,
  readPretty: inputProps.readPretty,
  emptyValues: inputProps.emptyValues,
  emptyText: inputProps.emptyText,
  beforeCommit: Function,
  open: selectProps.open,
  defaultOpen: flag,
  popupContainer: selectProps.popupContainer,
  emptyValue: { type: [String, Number, Object, Array, Function], default: undefined },
  showTags: selectProps.showTags,
  separator: selectProps.separator,
  textAlign: String,
  autoFitPopupWidth: flag,
  hint: selectProps.hint,
  line: selectProps.line,
  textColor: String,
  focusColor: String,
  blurColor: String,
  readOnly: inputProps.readOnly,
  variant: inputProps.variant,
  disabled: inputProps.disabled,
  error: inputProps.error,
  size: inputProps.size,
  filterable: { type: Boolean, default: selectProps.filterable.default },
  inputValue: { type: String, default: undefined },
  defaultInputValue: selectProps.defaultInputValue,
  placeholder: String,
  filterOption: Function,
  maxTagCount: selectProps.maxTagCount,
  formatLabel: Function,
  triggerProps: Object,
  searchOptionOnlyLabel: flag,
  searchDelay: selectProps.searchDelay,
  fallbackOption: selectProps.fallbackOption,
  tagNowrap: flag,
  virtualListProps: Object,
} as const satisfies Partial<Record<keyof CascaderProps, unknown>>;
