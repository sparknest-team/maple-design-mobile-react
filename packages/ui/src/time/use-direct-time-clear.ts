import { useRef } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { cloneEditorValue, sameEditorSnapshot } from "../_components/clone-editor-value";

interface ClearField<T> {
  value: T;
  canClear: () => boolean;
  resolve: () => T;
  apply: (value: T) => void;
}

export function useDirectTimeClear<T>(field: ClearField<T>) {
  const current = useRef<ClearField<T> | null>(null);
  useLayoutEffect(() => {
    current.current = field;
    return () => { current.current = null; };
  });

  return () => {
    const original = current.current;
    if (!original?.canClear()) return;
    const previous = cloneEditorValue(original.value);
    const next = original.resolve();
    // The empty-value callback may synchronously change or remove the field.
    const latest = current.current;
    if (!latest?.canClear() || !sameEditorSnapshot(latest.value, previous)) return;
    latest.apply(next);
  };
}
