import { positionAncestors } from "./position";

export function bindPopupScroll(anchor: Element, popup: HTMLElement, closeDistance: number | undefined,
  update: () => void, close: () => void) {
  let release: () => void;
  function bind() {
    release?.();
    const { targets, roots } = positionAncestors([anchor, popup], true);
    const cleanup = targets.map(target => {
      const root = "document" in target ? target.document.scrollingElement ?? target.document.documentElement : target;
      const { scrollTop, scrollLeft } = root;
      function onScroll() {
        const delta = Math.max(Math.abs(root.scrollTop - scrollTop), Math.abs(root.scrollLeft - scrollLeft));
        if (closeDistance !== undefined && delta >= closeDistance) close();
        else update();
      }
      target.addEventListener("scroll", onScroll, { passive: true });
      return () => target.removeEventListener("scroll", onScroll);
    });
    for (const root of roots) root.addEventListener("slotchange", bind);
    release = () => {
      for (const remove of cleanup) remove();
      for (const root of roots) root.removeEventListener("slotchange", bind);
    };
  }
  bind();
  return () => release();
}
