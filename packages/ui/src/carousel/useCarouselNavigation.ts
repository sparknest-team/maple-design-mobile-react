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
  onChange?: (index: number, previousIndex: number, isManual: boolean) => void
}

export function useCarouselNavigation(config: NavigationOptions) {
  const [local, setLocal] = useState(config.defaultValue ?? 0)
  const current = normalizeIndex(config.value ?? local, config.count)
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
    const { count, loop = true, value, onChange, onNavigate } = committed.current
    if (!mounted.current || !count || !Number.isFinite(index)) return
    const previous = position.current
    const target = normalizeIndex(index, count, loop)
    if (target === previous) return
    if (value === undefined) {
      position.current = target
      setLocal(target)
    }
    if (options.event !== false) onChange?.(target, previous, options.isManual ?? true)
    onNavigate?.()
  }

  return {
    current,
    isActive,
    to: (index: number, options?: CarouselToOptions) => move(Math.trunc(index), options),
    next: (options?: CarouselToOptions) => move(position.current + 1, options),
    prev: (options?: CarouselToOptions) => move(position.current - 1, options),
  }
}
