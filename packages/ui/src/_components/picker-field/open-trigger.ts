export const openTriggerTargetProp = {
  type: String,
  default: "field",
  validator: (value: string) => value === "field" || value === "icon",
} as const;

export function isFieldBodyClick(target: EventTarget, mode = "field") {
  const element = target as Element;
  if (mode !== "field" || !element.closest || element.closest('button, a, [role="button"]')) return false;
  if (element.tagName === "INPUT") {
    const input = element as HTMLInputElement;
    if (input.selectionStart !== input.selectionEnd) return false;
  }
  const selection = element.ownerDocument.getSelection();
  if (!selection || selection.isCollapsed) return true;
  for (let i = 0; i < selection.rangeCount; i++) {
    if (selection.getRangeAt(i).intersectsNode(element)) return false;
  }
  return true;
}
