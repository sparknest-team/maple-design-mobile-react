import { componentSizes, type ComponentSize } from "../utils/constants";

export const fieldEditModeProp = { type: String, default: undefined, validator: (mode: string) => ["direct", "popup"].includes(mode) } as const;

export function fieldReadClass(size?: unknown, formSize?: ComponentSize, extraClassName?: string) {
  const resolvedSize = componentSizes.find(item => item === size) ?? formSize ?? "md";
  return ["mp-field-presentation__read", "mp-field-presentation__read--size-" + resolvedSize, extraClassName]
    .filter(Boolean)
    .join(" ");
}
