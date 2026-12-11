// Document capture cannot see the descendants of a closed shadow root. Resolve
// those clicks at the root itself, before the application's target handlers run.
export function listenPopupClicks(documents: Iterable<Document>, elements: Iterable<Element | null>,
  listener: (event: MouseEvent, path: EventTarget[], owner: Document) => void) {
  const roots = new Set<ShadowRoot>();
  for (const element of elements) {
    let root = element?.getRootNode();
    while (root && "host" in root) {
      const shadow = root as ShadowRoot;
      roots.add(shadow);
      root = shadow.host.getRootNode();
    }
  }
  let active = true;
  const handled = new WeakSet<MouseEvent>();
  const pending = new Map<MouseEvent, ReturnType<typeof setTimeout>>();
  function receive(owner: Document, event: MouseEvent) {
    if (handled.has(event)) return;
    const path = event.composedPath();
    if ([...roots].some(root => path.includes(root.host) && !path.includes(root))) {
      if (!pending.has(event)) {
        // A click on the host itself never enters its root. Keep that outside
        // click, while allowing a root listener to handle descendant clicks first.
        // Native input can flush microtasks between capture listeners. A task
        // must wait until the event has reached the shadow root.
        const timer = setTimeout(() => {
          pending.delete(event);
          if (!active || handled.has(event)) return;
          handled.add(event);
          listener(event, path, owner);
        }, 0);
        pending.set(event, timer);
      }
      return;
    }
    const timer = pending.get(event);
    if (timer !== undefined) {clearTimeout(timer); pending.delete(event);}
    handled.add(event);
    listener(event, path, owner);
  }
  const cleanups: (() => void)[] = [];
  for (const target of new Set<Document | ShadowRoot>([...documents, ...roots])) {
    const owner = target.nodeType === 9 ? target as Document : target.ownerDocument!;
    const handle = (event: Event) => receive(owner, event as MouseEvent);
    target.addEventListener("click", handle, true);
    cleanups.push(() => target.removeEventListener("click", handle, true));
  }
  return () => {
    active = false;
    for (const timer of pending.values()) clearTimeout(timer);
    pending.clear();
    for (const cleanup of cleanups) cleanup();
  };
}
