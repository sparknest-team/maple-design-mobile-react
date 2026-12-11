import { useLayoutEffect } from '../_utils/use-layout-effect'
import { useCallback, useRef } from 'react'

interface TimerOptions {
  open: boolean
  duration: number
  pauseOnHover: boolean
  resetOnUpdate: boolean
  close(): void
}

export function useMessageTimer(options: TimerOptions, surface?: HTMLElement | null) {
  const latest = useRef(options)
  const hover = useRef<{doc: Document; x: number; y: number} | null>(null)
  const commands = useRef<ReturnType<typeof createTimer> | null>(null)
  useLayoutEffect(() => { latest.current = options })
  useLayoutEffect(() => {
    if (!options.open) return
    const timer = createTimer(() => latest.current)
    commands.current = timer
    timer.start(latest.current.duration)
    return () => {
      commands.current = null
      timer.clear()
    }
  }, [options.open])
  const resumeUnlessHovered = useCallback((node?: HTMLElement | null) => {
    const point = hover.current
    if (point && node?.isConnected && point.doc === node.ownerDocument) {
      // :hover can retain the old element until after this ownership update.
      const root = node.getRootNode() as Document | ShadowRoot
      if (node.contains(root.elementFromPoint?.(point.x, point.y) ?? null)) return
    }
    hover.current = null
    commands.current?.resume()
  }, [])
  useLayoutEffect(() => {
    resumeUnlessHovered(surface)
    if (!surface) return
    // Portaled actions are outside the message's physical hover area.
    const track = (event: MouseEvent) => {
      hover.current = {doc: surface.ownerDocument, x: event.clientX, y: event.clientY}
    }
    const enter = (event: MouseEvent) => {
      track(event)
      commands.current?.pause()
    }
    const leave = () => {
      hover.current = null
      commands.current?.resume()
    }
    surface.addEventListener('mouseenter', enter)
    surface.addEventListener('mousemove', track)
    surface.addEventListener('mouseleave', leave)
    return () => {
      surface.removeEventListener('mouseenter', enter)
      surface.removeEventListener('mousemove', track)
      surface.removeEventListener('mouseleave', leave)
    }
  }, [surface, resumeUnlessHovered])
  return {
    resumeUnlessHovered,
    pause: () => commands.current?.pause(),
    resume: () => commands.current?.resume(),
    restart: () => commands.current?.restart(),
  }
}

function createTimer(read: () => TimerOptions) {
  let generation = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  let startTime = 0
  let remaining = 0
  let paused = false
  let exhausted = false
  const normalize = (duration: number) => Number.isFinite(duration) ? Math.max(0, duration) : 0
  function clear() {
    generation++
    clearTimeout(timer)
    timer = undefined
  }
  function start(duration: number) {
    clear()
    remaining = normalize(duration)
    exhausted = false
    if (!remaining) return
    const token = generation
    startTime = Date.now()
    timer = setTimeout(() => {
      if (token !== generation || !read().open) return
      clear()
      remaining = 0
      read().close()
    }, remaining)
  }
  return {
    start, clear,
    pause() {
      if (!read().pauseOnHover || timer === undefined) return
      remaining = Math.max(0, remaining - (Date.now() - startTime))
      exhausted = remaining === 0
      paused = true
      clear()
    },
    resume() {
      if (!paused) return
      paused = false
      if (exhausted) {
        exhausted = false
        read().close()
      } else start(remaining)
    },
    restart() {
      if (!read().resetOnUpdate) return
      if (!paused) return start(read().duration)
      remaining = normalize(read().duration)
      exhausted = false
      clear()
    },
  }
}
