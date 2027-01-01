import { useCallback, useEffect, useRef, useState } from "react";
import { useControlledWarning } from "../../_utils/use-controlled-warning";
import {
  composeCommittedValue,
  dataToScope,
  hasScopedValueChanged,
  mergeDefinedFields,
} from "../core/value-model";
import type { MapPoiKey, MapValue } from "../types";
import { useLatest } from "./defaults";

export interface UseMapValueOptions {
  componentName: string;
  controlledValue: MapValue | null | undefined;
  defaultValue: MapValue | null | undefined;
  scope: MapPoiKey[];
  alias: Record<MapPoiKey, string>;
  hasOnChange: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  readPretty?: boolean;
  syncDraftOnControlledChange?: boolean;
  cloneInitial?: (value: MapValue) => MapValue;
}

export function useMapValue({
  componentName,
  controlledValue,
  defaultValue,
  scope,
  alias,
  hasOnChange,
  disabled,
  readOnly,
  readPretty,
  syncDraftOnControlledChange = false,
  cloneInitial,
}: UseMapValueOptions) {
  const isControlled = controlledValue !== undefined;
  useControlledWarning({
    component: componentName,
    controlled: isControlled,
    hasOnChange,
    interactive: !disabled && !readOnly && !readPretty,
  });

  const [localValue, setLocalValue] = useState<MapValue | null>(() =>
    defaultValue ? (cloneInitial ? cloneInitial(defaultValue) : mergeDefinedFields(defaultValue)) : null,
  );
  const currentValue = isControlled ? (controlledValue ?? null) : localValue;

  const [prevControlled, setPrevControlled] = useState(controlledValue);
  const [draftState, setDraftState] = useState<MapValue>(() =>
    dataToScope({ origin: currentValue, scope, alias }),
  );
  if (controlledValue !== prevControlled) {
    const wasDefined = prevControlled !== undefined;
    setPrevControlled(controlledValue);
    if (wasDefined && controlledValue === undefined) {
      setLocalValue(null);
    }
    if (
      syncDraftOnControlledChange &&
      isControlled &&
      hasScopedValueChanged(prevControlled, controlledValue, scope, alias)
    ) {
      setDraftState(dataToScope({ origin: controlledValue, scope, alias }));
    }
  }

  const draftRef = useRef<MapValue>(draftState);
  useEffect(() => {
    draftRef.current = draftState;
  }, [draftState]);

  const latest = useLatest({ currentValue, scope, alias });

  const updateDraft = useCallback((next: MapValue) => {
    draftRef.current = next;
    setDraftState(next);
  }, []);

  const buildCommit = useCallback(
    (nextDraft: MapValue) => {
      const copy = { ...nextDraft };
      draftRef.current = copy;
      setDraftState(copy);
      const st = latest.current;
      return composeCommittedValue({
        previous: st.currentValue,
        draft: copy,
        scope: st.scope,
        alias: st.alias,
      });
    },
    [latest],
  );

  const commitLocal = useCallback((next: MapValue | null | undefined) => {
    setLocalValue(next ?? null);
  }, []);

  return {
    isControlled,
    currentValue,
    draftState,
    draftRef,
    updateDraft,
    buildCommit,
    commitLocal,
  };
}
