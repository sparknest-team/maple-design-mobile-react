import { containingFrame } from './geometry'

function deepestActive(element: HTMLElement): HTMLElement {
  while (element.shadowRoot?.activeElement) {
    element = element.shadowRoot.activeElement as HTMLElement
  }
  return element
}

// A closed shadow root is indistinguishable from no shadow root. Refocusing
// its host may delegate to a different descendant than the one that was active.
const shadowHostNames = new Set([
  'article',
  'aside',
  'blockquote',
  'body',
  'div',
  'footer',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'main',
  'nav',
  'p',
  'section',
  'span',
])
function mayHideShadow(element: HTMLElement): boolean {
  return !element.shadowRoot && (element.localName.includes('-') || shadowHostNames.has(element.localName))
}

function documentChain(start: Document) {
  const documents = [start]
  const frames: Element[] = []
  for (let frame = containingFrame(start); frame; frame = containingFrame(frame.ownerDocument)) {
    frames.push(frame)
    documents.push(frame.ownerDocument)
  }
  return { documents, frames }
}

function activeControl(doc: Document) {
  const current = doc.activeElement
  return current === doc.body || current === doc.documentElement ? null : current
}

// The consumer may move the focused shadow descendant while its host moves.
function belongsToAnchor(focused: HTMLElement, anchor: HTMLElement) {
  let node: Element | undefined = focused
  while (node && node !== anchor) {
    node = (node.getRootNode() as ShadowRoot).host
  }
  return node === anchor
}

function canRestore(owner: Document, destination: Document, anchor: HTMLElement, focused: HTMLElement): boolean {
  function available(doc: Document, frames?: Element[]) {
    const current = activeControl(doc)
    return !current || frames?.includes(current) || (current === anchor && deepestActive(anchor) === focused)
  }
  if (owner === destination) {
    return available(owner)
  }
  const from = documentChain(owner)
  const to = documentChain(destination)
  const common = from.documents.find((doc) => to.documents.includes(doc))
  if (!common?.hasFocus()) {
    return false
  }
  const frames = from.frames.concat(to.frames)
  return from.documents.concat(to.documents).every((doc) => available(doc, frames))
}

const movingFocus = new WeakMap<HTMLElement, { anchor: HTMLElement; owner: Document }>()

export function isPopupMoveBlur(host: HTMLElement, event: FocusEvent) {
  const move = movingFocus.get(host)
  if (!move || event.relatedTarget || !event.composedPath().includes(move.anchor)) return false
  const chain = documentChain(move.owner)
  if (!chain.documents.at(-1)?.hasFocus()) return false
  return chain.documents.every(doc => {
    const active = activeControl(doc)
    return !active || active === move.anchor || chain.frames.includes(active)
  })
}

/** Move the portal container itself so React keeps the live component and DOM state. */
export function placePopupHost(host: HTMLElement, parent: Element | DocumentFragment, before: ChildNode | null | undefined, shown: boolean) {
  if (host === before || (host.parentNode === parent && (before === undefined || host.nextSibling === before))) return
  if (host.contains(parent)) return
  const owner = host.ownerDocument
  const root = host.getRootNode() as Document | ShadowRoot
  const anchor = root.activeElement as HTMLElement | null
  const focused = shown && anchor && host.contains(anchor) ? deepestActive(anchor) : undefined
  if (host.isConnected && parent.isConnected && owner === parent.ownerDocument && typeof parent.moveBefore === 'function') {
    parent.moveBefore(host, before ?? null)
  } else {
    if (focused && anchor && !mayHideShadow(focused) && typeof focused.focus === 'function') {
      movingFocus.set(host, { anchor, owner })
    }
    try {
      parent.insertBefore(host, before ?? null)
    } finally {
      movingFocus.delete(host)
    }
  }
  if (focused && anchor && !mayHideShadow(focused) && typeof focused.focus === 'function' &&
      host.contains(anchor) && belongsToAnchor(focused, anchor) && focused.isConnected &&
      canRestore(owner, focused.ownerDocument, anchor, focused) && (focused.getRootNode() as Document | ShadowRoot).activeElement !== focused) {
    focused.focus({ preventScroll: true })
  }
}
