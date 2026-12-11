import { useCallback, useSyncExternalStore } from "react";

/** Portals can move between roots without a React render. Track their ancestor chains. */
export function usePopupOwnership(field: HTMLElement | null, popup: HTMLElement | null, inline: boolean) {
  const subscribe = useCallback((notify: () => void) => {
    if (!field || !popup) return () => {};
    const targets = [field, popup];
    const observer = new MutationObserver(() => { track(); notify(); });
    function track() {
      observer.disconnect();
      const seen = new Set<Node>();
      for (const target of targets) {
        let node: Node | null = target;
        while (node && !seen.has(node)) {
          seen.add(node);
          observer.observe(node, { childList: true });
          node = node.parentNode ?? ("host" in node ? (node as ShadowRoot).host : null);
        }
      }
    }
    track();
    return () => observer.disconnect();
  }, [field, popup]);
  return useSyncExternalStore(subscribe,
    () => !!(field?.isConnected && popup?.isConnected && field.getRootNode() === popup.getRootNode()),
    () => inline);
}
