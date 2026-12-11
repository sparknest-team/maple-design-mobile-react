import { watchCardOwner } from '../card/owner'

export function* carouselAncestors(host: HTMLElement) {
  for (let element: Element | null = host; element;
    element = element.parentElement ?? (element.getRootNode() as ShadowRoot).host ?? null) {
    yield element
  }
}

export function observeCarouselVisibility(host: HTMLElement, listener: () => void) {
  let observeAncestors: (() => void) | undefined
  let initialized = false
  const stop = watchCardOwner(host, doc => {
    const win = doc.defaultView
    const observer = win?.MutationObserver && new win.MutationObserver(listener)
    observeAncestors = () => {
      observer?.disconnect()
      for (const ancestor of carouselAncestors(host)) {
        observer?.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style', 'hidden', 'aria-hidden'] })
      }
    }
    observeAncestors()
    doc.addEventListener('visibilitychange', listener)
    win?.addEventListener('resize', listener)
    if (initialized) listener()
    return closing => {
      observeAncestors = undefined
      observer?.disconnect()
      doc.removeEventListener('visibilitychange', listener)
      win?.removeEventListener('resize', listener)
      if (!closing && !host.isConnected) listener()
    }
  }, () => {
    observeAncestors?.()
    listener()
  })
  initialized = true
  return stop
}
