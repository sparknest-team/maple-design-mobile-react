import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Divider, dividerProps, type DividerProps } from '..'

afterEach(cleanup)

it('uses the description when conditional children are empty and keeps visible custom content', () => {
  const view = render(<Divider description="Summary"><>{false}{null}{[]}{' '}</></Divider>)
  const line = view.getByRole('separator')
  expect(line.textContent).toBe('Summary')
  view.rerender(<Divider description="Summary"><>{0}</></Divider>)
  expect(line.textContent).toBe('0')
  view.rerender(<Divider description="Summary"><><b>Details</b></></Divider>)
  expect(line.textContent).toBe('Details')
  view.rerender(<Divider description="Summary">{[]}</Divider>)
  expect(line.textContent).toBe('Summary')
})

it('falls back before assigning ARIA orientation, classes and layout axes', () => {
  using warnings = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const invalid = {orientation: 'sideways', type: 'broken', textAlign: 'left', spacing: [1, 2, 3]} as unknown as DividerProps
  const view = render(<Divider {...invalid} inset="  sm  " description="" />)
  const line = view.getByRole('separator')
  expect(line.getAttribute('aria-orientation')).toBe('horizontal')
  for (const name of ['orientation-horizontal', 'type-solid', 'text-align-center', 'spacing-md', 'inset-sm']) {
    expect(line.classList.contains('mp-divider--' + name)).toBe(true)
  }
  expect(line.classList.contains('mp-divider--with-text')).toBe(false)
  expect(warnings).toHaveBeenCalledWith('[Divider] Invalid spacing: 1,2,3')
})

it('rejects invalid pairs atomically and accepts single lengths, expressions and numeric strings', () => {
  for (const bad of [Array(2), ['sm'], [''], [Infinity], '1e999', '-Infinity', NaN, {}]) {
    expect(dividerProps.inset.validator(bad)).toBe(false)
  }
  const view = render(<Divider inset={[' -2 ']} spacing={['var(--section-gap)', ' 2em ']} />)
  const line = view.getByRole('separator')
  expect(line.style.marginInlineStart).toBe('-2px')
  expect(line.style.marginInlineEnd).toBe('-2px')
  expect(line.style.marginBlockStart).toBe('var(--section-gap)')
  expect(line.style.marginBlockEnd).toBe('2em')
})

it('preserves zero opacity, gives hairline priority, and allows explicit overrides of configured defaults', () => {
  Divider.setPropsDefaults({type: 'double', thickness: 3})
  try {
    const view = render(<Divider hairline opacity={0} description="Summary" />)
    const line = view.getByRole('separator')
    expect(line.style.opacity).toBe('0')
    expect(line.style.getPropertyValue('--mp-divider-border-width')).toBe('')
    expect(line.classList.contains('mp-divider--type-double')).toBe(true)
    view.rerender(<Divider type="dotted" description="Summary"><b>Custom</b></Divider>)
    expect(line.style.getPropertyValue('--mp-divider-border-width')).toBe('3px')
    expect(line.classList.contains('mp-divider--type-dotted')).toBe(true)
    expect(line.textContent).toBe('Custom')
  } finally {
    Divider.setPropsDefaults({type: undefined, thickness: undefined})
  }
})
