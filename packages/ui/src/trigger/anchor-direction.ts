type Direction = "ltr" | "rtl";

function ancestors(anchor: Element) {
  const elements: Element[] = [];
  let node: Element | null = anchor;
  while (node) {
    elements.push(node);
    node = node.assignedSlot ?? node.parentElement ?? (node.getRootNode() as ShadowRoot).host ?? null;
  }
  return elements;
}

export function anchorDirection(anchor: Element, inherited?: Direction): Direction {
  for (const element of ancestors(anchor)) {
    const dir = element.getAttribute("dir")?.toLowerCase();
    if (dir === "ltr" || dir === "rtl") return dir;
    if (dir === "auto" || element.localName === "bdi")
      return element.ownerDocument.defaultView?.getComputedStyle(element).direction === "rtl" ? "rtl" : "ltr";
  }
  return inherited ?? (anchor.ownerDocument.defaultView?.getComputedStyle(anchor).direction === "rtl" ? "rtl" : "ltr");
}

export function observeAnchorDirection(anchor: Element, inherited: Direction | undefined, change: () => void, watchStyles = false) {
  const Observer = anchor.ownerDocument.defaultView?.MutationObserver;
  if (!Observer) return;
  const attributeFilter = watchStyles ? ["dir", "slot", "style", "class"] : ["dir", "slot"];
  let elements = ancestors(anchor);
  const observer = new Observer(refresh);
  function bind() {
    for (const element of elements) {
      observer.observe(element, { attributes: true, attributeFilter, childList: true });
      if (element.localName === "slot") element.addEventListener("slotchange", refresh);
    }
  }
  function unbind() {
    observer.disconnect();
    for (const element of elements) element.removeEventListener("slotchange", refresh);
  }
  let direction = anchorDirection(anchor, inherited);
  function refresh() {
    const next = ancestors(anchor);
    if (elements.length !== next.length || next.some((element, i) => element !== elements[i])) {
      unbind();
      elements = next;
      bind();
    }
    const resolved = anchorDirection(anchor, inherited);
    if (resolved !== direction) { direction = resolved; change(); }
  }
  bind();
  return unbind;
}
