function fieldKeys(field: string) {
  return field.replace(/\[(\w+)\]/g, ".$1").replace(/^\./, "").split(".");
}

export function fieldValue(model: Record<string, unknown> | undefined, field: string) {
  let value: unknown = model;
  for (const key of fieldKeys(field)) {
    if (!value || typeof value !== "object" || !Object.hasOwn(value, key)) return undefined;
    value = (value as Record<string, unknown>)[key];
  }
  return value;
}

/** Copy the path to a draft value without writing through to the controlled model. */
export function withFieldValue(model: Record<string, unknown>, field: string, value: unknown) {
  const keys = fieldKeys(field);
  function replace(parent: unknown, index: number): unknown {
    const key = keys[index];
    if (!key || !parent || typeof parent !== "object") return parent;
    const record = parent as Record<string, unknown>;
    if (index + 1 < keys.length && !Object.hasOwn(record, key)) return parent;
    const next = index + 1 === keys.length ? value : replace(record[key], index + 1);
    if (!Array.isArray(parent)) return {...record, [key]: next};
    const copy = parent.slice();
    if (key === "length") copy.length = Number(next);
    else Object.defineProperty(copy, key, {value: next, configurable: true, writable: true, enumerable: true});
    return copy;
  }
  return replace(model, 0) as Record<string, unknown>;
}

// Callable values and custom instances can be legitimate form values.
export function snapshotField(value: unknown, seen = new WeakMap<object, unknown>()): unknown {
  if (value === null || typeof value !== "object") return value;
  if (seen.has(value)) return seen.get(value);
  if (Array.isArray(value) || [null, Object.prototype].includes(Object.getPrototypeOf(value))) {
    const copy = Array.isArray(value) ? new Array(value.length) : Object.create(Object.getPrototypeOf(value));
    seen.set(value, copy);
    for (const [key, child] of Object.entries(value)) {
      Object.defineProperty(copy, key, {value: snapshotField(child, seen), writable: true, enumerable: true, configurable: true});
    }
    return copy;
  }
  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof Map) {
    const copy = new Map();
    seen.set(value, copy);
    for (const [key, child] of value) copy.set(key, snapshotField(child, seen));
    return copy;
  }
  if (value instanceof Set) {
    const copy = new Set();
    seen.set(value, copy);
    for (const child of value) copy.add(snapshotField(child, seen));
    return copy;
  }
  return value;
}

export function matchesFieldSnapshot(snapshot: unknown, value: unknown, seen = new WeakMap<object, object>()): boolean {
  if (Object.is(snapshot, value)) return true;
  if (!snapshot || !value || typeof snapshot !== "object" || typeof value !== "object") return false;
  if (seen.has(snapshot)) return seen.get(snapshot) === value;
  seen.set(snapshot, value);
  if (snapshot instanceof Date && value instanceof Date) return Object.is(snapshot.getTime(), value.getTime());
  if (snapshot instanceof Map && value instanceof Map) {
    return snapshot.size === value.size && Array.from(snapshot).every(([key, child]) =>
      value.has(key) && matchesFieldSnapshot(child, value.get(key), seen));
  }
  if (snapshot instanceof Set && value instanceof Set) {
    const entries = Array.from(value);
    return snapshot.size === value.size && Array.from(snapshot).every((child, index) =>
      matchesFieldSnapshot(child, entries[index], seen));
  }
  if (Array.isArray(snapshot)) {
    if (!Array.isArray(value) || snapshot.length !== value.length) return false;
  } else {
    const prototype = Object.getPrototypeOf(snapshot);
    if (![null, Object.prototype].includes(prototype) || prototype !== Object.getPrototypeOf(value)) return false;
  }
  const record = value as Record<string, unknown>;
  const entries = Object.entries(snapshot);
  return entries.length === Object.keys(record).length && entries.every(([key, child]) =>
    Object.hasOwn(record, key) && matchesFieldSnapshot(child, record[key], seen));
}
