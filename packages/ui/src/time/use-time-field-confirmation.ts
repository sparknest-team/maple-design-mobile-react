import { useRef } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";

export function useTimeFieldConfirmation(open: boolean, model: string | string[]) {
  const modelKey = JSON.stringify(model);
  const previousModel = useRef(modelKey);
  const accepted = useRef<string | null>(null);

  useLayoutEffect(() => {
    if (!open || (previousModel.current !== modelKey && accepted.current !== modelKey)) {
      accepted.current = null;
    }
    previousModel.current = modelKey;
  }, [open, modelKey]);

  return {
    select() { accepted.current = null; },
    confirm(value: string | string[]) {
      if (!open || accepted.current !== null) return false;
      accepted.current = JSON.stringify(value);
      return true;
    },
  };
}
