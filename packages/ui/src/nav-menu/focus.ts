type Operation = "open" | "close";
type Pending = { operation: Operation; origin: Element | null };

export function createFocusRequest() {
  let trigger: HTMLButtonElement | null = null;
  let pending: Pending | undefined;
  return {
    attach(node: HTMLButtonElement | null) {
      trigger = node;
      if (!node) pending = undefined;
    },
    cancel() { pending = undefined; },
    request(operation: Operation) {
      if (!trigger || trigger.disabled) return;
      const task = { operation, origin: trigger.ownerDocument.activeElement };
      pending = task;
      return () => queueMicrotask(() => { if (pending === task) pending = undefined; });
    },
    apply(operation: Operation, panel?: HTMLElement | null) {
      if (!trigger || trigger.disabled || pending?.operation !== operation) return;
      if (operation === "open" && !panel) return;
      const { origin } = pending;
      pending = undefined;
      const doc = trigger.ownerDocument;
      const now = doc.activeElement;
      if (now && now !== origin && now !== doc.body && now.isConnected) return;
      const target = operation === "close" ? trigger : panel?.querySelector<HTMLElement>(
        "button:not(:disabled),input:not(:disabled),[tabindex='0']",
      ) ?? panel;
      target?.focus();
    },
  };
}
