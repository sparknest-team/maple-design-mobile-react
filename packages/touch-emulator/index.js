/**
 * Translate primary mouse drags into single-touch events on their initial target.
 * Returns an uninstall callback. Native touch devices are skipped by default.
 */
export function installTouchEmulator({ target = globalThis.window, force = false } = {}) {
  if (!target || (!force && target.navigator.maxTouchPoints > 0)) return () => {};
  let origin;
  let last;
  const list = (touch) => Object.assign(touch ? [touch] : [], {
    item(index) { return this[index] ?? null; },
  });
  function dispatch(type, mouse, active) {
    const touch = { identifier: 1, target: origin };
    for (const key of ['clientX', 'clientY', 'pageX', 'pageY', 'screenX', 'screenY']) touch[key] = mouse[key];
    const event = new target.Event(type, { bubbles: true, cancelable: true, composed: true });
    Object.assign(event, {
      touches: list(active ? touch : undefined),
      targetTouches: list(active ? touch : undefined),
      changedTouches: list(touch),
      altKey: mouse.altKey, ctrlKey: mouse.ctrlKey, metaKey: mouse.metaKey, shiftKey: mouse.shiftKey,
    });
    if (!origin.dispatchEvent(event)) mouse.preventDefault();
  }
  function start(event) {
    if (origin || event.button !== 0 || event.sourceCapabilities?.firesTouchEvents) return;
    origin = event.target;
    last = event;
    dispatch('touchstart', event, true);
  }
  function move(event) {
    if (!origin) return;
    last = event;
    dispatch('touchmove', event, true);
  }
  function end(event) {
    if (!origin || event.button !== 0) return;
    dispatch('touchend', event, false);
    origin = last = undefined;
  }
  function cancel() {
    if (!origin) return;
    dispatch('touchcancel', last, false);
    origin = last = undefined;
  }
  const listeners = { mousedown: start, mousemove: move, mouseup: end, blur: cancel };
  for (const [type, handler] of Object.entries(listeners)) target.addEventListener(type, handler, true);
  return () => {
    for (const [type, handler] of Object.entries(listeners)) target.removeEventListener(type, handler, true);
    cancel();
  };
}
