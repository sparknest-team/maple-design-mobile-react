import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { readAffixOffset } from "../offset";
import { Affix, type AffixInstance } from "../index";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it("waits for the queued remeasure before handling a scroll during a layout change", async () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => frames.push(callback));
  const api = createRef<AffixInstance>();
  const change = vi.fn();
  const view = render(<section style={{overflowY: "auto"}}>
    <Affix ref={api} offsetTop={8} onChange={change}>Orders</Affix>
  </section>);
  const scroller = view.container.querySelector("section")!;
  const root = scroller.firstElementChild as HTMLElement;
  const wrapper = root.firstElementChild as HTMLElement;
  let contentWidth = 180;
  for (const element of [root, wrapper]) {
    Object.defineProperty(element, "offsetWidth", {
      get: () => parseFloat(element.style.width) || contentWidth,
    });
  }
  const scrollBounds = vi.spyOn(scroller, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 100, 300, 240));
  const rootBounds = vi.spyOn(root, "getBoundingClientRect").mockReturnValue(new DOMRect(20, 105, 180, 30));
  act(() => frames[0](0));
  expect(wrapper.style.width).toBe("180px");

  let measured!: Promise<void>;
  act(() => { measured = api.current!.updatePosition(); });
  fireEvent.scroll(scroller);
  fireEvent.scroll(window);
  expect(wrapper.style.position).toBe("");
  contentWidth = 240;
  scrollBounds.mockReturnValue(new DOMRect(0, 120, 300, 240));

  await act(async () => {
    frames[1](1);
    await measured;
  });
  expect(wrapper.style.position).toBe("fixed");
  expect([root.style.width, wrapper.style.width, wrapper.style.top]).toEqual(["240px", "240px", "128px"]);
  expect(change.mock.calls).toEqual([[true, 8]]);
  rootBounds.mockReturnValue(new DOMRect(20, 140, 240, 30));
  fireEvent.scroll(scroller);
  expect(wrapper.style.position).toBe("");
  expect(change.mock.calls).toEqual([[true, 8], [false, 20]]);
});

it("fixes against the scroll target, preserves space and reports only transitions", () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(cb => frames.push(cb));
  const change = vi.fn(), api = createRef<AffixInstance>();
  const tree = (disabled = false) => <div data-testid="feed" style={{overflowY:"auto"}}>
    <aside id="outside" /><Affix ref={api} data-testid="root" offsetTop="1e1" targetContainer="#outside"
      onChange={change} disabled={disabled}>Orders</Affix></div>;
  const view = render(tree());
  const root = screen.getByTestId("root"), inner = root.firstElementChild as HTMLElement;
  vi.spyOn(screen.getByTestId("feed"), "getBoundingClientRect").mockReturnValue(new DOMRect(0,100,300,240));
  const bounds = vi.spyOn(root, "getBoundingClientRect").mockReturnValue(new DOMRect(20,105,150,30));
  for (const element of [root, inner]) Object.defineProperties(element, {offsetWidth:{value:150}, offsetHeight:{value:30}});
  act(() => frames.at(-1)!(0));
  expect(inner.style.position).toBe("fixed");
  expect([inner.style.left,inner.style.top,root.style.width,root.style.height]).toEqual(["20px","110px","150px","30px"]);
  fireEvent.scroll(screen.getByTestId("feed"));
  expect(change.mock.calls).toEqual([[true,10]]);
  bounds.mockReturnValue(new DOMRect(80,140,150,30));
  fireEvent.scroll(document.querySelector("#outside")!);
  expect(inner.style.position).toBe("");
  expect(change.mock.calls.at(-1)).toEqual([false,40]);
  bounds.mockReturnValue(new DOMRect(20,105,150,30));
  fireEvent.scroll(window);
  view.rerender(tree(true));
  act(() => frames.at(-1)!(1));
  expect(inner.style.position).toBe("");
  expect(change.mock.calls.at(-1)).toEqual([false,0]);
});
it("prefers bottom offsets and leaves positioning to CSS in sticky mode", () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(cb => frames.push(cb));
  const change = vi.fn();
  const view = render(<Affix offsetTop={100} offsetBottom="20" onChange={change} data-testid="root" />);
  const root = screen.getByTestId("root"), inner = root.firstElementChild as HTMLElement;
  Object.defineProperty(inner, "offsetHeight", {value:30});
  vi.spyOn(root, "getBoundingClientRect").mockReturnValue(new DOMRect(10,window.innerHeight-40,100,30));
  act(() => frames.at(-1)!(0));
  expect(inner.style.top).toBe((window.innerHeight-50)+"px");
  expect(change).toHaveBeenCalledWith(true,20);
  view.rerender(<Affix cssMode offsetTop={100} offsetBottom="calc(10px + 2%)" />);
  expect(inner.style.position).toBe("");
  expect(root.style.top).toBe("");
  expect(root.style.bottom).toContain("calc(");
});
it("settles superseded resize promises and ignores canceled frames", async () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(cb => frames.push(cb));
  const api = createRef<AffixInstance>(), change = vi.fn();
  const view = render(<Affix ref={api} onChange={change}/>);
  let first!: Promise<void>, second!: Promise<void>;
  act(() => { first = api.current!.updatePosition(); second = api.current!.updatePosition(); });
  await first;
  act(() => frames[1](1));
  expect(change).not.toHaveBeenCalled();
  view.unmount();
  await second;
  act(() => frames[2](2));
  expect(change).not.toHaveBeenCalled();
});

it("normalizes numeric CSS offsets and warns only for unsupported JS units", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const view = render(<Affix cssMode offsetTop=".25" data-testid="sticky" />);
  const root = screen.getByTestId("sticky");
  expect(root.style.top).toBe("0.25px");
  view.rerender(<Affix cssMode offsetTop="1em"/>);
  expect(root.style.top).toBe("1em");
  expect(warn).not.toHaveBeenCalled();
  view.rerender(<Affix offsetTop="1em"/>);
  expect(warn).toHaveBeenCalledWith(expect.stringContaining("offsetTop"), "1em");
  expect(root.style.top).toBe("");
});

it("resolves scientific notation, rem and viewport offsets in the owning document", () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  try {
    const doc = frame.contentDocument!;
    doc.documentElement.style.fontSize = "20px";
    expect(readAffixOffset("1e-8rem", doc.body)).toBeCloseTo(2e-7, 12);
    expect(readAffixOffset("10vh", doc.body)).toBeCloseTo(doc.defaultView!.innerHeight / 10);
    expect(readAffixOffset("calc(5px + 1%)", doc.body)).toBe(0);
  } finally {
    frame.remove();
  }
});

it("repositions a bottom affix when only its scroll container changes height", () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(cb => frames.push(cb));
  const observed = new Set<Element>();
  let resize!: () => void;
  class Observer {
    constructor(callback: () => void) { resize = callback; }
    observe(node: Element) { observed.add(node); }
    unobserve(node: Element) { observed.delete(node); }
    disconnect() { observed.clear(); }
  }
  vi.stubGlobal("ResizeObserver", Observer);
  try {
    const view = render(<section style={{overflowY:"auto"}}><Affix offsetBottom={12}>Summary</Affix></section>);
    const scroller = view.container.querySelector("section")!;
    const root = scroller.firstElementChild as HTMLElement, inner = root.firstElementChild as HTMLElement;
    const bounds = vi.spyOn(scroller, "getBoundingClientRect").mockReturnValue(new DOMRect(0,10,300,120));
    vi.spyOn(root, "getBoundingClientRect").mockReturnValue(new DOMRect(0,250,300,24));
    Object.defineProperty(inner,"offsetHeight",{value:24});
    act(() => frames.at(-1)!(0));
    expect(observed.has(scroller)).toBe(true);
    expect(inner.style.top).toBe("94px");
    bounds.mockReturnValue(new DOMRect(0,10,300,180));
    act(resize);
    expect(inner.style.top).toBe("154px");
    view.unmount();
    expect(observed.size).toBe(0);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("uses the nearest scroller for an empty target and the window for a missing selector", () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(cb => frames.push(cb));
  const tree = (target: string) => <div data-testid="feed" style={{ overflowY: "auto" }}>
    <Affix target={target} offsetTop={8} data-testid="affix">Orders</Affix>
  </div>;
  const view = render(tree(""));
  const root = screen.getByTestId("affix");
  const wrapper = root.firstElementChild as HTMLElement;
  vi.spyOn(screen.getByTestId("feed"), "getBoundingClientRect").mockReturnValue(new DOMRect(0,100,300,200));
  vi.spyOn(root, "getBoundingClientRect").mockReturnValue(new DOMRect(20,105,150,30));

  act(() => frames.at(-1)!(0));
  expect(wrapper.style.top).toBe("108px");

  view.rerender(tree("#missing-scroll-target"));
  act(() => frames.at(-1)!(1));
  expect(wrapper.style.position).toBe("");
});
