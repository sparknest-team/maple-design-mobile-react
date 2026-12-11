import { useCallback, useSyncExternalStore } from "react";

function* ancestorFieldsets(control: HTMLElement | null) {
  let parent = control?.parentElement;
  while (parent) {
    const fieldset = parent.closest<HTMLFieldSetElement>("fieldset");
    if (!fieldset) return;
    yield fieldset;
    parent = fieldset.parentElement;
  }
}

// Check the inherited state independently of the trigger's own disabled attribute,
// which can also be set temporarily while a commit is pending.
export function fieldsetDisablesControl(control: HTMLElement | null) {
  if (!control) return false;
  for (const fieldset of ancestorFieldsets(control)) {
    if (!fieldset.disabled) continue;
    const legend = Array.from(fieldset.children).find(child => child.localName === "legend");
    if (!legend?.contains(control)) return true;
  }
  return false;
}

export function useFieldsetDisabled(control: HTMLElement | null) {
  const subscribe = useCallback((update: () => void) => {
    const Observer = control?.ownerDocument.defaultView?.MutationObserver;
    const fieldsets = Array.from(ancestorFieldsets(control));
    if (!Observer || !fieldsets.length) return () => {};
    const observer = new Observer(update);
    for (const fieldset of fieldsets) {
      observer.observe(fieldset, { attributeFilter: ["disabled"], childList: true });
    }
    return () => observer.disconnect();
  }, [control]);
  return useSyncExternalStore(subscribe, () => fieldsetDisablesControl(control), () => false);
}
