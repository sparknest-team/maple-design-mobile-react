function isPopupElement(value: unknown): value is HTMLElement {
  if (typeof HTMLElement !== 'undefined' && value instanceof HTMLElement) {
    return true
  }
  if (!value || typeof value !== 'object') {
    return false
  }
  // An iframe element belongs to another realm, so the caller's constructor
  // cannot validate it. Detached HTML documents still use the branch above.
  const view = (value as HTMLElement).ownerDocument?.defaultView as (Window & typeof globalThis) | null | undefined
  if (typeof view?.HTMLElement === 'function' && value instanceof view.HTMLElement) {
    return true
  }
  // Adoption changes ownerDocument but not the element's prototype realm.
  // A native Element method checks its DOM brand without mutating attributes.
  const ElementType = typeof Element !== 'undefined' ? Element : view?.Element
  if (!ElementType || (value as HTMLElement).namespaceURI !== 'http://www.w3.org/1999/xhtml') {
    return false
  }
  try {
    ElementType.prototype.hasAttribute.call(value, 'data-popup-container')
    return true
  } catch {
    return false
  }
}
function isPopupContainer(value: unknown) {
  return value === false || typeof value === "string" || isPopupElement(value);
}

export const popupContainerProp = {
  type: [String, Object, Boolean],
  default: undefined,
  validator: isPopupContainer,
} as const;
