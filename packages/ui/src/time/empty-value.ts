export function resolveTimeEmptyValue<T>(configured: T | (() => T) | undefined, fallback: T): T {
  const value = typeof configured === "function" ? (configured as () => T)() :
    configured === undefined ? fallback : configured;
  return Array.isArray(value) ? value.slice() as T : value;
}
