import { Fragment } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Badge, Divider, Skeleton, SkeletonLine, SkeletonShape, Space } from '../../index'

afterEach(cleanup)
it('preserves host content while suppressing zero badges and caps positive counts', () => {
  const view = render(<Badge content={0}>Mail</Badge>)
  expect(screen.queryByText('0')).toBeNull()
  expect(screen.getByText('Mail')).toBeDefined()
  view.rerender(<Badge content={0} showZero>Mail</Badge>)
  expect(screen.getByText('0')).toBeDefined()
  view.rerender(<Badge content={100}>Mail</Badge>)
  expect(screen.getByText('99+')).toBeDefined()
  view.rerender(<Badge content={100} show={false}>Mail</Badge>)
  expect(screen.queryByText('99+')).toBeNull()
})
it('maps vertical inset and spacing to separate logical axes', () => {
  render(<Divider orientation="vertical" inset={[4,8]} spacing={[0,12]} opacity={0}/>)
  const divider = screen.getByRole('separator')
  expect(divider.getAttribute('aria-orientation')).toBe('vertical')
  expect(divider.style.marginBlockEnd).toBe('8px')
  expect(divider.style.marginInlineEnd).toBe('12px')
  expect(divider.style.opacity).toBe('0')
})
it('inserts separators between visible fragment children only', () => {
  render(<Space split="|" size={[4,8]}><Fragment><b>A</b>{null}<b>B</b></Fragment>{false}</Space>)
  expect(screen.getAllByText('|')).toHaveLength(1)
  expect(screen.getByText('A').closest('.mp-space')?.getAttribute('style')).toContain('4px 8px')
})
it('replaces hidden placeholders with content and supports standalone line and shape', () => {
  const view = render(<Skeleton rows={2} title>Ready</Skeleton>)
  expect(view.container.querySelectorAll('.mp-skeleton__row')).toHaveLength(2)
  expect(screen.queryByText('Ready')).toBeNull()
  view.rerender(<Skeleton loading={false}>Ready</Skeleton>)
  expect(screen.getByText('Ready').getAttribute('aria-busy')).toBe('false')
  view.rerender(<><SkeletonLine rows={2} widths={[8,16]}/><SkeletonShape shape="circle"/></>)
  expect(view.container.querySelectorAll('li')[1].style.width).toBe('16px')
  expect(view.container.querySelector('.mp-skeleton-shape--circle')).toBeTruthy()
})
