import { useLayoutEffect } from '../_utils/use-layout-effect'
import { useCallback, useRef, useState } from 'react'
import { normalizeIndex } from './layout'

export interface CarouselToOptions {
  event?: boolean
  isManual?: boolean
}

interface NavigationOptions {
  onNavigate?: () => void
  count: number
  value?: number
  defaultValue?: number
  loop?: boolean
  onValueChange?: (slideNumber: number) => void
  onChange?: (slideNumber: number, previousSlideNumber: number, isManual: boolean) => void
}

export function useCarouselNavigation(config: NavigationOptions) {
  const [local, setLocal] = useState(config.defaultValue ?? 1)
  const current = normalizeIndex((config.value ?? local) - 1, config.count)
  const committed = useRef(config)
  const position = useRef(current)
  const mounted = useRef(false)
  const isActive = useCallback(() => mounted.current, [])
  useLayoutEffect(() => {
    committed.current = config
    position.current = current
    mounted.current = true
    return () => { mounted.current = false }
  })

  function move(index: number, options: CarouselToOptions = {}) {
    const { count, loop = true, value, onValueChange, onChange, onNavigate } = committed.current
    if (!mounted.current || !count || !Number.isFinite(index)) return
    const previous = position.current
    const target = normalizeIndex(index, count, loop)
    if (target === previous) return
    if (value === undefined) {
      position.current = target
      setLocal(target + 1)
    }
    onValueChange?.(target + 1)
    if (options.event !== false) onChange?.(target + 1, previous + 1, options.isManual ?? true)
    onNavigate?.()
  }

  return {
    current,
    isActive,
    to: (slideNumber: number, options?: CarouselToOptions) => move(Math.trunc(slideNumber) - 1, options),
    next: (options?: CarouselToOptions) => move(position.current + 1, options),
    prev: (options?: CarouselToOptions) => move(position.current - 1, options),
  }
}
