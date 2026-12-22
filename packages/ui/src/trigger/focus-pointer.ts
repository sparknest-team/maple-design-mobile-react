// A focusout and the click that follows it can both request closure of a controlled popup.
export function createFocusPointer() {
  let press: { down: PointerEvent; path: EventTarget[]; related?: EventTarget; release?: EventTarget[] } | undefined;
  let labelControl: HTMLElement | null = null;
  let trustedLabel = false;
  let expiry: ReturnType<typeof setTimeout> | undefined;
  function clear() {
    clearTimeout(expiry);
    press = undefined;
    labelControl = null;
  }
  function expire() {
    clearTimeout(expiry);
    expiry = setTimeout(clear, 0);
  }
  function different(event: PointerEvent) {
    return typeof press?.down.pointerId === "number" && typeof event.pointerId === "number" &&
      press.down.pointerId !== event.pointerId;
  }
  function down(event: PointerEvent) {
    if (event.isPrimary === false) return;
    clear();
    if (event.button === 0) press = { down: event, path: event.composedPath() };
  }
  function up(event: PointerEvent) {
    if (!press || different(event)) return;
    press.release = event.composedPath();
    expire();
  }
  function cancel(event: PointerEvent) {
    if (!different(event)) clear();
  }
  function labelIn(path: EventTarget[]) {
    return path.find(item => (item as Element).localName === "label") as HTMLLabelElement | undefined;
  }
  function resolveLabelControl(label: HTMLLabelElement | undefined) {
    if (!label) return null;
    if (label.control) return label.control;
    const id = label.getAttribute("for");
    if (!id) return null;
    const root = label.getRootNode() as Document | ShadowRoot;
    const target = typeof root.getElementById === "function" ? root.getElementById(id) : null;
    return target?.hasAttribute("data-field-reference") ? target : null;
  }
  function blur(next: Node | null, inside: (target: Node) => boolean) {
    if (!press) return;
    const target = press.down.target as Node | null;
    if (next && press.path.includes(next)) press.related = next;
    else if (target && (next ? resolveLabelControl(labelIn(press.path)) === next : !inside(target))) press.related = target;
  }
  function matches(event: MouseEvent) {
    const path = event.composedPath();
    if (different(event as PointerEvent) || (press?.down.isTrusted && !event.isTrusted)) return false;
    const current = press;
    const forwarded = labelControl && path.includes(labelControl) && (!trustedLabel || event.isTrusted);
    clear();
    if (!event.detail) return false;
    const label = current && labelIn(current.path);
    const control = resolveLabelControl(label);
    if (control && label && path.includes(label) && !path.includes(control)) {
      labelControl = control;
      trustedLabel = event.isTrusted;
      expire();
    }
    const target = event.target as Node | null;
    const drag = current?.release && target && current.release.includes(target) &&
      target.contains?.(current.down.target as Node | null);
    return Boolean(forwarded || (current?.related && event.timeStamp >= current.down.timeStamp &&
      (path.includes(current.related) || drag)));
  }
  return { down, up, cancel, blur, matches, clear };
}
