import { useLayoutEffect } from "../_utils/use-layout-effect";
import { isValidElement, useMemo, useReducer, useState } from "react";
import type { CascaderFieldNames, CascaderOption, CascaderOptionInfo } from "./options";

type Done = (children?: readonly CascaderOption[]) => void;
export type CascaderLoader = (option: CascaderOption, done: Done) => void;

class Requests {
  active = false;
  readonly loaded = new Map<string, readonly CascaderOption[]>();
  readonly pending = new Map<string, { task: Promise<void>; cancel: () => void }>();

  cancelPending() {
    for (const entry of this.pending.values()) entry.cancel();
    this.pending.clear();
  }

  setActive(active: boolean) {
    this.active = active;
    if (!active) this.cancelPending();
  }
}

function snapshotSource(
  options: readonly CascaderOption[],
  loader?: CascaderLoader,
  fields?: CascaderFieldNames,
) {
  const snapshot: unknown[] = [loader];
  if (!loader) return [options, loader, fields];
  const visited = new WeakSet<object>();

  function visit(value: unknown) {
    snapshot.push(value);
    if (typeof value !== "object" || value === null || visited.has(value) || isValidElement(value)) return;
    if (Array.isArray(value)) {
      visited.add(value);
      snapshot.push(value.length);
      for (const item of value) visit(item);
      return;
    }
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== Object.prototype && prototype !== null) return;
    visited.add(value);
    const record = value as Record<string, unknown>;
    const keys = Object.keys(record);
    snapshot.push(keys.length);
    for (const key of keys) {
      snapshot.push(key);
      visit(record[key]);
    }
  }

  // Loaders receive the raw option, so its custom fields can change the children they return.
  visit(options);
  visit(fields);
  return snapshot;
}

export function useLazyOptions(
  options: readonly CascaderOption[],
  loader?: CascaderLoader,
  fieldNames?: CascaderFieldNames,
  blocked = false,
  canLoad?: () => boolean,
) {
  // Compare the source captured by the previous render to catch replacements inside reused arrays.
  const snapshot = snapshotSource(options, loader, fieldNames);
  const [source, setSource] = useState(() => ({ snapshot, requests: new Requests() }));
  if (source.snapshot.length !== snapshot.length ||
    snapshot.some((item, index) => !Object.is(item, source.snapshot[index]))) {
    setSource({ snapshot, requests: new Requests() });
  }
  const { requests } = source;
  const cancelPending = useMemo(() => () => requests.cancelPending(), [requests]);
  const [, refresh] = useReducer((version: number) => version + 1, 0);
  useLayoutEffect(() => {
    requests.setActive(!blocked);
    return () => requests.setActive(false);
  }, [requests, blocked]);

  function load(option: CascaderOptionInfo): Promise<void> {
    const { key } = option;
    if (!requests.active || canLoad?.() === false || !loader || option.disabled || option.isLeaf || option.children || requests.loaded.has(key)) {
      return Promise.resolve();
    }
    const current = requests.pending.get(key);
    if (current) return current.task;

    let accept!: () => void;
    let fail!: (reason: unknown) => void;
    const task = new Promise<void>((resolve, reject) => {
      accept = resolve;
      fail = reject;
    });
    const entry = { task, cancel: accept };
    requests.pending.set(key, entry);
    refresh();
    try {
      loader(option.raw, (children) => {
        if (requests.pending.get(key) !== entry) return;
        requests.pending.delete(key);
        if (children && canLoad?.() !== false) requests.loaded.set(key, children);
        refresh();
        accept();
      });
    } catch (error) {
      if (requests.pending.get(key) !== entry) return Promise.reject(error);
      requests.pending.delete(key);
      refresh();
      fail(error);
    }
    return task;
  }

  return { load, cancelPending, loaded: requests.loaded, isPending: (key: string) => !blocked && requests.pending.has(key) };
}
