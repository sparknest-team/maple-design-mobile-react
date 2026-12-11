export interface UIContext {
  zIndex: number;
  enableRipple: boolean;
}

const defaults: Readonly<UIContext> = Object.freeze({
  zIndex: 2000,
  enableRipple: true,
});
let snapshot = defaults;
const listeners = new Set<() => void>();

function update<K extends keyof UIContext>(key: K, value: UIContext[K]) {
  if (Object.is(snapshot[key], value)) return;
  snapshot = Object.freeze({ ...snapshot, [key]: value });
  for (const notify of listeners) notify();
}

export const Context: UIContext = {
  get zIndex() {
    return snapshot.zIndex;
  },
  set zIndex(value) {
    update("zIndex", value);
  },
  get enableRipple() {
    return snapshot.enableRipple;
  },
  set enableRipple(value) {
    update("enableRipple", value);
  },
};

export function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export const getContextSnapshot = () => snapshot;
export const getServerSnapshot = () => defaults;
