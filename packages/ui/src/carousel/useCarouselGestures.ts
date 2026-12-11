import { eventOriginatesWithin } from '../_utils/event-origin'
import { useLayoutEffect } from '../_utils/use-layout-effect'
import { useRef, useState } from 'react'
import type { HTMLAttributes, PointerEvent } from 'react'
import type { CarouselAutoPlayConfig } from './useCarouselAutoplay'

export function isInteractive(target: EventTarget | null) {
  return !!(target as Element | null)?.closest?.('input,textarea,select,button,a,[contenteditable]:not([contenteditable="false"]),[data-carousel-no-drag]')
}

interface GestureOptions {
  isActive(): boolean
  vertical: boolean
  sign: number
  count: number
  slideSize: number
  slidesPerView: number | 'auto'
  spaceBetween: string | number
  effect: 'slide' | 'fade' | 'card'
  centeredSlides: boolean
  loop: boolean
  autoPlay: boolean | number | CarouselAutoPlayConfig | undefined
  draggable: boolean
  touchable: boolean
  mousewheel: boolean
  next(): void
  prev(): void
}

export function useCarouselGestures({
  isActive, vertical, sign, count, slideSize, slidesPerView, spaceBetween, effect, centeredSlides, loop, autoPlay,
  draggable, touchable, mousewheel, next, prev,
}: GestureOptions) {
  const viewport = useRef<HTMLDivElement>(null)
  const capture = useRef<{ id: number; el: HTMLDivElement; start: number; cross: number; time: number } | null>(null)
  const suppressClick = useRef(false)
  const [drag, setDrag] = useState<number | null>(null)
  const controls = useRef({ next, prev })
  useLayoutEffect(() => { controls.current = { next, prev } })
  useLayoutEffect(() => {
    const el = viewport.current
    if (!mousewheel || count < 2 || !el) return
    let last = -Infinity
    const wheel = (event: WheelEvent) => {
      if (!isActive() || isInteractive(event.target) || Math.abs(event.deltaY) < 10) return
      if (event.cancelable) event.preventDefault()
      if (Date.now() - last < 200) return
      last = Date.now()
      if (event.deltaY > 0) controls.current.next()
      else controls.current.prev()
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => el.removeEventListener('wheel', wheel)
  }, [count, isActive, mousewheel])
  function release() {
    const pointer = capture.current
    capture.current = null
    if (pointer?.el.hasPointerCapture?.(pointer.id)) pointer.el.releasePointerCapture(pointer.id)
  }
  useLayoutEffect(() => () => {
    if (capture.current) {
      release()
      setDrag(null)
    }
    suppressClick.current = false
  }, [vertical, sign, draggable, touchable, count, slidesPerView, spaceBetween, effect, centeredSlides, loop, autoPlay])
  const axis = (event: PointerEvent) => vertical ? event.clientY : event.clientX
  const cross = (event: PointerEvent) => vertical ? event.clientX : event.clientY
  function cancel(event: PointerEvent<HTMLDivElement>) {
    if (!eventOriginatesWithin(event) || capture.current?.id !== event.pointerId) return
    release()
    setDrag(null)
    suppressClick.current = false
  }
  const handlers: HTMLAttributes<HTMLDivElement> = {
    onPointerDown(event) {
      if (!isActive() || !eventOriginatesWithin(event) ||
        capture.current || count < 2 || event.isPrimary === false || event.button > 0 || isInteractive(event.target) ||
        (event.pointerType === 'mouse' ? !draggable : !touchable)) return
      const el = event.currentTarget
      capture.current = { id: event.pointerId, el, start: axis(event), cross: cross(event), time: Date.now() }
      suppressClick.current = false
      setDrag(0)
      el.setPointerCapture?.(event.pointerId)
    },
    onPointerMove(event) {
      const pointer = capture.current
      if (!pointer || event.pointerId !== pointer.id || !eventOriginatesWithin(event)) return
      const delta = axis(event) - pointer.start
      if (!suppressClick.current && Math.abs(delta) < Math.abs(cross(event) - pointer.cross)) return cancel(event)
      if (Math.abs(delta) > 5) {
        suppressClick.current = true
        if (event.cancelable) event.preventDefault()
      }
      setDrag(effect === 'fade' ? 0 : delta * sign)
    },
    onPointerUp(event) {
      const pointer = capture.current
      if (!pointer || event.pointerId !== pointer.id || !eventOriginatesWithin(event)) return
      const delta = axis(event) - pointer.start
      release()
      setDrag(null)
      if (Math.abs(delta) < Math.max(20, slideSize / 4) && !(Date.now() - pointer.time < 250 && Math.abs(delta) >= 20)) return
      suppressClick.current = true
      if (delta * sign < 0) next()
      else prev()
    },
    onPointerCancel: cancel,
    onLostPointerCapture: cancel,
    onClickCapture(event) {
      if (!suppressClick.current || !eventOriginatesWithin(event)) return
      suppressClick.current = false
      event.preventDefault()
      event.stopPropagation()
    },
    onDragStart(event) {
      if (isActive() && draggable && eventOriginatesWithin(event) && !isInteractive(event.target))
        event.preventDefault()
    },
  }
  return { viewport, drag, handlers }
}
