import { useRef, useState } from "react";
import { useLayoutEffect } from "../../_utils/use-layout-effect";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../../_utils/use-fieldset-disabled";

export function useDirectPickerOpen(
  suppliedOpen: boolean | undefined,
  defaultOpen: boolean | undefined,
  disabled: boolean,
  onOpenChange: ((open: boolean) => void) | undefined,
  direct = true,
) {
  const [reference, setReference] = useState<HTMLDivElement | null>(null);
  const disabledByFieldset = useFieldsetDisabled(reference);
  const unavailable = disabled || (direct && (!reference || disabledByFieldset));
  const canInteract = () => !unavailable && (!direct || !fieldsetDisablesControl(reference));
  const [localOpen, setLocalOpen] = useState(Boolean(defaultOpen));
  const requestedOpen = suppliedOpen ?? localOpen;
  const open = !unavailable && requestedOpen;
  const wasDirectOpen = useRef(false);
  useLayoutEffect(() => {
    const close = direct && wasDirectOpen.current && unavailable && requestedOpen;
    wasDirectOpen.current = direct && open;
    if (close) {
      setLocalOpen(false);
      onOpenChange?.(false);
    }
  }, [direct, open, onOpenChange, requestedOpen, unavailable]);

  function setOpen(next: boolean) {
    if (next === open || (next && !canInteract())) return;
    if (suppliedOpen === undefined) setLocalOpen(next);
    onOpenChange?.(next);
  }
  return { open, setOpen, reference, setReference, disabledByFieldset, canInteract };
}
