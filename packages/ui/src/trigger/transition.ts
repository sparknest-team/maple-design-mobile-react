import { motionDuration } from "../_utils/motion-duration";

export function runPopupTransition(node: HTMLElement, name: string, entering: boolean, duration: number | undefined, finish: () => void) {
  const view = node.ownerDocument.defaultView;
  if (!view || !name || /\s/.test(name)) return;
  const prefix = name + (entering ? "-enter-" : "-leave-");
  const active = prefix + "active", from = prefix + "from", to = prefix + "to";
  node.classList.add(active, from);
  // Flush the starting style before switching to the destination.
  void node.offsetWidth;
  node.classList.replace(from, to);
  const cleanup = () => node.classList.remove(active, from, to);
  // The destination class can introduce its own keyframe animation.
  const timeoutMs = duration !== undefined && Number.isFinite(duration)
    ? Math.max(0, duration) : motionDuration(view.getComputedStyle(node));
  if (!timeoutMs) {
    cleanup();
    return;
  }
  const timeout = view.setTimeout(() => {
    cleanup();
    finish();
  }, timeoutMs);
  return () => {
    view.clearTimeout(timeout);
    cleanup();
  };
}
