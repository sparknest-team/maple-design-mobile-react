import { componentSizes, type ComponentSize } from "../utils/constants";

export const componentSizeProp = {
  type: String,
  validator: (value: unknown) => componentSizes.includes(value as ComponentSize),
} as const;
