export function sameEditorValue(left: unknown, right: unknown): boolean {
  return Object.is(left, right) || (Array.isArray(left) && Array.isArray(right) &&
    left.length === right.length && left.every((item, index) => Object.is(item, right[index])));
}

/** Copy mutable records while retaining class instances and callback identities. */
export function cloneEditorValue<T>(value: T, seen = new WeakMap<object,object>()): T {
  if (value === null || typeof value !== "object") return value;
  if (seen.has(value)) return seen.get(value) as T;
  if (value instanceof Date) {
    const copy = new Date(value.getTime());
    seen.set(value,copy);
    return copy as T;
  }
  const prototype = Object.getPrototypeOf(value);
  if (!Array.isArray(value) && prototype !== Object.prototype && prototype !== null) return value;
  const copy = Array.isArray(value) ? new Array(value.length) : Object.create(prototype);
  seen.set(value,copy);
  for (const key of Reflect.ownKeys(value)) {
    if (Object.prototype.propertyIsEnumerable.call(value,key)) {
      Object.defineProperty(copy,key,{value:cloneEditorValue(Reflect.get(value,key),seen),enumerable:true,writable:true,configurable:true});
    }
  }
  return copy as T;
}

/** Compare the same snapshot types that the editor copies. */
export function sameEditorSnapshot(left: unknown, right: unknown, forward = new WeakMap<object, object>(), reverse = new WeakMap<object, object>()): boolean {
  if (Object.is(left, right)) return true;
  if (left instanceof Date && right instanceof Date) return Object.is(left.getTime(), right.getTime());
  if (!left || !right || typeof left !== "object" || typeof right !== "object") return false;
  const prototype = Object.getPrototypeOf(left);
  if (prototype !== Object.getPrototypeOf(right)) return false;
  if (Array.isArray(left)) {
    if (!Array.isArray(right) || left.length !== right.length) return false;
  } else if (prototype !== Object.prototype && prototype !== null) return false;
  if (forward.has(left) || reverse.has(right)) return forward.get(left) === right && reverse.get(right) === left;
  forward.set(left, right);
  reverse.set(right, left);
  const enumerable = (value: object) => Reflect.ownKeys(value).filter(key => Object.prototype.propertyIsEnumerable.call(value, key));
  const keys = enumerable(left);
  const same = keys.length === enumerable(right).length && keys.every(key => Object.prototype.propertyIsEnumerable.call(right, key) &&
    sameEditorSnapshot(Reflect.get(left, key), Reflect.get(right, key), forward, reverse));
  forward.delete(left);
  reverse.delete(right);
  return same;
}
