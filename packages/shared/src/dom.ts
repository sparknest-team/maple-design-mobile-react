export function requestFrame(callback: FrameRequestCallback): number {
  if (globalThis.requestAnimationFrame) return globalThis.requestAnimationFrame(callback);
  return globalThis.setTimeout(() => callback(performance.now()), 16) as unknown as number;
}
export function cancelFrame(handle: number | undefined) {
  if (handle === undefined) return;
  if (globalThis.cancelAnimationFrame) globalThis.cancelAnimationFrame(handle);
  else globalThis.clearTimeout(handle);
}
