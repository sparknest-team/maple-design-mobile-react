export function notifyService<Args extends unknown[]>(
  owner: Document | undefined,
  listener: ((...args: Args) => void) | undefined,
  ...args: Args
) {
  if (!listener) return;
  const view = owner?.defaultView;
  function report(error: unknown) {
    queueMicrotask(() => {
      if (typeof view?.reportError === "function") view.reportError(error);
      else console.error(error);
    });
  }
  try {
    void Promise.resolve(listener(...args)).catch(report);
  } catch (error) {
    report(error);
  }
}
