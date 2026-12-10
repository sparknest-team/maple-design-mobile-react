import { createPortal } from "react-dom";
import { LocaleProvider } from "../../locale-provider";
import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { BackTop, type BackTopInstance } from "../index";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it.each([
  {duration: 0, reduced: false, frameTimes: [], positions: [0]},
  {duration: 1000, reduced: true, frameTimes: [], positions: [0]},
  {duration: 1000, reduced: false, frameTimes: [250, 1000], positions: [300, 0]},
])("uses instant native writes with CSS smooth scrolling ($duration ms, reduced=$reduced)", ({duration, reduced, frameTimes, positions}) => {
  const target = document.createElement("div");
  target.style.scrollBehavior = "smooth";
  target.scrollTop = 400;
  target.scrollLeft = 12;
  const scrollTo = vi.fn(({top}: ScrollToOptions) => { target.scrollTop = top ?? 0; });
  Object.defineProperty(target, "scrollTo", {value: scrollTo});
  const matchMedia = Object.getOwnPropertyDescriptor(window, "matchMedia");
  Object.defineProperty(window, "matchMedia", {configurable: true, value: () => ({matches: reduced})});
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window.performance, "now").mockReturnValue(0);
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => frames.push(callback));
  try {
    const api = createRef<BackTopInstance>();
    render(<BackTop ref={api} targetContainer={target} duration={duration} easing="linear" />);
    act(() => api.current!.scrollToTop());
    for (const [index, time] of frameTimes.entries()) {
      act(() => frames[index](time));
    }
    expect(frames).toHaveLength(frameTimes.length);
    expect(scrollTo.mock.calls).toEqual(positions.map(top => [{top, behavior: "instant"}]));
    expect(target.scrollTop).toBe(0);
    expect(target.scrollLeft).toBe(12);
  } finally {
    if (matchMedia) Object.defineProperty(window, "matchMedia", matchMedia);
    else Reflect.deleteProperty(window, "matchMedia");
  }
});
it("tracks the selected scroller, transfers portals and preserves accessible button semantics", async () => {
  const api = createRef<BackTopInstance>(), click = vi.fn();
  const tree = (target: string, inline = false) => <div dir="rtl">
    <div data-testid="feed" id="feed" /><div id="archive" /><aside id="host" />
    <BackTop ref={api} targetContainer={target} popupContainer={inline ? false : "#host"} duration={0}
      visibleHeight="80" right="12" bottom="1rem" aria-label="First update" onClick={click}>Top</BackTop>
  </div>;
  const view = render(tree("#feed"));
  const feed = screen.getByTestId("feed");
  feed.scrollTop = 80;
  fireEvent.scroll(feed);
  const button = await screen.findByRole("button", {name: "First update"});
  expect(button.parentElement?.id).toBe("host");
  expect(button.dir).toBe("rtl");
  expect(button.style.right).toBe("12px");
  expect(button.style.bottom).toBe("1rem");
  fireEvent.click(button);
  expect(feed.scrollTop).toBe(0);
  expect(click).toHaveBeenCalledTimes(1);
  const archive = document.getElementById("archive")!;
  archive.scrollTop = 200;
  view.rerender(tree("#archive", true));
  expect(screen.getByRole("button").parentElement?.id).not.toBe("host");
  act(() => api.current!.scrollToTop());
  expect(archive.scrollTop).toBe(0);
  feed.scrollTop = 100;
  fireEvent.scroll(feed);
  expect(screen.queryByRole("button")).toBeNull();
  view.rerender(tree("["));
  expect(screen.queryByRole("button")).toBeNull();
});

it("uses committed timing and easing when a retained scroll command starts", () => {
  const target = document.createElement("div");
  target.scrollTop = 400;
  const api = createRef<BackTopInstance>();
  const previousEasing = vi.fn(() => 0.25);
  const nextEasing = vi.fn(() => 0.5);
  let step: FrameRequestCallback = () => {};
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => {
    step = callback;
    return 10;
  });
  const view = render(<BackTop ref={api} targetContainer={target} duration={1000} easing={previousEasing} />);
  const scrollToTop = api.current!.scrollToTop;

  view.rerender(<BackTop ref={api} targetContainer={target} duration={500} easing={nextEasing} />);
  act(() => scrollToTop());
  act(() => step(performance.now() + 100));
  expect(nextEasing).toHaveBeenCalledOnce();
  expect(previousEasing).not.toHaveBeenCalled();
  expect(target.scrollTop).toBe(200);

  view.rerender(<BackTop ref={api} targetContainer={target} duration={0} />);
  act(() => scrollToTop());
  expect(target.scrollTop).toBe(0);
});

it("cancels an in-flight animation when a getter switches scroll targets", () => {
  const api = createRef<BackTopInstance>();
  let frame: FrameRequestCallback = () => {};
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => { frame = callback; return 10; });
  const cancel = vi.spyOn(window, "cancelAnimationFrame");
  const first = document.createElement("div"), second = document.createElement("div");
  first.scrollTop = 400;
  let target = first;
  const source = () => target;
  const tree = () => <BackTop ref={api} targetContainer={source} duration={100} easing="linear" />;
  const view = render(tree());
  act(() => api.current!.scrollToTop());
  const staleFrame = frame;
  target = second;
  view.rerender(tree());
  expect(cancel).toHaveBeenCalledWith(10);
  act(() => staleFrame(performance.now() + 200));
  expect(first.scrollTop).toBe(400);
  expect(second.scrollTop).toBe(0);
});

it("treats negative thresholds as zero and respects reduced motion", async () => {
  const target = document.createElement("div");
  target.scrollTop = 300;
  const api = createRef<BackTopInstance>();
  const original = Object.getOwnPropertyDescriptor(window, "matchMedia");
  try {
    Object.defineProperty(window, "matchMedia", {configurable: true, value: () => ({matches:true})});
    render(<BackTop ref={api} targetContainer={target} visibleHeight={-1} />);
    act(() => api.current!.scrollToTop());
    expect(target.scrollTop).toBe(0);
    await waitFor(() => expect(screen.getByRole("button", {name:"Back to top"})).toBeTruthy());
  } finally {
    if (original) Object.defineProperty(window, "matchMedia", original);
    else Reflect.deleteProperty(window, "matchMedia");
  }
});

it("discards a delivered frame if custom easing unmounts the control", () => {
  const api = createRef<BackTopInstance>();
  const target = document.createElement("div");
  target.scrollTop = 400;
  let step: FrameRequestCallback = () => {};
  const raf = vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => { step = callback; return 10; });
  const start = performance.now();
  const view = render(<BackTop ref={api} targetContainer={target} duration={1000}
    easing={() => { view.unmount(); return 0.5; }} />);
  const command = api.current!.scrollToTop;
  act(() => { command(); step(start + 100); });
  expect(target.scrollTop).toBe(400);
  expect(raf).toHaveBeenCalledTimes(1);
  act(() => command());
  expect(raf).toHaveBeenCalledTimes(1);
});

it("binds default scrolling and selector lookup to the mounting document", () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  const doc = frame.contentDocument!;
  const mount = doc.createElement("div");
  const inner = doc.createElement("div");
  inner.id = "foreign-feed";
  doc.body.append(mount, inner);
  const api = createRef<BackTopInstance>();
  try {
    doc.documentElement.scrollTop = 420;
    inner.scrollTop = 200;
    const view = render(<BackTop ref={api} duration={0} />, {container: mount});
    expect(doc.body.querySelector("button")?.style.display).not.toBe("none");
    act(() => api.current!.scrollToTop());
    expect(doc.documentElement.scrollTop).toBe(0);
    expect(inner.scrollTop).toBe(200);
    view.rerender(<BackTop ref={api} duration={0} targetContainer="#foreign-feed" popupContainer="#foreign-feed" />);
    expect(inner.querySelector("button")).toBeTruthy();
    act(() => api.current!.scrollToTop());
    expect(inner.scrollTop).toBe(0);
    view.unmount();
    expect(doc.querySelector("button")).toBeNull();
  } finally {
    frame.remove();
  }
});

it("ignores stale measurements and coalesces events across target changes", () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(cb => frames.push(cb));
  const first = document.createElement("div"), second = document.createElement("div");
  first.scrollTop = 300;
  const tree = (target: HTMLElement) => <BackTop targetContainer={target} />;
  const view = render(tree(first));
  fireEvent.scroll(first);
  fireEvent.scroll(first);
  expect(frames).toHaveLength(1);
  view.rerender(tree(second));
  second.scrollTop = 300;
  fireEvent.scroll(second);
  act(() => frames[0](0));
  expect(screen.queryByRole("button")).toBeNull();
  fireEvent.scroll(second);
  expect(frames).toHaveLength(2);
  act(() => frames[1](1));
  expect(screen.getByRole("button")).toBeTruthy();
  second.scrollTop = 0;
  act(() => frames[1](2));
  expect(screen.getByRole("button")).toBeTruthy();
});

it("supersedes repeated clicks and finishes when motion preference changes mid-animation", () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(cb => frames.push(cb));
  vi.spyOn(performance, "now").mockReturnValue(0);
  const original = Object.getOwnPropertyDescriptor(window, "matchMedia");
  let reduced = false;
  try {
    Object.defineProperty(window, "matchMedia", {configurable: true, value: () => ({matches:reduced})});
    const target = document.createElement("div");
    target.scrollTop = 800;
    target.scrollLeft = 12;
    render(<BackTop targetContainer={target} duration={1000} easing="linear" />);
    fireEvent.click(screen.getByRole("button"));
    act(() => frames[0](250));
    expect(target.scrollTop).toBe(600);
    fireEvent.click(screen.getByRole("button"));
    act(() => { frames[0](125); frames[1](750); });
    expect(frames).toHaveLength(3);
    expect(target.scrollTop).toBe(600);
    reduced = true;
    act(() => frames[2](800));
    expect(target.scrollTop).toBe(0);
    expect(target.scrollLeft).toBe(12);
    target.scrollTop = 90;
    act(() => frames[2](900));
    expect(target.scrollTop).toBe(90);
    expect(frames).toHaveLength(3);
  } finally {
    if (original) Object.defineProperty(window, "matchMedia", original);
    else Reflect.deleteProperty(window, "matchMedia");
  }
});

it("receives the source provider direction and tracks native direction changes after teleporting", async () => {
  const host = document.createElement("section");
  const mount = document.createElement("div");
  host.attachShadow({ mode: "open" }).append(mount);
  document.body.append(host);
  const ui = (dir?: "rtl") => <LocaleProvider dir="rtl">
    {createPortal(<BackTop visibleHeight={0} dir={dir} />, mount)}
  </LocaleProvider>;
  const view = render(ui());
  try {
    const surface = screen.getByRole("button");
    expect(surface.dir).toBe("rtl");
    await act(async () => { host.dir = "ltr"; });
    expect(surface.dir).toBe("ltr");
    view.rerender(ui("rtl"));
    expect(surface.dir).toBe("rtl");
    view.rerender(ui());
    expect(surface.dir).toBe("ltr");
    await act(async () => { host.removeAttribute("dir"); });
    expect(surface.dir).toBe("rtl");
  } finally {
    view.unmount();
    host.remove();
  }
});

it("checks reduced motion in the target window and falls back when it has no media API", () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  const owner = frame.contentWindow!;
  const target = frame.contentDocument!.body;
  const api = createRef<BackTopInstance>();
  vi.stubGlobal("matchMedia", vi.fn(() => ({matches:true})));
  try {
    target.scrollTop = 350;
    Object.defineProperty(owner, "matchMedia", {configurable:true, value:undefined});
    const raf = vi.spyOn(owner, "requestAnimationFrame");
    render(<BackTop ref={api} targetContainer={target} duration={300} elevation={Infinity}/>);
    expect(screen.getByRole("button").classList.contains("mp-elevation--2")).toBe(true);
    act(() => api.current!.scrollToTop());
    expect(target.scrollTop).toBe(0);
    expect(raf).not.toHaveBeenCalled();
    target.scrollTop = 350;
    Object.defineProperty(owner, "matchMedia", {configurable:true, value:() => ({matches:false})});
    act(() => api.current!.scrollToTop());
    expect(raf).toHaveBeenCalledTimes(1);
    expect(target.scrollTop).toBe(350);
  } finally {
    cleanup();
    vi.unstubAllGlobals();
    frame.remove();
  }
});

it("cancels a page animation when the same element becomes an explicit scroll target", () => {
  const target = (document.scrollingElement ?? document.documentElement) as HTMLElement;
  const originalTop = target.scrollTop;
  const api = createRef<BackTopInstance>();
  let deliver!: FrameRequestCallback;
  const raf = vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => { deliver = callback; return 27; });
  const cancel = vi.spyOn(window, "cancelAnimationFrame");
  try {
    target.scrollTop = 400;
    const view = render(<BackTop ref={api} duration={500}/>);
    act(() => api.current!.scrollToTop());
    expect(raf).toHaveBeenCalledOnce();
    view.rerender(<BackTop ref={api} duration={500} targetContainer={target}/>);
    expect(cancel).toHaveBeenCalledWith(27);
    act(() => deliver(performance.now()+500));
    expect(target.scrollTop).toBe(400);
    view.unmount();
  } finally { target.scrollTop = originalTop; }
});

it("keeps the newer command when reading the scroll position starts another animation", () => {
  const target = document.createElement("div");
  const ref = createRef<BackTopInstance>();
  target.scrollTop = 400;
  render(<BackTop ref={ref} targetContainer={target} duration={200}/>);
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(cb => frames.push(cb));
  let nested = true;
  const writes: number[] = [];
  Object.defineProperty(target, "scrollTop", {
    get() {
      if (nested) { nested = false; ref.current!.scrollToTop(); }
      return 400;
    },
    set(value: number) { writes.push(value); },
  });
  act(() => ref.current!.scrollToTop());
  expect(frames).toHaveLength(1);
  act(() => frames[0](performance.now()+500));
  expect(writes).toEqual([0]);
});

it("preserves the default arrow geometry under inherited SVG stroke styles", () => {
  render(<div style={{strokeLinecap: "round", strokeLinejoin: "round"}}>
    <BackTop popupContainer={false} visibleHeight={0} />
  </div>);
  const icon = screen.getByRole("button").querySelector("svg");
  expect(icon?.getAttribute("stroke-linecap")).toBe("butt");
  expect(icon?.getAttribute("stroke-linejoin")).toBe("miter");
});

it("activates only from the native button subtree", () => {
  const scroller = document.createElement("div");
  scroller.scrollTop = 120;
  const onClick = vi.fn(), onExternalClick = vi.fn();
  render(<BackTop targetContainer={scroller} popupContainer={false} visibleHeight={80} duration={0} onClick={onClick}>
    <span>Top</span>
    {createPortal(<button onClick={onExternalClick}>External action</button>, document.body)}
  </BackTop>);

  fireEvent.click(screen.getByRole("button", {name: "External action"}));
  expect(onExternalClick).toHaveBeenCalledTimes(1);
  expect(onClick).not.toHaveBeenCalled();
  expect(scroller.scrollTop).toBe(120);

  fireEvent.click(screen.getByText("Top"));
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(scroller.scrollTop).toBe(0);
});
