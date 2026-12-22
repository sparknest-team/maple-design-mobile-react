import type { KeyboardEvent } from "react";
import { anchorDirection } from "../trigger/anchor-direction";

export function moveCalendarFocus(e: KeyboardEvent<HTMLDivElement>, columns: number) {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.nativeEvent.isComposing || e.keyCode === 229) return;
  const target = e.target as HTMLElement;
  const cell = target.closest("button");
  const nested = e.currentTarget.querySelectorAll("button[data-temporal-cell]");
  const items = nested.length ? Array.from(nested) : Array.from(e.currentTarget.children);
  const index = cell ? items.indexOf(cell) : -1;
  if (!cell || index < 0 || (target !== cell && target.closest("input,textarea,select,[contenteditable]"))) return;
  const rtl = anchorDirection(cell) === "rtl";
  let min = 0, max = items.length - 1, step: number, next: number;
  switch (e.key) {
    case "ArrowRight": step = rtl ? -1 : 1; break;
    case "ArrowLeft": step = rtl ? 1 : -1; break;
    case "ArrowDown": step = columns; break;
    case "ArrowUp": step = -columns; break;
    case "Home":
    case "End":
      min = Math.floor(index / columns) * columns;
      max = Math.min(max, min + columns - 1);
      step = e.key === "Home" ? 1 : -1;
      break;
    default: return;
  }
  next = e.key === "Home" ? min : e.key === "End" ? max : index + step;
  e.preventDefault();
  e.stopPropagation();
  while (next >= min && next <= max) {
    const item = items[next]!;
    if (item.matches("button:not(:disabled):not([aria-disabled=true])")) {
      (item as HTMLButtonElement).focus();
      break;
    }
    next += step;
  }
}
