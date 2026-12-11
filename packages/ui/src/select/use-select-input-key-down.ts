import { useRef, type KeyboardEvent } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";

type InputKeyHandler<Field extends HTMLInputElement | HTMLTextAreaElement> = (event: KeyboardEvent<Field>) => void;

export function useSelectInputKeyDown<Field extends HTMLInputElement | HTMLTextAreaElement>(
  open: boolean,
  readActiveKey: (event: KeyboardEvent<Field>) => string | undefined,
  onKeyDown: InputKeyHandler<Field> | undefined,
  handleKeyDown: InputKeyHandler<Field>,
  composing?: { readonly current: boolean },
): InputKeyHandler<Field> {
  const opening = useRef<object | undefined>(undefined);
  const committed = useRef<{ readActiveKey: typeof readActiveKey; handleKeyDown: InputKeyHandler<Field> } | null>(null);
  useLayoutEffect(() => {
    opening.current = {};
    return () => { opening.current = undefined; };
  }, [open]);
  useLayoutEffect(() => {
    committed.current = { readActiveKey, handleKeyDown };
    return () => { committed.current = null; };
  });

  return event => {
    const session = opening.current;
    const wasComposing = composing?.current;
    const key = committed.current?.readActiveKey(event);
    onKeyDown?.(event);
    const current = committed.current;
    if (!current || opening.current !== session || wasComposing || composing?.current ||
      event.nativeEvent.isComposing || event.keyCode === 229) return;
    // Keep Enter tied to the candidate it would have submitted before the callback.
    if (event.key === "Enter" && key !== current.readActiveKey(event)) {
      if (open) event.preventDefault();
      return;
    }
    current.handleKeyDown(event);
  };
}
