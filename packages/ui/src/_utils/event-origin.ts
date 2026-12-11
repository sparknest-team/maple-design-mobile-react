import type { SyntheticEvent } from "react";

// Portals bubble through React even when the native event occurred outside the control.
export function eventOriginatesWithin(event: SyntheticEvent<HTMLElement>) {
  return event.currentTarget.contains(event.target as Node) ||
    event.nativeEvent.composedPath().includes(event.currentTarget);
}
