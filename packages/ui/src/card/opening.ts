import { useRef, useState, type RefObject } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { canRestoreFocus } from "../utils/focusable";
import { watchCardOwner } from "./owner";

export function useCardOpening(panel: RefObject<HTMLDivElement | null>, requested: boolean, ripple: boolean) {
  const [cycle, setCycle] = useState({requested, waiting: requested && ripple, focused: false});
  if (cycle.requested !== requested) {
    setCycle({requested, waiting: requested && ripple, focused:false});
  }
  const opener = useRef<HTMLElement | null>(null);
  const waiting = cycle.waiting && requested;
  useLayoutEffect(() => {
    const node = panel.current;
    if (!waiting || !node) return;
    return watchCardOwner(node, doc => {
      const view = doc.defaultView;
      if (!view) return () => {};
      const root = node.getRootNode() as Document | ShadowRoot;
      const active = root.activeElement as HTMLElement | null;
      opener.current = active && !node.contains(active) ? active : null;
      const media = view.matchMedia?.("(prefers-reduced-motion: reduce)");
      const expand = () => setCycle(current => current.waiting ? {...current, waiting:false} : current);
      const onPreference = () => { if (media?.matches) expand(); };
      const timer = view.setTimeout(expand, 500);
      media?.addEventListener("change", onPreference);
      onPreference();
      return () => {
        view.clearTimeout(timer);
        media?.removeEventListener("change", onPreference);
      };
    });
  }, [panel, waiting]);
  useLayoutEffect(() => {
    if (requested) return;
    const target = opener.current;
    opener.current = null;
    const node = panel.current;
    if (target && node && node.contains((node.getRootNode() as Document | ShadowRoot).activeElement) && canRestoreFocus(target)) {
      target.focus({preventScroll:true});
    }
  }, [panel, requested]);
  const reveal = () => { if (requested && !cycle.focused) setCycle(current => ({...current, focused:true})); };
  return {open: requested && !waiting, visible: requested && (!waiting || cycle.focused), focused:cycle.focused, opener, reveal};
}
