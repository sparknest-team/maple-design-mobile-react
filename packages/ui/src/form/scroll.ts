import { transitionDuration } from "../_utils/motion-duration";

const detailsTransition = [
  ".mp-form-details-enter-active", ".mp-form-details-leave-active",
  ".mp-form-details__message-enter-active", ".mp-form-details__message-leave-active",
].join(",");

export function scrollField(node: HTMLElement, offset: number, current: () => boolean, form: HTMLElement) {
  const doc = node.ownerDocument;
  const view = doc.defaultView;
  if (!view) return;
  let frame = 0;
  let timer: number | undefined;
  let live = true;
  const eligible = () => live && current();
  function measure() {
    if (!view) return;
    if (!eligible()) return;
    let parent = node.parentElement;
    while (parent && parent !== doc.body && parent !== doc.documentElement) {
      const style = view.getComputedStyle(parent);
      if (/(auto|scroll)/.test(style.overflowY || style.overflow)) break;
      parent = parent.parentElement;
    }
    const nested = parent && parent !== doc.body && parent !== doc.documentElement ? parent : null;
    const scroller = nested ?? view;
    const fromTop = nested?.scrollTop ?? view.scrollY;
    const fromLeft = nested?.scrollLeft ?? view.scrollX;
    const top = fromTop + node.getBoundingClientRect().top - (nested?.getBoundingClientRect().top ?? 0) - offset;
    const start = view.performance.now();
    function move(now: number) {
      if (!view || !eligible()) return;
      const reduced = view.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const progress = reduced ? 1 : Math.min(1, Math.max(0, (now - start) / 300));
      if (!eligible()) return;
      scroller.scrollTo(fromLeft * (1 - progress), fromTop + (top - fromTop) * progress);
      if (progress < 1 && eligible()) frame = view.requestAnimationFrame(move);
    }
    move(start);
  }
  // Error and help messages can change the target position while they collapse.
  frame = view.requestAnimationFrame(() => {
    if (!eligible()) return;
    let delay = 0;
    for (const detail of form.querySelectorAll(detailsTransition)) {
      delay = Math.max(delay, transitionDuration(view.getComputedStyle(detail)));
    }
    if (delay > 0) timer = view.setTimeout(measure, delay);
    else measure();
  });
  return () => {
    live = false;
    view.cancelAnimationFrame(frame);
    view.clearTimeout(timer);
  };
}
