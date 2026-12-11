function offsetPixels(probe: HTMLElement, offset: number | string) {
  if (typeof offset === "number") return Number.isFinite(offset) ? offset : 0;
  probe.style.width = "";
  probe.style.width = offset;
  if (!probe.style.width) return 0;
  const width = probe.getBoundingClientRect().width;
  if (Number.isFinite(width) && width !== 0) return width;
  const computed = probe.ownerDocument.defaultView!.getComputedStyle(probe).width;
  return computed.endsWith("px") ? parseFloat(computed) || 0 : 0;
}

export function bottomReached(root: HTMLElement, detector: HTMLElement, probe: HTMLElement, scroller: HTMLElement | Window, offset: number | string) {
  const view = root.ownerDocument.defaultView!;
  for (let parent: HTMLElement | null = root; parent; parent = parent.parentElement) {
    if (view.getComputedStyle(parent).display === "none") return false;
  }
  const distance = offsetPixels(probe, offset);
  if ("scrollHeight" in scroller) {
    if (root.contains(scroller)) return scroller.clientHeight > 0 &&
      scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight <= distance;
    const bounds = scroller.getBoundingClientRect();
    const scale = scroller.offsetHeight > 0 ? bounds.height / scroller.offsetHeight : 1;
    const gap = detector.getBoundingClientRect().bottom - (bounds.top + (scroller.clientTop + scroller.clientHeight) * scale);
    if (gap <= distance) return true;
    // Layout bounds retain fractions, while scrollHeight and clientHeight round to whole CSS pixels.
    return distance >= 0 && gap < 1 && scroller.contains(root) &&
      scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 1;
  }
  return detector.getBoundingClientRect().bottom - (view.innerHeight || root.ownerDocument.documentElement.clientHeight) <= distance;
}
