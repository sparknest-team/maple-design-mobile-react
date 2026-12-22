import { afterEach, describe, expect, it } from 'vitest';
import {
  installAutoTouchEmulator,
  installTouchEmulator,
  isInIframe,
  isMobileEnvironment,
  isTouchEmulatorInstalled,
  resolveHostWindow,
  shouldEmulateTouch,
  uninstallTouchEmulator,
} from '../core.js';

interface MockMediaState {
  coarse: boolean;
  fine: boolean;
  setMode: (next: { coarse?: boolean; fine?: boolean }) => void;
}

function installMockMatchMedia(win: Window, initial = { coarse: false, fine: true }): MockMediaState {
  const listeners = new Map<string, Set<() => void>>();
  const state: MockMediaState = {
    coarse: initial.coarse,
    fine: initial.fine,
    setMode(next) {
      if (next.coarse !== undefined) state.coarse = next.coarse;
      if (next.fine !== undefined) state.fine = next.fine;
      for (const set of listeners.values()) {
        for (const fn of set) fn();
      }
    },
  };

  Object.defineProperty(win, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) => {
      let set = listeners.get(query);
      if (!set) {
        set = new Set();
        listeners.set(query, set);
      }
      return {
        media: query,
        get matches() {
          if (query.includes('pointer: coarse')) return state.coarse;
          if (query.includes('pointer: fine')) return state.fine;
          return false;
        },
        addEventListener(_type: string, cb: () => void) {
          set!.add(cb);
        },
        removeEventListener(_type: string, cb: () => void) {
          set!.delete(cb);
        },
      };
    },
  });

  return state;
}

function installMockVantTouchEmulator(win: Window) {
  let targetEl: EventTarget | null = null;
  const onMouseDown = (event: MouseEvent) => {
    targetEl = event.target;
    if (!targetEl) return;
    const touch = new Event('touchstart', { bubbles: true, cancelable: true });
    Object.assign(touch, {
      touches: [{ clientX: event.clientX, clientY: event.clientY }],
      targetTouches: [{ clientX: event.clientX, clientY: event.clientY }],
      changedTouches: [{ clientX: event.clientX, clientY: event.clientY }],
    });
    targetEl.dispatchEvent(touch);
  };
  const onMouseMove = (event: MouseEvent) => {
    if (!targetEl) return;
    const touch = new Event('touchmove', { bubbles: true, cancelable: true });
    Object.assign(touch, {
      touches: [{ clientX: event.clientX, clientY: event.clientY }],
      targetTouches: [{ clientX: event.clientX, clientY: event.clientY }],
      changedTouches: [{ clientX: event.clientX, clientY: event.clientY }],
    });
    targetEl.dispatchEvent(touch);
  };
  const onMouseUp = (event: MouseEvent) => {
    if (!targetEl) return;
    const touch = new Event('touchend', { bubbles: true, cancelable: true });
    Object.assign(touch, {
      touches: [],
      targetTouches: [],
      changedTouches: [{ clientX: event.clientX, clientY: event.clientY }],
    });
    targetEl.dispatchEvent(touch);
    targetEl = null;
  };

  win.addEventListener('mousedown', onMouseDown, true);
  win.addEventListener('mousemove', onMouseMove, true);
  win.addEventListener('mouseup', onMouseUp, true);

  return () => {
    win.removeEventListener('mousedown', onMouseDown, true);
    win.removeEventListener('mousemove', onMouseMove, true);
    win.removeEventListener('mouseup', onMouseUp, true);
  };
}

const originalMaxTouchPoints = Object.getOwnPropertyDescriptor(window.navigator, 'maxTouchPoints');
const originalMatchMedia = Object.getOwnPropertyDescriptor(window, 'matchMedia');
const originalFrameElement = Object.getOwnPropertyDescriptor(window, 'frameElement');

function setMaxTouchPoints(value: number) {
  Object.defineProperty(window.navigator, 'maxTouchPoints', {
    configurable: true,
    value,
  });
}

afterEach(() => {
  uninstallTouchEmulator(window);
  document.documentElement.removeAttribute('data-no-touch-simulate');
  document.documentElement.removeAttribute('data-touch-emulator');
  document.body.removeAttribute('data-no-touch-simulate');
  document.body.removeAttribute('data-touch-emulator');
  document.body.innerHTML = '';

  if (originalMaxTouchPoints) {
    Object.defineProperty(window.navigator, 'maxTouchPoints', originalMaxTouchPoints);
  } else {
    setMaxTouchPoints(0);
  }
  if (originalMatchMedia) {
    Object.defineProperty(window, 'matchMedia', originalMatchMedia);
  } else {
    Reflect.deleteProperty(window, 'matchMedia');
  }
  if (originalFrameElement) {
    Object.defineProperty(window, 'frameElement', originalFrameElement);
  }
  Reflect.deleteProperty(window, 'ontouchstart');
});

describe('@maple-design/touch-emulator-react', () => {
  it('translates primary desktop mouse drags into single-touch events and ignores secondary buttons', () => {
    setMaxTouchPoints(0);
    installMockMatchMedia(window, { coarse: false, fine: true });

    const el = document.createElement('div');
    document.body.appendChild(el);

    const received: Array<{ type: string; touches: number; changed: number; x: number }> = [];
    el.addEventListener('touchstart', (e) => {
      const te = e as unknown as TouchEvent & {
        touches: TouchList & { identifiedTouch: (id: number) => Touch | null };
      };
      expect(te.touches.item(0)?.clientX).toBe(12);
      expect(te.touches.identifiedTouch(1)?.clientY).toBe(24);
      received.push({ type: e.type, touches: te.touches.length, changed: te.changedTouches.length, x: te.changedTouches[0].clientX });
    });
    el.addEventListener('touchmove', (e) => {
      const te = e as unknown as TouchEvent;
      e.preventDefault();
      received.push({ type: e.type, touches: te.touches.length, changed: te.changedTouches.length, x: te.changedTouches[0].clientX });
    });
    el.addEventListener('touchend', (e) => {
      const te = e as unknown as TouchEvent;
      received.push({ type: e.type, touches: te.touches.length, changed: te.changedTouches.length, x: te.changedTouches[0].clientX });
    });

    const stop = installTouchEmulator();
    expect(isTouchEmulatorInstalled()).toBe(true);

    // Secondary mouse button must be ignored
    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 2, clientX: 5, clientY: 5 }));
    expect(received).toHaveLength(0);

    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 0, clientX: 12, clientY: 24 }));
    const moveEvent = new MouseEvent('mousemove', { bubbles: true, cancelable: true, button: 0, clientX: 48, clientY: 24 });
    el.dispatchEvent(moveEvent);
    expect(moveEvent.defaultPrevented).toBe(true);
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, button: 0, clientX: 48, clientY: 24 }));

    expect(received).toEqual([
      { type: 'touchstart', touches: 1, changed: 1, x: 12 },
      { type: 'touchmove', touches: 1, changed: 1, x: 48 },
      { type: 'touchend', touches: 0, changed: 1, x: 48 },
    ]);

    stop();
    expect(isTouchEmulatorInstalled()).toBe(false);
  });

  it('skips native mobile and DevTools mobile emulation, and auto-toggles when DevTools mode switches at runtime', () => {
    setMaxTouchPoints(5);
    const media = installMockMatchMedia(window, { coarse: true, fine: false });
    expect(isMobileEnvironment(window)).toBe(true);
    expect(shouldEmulateTouch()).toBe(false);

    const el = document.createElement('button');
    document.body.appendChild(el);
    let touchCount = 0;
    el.addEventListener('touchstart', () => {
      touchCount += 1;
    });

    installTouchEmulator();
    // Skipped while in mobile / DevTools mobile emulation
    expect(isTouchEmulatorInstalled()).toBe(false);
    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    expect(touchCount).toBe(0);

    // User switches DevTools back to desktop mode without reloading
    setMaxTouchPoints(0);
    media.setMode({ coarse: false, fine: true });
    expect(isTouchEmulatorInstalled()).toBe(true);
    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    expect(touchCount).toBe(1);

    // User turns DevTools mobile emulation back ON without reloading
    setMaxTouchPoints(1);
    media.setMode({ coarse: true, fine: false });
    expect(isTouchEmulatorInstalled()).toBe(false);
    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    expect(touchCount).toBe(1);
  });

  it('supports touchscreen desktop laptops (maxTouchPoints > 0 with fine hover pointer) while skipping firesTouchEvents', () => {
    setMaxTouchPoints(10);
    installMockMatchMedia(window, { coarse: false, fine: true });

    expect(isMobileEnvironment(window)).toBe(false);
    installTouchEmulator();
    expect(isTouchEmulatorInstalled()).toBe(true);

    const el = document.createElement('div');
    document.body.appendChild(el);
    let count = 0;
    el.addEventListener('touchstart', () => {
      count += 1;
    });

    // Compatibility mouse event synthesized from a real touchscreen tap
    const touchDerivedMouse = new MouseEvent('mousedown', { bubbles: true, button: 0 });
    Object.defineProperty(touchDerivedMouse, 'sourceCapabilities', {
      value: { firesTouchEvents: true },
    });
    el.dispatchEvent(touchDerivedMouse);
    expect(count).toBe(0);

    // Physical mouse drag on the same touchscreen laptop
    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    expect(count).toBe(1);
  });

  it('skips mobile preview iframes via skipIframe option or declarative opt-out attributes', () => {
    setMaxTouchPoints(0);
    installMockMatchMedia(window, { coarse: false, fine: true });

    const mockIframe = document.createElement('iframe');
    mockIframe.id = 'mobile';
    Object.defineProperty(window, 'frameElement', {
      configurable: true,
      get: () => mockIframe,
    });

    expect(isInIframe(window)).toBe(true);
    expect(isInIframe(window, '#mobile')).toBe(true);
    expect(isInIframe(window, '#desktop-preview')).toBe(false);
    expect(shouldEmulateTouch({ skipIframe: true })).toBe(false);
    expect(shouldEmulateTouch({ skipIframe: '#mobile' })).toBe(false);
    expect(shouldEmulateTouch({ skipIframe: '#desktop-preview' })).toBe(true);

    // Explicit installTouchEmulator({ skipIframe: '#mobile' }) overrides an earlier auto-install
    installAutoTouchEmulator();
    expect(isTouchEmulatorInstalled()).toBe(true);

    installTouchEmulator({ skipIframe: '#mobile' });
    expect(isTouchEmulatorInstalled()).toBe(false);
    uninstallTouchEmulator();

    // Element-level data-no-touch-simulate skips only that subtree
    if (originalFrameElement) {
      Object.defineProperty(window, 'frameElement', originalFrameElement);
    }
    installTouchEmulator();
    const skippedZone = document.createElement('div');
    skippedZone.setAttribute('data-no-touch-simulate', '');
    const innerBtn = document.createElement('button');
    skippedZone.appendChild(innerBtn);
    const activeBtn = document.createElement('button');
    document.body.append(skippedZone, activeBtn);

    let skippedTouches = 0;
    let activeTouches = 0;
    innerBtn.addEventListener('touchstart', () => {
      skippedTouches += 1;
    });
    activeBtn.addEventListener('touchstart', () => {
      activeTouches += 1;
    });

    innerBtn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    innerBtn.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    activeBtn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    activeBtn.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));

    expect(skippedTouches).toBe(0);
    expect(activeTouches).toBe(1);
  });

  it('deduplicates repeated registrations across auto and manual consumers with reference counting', () => {
    setMaxTouchPoints(0);
    installMockMatchMedia(window, { coarse: false, fine: true });

    const el = document.createElement('div');
    document.body.appendChild(el);
    let starts = 0;
    el.addEventListener('touchstart', () => {
      starts += 1;
    });

    installAutoTouchEmulator();
    installAutoTouchEmulator();
    const stop1 = installTouchEmulator();
    const stop2 = installTouchEmulator();

    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    expect(starts).toBe(1);

    stop1();
    expect(isTouchEmulatorInstalled()).toBe(true);
    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    expect(starts).toBe(2);

    stop2();
    expect(isTouchEmulatorInstalled()).toBe(false);
    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    expect(starts).toBe(2);
  });

  it('coexists with @vant/touch-emulator without duplicate touch events regardless of registration order', () => {
    setMaxTouchPoints(0);
    installMockMatchMedia(window, { coarse: false, fine: true });

    const el = document.createElement('div');
    document.body.appendChild(el);
    const log: string[] = [];
    for (const type of ['touchstart', 'touchmove', 'touchend']) {
      el.addEventListener(type, () => log.push(type));
    }

    // Order 1: @vant/touch-emulator registered BEFORE Maple
    let removeVant = installMockVantTouchEmulator(window);
    let stopMaple = installTouchEmulator();

    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0, clientX: 10, clientY: 10 }));
    el.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, button: 0, clientX: 25, clientY: 10 }));
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0, clientX: 25, clientY: 10 }));
    expect(log).toEqual(['touchstart', 'touchmove', 'touchend']);

    removeVant();
    stopMaple();
    log.length = 0;

    // Order 2: Maple registered BEFORE @vant/touch-emulator
    stopMaple = installTouchEmulator();
    removeVant = installMockVantTouchEmulator(window);

    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0, clientX: 10, clientY: 10 }));
    el.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, button: 0, clientX: 30, clientY: 10 }));
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0, clientX: 30, clientY: 10 }));
    expect(log).toEqual(['touchstart', 'touchmove', 'touchend']);

    // Once Vant is removed, Maple seamlessly handles subsequent gestures on its own
    removeVant();
    log.length = 0;
    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0, clientX: 10, clientY: 10 }));
    el.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, button: 0, clientX: 40, clientY: 10 }));
    el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0, clientX: 40, clientY: 10 }));
    expect(log).toEqual(['touchstart', 'touchmove', 'touchend']);

    stopMaple();
  });

  it('penetrates micro-frontend Proxy sandboxes (qiankun/micro-app), Wujie JS iframes, and Shadow DOM nested components', () => {
    setMaxTouchPoints(0);
    installMockMatchMedia(window, { coarse: false, fine: true });

    // Simulate qiankun ProxySandbox fakeWindows where property writes are isolated per sub-app
    function createQiankunFakeWindow(rawWin: Window): Window {
      const sandboxStore: Record<PropertyKey, unknown> = {};
      return new Proxy(rawWin, {
        get(target, prop) {
          if (prop in sandboxStore) return sandboxStore[prop];
          const val = Reflect.get(target, prop);
          return typeof val === 'function' ? val.bind(target) : val;
        },
        set(_target, prop, value) {
          sandboxStore[prop] = value;
          return true;
        },
        deleteProperty(_target, prop) {
          return Reflect.deleteProperty(sandboxStore, prop);
        },
      });
    }

    const subAppWin = createQiankunFakeWindow(window);
    const nestedSubAppWin = createQiankunFakeWindow(window);

    expect(resolveHostWindow(subAppWin)).toBe(window);
    expect(resolveHostWindow(nestedSubAppWin)).toBe(window);

    // Sub-app and nested sub-app both install without passing main window
    const stopSub = installTouchEmulator({ target: subAppWin });
    const stopNested = installTouchEmulator({ target: nestedSubAppWin });

    // Simulate Wujie hidden JS sandbox iframe (__POWERED_BY_WUJIE__)
    const wujieFakeIframeWin = {
      __POWERED_BY_WUJIE__: true,
      parent: window,
      self: {},
      top: window,
    } as unknown as Window;
    expect(resolveHostWindow(wujieFakeIframeWin)).toBe(window);
    expect(isInIframe(wujieFakeIframeWin)).toBe(false);
    const stopWujie = installTouchEmulator({ target: wujieFakeIframeWin, skipIframe: true });

    // Nested component inside an open ShadowRoot (WebComponent / Wujie / micro-app)
    const hostEl = document.createElement('div');
    const shadow = hostEl.attachShadow({ mode: 'open' });
    const innerThumb = document.createElement('button');
    shadow.appendChild(innerThumb);
    document.body.appendChild(hostEl);

    const events: string[] = [];
    innerThumb.addEventListener('touchstart', () => events.push('touchstart'));
    innerThumb.addEventListener('touchmove', () => events.push('touchmove'));
    innerThumb.addEventListener('touchend', () => events.push('touchend'));

    innerThumb.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, composed: true, button: 0, clientX: 5, clientY: 5 }));
    innerThumb.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, composed: true, button: 0, clientX: 20, clientY: 5 }));
    innerThumb.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, composed: true, button: 0, clientX: 20, clientY: 5 }));

    // Exactly 1 sequence delivered directly to the inner Shadow DOM element
    expect(events).toEqual(['touchstart', 'touchmove', 'touchend']);

    // Unmounting one sub-app keeps touch emulation alive for remaining nested sub-apps
    stopSub();
    expect(isTouchEmulatorInstalled()).toBe(true);
    stopNested();
    expect(isTouchEmulatorInstalled()).toBe(true);
    stopWujie();
    expect(isTouchEmulatorInstalled()).toBe(false);
  });
});
