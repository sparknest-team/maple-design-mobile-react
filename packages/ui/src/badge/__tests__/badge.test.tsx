import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Badge, badgeProps } from '..'

afterEach(cleanup)

it('renders a standalone dot without content even when dot is false', () => {
  const view = render(<Badge dot={false} description="" />)
  expect(view.container.querySelector('.mp-badge--mode-inline .mp-badge__dot-content')).toBeTruthy()
  expect(view.container.querySelector('.mp-badge__description-wrapper')).toBeNull()
})

it('retains physical floating offsets in RTL and uses only the block offset inline', () => {
  const view = render(<Badge content={5} dir="rtl" position="bottom-left" offsetX={-4} offsetY={3}>Mail</Badge>)
  const wrapper = view.container.querySelector<HTMLElement>('.mp-badge__content-wrapper')!
  expect(wrapper.style.marginLeft).toBe('-4px')
  expect(wrapper.style.marginBottom).toBe('3px')
  view.rerender(<Badge content={5} mode="inline" inlinePosition="start" offsetX={4} offsetY={-2}>Mail</Badge>)
  expect(wrapper.style.marginLeft).toBe('')
  expect(wrapper.style.marginBlockStart).toBe('-2px')
  using warnings = vi.spyOn(console, 'warn').mockImplementation(() => {})
  view.rerender(<Badge content={5} offsetX={Infinity} offsetY={NaN}>Mail</Badge>)
  expect(wrapper.style.cssText).toBe('')
  expect(warnings).toHaveBeenCalledWith('[Badge] Invalid offsetX: Infinity')
  expect(warnings).toHaveBeenCalledWith('[Badge] Invalid offsetY: NaN')
})

it('applies count visibility before custom content and supports uncapped counts', () => {
  using warnings = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const view = render(<Badge badgeContent={<b>New</b>} content={-1}>Mail</Badge>)
  expect(view.queryByText('New')).toBeNull()
  expect(warnings).toHaveBeenCalledWith('[Badge] Invalid content: -1')
  view.rerender(<Badge content={0} showZero dot badgeContent={<b>New</b>}>Mail</Badge>)
  expect(view.getByText('New').parentElement?.classList.contains('mp-badge__custom-dot')).toBe(true)
  view.rerender(<Badge content={101} max={0} />)
  expect(view.getByText('101')).toBeTruthy()
  view.rerender(<Badge content={101} max={NaN} />)
  expect(view.getByText('99+')).toBeTruthy()
  expect(warnings).toHaveBeenCalledWith('[Badge] Invalid max: NaN')
})

it('allows explicit props to override configured defaults', () => {
  Badge.setPropsDefaults({max: 4})
  try {
    const view = render(<Badge content={8} />)
    expect(view.getByText('4+')).toBeTruthy()
    view.rerender(<Badge content={8} max={9} />)
    expect(view.getByText('8')).toBeTruthy()
    expect(badgeProps.content.validator(Infinity)).toBe(false)
  } finally {
    Badge.setPropsDefaults({max: undefined})
  }
})

it('distinguishes omitted slots from explicitly empty children and badge content', () => {
  const view = render(<Badge description="Fallback" content={7} />);
  const root = () => view.container.firstElementChild!;
  expect(view.getByText('Fallback')).toBeTruthy();
  expect(view.getByText('7')).toBeTruthy();

  view.rerender(<Badge description="Fallback" content={7} badgeContent={null}>{null}</Badge>);
  expect(root().classList.contains('mp-badge--mode-floating')).toBe(true);
  expect(root().querySelector('.mp-badge__description-wrapper')?.textContent).toBe('');
  expect(root().querySelector('.mp-badge__custom-dot')?.textContent).toBe('');
  expect(view.queryByText('Fallback')).toBeNull();
  expect(view.queryByText('7')).toBeNull();

  view.rerender(<Badge content={7} />);
  expect(root().classList.contains('mp-badge--mode-inline')).toBe(true);
  expect(root().querySelector('.mp-badge__description-wrapper')).toBeNull();
  expect(view.getByText('7')).toBeTruthy();
});

it('supports tonal variant with semantic status and custom color', () => {
  expect(badgeProps.variant.validator('tonal')).toBe(true)
  const view = render(<Badge variant="tonal" status="primary" content="New" />)
  const root = view.container.firstElementChild!
  expect(root.classList.contains('mp-badge--variant-tonal')).toBe(true)
  expect(root.classList.contains('mp-badge--status-primary')).toBe(true)
  view.rerender(<Badge variant="tonal" color="#7816ff" content="Custom" />)
  const content = view.container.querySelector<HTMLElement>('.mp-badge__content')!
  expect(content.style.color).toBe('rgb(120, 22, 255)')
})
