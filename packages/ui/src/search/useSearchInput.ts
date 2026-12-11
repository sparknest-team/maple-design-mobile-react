import { useId } from "react";
import type { InputProps } from "../input";

type NativeAttrs = Pick<InputProps, "id" | "name" | "form" | "tabIndex" | "aria-label" | "aria-hidden" | "aria-busy">;

export function useSearchInput(popupActive: boolean, native: NativeAttrs,
  ariaLabel?: string, label?: string, loading?: boolean) {
  const generated = "search-" + useId();
  const id = native.id ?? generated;
  const attrs: NativeAttrs = {
    ...native,
    "aria-label": ariaLabel ?? native["aria-label"] ?? label,
    "aria-busy": loading || native["aria-busy"],
  };
  const reference: NativeAttrs = {
    ...attrs,
    id: popupActive ? generated + "-reference" : id,
    "aria-hidden": popupActive ? true : attrs["aria-hidden"],
    tabIndex: popupActive ? -1 : attrs.tabIndex,
  };
  const popup: NativeAttrs = {
    ...attrs,
    id: popupActive ? id : generated + "-history",
    name: undefined,
    form: popupActive ? attrs.form : "",
    "aria-hidden": popupActive ? attrs["aria-hidden"] : true,
    tabIndex: popupActive ? attrs.tabIndex : -1,
  };
  return { reference, popup };
}
