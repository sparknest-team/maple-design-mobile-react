import { act, renderHook } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { useCarouselNavigation } from '../useCarouselNavigation'
import { carouselLayout, requiresSlideClone, slideOffset, visibleSlides } from '../layout'

it('advances from the latest uncontrolled selection twice within one event', () => {
  const onChange = vi.fn()
  const { result } = renderHook(() => useCarouselNavigation({ count: 3, defaultValue: 3, onChange }))
  act(() => { result.current.next(); result.current.next({ isManual: false }) })
  expect(result.current.current).toBe(1)
  expect(onChange.mock.calls).toEqual([[1, 3, true], [2, 1, false]])
})

it('proposes one-based controlled values before notifying and allows silent proposals', () => {
  const events: unknown[] = []
  const { result, rerender, unmount } = renderHook(({ value }) => useCarouselNavigation({
    count: 3, value, loop: false,
    onValueChange: number => events.push(number),
    onChange: (...args) => events.push(args),
  }), { initialProps: { value: 2 } })
  act(() => {
    result.current.to(Infinity)
    result.current.to(3.8, { event: false })
    result.current.prev()
  })
  expect(result.current.current).toBe(1)
  expect(events).toEqual([3, 1, [1, 2, true]])
  rerender({ value: 3 })
  const navigation = result.current
  act(() => navigation.next())
  unmount()
  navigation.prev()
  expect(events).toHaveLength(3)
})

it('measures automatic widths and computes centered and clamped visible ranges', () => {
  const layout = carouselLayout(100, 3, 'auto', 10, [40, 80, 60])
  expect(layout.offsets).toEqual([0, 50, 140])
  expect(slideOffset(layout, 2, 100, false)).toBe(100)
  expect(slideOffset(layout, 2, 100, true)).toBe(120)
  expect(visibleSlides(layout, 100, 100, 2)).toEqual([1, 2])
  expect(visibleSlides(layout, 0, 0, 2)).toEqual([2])
})

it('detects wrapping transitions that would require duplicate slide instances', () => {
  const layout = carouselLayout(100, 3, 1, 0, [])
  expect(requiresSlideClone(layout, 200, 300, 100, 300)).toBe(false)
  expect(requiresSlideClone(layout, 0, 300, 100, 300)).toBe(true)
})
