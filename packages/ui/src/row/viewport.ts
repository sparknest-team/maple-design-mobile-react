import { useCallback, useState, useSyncExternalStore, type RefObject } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { breakpoints } from "./context";

const widths = Object.values(breakpoints).slice(1);
const query = (view: Window, width: number) => view.matchMedia(`(min-width: ${width}px)`);
function subscribe(view: Window, update: () => void) {
  const queries = widths.map(width => query(view, width));
  queries.forEach(m =>
    m.addEventListener ? m.addEventListener("change", update) : m.addListener(update),
  );
  return () => queries.forEach(m =>
    m.removeEventListener ? m.removeEventListener("change", update) : m.removeListener(update),
  );
}

const initialWidth = () => 0;

export function useViewportWidth(responsive: boolean, element: RefObject<HTMLElement | null>) {
  const [owner, setOwner] = useState<Window | null>(null);
  useLayoutEffect(() => {
    if (responsive) setOwner(element.current?.ownerDocument.defaultView ?? null);
  }, [element, responsive]);
  const media = responsive && typeof owner?.matchMedia === "function" ? owner : null;
  const watch = useCallback((update: () => void) => {
    if (media) return subscribe(media, update);
    return () => {};
  }, [media]);
  const read = useCallback(() => media
    ? Math.max(0, ...widths.filter(width => query(media, width).matches))
    : initialWidth(), [media]);
  return useSyncExternalStore(watch, read, initialWidth);
}
