import { createRef } from 'react'
import { render, cleanup } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { SafeArea, safeAreaProps, _SafeAreaComponent, type SafeAreaInstance } from '../../index'

afterEach(() => {
  cleanup()
  SafeArea.setInsets(null)
  SafeArea.setPropsDefaults({ edges: undefined })
})

it('replaces only the four host variables and validates all values before changing the host', () => {
  const host = document.implementation.createHTMLDocument().body
  host.style.setProperty('--brand', 'blue')
  SafeArea.setInsets({ left: 12.5, bottom: 34 }, host)
  for (const bottom of [-1, Infinity, NaN]) {
    expect(() => SafeArea.setInsets({ left: 80, bottom }, host)).toThrow(TypeError)
    expect(host.style.getPropertyValue('--mp-safe-area-left')).toBe('12.5px')
  }
  SafeArea.setInsets({ bottom: 0 }, host)
  expect(host.style.getPropertyValue('--mp-safe-area-left')).toBe('')
  expect(host.style.getPropertyValue('--mp-safe-area-bottom')).toBe('0px')
  expect(document.documentElement.style.getPropertyValue('--mp-safe-area-bottom')).toBe('')
  SafeArea.setInsets(null, host)
  expect(host.style.length).toBe(1)
  expect(host.style.getPropertyValue('--brand')).toBe('blue')
})

it('supports per-host and per-request insets without a browser document', () => {
  vi.stubGlobal('document', undefined)
  try {
    expect(() => SafeArea.setInsets({ bottom: 0 })).not.toThrow()
    expect(() => SafeArea.setInsets({ top: Infinity })).toThrow(TypeError)
  } finally {
    vi.unstubAllGlobals()
  }
})

it('forwards the actual element, updates local values and allows a padding-free scope', () => {
  const ref = createRef<SafeAreaInstance>()
  SafeArea.setPropsDefaults({ edges: ['bottom'] })
  const view = render(<SafeArea ref={ref} tag="section" insets={{ bottom: 34 }}>Details</SafeArea>)
  const host = ref.current!
  expect(host.tagName).toBe('SECTION')
  expect(host.className).toBe('mp-safe-area mp-safe-area--bottom mp-safe-area--consume')
  expect(host.style.getPropertyValue('--mp-safe-area-bottom')).toBe('34px')
  view.rerender(<SafeArea ref={ref} tag="section" edges={[]} consume={false} insets={{ top: 0 }} />)
  expect(ref.current).toBe(host)
  expect(host.className).toBe('mp-safe-area')
  expect(host.style.getPropertyValue('--mp-safe-area-top')).toBe('0px')
  expect(host.style.getPropertyValue('--mp-safe-area-bottom')).toBe('')
  expect(SafeArea).toBe(_SafeAreaComponent)
  expect(safeAreaProps.edges.validator(['bottom', 'left'])).toBe(true)
  expect(safeAreaProps.edges.validator(['start'])).toBe(false)
})
