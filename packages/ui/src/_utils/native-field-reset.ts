import { useRef } from "react";
import { useLayoutEffect } from "./use-layout-effect";
import { watchCardOwner } from "../card/owner";

type NativeField = HTMLInputElement | HTMLTextAreaElement;

export function afterNativeFieldEvent(event: Event, apply: () => void) {
  queueMicrotask(() => {
    // User-initiated events can run microtasks between capture and bubble listeners.
    if (event.eventPhase === 0) apply();
    else setTimeout(apply, 0);
  });
}

/** Match the field's live HTML form owner, including external forms introduced after mount. */
export function listenForNativeFieldReset(control: NativeField, restore: (owner: HTMLFormElement, event: Event) => void, readRevision: () => unknown) {
  let root = control.getRootNode();
  const initialForm = control.form;
  let active = true;
  function reset(event: Event) {
    const owner = control.form;
    if (!owner || event.target !== owner) return;
    const revision = readRevision();
    const apply = () => {
      if (active && !event.defaultPrevented && control.form === owner && Object.is(revision, readRevision())) restore(owner, event);
    };
    afterNativeFieldEvent(event, apply);
  }
  // A host can detach or adopt a whole form without remounting its React fields.
  function resetOutsideRoot(event: Event) {
    if (!event.composedPath().includes(root)) reset(event);
  }
  root.addEventListener("reset", reset, true);
  if (initialForm !== root) initialForm?.addEventListener("reset", resetOutsideRoot);
  function refreshRoot() {
    const next = control.getRootNode();
    if (root === next) return;
    root.removeEventListener("reset", reset, true);
    root = next;
    root.addEventListener("reset", reset, true);
  }
  // An external owner can appear after mount, so the initial form alone cannot
  // carry the listener with the field when its DOM root changes.
  const stopWatching = control.hasAttribute("form")
    ? watchCardOwner(control, () => {
        refreshRoot();
        return closing => { if (!closing) refreshRoot(); };
      }, refreshRoot)
    : undefined;
  return () => {
    active = false;
    stopWatching?.();
    root.removeEventListener("reset", reset, true);
    initialForm?.removeEventListener("reset", resetOutsideRoot);
  };
}

export function useNativeCheckedReset(
  form: string | undefined,
  checked: boolean,
  restore: (owner: HTMLFormElement, event: Event) => boolean,
  readRevision?: () => number,
  indeterminate?: boolean,
) {
  const input = useRef<HTMLInputElement>(null);
  const current = useRef({ restore, readRevision, indeterminate });
  useLayoutEffect(() => {
    current.current = { restore, readRevision, indeterminate };
    // Keep the native reset algorithm from replacing the accepted value before the model is restored.
    if (input.current) {
      input.current.defaultChecked = checked;
      if (indeterminate !== undefined) input.current.indeterminate = indeterminate;
    }
  });
  useLayoutEffect(() => {
    const node = input.current;
    if (!node) return;
    return listenForNativeFieldReset(node, (owner, event) => {
      const next = current.current.restore(owner, event);
      node.defaultChecked = next;
      node.checked = next;
      const mixed = current.current.indeterminate;
      if (mixed !== undefined) node.indeterminate = mixed;
    }, () => current.current.readRevision?.());
  }, [form]);
  return input;
}
