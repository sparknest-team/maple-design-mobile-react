import { createContext, useContext } from "react";
import type { InputGroupProps, InputProps } from "./props";
export const InputGroupContext = createContext<InputGroupProps | null>(null);
export function useInputGroup(
  props: Pick<
    InputProps,
    "size" | "variant" | "disabled" | "readOnly" | "hint"
  >,
) {
  const group = useContext(InputGroupContext);
  return {
    size: props.size ?? group?.size ?? "md",
    variant: props.variant ?? group?.variant ?? "outline",
    disabled: props.disabled ?? group?.disabled ?? false,
    readOnly: props.readOnly ?? group?.readOnly ?? false,
    hint: props.hint ?? group?.hint ?? true,
  };
}
