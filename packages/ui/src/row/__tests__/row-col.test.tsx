import { act, render, screen, cleanup } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Row, Col, Paper, rowProps, colProps, _RowComponent, _ColComponent, type RowProps } from '../../index'

afterEach(() => { cleanup(); vi.restoreAllMocks() })
it('applies matching gutter halves and supports native layout mode', () => {
  const view = render(<Row gutter={[20,12]}><Col data-testid="col" span={8} md={{span:4,order:-1}}>A</Col></Row>)
  const col = screen.getByTestId('col')
  expect(col.style.paddingLeft).toBe('10px')
  expect(col.parentElement?.style.marginBottom).toBe('-6px')
  expect(col.className).toContain('col--span-md-4')
  view.rerender(<Row div><Col data-testid="col">A</Col></Row>)
  expect(col.style.paddingLeft).toBe('')
})
it('resolves paper numeric-string dimensions without replacing caller styles', () => {
  render(<Paper data-testid="paper" bordered width="120" radius="50%" elevation={2}/>)
  const paper = screen.getByTestId('paper')
  expect(paper.style.width).toBe('120px')
  expect(paper.style.borderRadius).toBe('50%')
  expect(paper.className).toContain('elevation--2')
})

it('recovers each gutter axis independently and falls back to supported alignment', () => {
  const warnings = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const invalid = { gutter: null, align: 'invalid', justify: 'invalid' } as unknown as RowProps
  const view = render(<Row {...invalid}><Col data-testid="column"><input defaultValue="draft" /></Col></Row>)
  const col = screen.getByTestId('column')
  expect(warnings).toHaveBeenCalledWith('[Row] Invalid gutter')
  expect(warnings).toHaveBeenCalledWith('[Row] Invalid align')
  expect(warnings).toHaveBeenCalledWith('[Row] Invalid justify')
  const row = col.parentElement!
  expect(row.className).toContain('row--align-start')
  expect(row.className).toContain('row--justify-start')
  expect(col.style.paddingLeft).toBe('')
  const input = screen.getByRole('textbox')
  view.rerender(<Row gutter={[{ xs: 10 }, Infinity]}><Col data-testid="column"><input /></Col></Row>)
  expect(col.style.paddingLeft).toBe('5px')
  expect(col.style.paddingTop).toBe('')
  view.rerender(<Row div><Col data-testid="column"><input /></Col></Row>)
  expect(screen.getByRole('textbox')).toBe(input)
  expect(col.style.paddingLeft).toBe('')
})

it('exports grid aliases and validates breakpoints, orders and gutter tuples', () => {
  expect(_RowComponent).toBe(Row)
  expect(_ColComponent).toBe(Col)
  expect(rowProps.gutter.validator([12])).toBe(false)
  expect(rowProps.gutter.validator([{ xs: 0, sm: undefined }, 12])).toBe(true)
  expect(colProps.sm.validator({ span: 0, offset: 24, order: -3 })).toBe(true)
  expect(colProps.sm.validator({ spans: 2 })).toBe(false)
  expect(colProps.order.validator(1.5)).toBe(false)
})

it('applies configured defaults independently and keeps explicit zero values', () => {
  Row.setPropsDefaults({ gutter: [20, 8] })
  Col.setPropsDefaults({ span: 10 })
  try {
    const view = render(<Row><Col data-testid="column" /></Row>)
    const col = screen.getByTestId('column')
    expect(col.style.paddingTop).toBe('4px')
    expect(col.className).toContain('col--span-10')
    view.rerender(<Row gutter={0}><Col data-testid="column" span={0} /></Row>)
    expect(col.style.paddingTop).toBe('')
    expect(col.className).toContain('col--span-0')
  } finally {
    Row.setPropsDefaults({ gutter: undefined })
    Col.setPropsDefaults({ span: undefined })
  }
})

it('uses the embedded viewport for responsive layout and releases its media subscriptions', () => {
  const globalQuery = vi.fn(() => ({matches:true, addListener() {}, removeListener() {}}))
  vi.stubGlobal('matchMedia', globalQuery)
  const frame = document.body.appendChild(document.createElement('iframe'))
  const owner = frame.contentDocument!
  const container = owner.body.appendChild(owner.createElement('div'))
  const listeners = new Set<() => void>()
  let width = 340
  Object.defineProperty(frame.contentWindow, 'matchMedia', {configurable:true, value: (query: string) => ({
    matches:width >= Number(query.match(/\d+/)?.[0]),
    addListener:(listener:() => void) => { listeners.add(listener) },
    removeListener:(listener:() => void) => { listeners.delete(listener) },
  })})
  const view = render(<>
    <Row data-testid="row" gutter={[{xs:8, md:24}, {xs:4, md:12}]}>
      <Col data-testid="column" xs={24} md={12}>Parcel</Col>
    </Row>
  </>, {container})
  try {
    const row = view.getByTestId('row')
    const column = view.getByTestId('column')
    expect(row.style.marginLeft).toBe('-4px')
    expect(row.style.marginTop).toBe('-2px')
    expect(column.style.paddingLeft).toBe('4px')
    expect(column.style.paddingTop).toBe('2px')
    expect(globalQuery).not.toHaveBeenCalled()

    act(() => { width = 820; Array.from(listeners).forEach(listener => listener()) })
    expect(row.style.marginLeft).toBe('-12px')
    expect(row.style.marginTop).toBe('-6px')
    expect(column.style.paddingLeft).toBe('12px')
    expect(column.style.paddingTop).toBe('6px')
  } finally {
    view.unmount()
    frame.remove()
    vi.unstubAllGlobals()
  }
  expect(listeners.size).toBe(0)
})
