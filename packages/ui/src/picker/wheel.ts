export type WheelSelectionSource = "click" | "touch";

interface WheelOptions {
  index: number;
  length: number;
  height: number;
  center: number;
  select(index: number, source: WheelSelectionSource): void;
  idle(): void;
}

export function bindWheel(list: HTMLElement, wheel: HTMLElement, options: WheelOptions) {
  const view = wheel.ownerDocument.defaultView!;
  const { height, center, length, index } = options;
  const baseline = center - index * height;
  const media = view.matchMedia?.("(prefers-reduced-motion: reduce)");
  let offset = baseline;
  let drag: { id: number; y: number; time: number; sample: number; moved: boolean } | undefined;
  let pending: { target: number; finish(): void; cancel(): void } | undefined;
  let suppressClick = false;
  let frame: number | undefined;
  let live = true;
  function paint(y: number, duration = 0) {
    offset = y;
    wheel.style.transitionProperty = duration ? "transform" : "none";
    wheel.style.transitionDuration = duration + "ms";
    wheel.style.transform = `translateY(${y}px)`;
  }
  function visualOffset() {
    const transform = view.getComputedStyle(wheel).transform;
    const match = /^(matrix3d|matrix)\(([^)]+)\)$/.exec(transform);
    if (!match) return offset;
    const y = Number(match[2].split(",")[match[1] === "matrix3d" ? 13 : 5]);
    return Number.isFinite(y) ? y : offset;
  }
  function settle(target: number, ms: number, source: WheelSelectionSource) {
    const previous = offset;
    pending?.cancel();
    const destination = center - target * height;
    const duration = media?.matches || destination === previous ? 0 : ms;
    let timer = 0;
    function cancel() {
      wheel.removeEventListener("transitionend", ended);
      view.clearTimeout(timer);
      if (pending?.finish === finish) pending = undefined;
    }
    function finish() {
      if (!live || pending?.finish !== finish) return;
      cancel();
      paint(baseline);
      if (target !== index) options.select(target, source);
      if (live) options.idle();
    }
    function ended(event: TransitionEvent) {
      if (event.target === wheel && event.propertyName === "transform") finish();
    }
    pending = { target, finish, cancel };
    paint(destination, duration);
    if (!duration) finish();
    else {
      wheel.addEventListener("transitionend", ended);
      timer = view.setTimeout(finish, duration + 50);
    }
  }
  function start(event: TouchEvent) {
    const touch = event.touches[0];
    if (!live || !touch || drag) return;
    const y = visualOffset();
    pending?.cancel();
    paint(y);
    suppressClick = false;
    if (frame !== undefined) view.cancelAnimationFrame(frame);
    drag = {id:touch.identifier, y:touch.clientY, time:view.performance.now(), sample:y, moved:false};
  }
  function move(event: TouchEvent) {
    if (!drag) return;
    const touch = Array.from(event.touches).find(t => t.identifier === drag!.id);
    if (!touch) return;
    if (event.cancelable) event.preventDefault();
    paint(Math.max(center-length*height, Math.min(center+height, offset+touch.clientY-drag.y)));
    drag.y = touch.clientY;
    drag.moved = true;
    const now = view.performance.now();
    if (now - drag.time > 300) { drag.time = now; drag.sample = offset; }
  }
  function end(event: TouchEvent) {
    if (!drag || Array.from(event.touches).some(t => t.identifier === drag!.id)) return;
    const elapsed = Math.max(1,view.performance.now()-drag.time);
    const distance = offset-drag.sample;
    const momentum = !media?.matches && elapsed <= 300 && Math.abs(distance) >= 15;
    const projected = offset + (momentum ? distance / elapsed / 0.003 : 0);
    const target = Math.max(0,Math.min(length-1,Math.round((center-projected)/height)));
    suppressClick = drag.moved;
    drag = undefined;
    if (suppressClick) frame = view.requestAnimationFrame(()=>{ suppressClick=false; });
    settle(target, momentum ? 1000 : 200, "touch");
  }
  function reset() { pending?.cancel(); drag=undefined; paint(baseline); }
  function canceled(event: TouchEvent) {
    if (drag && !Array.from(event.touches).some(t => t.identifier === drag!.id)) {
      reset();
      options.idle();
    }
  }
  function reduce() { if (media?.matches) pending?.finish(); }
  paint(baseline);
  list.addEventListener("touchstart", start, { passive:true });
  list.addEventListener("touchmove", move, { passive:false });
  list.addEventListener("touchend", end);
  list.addEventListener("touchcancel", canceled);
  media?.addEventListener?.("change", reduce);
  return {
    click(target:number) { if (live && !drag && !suppressClick) settle(target, 200, "click"); },
    moving: () => Boolean(drag || pending),
    pendingIndex: () => pending?.target,
    stop() {
      if (!drag && !pending) return undefined;
      const y = visualOffset();
      reset();
      return Math.max(0,Math.min(length-1,Math.round((center-y)/height)));
    },
    reset,
    release() {
      live=false; reset();
      if (frame!==undefined) view.cancelAnimationFrame(frame);
      list.removeEventListener("touchstart",start);
      list.removeEventListener("touchmove",move);
      list.removeEventListener("touchend",end);
      list.removeEventListener("touchcancel",canceled);
      media?.removeEventListener?.("change",reduce);
    },
  };
}
