import { watchDetachedCard } from "./detached-card-monitor";

// A mounted React tree can be adopted into another document without rendering.
export function watchCardOwner(panel: HTMLElement, bind: (owner: Document) => (closing: boolean) => void, onMove?: () => void) {
  let owner: Document | undefined;
  let release: ((closing: boolean) => void) | undefined;
  let observer: MutationObserver | undefined;
  let stopDetached: (() => void) | undefined;
  let branch: Node[] = [];
  let stopped = false;

  function reconcile() {
    if (stopped) return;
    const nextOwner = panel.isConnected ? panel.ownerDocument : undefined;
    const changedOwner = owner !== nextOwner;
    if (changedOwner) {
      release?.(false);
      owner = nextOwner;
      release = owner && bind(owner);
    }
    if (!nextOwner) {
      observer?.disconnect();
      branch = [];
      stopDetached ??= watchDetachedCard(reconcile);
      return;
    }
    stopDetached?.();
    stopDetached = undefined;
    const next: Node[] = [];
    for (let node: Node | null = panel; node; node = node.parentNode ?? (node as ShadowRoot).host) next.push(node);
    if (next.length === branch.length && next.every((node,index) => node === branch[index])) return;
    const moved = !changedOwner && branch.length > 0;
    branch = next;
    observer?.disconnect();
    const Observer = nextOwner.defaultView?.MutationObserver;
    observer = Observer && new Observer(reconcile);
    for (const ancestor of branch.slice(1)) observer?.observe(ancestor,{childList:true});
    if (moved) onMove?.();
  }
  reconcile();
  function stop() {
    stopped = true;
    observer?.disconnect();
    stopDetached?.();
    release?.(true);
  }
  function refresh() {
    if (owner !== (panel.isConnected ? panel.ownerDocument : undefined)) reconcile();
  }
  return Object.assign(stop, {refresh});
}
