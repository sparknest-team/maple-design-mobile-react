export function resolveTarget(root: HTMLElement, target?: string | HTMLElement): HTMLElement | Window | null {
  const doc = root.ownerDocument, view = doc.defaultView!;
  if (typeof target === "string") {
    try {
      const candidate = doc.querySelector(target);
      return candidate instanceof view.HTMLElement ? candidate : null;
    } catch { return null; }
  }
  if (target) return target;
  for (let parent = root.parentElement; parent && parent !== doc.body && parent !== doc.documentElement; parent = parent.parentElement) {
    const style = view.getComputedStyle(parent);
    if (/auto|scroll/.test(style.overflowY) || /auto|scroll/.test(style.overflow)) return parent;
  }
  return view;
}
