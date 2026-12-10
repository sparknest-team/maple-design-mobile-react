import { useLayoutEffect } from '../_utils/use-layout-effect'
import { useRef } from 'react'
import type { RefObject } from 'react'
import { carouselAncestors, observeCarouselVisibility } from './observeCarouselVisibility'

export interface CarouselAutoPlayConfig {
  interval?: number
  hoverToPause?: boolean
}

function visible(host: HTMLElement) {
  const doc = host.ownerDocument
  if (!host.isConnected || doc.visibilityState === 'hidden') return false
  for (const el of carouselAncestors(host)) {
    const css = doc.defaultView?.getComputedStyle(el)
    if (el.hasAttribute('hidden') || el.getAttribute('aria-hidden') === 'true' ||
      css?.display === 'none' || css?.visibility === 'hidden') return false
  }
  return true
}

export function useCarouselAutoplay(hostRef: RefObject<HTMLDivElement | null>,
  config: boolean | number | CarouselAutoPlayConfig | undefined, hovering: boolean, paused: boolean,
  current: number, count: number, loop: boolean, advance: () => void) {
  const interval = typeof config === 'object' ? config.interval ?? 3000 : typeof config === 'number' ? config : config ? 3000 : 0
  const pauseOnHover = typeof config === 'object' ? config.hoverToPause !== false : typeof config !== 'number'
  const enabled = Number.isFinite(interval) && interval > 0 && count > 1 && !paused &&
    !(hovering && pauseOnHover) && (loop || current < count - 1)
  const callback = useRef(advance)
  const restart = useRef<(() => void) | undefined>(undefined)
  useLayoutEffect(() => { callback.current = advance })
  useLayoutEffect(() => {
    const host = hostRef.current
    if (!enabled || !host) return
    let generation = 0
    let cancelTimer: (() => void) | undefined
    let active = true
    const schedule = () => {
      if (!active) return
      cancelTimer?.()
      cancelTimer = undefined
      const token = ++generation
      if (!visible(host) || !active || token !== generation) return
      const timerOwner = host.ownerDocument
      const win = timerOwner.defaultView
      if (!win) return
      const timer = win.setTimeout(() => {
        if (!active || token !== generation || host.ownerDocument !== timerOwner) return
        const delivery = ++generation
        if (visible(host) && active && delivery === generation) callback.current()
      }, interval)
      cancelTimer = () => win.clearTimeout(timer)
    }
    let wasVisible = visible(host)
    let owner = host.ownerDocument
    const checkVisibility = () => {
      const now = visible(host)
      if (now === wasVisible && host.ownerDocument === owner) return
      wasVisible = now
      owner = host.ownerDocument
      schedule()
    }
    const stopObservingVisibility = observeCarouselVisibility(host, checkVisibility)
    restart.current = schedule
    schedule()
    return () => {
      active = false
      cancelTimer?.()
      restart.current = undefined
      stopObservingVisibility()
    }
  }, [hostRef, enabled, current, count, interval, loop])
  return restart
}
