import { constrain, isDragAxis, measureDrag, type DragAttraction, type DragAxis, type DragBoundary, type Point } from "./geometry";

interface DragBinding {
  local: boolean;
  axis?: DragAxis;
  attraction?: DragAttraction;
  boundary?: DragBoundary;
  isPositioned: () => boolean;
  position: (next: Point, transition: boolean) => void;
  transition: (enabled: boolean) => void;
}
export function bindDragTouch(node: HTMLElement, options: DragBinding) {
  const view = node.ownerDocument.defaultView!;
  let last: Point | undefined;
  let position: Point;
  let moved = false;
  let retired = false;
  let frame: number | undefined;
  let sequence = 0;
  let identifier: number | undefined;
  const active = () => !retired && node.isConnected && node.ownerDocument === view.document;
  const box = () => measureDrag(node, options.local, options.boundary);
  function cancel() {
    ++sequence;
    if (frame !== undefined) view.cancelAnimationFrame(frame);
    frame = undefined;
    last = undefined;
    identifier = undefined;
    moved = false;
    options.transition(false);
  }
  function start(e: TouchEvent) {
    if (!active() || last) return;
    const finger = e.changedTouches?.[0] ?? e.targetTouches?.[0] ?? e.touches[0];
    if (!finger) return;
    cancel();
    identifier = finger.identifier;
    last = { x: finger.clientX, y: finger.clientY };
    position = box();
  }
  function move(e: TouchEvent) {
    if (!active() || !last) return;
    const changed = e.changedTouches?.length ? e.changedTouches : e.touches;
    const finger = Array.from(changed).find(t => t.identifier === identifier);
    if (!finger) return;
    if (e.cancelable) e.preventDefault();
    const axis = isDragAxis(options.axis) ? options.axis : "xy";
    position = constrain({
      x: position.x + (axis.includes("x") ? finger.clientX - last.x : 0),
      y: position.y + (axis.includes("y") ? finger.clientY - last.y : 0),
    }, box());
    last = { x: finger.clientX, y: finger.clientY };
    moved = true;
    options.position(position, false);
  }
  function ended(e: TouchEvent) {
    if (e.changedTouches?.length) return Array.from(e.changedTouches).some(t => t.identifier === identifier);
    return !Array.from(e.touches).some(t => t.identifier === identifier);
  }
  function end(e: TouchEvent) {
    if (!active() || !last || !ended(e)) return;
    last = undefined;
    if (isDragAxis(options.attraction) && (moved || options.isPositioned())) {
      const measured = box();
      options.position(constrain(moved ? position : measured, measured, options.attraction), true);
    } else options.transition(true);
    const cycle = ++sequence;
    frame = view.requestAnimationFrame(() => {
      if (cycle === sequence) { moved = false; frame = undefined; }
    });
  }
  function canceled(e: TouchEvent) {
    if (active() && last && ended(e)) cancel();
  }
  node.addEventListener("touchstart", start);
  node.addEventListener("touchmove", move, { passive: false });
  node.addEventListener("touchend", end);
  node.addEventListener("touchcancel", canceled);
  return {
    cancel,
    rebase(next: Point) {
      if (active() && last) position = next;
    },
    suppressClick: () => moved,
    release() {
      retired = true;
      cancel();
      node.removeEventListener("touchstart", start);
      node.removeEventListener("touchmove", move);
      node.removeEventListener("touchend", end);
      node.removeEventListener("touchcancel", canceled);
    },
  };
}
