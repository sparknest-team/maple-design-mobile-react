import { anchorDirection } from "../trigger/anchor-direction";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useState, type KeyboardEvent } from "react";

export function usePanelClock(active: boolean) {
  const [clock, setClock] = useState(() => new Date());
  useLayoutEffect(() => {
    if (!active) return;
    const refresh = () => setClock(new Date());
    refresh();
    const timer = setInterval(refresh, 1000);
    return () => clearInterval(timer);
  }, [active]);
  return clock;
}

export function navigateTimeColumns(
  event: KeyboardEvent<HTMLDivElement>,
  columnSelector = ':scope > .mp-picker > .mp-picker__columns > [role=listbox]',
) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        event.nativeEvent.isComposing || event.keyCode === 229 ||
        (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    const wheels = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(columnSelector))
      .filter(wheel => !wheel.matches('[aria-disabled="true"], :disabled'));
    const column = (event.target as Element).closest<HTMLElement>('[role="listbox"]');
    const index = column ? wheels.indexOf(column) : -1;
    if (index < 0) return;
    const wheel = wheels[index];
    const direction = anchorDirection(wheel);
    const step = (event.key === "ArrowRight") !== (direction === "rtl") ? 1 : -1;
    const next = wheels[index + step];
    if (next) {
      event.preventDefault();
      event.stopPropagation();
      next.focus();
    }
}
