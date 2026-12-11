// Native accessors recognize Blob and File instances from other windows.
function hasNativeAccessor(value: unknown, prototype: object, property: string) {
  try {
    Object.getOwnPropertyDescriptor(prototype, property)!.get!.call(value);
    return true;
  } catch {
    return false;
  }
}

export function isBlob(value: unknown): value is Blob {
  return typeof Blob !== "undefined" &&
    (value instanceof Blob || (typeof value === "object" && value !== null &&
      hasNativeAccessor(value, Blob.prototype, "size")));
}

export function isFile(value: unknown): value is File {
  return typeof File !== "undefined" &&
    (value instanceof File || (typeof value === "object" && value !== null &&
      hasNativeAccessor(value, File.prototype, "name")));
}
