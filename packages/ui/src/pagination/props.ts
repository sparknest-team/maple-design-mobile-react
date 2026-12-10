import { componentSizes } from "@maple-design/shared-react";
const positive = (value: number) => Number.isSafeInteger(value) && value > 0;
export const paginationProps = {
  total: {
    type: Number,
    required: true,
    validator: (value: number) => Number.isSafeInteger(value) && value >= 0,
  },
  modelValue: { type: Number, validator: positive },
  defaultValue: { type: Number, default: 1, validator: positive },
  pageSize: { type: Number, validator: positive },
  defaultPageSize: { type: Number, default: 10, validator: positive },
  disabled: Boolean,
  hideOnSinglePage: Boolean,
  simple: Boolean,
  showTotal: Boolean,
  showMore: Boolean,
  showJumper: Boolean,
  showPageSize: Boolean,
  pageSizeOptions: {
    type: Array,
    default: () => [10, 20, 30, 40, 50],
    validator: (values: number[]) =>
      values.length > 0 && values.every(positive),
  },
  pageSizeProps: Object,
  size: {
    type: String,
    default: "md",
    validator: (value: (typeof componentSizes)[number]) =>
      componentSizes.includes(value),
  },
  pageItemStyle: Object,
  activePageItemStyle: Object,
  baseSize: {
    type: Number,
    default: 6,
    validator: (value: number) => positive(value) && value <= 201,
  },
  bufferSize: {
    type: Number,
    default: 2,
    validator: (value: number) =>
      Number.isSafeInteger(value) && value >= 0 && value <= 100,
  },
  elevation: { type: [Boolean, Number], default: false },
  responsive: { type: Boolean, default: true },
  compactBreakpoint: { type: Number, default: 480, validator: positive },
  autoAdjust: { type: Boolean, default: true },
} as const;
