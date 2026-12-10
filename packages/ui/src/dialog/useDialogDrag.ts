import { useLayoutEffect } from '../_utils/use-layout-effect'
import { useCallback, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'

export function useDialogDrag(enabled: boolean, fullscreen: boolean, popupContainer: HTMLElement | string | false | undefined) {
  const [offset,setOffset] = useState({x:0,y:0})
  const active = useRef<{ owner: Document; release(): void } | null>(null)
  useLayoutEffect(() => () => active.current?.release(), [enabled, fullscreen, popupContainer])
  const reset = useCallback(() => {
    active.current?.release()
    setOffset(old => old.x || old.y ? {x:0,y:0} : old)
  }, [])
  const [lastFullscreen,setLastFullscreen] = useState(fullscreen)
  if (lastFullscreen !== fullscreen) {
    setLastFullscreen(fullscreen)
    setOffset({x:0,y:0})
  }
  function pointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!enabled || fullscreen || event.button !== 0 || event.isPrimary === false) return
    const title = event.currentTarget
    if (!event.nativeEvent.composedPath().includes(title)) return
    const interactive = (event.target as Element).closest?.('button,a[href],input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role=button],[role=link]')
    if (interactive && interactive !== title && title.contains(interactive)) return
    const doc = title.ownerDocument
    if (active.current?.owner !== doc) active.current?.release()
    if (active.current) return
    const view = doc.defaultView
    const id = event.pointerId
    const originX = event.clientX - offset.x, originY = event.clientY - offset.y
    function move(next: PointerEvent) {
      if (active.current?.release !== release) return
      if (title.ownerDocument !== doc || !title.isConnected) {
        release()
        return
      }
      if (next.pointerId === id) setOffset({x:next.clientX-originX,y:next.clientY-originY})
    }
    function end(next: PointerEvent) { if (next.pointerId === id) release() }
    function release() {
      if (active.current?.release !== release) return
      active.current = null
      doc.removeEventListener('pointermove',move)
      doc.removeEventListener('pointerup',end)
      doc.removeEventListener('pointercancel',end)
      title.removeEventListener('lostpointercapture',end)
      view?.removeEventListener('blur',release)
      try {
        if (title.hasPointerCapture?.(id)) title.releasePointerCapture(id)
      } catch {
        // Capture can disappear before the browser processes the release.
      }
    }
    active.current = { owner: doc, release }
    doc.addEventListener('pointermove',move)
    doc.addEventListener('pointerup',end)
    doc.addEventListener('pointercancel',end)
    title.addEventListener('lostpointercapture',end)
    view?.addEventListener('blur',release)
    try { title.setPointerCapture?.(id) } catch { /* Document listeners remain active if capture is unavailable. */ }
    event.preventDefault()
  }
  return { pointerDown, reset, transform: offset.x || offset.y ? 'translate('+offset.x+'px, '+offset.y+'px)' : undefined }
}
