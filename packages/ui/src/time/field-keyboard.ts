import type { KeyboardEvent } from "react";

interface FieldKeyboard {
  open: boolean;
  blocked: boolean;
  composing: boolean;
  editable: boolean;
  openPanel(): void;
  closePanel(): void;
  cancel(): void;
  commitDraft?: () => void;
}

export function handleTimeFieldKey(event: KeyboardEvent<HTMLElement>, field: FieldKeyboard) {
  const { key } = event;
  if (field.composing || event.nativeEvent.isComposing || event.keyCode === 229) {
    if (key === "Escape") event.stopPropagation();
    return;
  }
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || field.blocked) return;
  const keyUp = event.type === "keyup";
  if (!keyUp && key === "Escape") {
    if (!field.open && !field.commitDraft) return;
    event.preventDefault();
    event.stopPropagation();
    field.cancel();
    return;
  }
  if (!keyUp && key === "Tab" && field.open) {
    field.closePanel();
    return;
  }
  if (event.repeat) return;
  if (!keyUp && key === "Enter" && field.commitDraft) {
    event.preventDefault();
    field.commitDraft();
    return;
  }
  if (field.open || (field.editable && key !== "ArrowDown")) return;
  if (key === " ") {
    event.preventDefault();
    if (keyUp) field.openPanel();
  } else if (!keyUp && (key === "Enter" || key === "ArrowDown")) {
    event.preventDefault();
    field.openPanel();
  }
}
