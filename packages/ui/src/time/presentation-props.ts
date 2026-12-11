import type { HTMLAttributes } from "react";

const panelKeys = [
  "editMode", "value", "modelValue", "defaultValue", "open", "defaultOpen", "disabled",
  "readOnly", "readonly", "format", "defaultFormat", "timeFields", "rangeGrouping", "use12Hours",
  "step", "min", "max", "disabledHours", "disabledMinutes", "disabledSeconds", "hideDisabledOptions",
  "disableConfirm", "showNextDay", "showNowButton", "presentation", "type", "popupContainer",
  "onUpdate:modelValue", "onUpdate:open", "onValueChange", "onChange", "onSelect", "onConfirm", "onClear", "onOpenChange",
] as const;
const wheelKeys = [
  "editMode", "open", "defaultOpen", "selectedValues", "cascade", "dynamic", "fieldNames",
  "columnsCount", "value", "modelValue", "defaultValue", "columns", "toolbar", "onOpenChange",
  "onUpdate:modelValue", "onUpdate:open", "onChange", "onConfirm", "onCancel",
] as const;
const popupKeys = [
  "editMode", "open", "defaultOpen", "onUpdate:open", "onOpenChange", "disabled", "trigger", "closeOnClickReference", "preventFocus",
  "reference", "renderReference", "children", "content", "onEscape", "getReferenceSemantics", "readUncontrolledOpen",
  "popupOffset", "unmountOnClose", "fitPopupHeight",
] as const;

type Presentation<T, K extends PropertyKey> = Omit<T, K> & Partial<Record<K, never>>;
export type TimePanelPresentationProps<T> = Presentation<T, typeof panelKeys[number]> &
  Pick<HTMLAttributes<HTMLDivElement>, "className" | "style">;
export type TimeWheelPresentationProps<T> = Presentation<T, typeof wheelKeys[number]>;
export type TimePopupPresentationProps<T> = Presentation<T, typeof popupKeys[number]>;

function filterPresentation<K extends string>(keys: readonly K[]) {
  const owned = new Set<string>(keys);
  return <T extends object>(props?: T): Omit<T, K> =>
    Object.fromEntries(Object.entries(props ?? {}).filter(([key]) => {
      const name = key.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
      return !owned.has(name);
    })) as Omit<T, K>;
}

export const panelPresentation = filterPresentation(panelKeys);
export const popupPresentation = filterPresentation(popupKeys);
export const wheelPresentation = filterPresentation(wheelKeys);
