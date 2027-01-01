import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createPortal } from 'react-dom'
import { afterEach, expect, it, vi } from 'vitest'
import { Carousel } from '../index'

afterEach(cleanup)

it('keeps portaled content outside pointer capture and post-drag click suppression', () => {
  const change = vi.fn()
  const outsideClick = vi.fn()
  const insideClick = vi.fn()
  const view = render(<Carousel draggable onChange={change}>
    <Carousel.Item>
      First slide
      {createPortal(<span onClick={outsideClick}>Floating preview</span>, document.body)}
    </Carousel.Item>
    <Carousel.Item><span onClick={insideClick}>Second slide</span></Carousel.Item>
  </Carousel>)
  const viewport = view.container.querySelector('[class$="carousel__viewport"]')!
  const floating = screen.getByText('Floating preview')
  const inside = screen.getByText('Second slide')
  const send = (target: Element, type: string, clientX: number) => {
    const event = new MouseEvent(type, { clientX, bubbles: true, cancelable: true })
    Object.assign(event, { pointerId: 1, pointerType: 'mouse', isPrimary: true })
    fireEvent(target, event)
    return event
  }

  send(viewport, 'pointerdown', 120)
  expect(send(floating, 'pointermove', 30).defaultPrevented).toBe(false)
  send(floating, 'pointercancel', 30)
  send(floating, 'lostpointercapture', 30)
  send(floating, 'pointerup', 30)
  expect(send(floating, 'dragstart', 30).defaultPrevented).toBe(false)
  expect(change).not.toHaveBeenCalled()

  expect(send(viewport, 'pointermove', 30).defaultPrevented).toBe(true)
  send(viewport, 'pointerup', 30)
  expect(change).toHaveBeenCalledExactlyOnceWith(1, 0, true)

  fireEvent.click(floating)
  expect(outsideClick).toHaveBeenCalledOnce()
  fireEvent.click(inside)
  expect(insideClick).not.toHaveBeenCalled()
  fireEvent.click(inside)
  expect(insideClick).toHaveBeenCalledOnce()
})
it('drags along the axis, cancels cross-axis movement and suppresses the post-drag click', () => {
  const clicked = vi.fn()
  const view = render(<Carousel draggable onClick={clicked}><Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item></Carousel>)
  const viewport = view.container.querySelector('.mp-carousel__viewport')!
  const pointer = { pointerId: 1, isPrimary: true, pointerType: 'mouse', clientX: 100, clientY: 10 }
  function send(type: string, init: typeof pointer) {
    const event = new MouseEvent(type, { ...init, bubbles: true, cancelable: true })
    Object.assign(event, { pointerId: init.pointerId, pointerType: init.pointerType, isPrimary: init.isPrimary })
    fireEvent(viewport, event)
  }
  send("pointerdown", pointer)
  send("pointermove", { ...pointer, clientY: 60 })
  send("pointerup", { ...pointer, clientX: 10 })
  expect(screen.getByRole('group').textContent).toBe('A')
  send("pointerdown", pointer)
  send("pointermove", { ...pointer, clientX: 10 })
  send("pointerup", { ...pointer, clientX: 10 })
  expect(screen.getByRole('group').textContent).toBe('B')
  fireEvent.click(viewport)
  expect(clicked).not.toHaveBeenCalled()
  fireEvent.click(viewport)
  expect(clicked).toHaveBeenCalledOnce()
})

it('leaves controls and small wheel deltas alone and throttles wheel navigation', () => {
  const changed = vi.fn()
  const view = render(<Carousel mousewheel onChange={changed}><Carousel.Item><input /></Carousel.Item><Carousel.Item>B</Carousel.Item></Carousel>)
  const viewport = view.container.querySelector('.mp-carousel__viewport')!
  expect(fireEvent.wheel(screen.getByRole('textbox'), { deltaY: 100 })).toBe(true)
  expect(fireEvent.wheel(viewport, { deltaY: 5 })).toBe(true)
  expect(fireEvent.wheel(viewport, { deltaY: 50 })).toBe(false)
  fireEvent.wheel(viewport, { deltaY: 50 })
  expect(changed.mock.calls).toEqual([[1,0,true]])
})

it('allows primary touch swipes by default and respects touchable=false on mobile', () => {
  const change = vi.fn()
  const sample = (touchable?: boolean) => <Carousel touchable={touchable} onChange={change}>
    <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item>
  </Carousel>
  const view = render(sample())
  const viewport = view.container.querySelector<HTMLElement>('.mp-carousel__viewport')!
  function swipe(id: number, primary: boolean) {
    for (const [type, x] of [['pointerdown', 100], ['pointermove', 40], ['pointerup', 15]] as const) {
      const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: 30 })
      Object.assign(event, { pointerId: id, pointerType: 'touch', isPrimary: primary })
      fireEvent(viewport, event)
    }
  }
  swipe(2, false)
  expect(change).not.toHaveBeenCalled()
  swipe(1, true)
  expect(change.mock.calls).toEqual([[1,0,true]])
  view.rerender(sample(false))
  swipe(3, true)
  expect(change).toHaveBeenCalledTimes(1)
})

it('cancels a drag when the slide layout changes and accepts a fresh drag', () => {
  const change = vi.fn()
  const tree = (slidesPerView: number) => <Carousel draggable slidesPerView={slidesPerView} onChange={change}>
    <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item><Carousel.Item>C</Carousel.Item>
  </Carousel>
  const view = render(tree(1))
  const viewport = view.container.querySelector('[class$="carousel__viewport"]')!
  const release = vi.fn()
  Object.defineProperties(viewport, {
    setPointerCapture: {value:vi.fn()},
    hasPointerCapture: {value:() => true},
    releasePointerCapture: {value:release},
  })
  const send = (type: string, x: number) => {
    const event = new MouseEvent(type, {clientX:x, bubbles:true, cancelable:true})
    Object.assign(event, {pointerId:1, pointerType:'mouse', isPrimary:true})
    fireEvent(viewport, event)
  }
  send('pointerdown', 120)
  send('pointermove', 30)
  view.rerender(tree(2))
  expect(release).toHaveBeenCalledExactlyOnceWith(1)
  send('pointerup', 30)
  expect(change).not.toHaveBeenCalled()

  send('pointerdown', 120)
  send('pointermove', 30)
  send('pointerup', 30)
  expect(change).toHaveBeenCalledExactlyOnceWith(1, 0, true)
})
