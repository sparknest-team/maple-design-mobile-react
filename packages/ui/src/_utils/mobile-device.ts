export function isMobileDevice(element: HTMLElement): boolean {
  const userAgent = element.ownerDocument.defaultView?.navigator.userAgent ?? "";
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
}
