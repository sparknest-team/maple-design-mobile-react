import { createPortal } from "react-dom";
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Paper, paperProps } from '../../index'

afterEach(() => { cleanup(); vi.restoreAllMocks(); Paper.setPropsDefaults({ bordered: undefined }) })

it('uses decimal pixels, keeps CSS expressions and clears invalid geometry', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  Paper.setPropsDefaults({ bordered: true })
  const view = render(<Paper round width="1.2e2" height=".5" radius="1rem" />)
  const el = view.container.firstElementChild as HTMLElement
  expect([el.style.width, el.style.height, el.style.borderRadius]).toEqual(['120px', '0.5px', '1rem'])
  expect(el.className).toContain('--bordered')
  view.rerender(<Paper width="-12" height={Infinity} elevation={NaN} radius={-1} bordered={false} />)
  expect([el.style.width, el.style.height, el.style.borderRadius]).toEqual(['', '', ''])
  expect(el.className).toContain('elevation--2')
  expect(el.className).not.toContain('--bordered')
  expect(warn).toHaveBeenCalledWith('[Paper] Invalid radius')
  expect(paperProps.width.validator('calc(100% - 8px)')).toBe(true)
})

it("reports native child clicks and keeps portalled actions independent", () => {
  const paperClick = vi.fn(), externalClick = vi.fn();
  render(<Paper onClick={paperClick}>
    <button type="button">Inside paper</button>
    {createPortal(<button type="button" onClick={externalClick}>Outside paper</button>, document.body)}
  </Paper>);
  fireEvent.click(screen.getByRole("button", { name: "Outside paper" }));
  expect(externalClick).toHaveBeenCalledTimes(1);
  expect(paperClick).not.toHaveBeenCalled();
  const button = screen.getByRole("button", { name: "Inside paper" });
  fireEvent.click(button);
  expect(paperClick).toHaveBeenCalledTimes(1);
  expect(paperClick.mock.calls[0][0].target).toBe(button);
});
