import { Activity } from "react"
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { Carousel } from '../index'

const slides = [<Carousel.Item key="a">A</Carousel.Item>, <Carousel.Item key="b">B</Carousel.Item>]
const tick = (delay: number) => act(() => vi.advanceTimersByTime(delay))
beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { cleanup(); vi.useRealTimers() })

it('honors numeric intervals during hover and stops on the last non-looping slide', () => {
  const change = vi.fn()
  render(<Carousel autoPlay={90} loop={false} onChange={change}>{slides}</Carousel>)
  fireEvent.mouseEnter(screen.getByRole('region'))
  tick(89)
  expect(change).not.toHaveBeenCalled()
  tick(1)
  tick(900)
  expect(change.mock.calls).toEqual([[1, 0, false]])
})

it('pauses on hover and focus and resumes after a full interval', () => {
  const change = vi.fn()
  render(<Carousel autoPlay={{ interval: 80 }} onChange={change}>{slides}</Carousel>)
  const host = screen.getByRole('region')
  tick(60)
  fireEvent.mouseEnter(host)
  tick(200)
  fireEvent.focus(host)
  fireEvent.mouseLeave(host)
  tick(200)
  fireEvent.blur(host)
  tick(79)
  expect(change).not.toHaveBeenCalled()
  tick(1)
  expect(change.mock.calls).toEqual([[1,0,false]])
})

it('restarts the controlled timer after manual and declined automatic proposals', () => {
  const change = vi.fn()
  const view = render(<Carousel value={0} autoPlay={100} onChange={change}>{slides}</Carousel>)
  tick(80)
  fireEvent.click(screen.getByRole('button', { name: '下一页' }))
  tick(99)
  expect(change.mock.calls).toEqual([[1,0,true]])
  tick(1)
  tick(100)
  expect(change.mock.calls).toEqual([[1,0,true],[1,0,false],[1,0,false]])
  view.unmount()
  tick(200)
  expect(change).toHaveBeenCalledTimes(3)
})

it('suspends under a hidden ancestor and resumes when it becomes visible', async () => {
  const change = vi.fn()
  const view = render(<div><Carousel autoPlay={100} onChange={change}>{slides}</Carousel></div>)
  const wrapper = view.container.firstElementChild!
  await act(async () => { wrapper.setAttribute('aria-hidden','true') })
  tick(400)
  await act(async () => { wrapper.removeAttribute('aria-hidden') })
  tick(99)
  expect(change).not.toHaveBeenCalled()
  tick(1)
  expect(change.mock.calls).toEqual([[1,0,false]])
})

it("observes visibility across a shadow boundary and starts a fresh interval on reveal", async () => {
  const change = vi.fn()
  const shell = document.createElement("div")
  document.body.append(shell)
  const container = document.createElement("div")
  shell.attachShadow({mode:"open"}).append(container)
  shell.hidden = true
  const view = render(<Carousel autoPlay={100} onChange={change}>{slides}</Carousel>, {container})
  try {
    tick(400)
    expect(change).not.toHaveBeenCalled()
    await act(async () => { shell.hidden = false })
    tick(99)
    expect(change).not.toHaveBeenCalled()
    tick(1)
    expect(change.mock.calls).toEqual([[1,0,false]])
  } finally {
    view.unmount()
    shell.remove()
  }
})

it("moves autoplay to the destination document and its visibility lifecycle", async () => {
  const change = vi.fn()
  const host = document.createElement("div")
  const frame = document.createElement("iframe")
  document.body.append(host, frame)
  const destination = frame.contentDocument!
  const viewWindow = frame.contentWindow!
  const timer = vi.spyOn(viewWindow, "setTimeout").mockImplementation(window.setTimeout)
  const clear = vi.spyOn(viewWindow, "clearTimeout").mockImplementation(window.clearTimeout)
  let visibility: DocumentVisibilityState = "hidden"
  Object.defineProperty(destination, "visibilityState", {configurable:true, get: () => visibility})
  const view = render(<Carousel autoPlay={100} onChange={change}>{slides}</Carousel>, {container:host})
  try {
    tick(70)
    await act(async () => { destination.body.append(host) })
    tick(300)
    expect(change).not.toHaveBeenCalled()
    expect(timer).not.toHaveBeenCalled()

    visibility = "visible"
    act(() => { destination.dispatchEvent(new Event("visibilitychange")) })
    expect(timer).toHaveBeenCalledWith(expect.any(Function), 100)
    tick(99)
    expect(change).not.toHaveBeenCalled()
    tick(1)
    expect(change.mock.calls).toEqual([[1,0,false]])
  } finally {
    view.unmount()
    timer.mockRestore()
    clear.mockRestore()
    host.remove()
    frame.remove()
  }
})

it.each(["hover", "focus"])("resumes after Activity hides a carousel paused by %s", reason => {
  const change = vi.fn()
  const carousel = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <Carousel autoPlay={{interval:80}} onChange={change}>{slides}</Carousel>
  </Activity>
  const view = render(carousel("visible"))
  const host = screen.getByRole("region")
  if (reason === "hover") fireEvent.mouseEnter(host)
  else fireEvent.focus(host)
  tick(160)
  view.rerender(carousel("hidden"))
  tick(160)
  view.rerender(carousel("visible"))
  tick(79)
  expect(change).not.toHaveBeenCalled()
  tick(1)
  expect(change.mock.calls).toEqual([[1, 0, false]])
  view.unmount()
  tick(160)
  expect(change).toHaveBeenCalledOnce()
})

it("honors a configured interval, an explicit opt-out and restored defaults", () => {
  const change = vi.fn()
  Carousel.setPropsDefaults({autoPlay:80})
  try {
    const view = render(<Carousel onChange={change}>{slides}</Carousel>)
    tick(80)
    expect(change).toHaveBeenCalledOnce()
    view.rerender(<Carousel autoPlay={false} onChange={change}>{slides}</Carousel>)
    tick(160)
    expect(change).toHaveBeenCalledOnce()
    Carousel.setPropsDefaults({autoPlay:undefined})
    view.rerender(<Carousel onChange={change}>{slides}</Carousel>)
    tick(160)
    expect(change).toHaveBeenCalledOnce()
  } finally {
    Carousel.setPropsDefaults({autoPlay:undefined})
  }
})

it("consumes an autoplay timer before notifying callbacks that can deliver it again", () => {
  const schedule = vi.spyOn(window, "setTimeout")
  let deliver: (() => void) | undefined
  let reentered = false
  const valueChange = vi.fn((_v?: unknown) => {
    if (reentered) return
    reentered = true
    deliver?.()
  })
  try {
    render(<Carousel value={0} autoPlay={100} onChange={valueChange}>{slides}</Carousel>)
    deliver = schedule.mock.calls.find(([, delay]) => delay === 100)?.[0] as (() => void) | undefined
    expect(deliver).toBeTypeOf("function")
    act(() => deliver?.())
    expect(valueChange.mock.calls.map(([v]) => v)).toEqual([1])
  } finally {
    schedule.mockRestore()
  }
})
