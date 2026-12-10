import { Fragment } from 'react'
import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Space, spaceProps } from '..'

afterEach(cleanup)
it('fills its container by default, trims presets and falls back for invalid gap pairs', () => {
  using warnings = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const view = render(<Space data-testid="space" size=" lg " />)
  const root = view.getByTestId('space')
  expect(root.classList.contains('mp-space--block')).toBe(true)
  expect(root.style.gap).toContain('--mp-space-size-lg-')
  view.rerender(<Space data-testid="space" size={[-1, 2]} />)
  expect(root.style.gap).toContain('--mp-space-size-md-')
  expect(warnings).toHaveBeenCalledWith('[Space] Invalid size: -1,2')
  expect(spaceProps.size.validator(['xs', 3])).toBe(false)
})
it('omits empty and trailing split groups but preserves numeric zero', () => {
  const view = render(<Space wrap split={<>{' '}{false}</>}>A<span>B</span></Space>)
  expect(view.container.querySelector('.mp-space--split-wrap')).toBeNull()
  view.rerender(<Space wrap split={0}>A<span>B</span></Space>)
  expect(view.container.querySelectorAll('.mp-space__item-split')).toHaveLength(1)
  expect(view.container.querySelector('.mp-space__group')?.textContent).toBe('A0')
  view.rerender(<Space wrap split={0}>A</Space>)
  expect(view.container.querySelector('.mp-space--split-wrap')).toBeNull()
})
it('preserves fragment-local input identity as keyed groups reorder and layout changes', () => {
  function fields(keys: string[]) {
    return keys.map(id => <Fragment key={id}><input key="local" aria-label={id} /></Fragment>)
  }
  const view = render(<Space>{fields(['a', 'b'])}</Space>)
  const a = view.getByLabelText('a') as HTMLInputElement
  a.value = 'draft'
  view.rerender(<Space wrap direction="column" split="|">{fields(['b', 'a'])}</Space>)
  expect(view.container.querySelectorAll('input')[1]).toBe(a)
  expect(a.value).toBe('draft')
})
it('supports configured defaults with an explicit per-instance override', () => {
  Space.setPropsDefaults({block:false, size:12})
  try {
    const view = render(<Space data-testid="root" />)
    const root = view.getByTestId('root')
    expect(root.classList.contains('mp-space--block')).toBe(false)
    expect(root.style.gap).toBe('12px')
    view.rerender(<Space data-testid="root" block size={['4', '2em']} />)
    expect(root.classList.contains('mp-space--block')).toBe(true)
    expect(root.style.gap).toBe('4px 2em')
  } finally {
    Space.setPropsDefaults({block:undefined, size:undefined})
  }
})
