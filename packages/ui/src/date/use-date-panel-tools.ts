import { useRef, useState, type ReactNode } from "react";
import { cloneEditorValue } from "../_components/clone-editor-value";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { isDateSelectionValid, type DateRules } from "./date-rules";
import {
  outputDateValue,
  parseDateValue,
  sameDateSelection,
} from "./date-value";
import type { DateSelection } from "./use-date-selection";
export interface DateShortcut {
  label: string | number | (() => ReactNode);
  value: DateSelection | (() => DateSelection);
  format?: string;
  disabled?: boolean;
}
export type DateShortcutsPosition = "left" | "bottom" | "right";
interface Options extends DateRules {
  range?: boolean;
  multiple?: boolean;
  blocked?: boolean;
  canInteract?: () => boolean;
  previewShortcut?: boolean;
  value: DateSelection;
  pickerValue?: DateSelection;
  defaultPickerValue?: DateSelection;
  valid: (value: DateSelection) => boolean;
  select: (value: DateSelection) => boolean;
  onShortcut: (shortcut: DateShortcut) => void;
  onNavigate: (value: DateSelection) => void;
}
function monthsBetweenPanels(type: Options["type"]) {
  return type === "year"
    ? 120
    : type === "month" || type === "quarter"
      ? 12
      : 1;
}
function initialViewport(options: Options): DateSelection {
  const first = options.defaultPickerValue ?? options.value;
  const values = Array.isArray(first) ? first : [first];
  const point = parseDateValue(values[0], options);
  const anchor =
    point ?? parseDateValue(new Date(), options) ?? parseDateValue(new Date())!;
  if (!options.range)
    return point ? values[0] : outputDateValue(anchor.toDate(), options);
  if (
    options.defaultPickerValue !== undefined &&
    values.length === 2 &&
    point && parseDateValue(values[1], options)
  )
    return cloneEditorValue(values);
  return [
    outputDateValue(anchor.toDate(), options),
    outputDateValue(
      anchor.add(monthsBetweenPanels(options.type), "month").toDate(),
      options,
    ),
  ];
}
export function useDatePanelTools(options: Options) {
  const [local, setLocal] = useState(() =>
    cloneEditorValue(initialViewport(options)),
  );
  const [previewValue, setPreview] = useState<DateSelection>();
  const guard = useRef(0);
  const actual =
    options.pickerValue !== undefined ? options.pickerValue : local;
  const committed = useRef<{ options: Options; actual: DateSelection } | null>(null);
  useLayoutEffect(() => {
    committed.current = { options, actual };
    return () => { committed.current = null; };
  });
  const visible =
    previewValue !== undefined &&
    !options.blocked &&
    options.valid(previewValue);
  function shortcutViewport(value: DateSelection, options: Options): DateSelection {
    if (!Array.isArray(value)) return cloneEditorValue(value);
    if (!options.range) return cloneEditorValue(value[0]);
    const start = parseDateValue(value[0], options),
      end = parseDateValue(value[1], options);
    const next = start?.add(monthsBetweenPanels(options.type), "month");
    if (next && end?.isBefore(next.valueOf(), "month"))
      return [
        cloneEditorValue(value[0]),
        outputDateValue(next.toDate(), options),
      ];
    return cloneEditorValue(value);
  }
  function candidate(shortcut: DateShortcut) {
    if (shortcut.disabled || options.blocked) return undefined;
    try {
      const source =
        typeof shortcut.value === "function"
          ? shortcut.value()
          : shortcut.value;
      function convert(part: Exclude<DateSelection, unknown[]>) {
        const point = parseDateValue(part, {
          ...options,
          valueFormat: shortcut.format ?? options.valueFormat,
        });
        return point ? outputDateValue(point.toDate(), options) : undefined;
      }
      const value = Array.isArray(source)
        ? source.map(convert)
        : convert(source);
      return isDateSelectionValid(
        value,
        options,
        options.range,
        options.multiple,
      ) && options.valid(value)
        ? value
        : undefined;
    } catch {
      return undefined;
    }
  }
  function endPreview() {
    const revision = ++guard.current;
    setPreview(undefined);
    queueMicrotask(() => {
      if (guard.current === revision) guard.current = 0;
    });
  }
  function preview(shortcut?: DateShortcut) {
    if (options.canInteract?.() === false) return;
    endPreview();
    if (shortcut && options.previewShortcut !== false)
      setPreview(cloneEditorValue(candidate(shortcut)));
  }
  function choose(shortcut: DateShortcut) {
    if (options.canInteract?.() === false) return false;
    const value = candidate(shortcut);
    if (value === undefined) return false;
    endPreview();
    if (!options.select(value)) return false;
    const current = committed.current;
    if (current) {
      setViewport(shortcutViewport(value, current.options));
      const latest = committed.current?.options;
      if (latest?.canInteract?.() !== false) latest?.onShortcut(shortcut);
    }
    return true;
  }
  function setViewport(value: DateSelection) {
    const current = committed.current;
    if (!current) return false;
    const { options, actual } = current;
    if (options.blocked || options.canInteract?.() === false || sameDateSelection(value, actual, options)) return false;
    const values = Array.isArray(value) ? value : [value];
    if (
      !values.length ||
      Array.from(values).some((v) => !parseDateValue(v, options)) ||
      (options.range && (!Array.isArray(value) || value.length !== 2))
    )
      return false;
    if (options.pickerValue === undefined) {
      const next = cloneEditorValue(value);
      current.actual = next;
      setLocal(next);
    }
    options.onNavigate(cloneEditorValue(value));
    return true;
  }
  return {
    pickerValue: visible ? shortcutViewport(previewValue, options) : cloneEditorValue(actual),
    readPickerValue: () => visible ? shortcutViewport(previewValue, options) : committed.current?.actual ?? actual,
    displayValue: visible ? previewValue : options.value,
    preview,
    candidate,
    choose,
    navigate: (value: DateSelection) => !guard.current && setViewport(value),
    reveal(value: DateSelection) {
      endPreview();
      return setViewport(value);
    },
    endPreview,
  };
}
