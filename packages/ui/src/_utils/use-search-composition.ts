import { useRef, useState, type InputHTMLAttributes } from "react";
import { useLayoutEffect } from "./use-layout-effect";

export function useSearchComposition(value: string, blocked: boolean, commit: (next: string) => void, open = true) {
  const composing = useRef(false);
  const duplicate = useRef<string | undefined>(undefined);
  const [draft, setDraft] = useState<string>();
  useLayoutEffect(() => {
    if (!composing.current) return;
    composing.current = false;
    setDraft(undefined);
  }, [blocked, open, value]);

  const inputProps: Pick<InputHTMLAttributes<HTMLInputElement>, "value" | "onCompositionStart" | "onCompositionEnd" | "onChange"> = {
    value: draft ?? value,
    onCompositionStart(event) {
      if (blocked) return;
      composing.current = true;
      duplicate.current = undefined;
      setDraft(event.currentTarget.value);
    },
    onCompositionEnd(event) {
      const next = event.currentTarget.value;
      duplicate.current = next;
      if (!composing.current || blocked) {
        event.currentTarget.value = value;
        return;
      }
      composing.current = false;
      setDraft(undefined);
      commit(next);
    },
    onChange(event) {
      if (blocked) return;
      const next = event.currentTarget.value;
      if (composing.current) {
        setDraft(next);
        return;
      }
      if ((event.nativeEvent as InputEvent).isComposing) return;
      const repeated = duplicate.current === next;
      duplicate.current = undefined;
      if (!repeated) commit(next);
    },
  };
  return { composing, inputProps };
}
