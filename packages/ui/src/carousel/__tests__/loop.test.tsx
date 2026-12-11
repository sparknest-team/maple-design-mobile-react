import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { createRef } from 'react'
import { Carousel, type CarouselInstance } from '../index'

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks() })

it.each([
  ['ltr', 'horizontal', 'X', -1],
  ['rtl', 'horizontal', 'X', 1],
  ['rtl', 'vertical', 'Y', -1],
] as const)('wraps and settles without replacing slides (%s, %s)', (dir, orientation, axis, sign) => {
  vi.useFakeTimers()
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0,0,200,200))
  const { container } = render(<Carousel dir={dir} orientation={orientation} defaultValue={3} moveSpeed={150}>
    <Carousel.Item><input aria-label="Draft" /></Carousel.Item>
    <Carousel.Item>B</Carousel.Item><Carousel.Item>C</Carousel.Item>
  </Carousel>)
  const track = container.querySelector<HTMLElement>('.mp-carousel__track')!
  const next = screen.getByRole('button', { name: '下一页' })
  fireEvent.click(next)
  expect(track.style.transform).toBe('translate'+axis+'('+600*sign+'px)')
  const input = screen.getByRole('textbox') as HTMLInputElement
  fireEvent.change(input, { target: { value: 'Saved draft' } })
  act(() => vi.advanceTimersByTime(75))
  fireEvent.click(next)
  expect(track.style.transform).toBe('translate'+axis+'('+800*sign+'px)')
  act(() => vi.advanceTimersByTime(100))
  expect(track.style.transform).toBe('translate'+axis+'('+800*sign+'px)')
  act(() => vi.advanceTimersByTime(100))
  expect(track.style.transform).toBe('translate'+axis+'('+200*sign+'px)')
  expect(track.style.transitionDuration).toBe('0ms')
  fireEvent.click(screen.getByRole('button', { name: '上一页' }))
  expect(screen.getByRole('textbox')).toBe(input)
  expect(input.value).toBe('Saved draft')
})

it('snaps a wrap that cannot fit both viewports without duplicating slides', () => {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0,0,200,200))
  const { container } = render(<Carousel slidesPerView={2} defaultValue={2}>
    <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item>
  </Carousel>)
  fireEvent.click(screen.getByRole('button', { name: '下一页' }))
  const track = container.querySelector<HTMLElement>('.mp-carousel__track')!
  expect(track.style.transitionDuration).toBe('0ms')
  expect(track.children).toHaveLength(2)
  expect(track.style.transform).toBe('translateX(0px)')
})

it("measures the current axis when calling a saved resize method", () => {
  const bounds = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect")
  bounds.mockReturnValue(new DOMRect(0, 0, 300, 120))
  const ref = createRef<CarouselInstance>()
  function gallery(orientation: "horizontal" | "vertical") {
    return <Carousel orientation={orientation} ref={ref} defaultValue={2} loop={false}>
      <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item>
    </Carousel>
  }
  const view = render(gallery("horizontal"))
  const {resize} = ref.current!
  view.rerender(gallery("vertical"))
  bounds.mockReturnValue(new DOMRect(0, 0, 280, 160))
  act(resize)
  const track = view.container.querySelector<HTMLElement>(".mp-carousel__track")!
  expect(track.style.transform).toBe("translateY(-160px)")
})

it("remeasures on a window resize without ResizeObserver and detaches the listener on unmount", () => {
  vi.stubGlobal("ResizeObserver", undefined)
  try {
    const bounds = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect")
    bounds.mockReturnValue(new DOMRect(0, 0, 200, 100))
    const view = render(<Carousel defaultValue={2} loop={false}>
      <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item>
    </Carousel>)
    const track = view.container.querySelector<HTMLElement>(".mp-carousel__track")!
    expect(track.style.transform).toBe("translateX(-200px)")
    bounds.mockReturnValue(new DOMRect(0, 0, 320, 100))
    fireEvent(window, new Event("resize"))
    expect(track.style.transform).toBe("translateX(-320px)")
    view.unmount()
    bounds.mockClear()
    fireEvent(window, new Event("resize"))
    expect(bounds).not.toHaveBeenCalled()
  } finally {
    vi.unstubAllGlobals()
  }
})

it("remeasures when an ancestor is revealed or the owning document becomes visible", async () => {
  vi.stubGlobal("ResizeObserver", undefined)
  try {
    const bounds = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect")
    bounds.mockReturnValue(new DOMRect(0, 0, 0, 0))
    const view = render(<section hidden><Carousel defaultValue={2} loop={false}>
      <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item>
    </Carousel></section>)
    const ancestor = view.container.querySelector("section")!
    const track = ancestor.querySelector<HTMLElement>(".mp-carousel__track")!
    expect(track.style.transform).toBe("translateX(0px)")

    bounds.mockReturnValue(new DOMRect(0, 0, 320, 100))
    await act(async () => { ancestor.hidden = false })
    expect(track.style.transform).toBe("translateX(-320px)")

    bounds.mockReturnValue(new DOMRect(0, 0, 420, 100))
    fireEvent(ancestor.ownerDocument, new Event("visibilitychange"))
    expect(track.style.transform).toBe("translateX(-420px)")
  } finally {
    vi.unstubAllGlobals()
  }
})

it("retains the latest geometry when measuring styles starts a newer resize", () => {
  const ref = createRef<CarouselInstance>()
  const view = render(<Carousel ref={ref} defaultValue={2} loop={false}>
    <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item>
  </Carousel>)
  const track = view.container.querySelector<HTMLElement>(".mp-carousel__track")!
  let width = 100
  Object.defineProperty(track.parentElement, "clientWidth", { configurable:true, get:() => width })
  const style = window.getComputedStyle.bind(window)
  let nested = false
  vi.spyOn(window, "getComputedStyle").mockImplementation(element => {
    if (element === track && !nested) {
      nested = true
      width = 500
      ref.current!.resize()
      width = 100
    }
    return style(element)
  })
  act(() => ref.current!.resize())
  expect(track.style.transform).toBe("translateX(-500px)")
})

it("stops measuring after a style read disposes the carousel", () => {
  const ref = createRef<CarouselInstance>()
  const view = render(<Carousel ref={ref}><Carousel.Item>A</Carousel.Item></Carousel>)
  const track = view.container.querySelector<HTMLElement>(".mp-carousel__track")!
  const measureWidth = vi.fn(() => 300)
  Object.defineProperty(track.parentElement, "clientWidth", { configurable:true, get:measureWidth })
  const style = window.getComputedStyle.bind(window)
  const resize = ref.current!.resize
  let disposed = false
  vi.spyOn(window, "getComputedStyle").mockImplementation(element => {
    if (element === track && !disposed) {
      disposed = true
      view.unmount()
    }
    return style(element)
  })
  act(resize)
  expect(disposed).toBe(true)
  expect(measureWidth).not.toHaveBeenCalled()
})

it.each([
  ["ltr", "horizontal", "matrix(1, 0, 0, 1, -420, 0)"],
  ["rtl", "horizontal", "matrix(1, 0, 0, 1, 420, 0)"],
  ["ltr", "vertical", "matrix(1, 0, 0, 1, 0, -420)"],
] as const)("keeps the outgoing slide in place during an interrupted %s %s loop", (dir, orientation, transform) => {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 200, 200))
  const view = render(<Carousel dir={dir} orientation={orientation} defaultValue={3} moveSpeed={150}>
    <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item><Carousel.Item>C</Carousel.Item>
  </Carousel>)
  const track = view.container.querySelector<HTMLElement>(".mp-carousel__track")!
  const next = screen.getByRole("button", {name:"下一页"})
  fireEvent.click(next)
  const nativeStyle = window.getComputedStyle.bind(window)
  vi.spyOn(window, "getComputedStyle").mockImplementation(element => {
    const css = nativeStyle(element)
    if (element === track) Object.defineProperty(css, "transform", {value:transform, configurable:true})
    return css
  })
  fireEvent.click(next)
  expect((track.lastElementChild as HTMLElement).style.translate).toBe("")
})

it("settles the wrapped track at the configured CSS duration", () => {
  vi.useFakeTimers()
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 200, 200))
  const view = render(<Carousel defaultValue={3} moveSpeed={NaN}>
    <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item><Carousel.Item>C</Carousel.Item>
  </Carousel>)
  const track = view.container.querySelector<HTMLElement>(".mp-carousel__track")!
  const nativeStyle = window.getComputedStyle.bind(window)
  vi.spyOn(window, "getComputedStyle").mockImplementation(element => {
    const css = nativeStyle(element)
    if (element === track) Object.defineProperty(css, "transitionDuration", {value:"0.24s", configurable:true})
    return css
  })
  fireEvent.click(screen.getByRole("button", {name:"下一页"}))
  act(() => vi.advanceTimersByTime(239))
  expect(track.style.transform).toBe("translateX(-600px)")
  act(() => vi.advanceTimersByTime(1))
  expect(track.style.transform).toBe("translateX(0px)")
})
