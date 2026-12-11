import { createPortal } from "react-dom"
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Activity, createRef } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { Carousel, type CarouselInstance } from '../index'

afterEach(cleanup)
it('uses one-based selection for buttons, keyboard and instance calls across fragments', () => {
  const ref = createRef<CarouselInstance>()
  const changed = vi.fn()
  render(<Carousel ref={ref} loop={false} keyboard onChange={changed}>
    <><Carousel.Item><input /></Carousel.Item><Carousel.Item>B</Carousel.Item></>
    <Carousel.Item>C</Carousel.Item>
  </Carousel>)
  expect(screen.getByRole('group').getAttribute('aria-label')).toBe('第 1 页，共 3 页')
  fireEvent.keyDown(screen.getByRole('textbox'), { key: 'End' })
  expect(changed).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: '下一页' }))
  expect(screen.getByRole('group').textContent).toBe('B')
  fireEvent.keyDown(screen.getByRole('region'), { key: 'End' })
  expect(screen.getByRole('group').textContent).toBe('C')
  expect(screen.getByRole('button', { name: '下一页' }).hasAttribute('disabled')).toBe(true)
  act(() => ref.current!.to(1, { event: false }))
  expect(screen.getByRole('textbox')).toBeTruthy()
  expect(changed.mock.calls).toEqual([[2,1,true],[3,2,true]])
})

it("leaves input alone while suspended and navigates the current slides through a saved instance after reveal", () => {
  const ref = createRef<CarouselInstance>()
  const changed = vi.fn()
  const tree = (mode: "visible" | "hidden", names: string[]) => <Activity mode={mode}>
    <Carousel ref={ref} keyboard mousewheel draggable loop={false} onChange={changed}>
      {names.map(name => <Carousel.Item key={name}>{name}</Carousel.Item>)}
    </Carousel>
  </Activity>
  const view = render(tree("visible", ["A", "B", "C"]))
  const host = screen.getByRole("region")
  const viewport = host.querySelector(".mp-carousel__viewport")!
  const saved = ref.current!
  view.rerender(tree("hidden", ["C", "B"]))

  expect(fireEvent.keyDown(host, { key: "ArrowRight" })).toBe(true)
  expect(fireEvent.wheel(viewport, { deltaY: 100 })).toBe(true)
  expect(fireEvent.dragStart(viewport)).toBe(true)
  act(() => { saved.to(3); saved.resize() })
  expect(changed).not.toHaveBeenCalled()

  view.rerender(tree("visible", ["C", "B"]))
  expect(screen.getByRole("group").textContent).toBe("C")
  act(() => saved.to(3))
  expect(screen.getByRole("group").textContent).toBe("B")
  expect(fireEvent.keyDown(host, { key: "Home" })).toBe(false)
  expect(screen.getByRole("group").textContent).toBe("C")
  expect(changed.mock.calls).toEqual([[2, 1, true], [1, 2, true]])
})

it('hands focus to the carousel when a focused slide becomes hidden or is removed', () => {
  const slides = (value: number, first = true) => <>
    <button>Outside</button><Carousel value={value}>
      {first && <Carousel.Item key="a"><input aria-label="A" /></Carousel.Item>}
      <Carousel.Item key="b"><input aria-label="B" /></Carousel.Item>
    </Carousel>
  </>
  const view = render(slides(1))
  const host = screen.getByRole('region')
  act(() => screen.getByRole('textbox', { name: 'A' }).focus())
  view.rerender(slides(2))
  expect(document.activeElement).toBe(host)
  const outside = screen.getByRole('button', { name: 'Outside' })
  act(() => outside.focus())
  view.rerender(slides(1))
  expect(document.activeElement).toBe(outside)
  act(() => screen.getByRole('textbox', { name: 'A' }).focus())
  view.rerender(slides(1, false))
  expect(document.activeElement).toBe(host)
})

it('passes live scope and actions to custom controls and retains default arrow fallbacks', () => {
  render(<Carousel indicator={false} showArrow="hover" arrowClass="custom-arrow" height="160" moveSpeed={-2}
    renderNext={({ next }) => <button onClick={() => next()}>Advance</button>}
    renderIndicator={({ slideNumber, length, hovering, to }) =>
      <button onClick={() => to(1)}>{slideNumber}/{length} {hovering ? 'over' : 'out'}</button>}>
    <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item>
  </Carousel>)
  const host = screen.getByRole('region')
  expect(host.style.height).toBe('160px')
  expect(host.style.getPropertyValue('--mp-internal-carousel-duration')).toBe('0ms')
  expect(screen.queryByRole('button', { name: 'Advance' })).toBeNull()
  fireEvent.mouseEnter(host)
  fireEvent.click(screen.getByRole('button', { name: 'Advance' }))
  expect(screen.getByRole('button', { name: '上一页' }).classList.contains('custom-arrow')).toBe(true)
  fireEvent.click(screen.getByRole('button', { name: '2/2 over' }))
  expect(screen.getByRole('group').textContent).toBe('A')
})

it("uses the current slides, loop setting and listeners from previously saved instance methods", () => {
  const ref = createRef<CarouselInstance>()
  const original = vi.fn(), changed = vi.fn(), proposed = vi.fn()
  const items = ["A", "B", "C"].map(text => <Carousel.Item key={text}>{text}</Carousel.Item>)
  const view = render(<Carousel ref={ref} loop onChange={original}>{items.slice(0, 2)}</Carousel>)
  const { next, prev, to } = ref.current!
  view.rerender(<Carousel ref={ref} value={2} loop={false} onChange={changed} onValueChange={proposed}>{items}</Carousel>)
  act(() => { next(); to(3, {event:false}); prev({isManual:false}) })
  expect(screen.getByRole("group").textContent).toBe("B")
  expect(proposed.mock.calls).toEqual([[3], [3], [1]])
  expect(changed.mock.calls).toEqual([[3, 2, true], [1, 2, false]])
  expect(original).not.toHaveBeenCalled()
  view.rerender(<Carousel ref={ref} value={3} loop={false} onChange={changed}>{items}</Carousel>)
  act(next)
  expect(changed).toHaveBeenCalledTimes(2)
  view.unmount()
  act(prev)
  expect(changed).toHaveBeenCalledTimes(2)
})

it('preserves the item ref and input value across controlled slide changes', () => {
  const item = createRef<HTMLDivElement>()
  Carousel.Item.setPropsDefaults({})
  const slides = (value: number) => <Carousel value={value}>
    <Carousel.Item ref={item}><input defaultValue="Draft"/></Carousel.Item>
    <Carousel.Item>Review</Carousel.Item>
  </Carousel>
  const view = render(slides(1))
  const first = item.current!
  const input = first.querySelector('input')!
  fireEvent.change(input, {target:{value:'Edited'}})
  view.rerender(slides(2))
  expect(first.hasAttribute('inert')).toBe(true)
  view.rerender(slides(1))
  expect(first.hasAttribute('inert')).toBe(false)
  expect(item.current).toBe(first)
  expect(input.value).toBe('Edited')
  view.unmount()
  expect(item.current).toBeNull()
})

it("updates keyboard navigation when an ancestor changes direction without resizing", async () => {
  const view = render(<div dir="ltr"><Carousel keyboard>
    <Carousel.Item>A</Carousel.Item><Carousel.Item>B</Carousel.Item><Carousel.Item>C</Carousel.Item>
  </Carousel></div>);
  const root = screen.getByRole("region");
  const ancestor = view.container.firstElementChild!;
  await act(async () => { ancestor.setAttribute("dir", "rtl"); });
  fireEvent.keyDown(root, { key: "ArrowLeft" });
  expect(screen.getByRole("group").textContent).toBe("B");
  await act(async () => { ancestor.setAttribute("dir", "ltr"); });
  fireEvent.keyDown(root, { key: "ArrowLeft" });
  expect(screen.getByRole("group").textContent).toBe("A");
});

it("keeps keyboard navigation and hover controls scoped to the physical carousel", () => {
  const change = vi.fn();
  const overlay = document.createElement("div");
  document.body.appendChild(overlay);
  const view = render(<Carousel keyboard draggable showArrow="hover" onChange={change}
    nextButtonAriaLabel="Next carousel slide">
    <Carousel.Item>{createPortal(<div tabIndex={0}>External panel</div>, overlay)}</Carousel.Item>
    <Carousel.Item>Next slide</Carousel.Item>
  </Carousel>);
  try {
    const external = screen.getByText("External panel");
    fireEvent.mouseEnter(external);
    expect(screen.queryByRole("button", { name: "Next carousel slide" })).toBeNull();
    act(() => external.focus());
    fireEvent.keyDown(external, { key: "ArrowRight" });
    for (const [type, x] of [["pointerdown", 100], ["pointermove", 40], ["pointerup", 40]] as const) {
      const event = new MouseEvent(type, { bubbles: true, clientX: x, clientY: 10 });
      Object.assign(event, { pointerId: 1, pointerType: "mouse", isPrimary: true });
      fireEvent(external, event);
    }
    expect(change).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Next carousel slide" })).toBeNull();

    const carousel = screen.getByRole("region");
    act(() => carousel.focus());
    expect(screen.getByRole("button", { name: "Next carousel slide" })).toBeTruthy();
    fireEvent.keyDown(carousel, { key: "ArrowRight" });
    expect(change.mock.calls).toEqual([[2, 1, true]]);
  } finally {
    view.unmount();
    overlay.remove();
  }
});
