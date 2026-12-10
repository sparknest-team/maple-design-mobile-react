import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { useMessageTimer } from '../useMessageTimer'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { cleanup(); vi.useRealTimers() })
const tick = (ms: number) => act(() => vi.advanceTimersByTime(ms))
it('preserves elapsed time during hover and uses the current close callback', () => {
  const old = vi.fn(), close = vi.fn()
  const props = { open: true, duration: 200, pauseOnHover: true, resetOnUpdate: false, close: old }
  const view = renderHook(useMessageTimer, { initialProps: props })
  tick(75)
  view.result.current.pause()
  view.rerender({ ...props, close, duration: 1000 })
  view.result.current.restart()
  tick(800)
  view.result.current.resume()
  tick(124)
  expect(close).not.toHaveBeenCalled()
  tick(1)
  expect(close).toHaveBeenCalledOnce()
  expect(old).not.toHaveBeenCalled()
})

it('resets the duration while paused and cancels on close or unmount', () => {
  const close = vi.fn()
  const props = { open: true, duration: 200, pauseOnHover: true, resetOnUpdate: true, close }
  const view = renderHook(useMessageTimer, { initialProps: props })
  tick(100)
  view.result.current.pause()
  view.rerender({ ...props, duration: 350 })
  view.result.current.restart()
  tick(500)
  view.result.current.resume()
  tick(349)
  expect(close).not.toHaveBeenCalled()
  tick(1)
  expect(close).toHaveBeenCalledOnce()
  view.result.current.restart()
  view.rerender({ ...props, open: false })
  tick(400)
  view.rerender(props)
  view.unmount()
  tick(400)
  expect(close).toHaveBeenCalledOnce()
})
