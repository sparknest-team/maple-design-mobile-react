import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { LocaleProvider } from '../../locale-provider'
import { enUS } from '../../locale'
import { Carousel } from '../index'

afterEach(cleanup)
it('uses scoped Maple messages for the region, slides, arrows and indicators', () => {
  render(<LocaleProvider locale="en-US" messages={{ 'en-US': enUS }}>
    <Carousel><Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item></Carousel>
  </LocaleProvider>)
  expect(screen.getByRole('region', { name: 'Carousel' })).toBeTruthy()
  expect(screen.getByRole('group', { name: '1 of 2' }).textContent).toBe('A')
  expect(screen.getByRole('button', { name: 'Previous slide' })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Next slide' })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Go to slide 2' })).toBeTruthy()
})
