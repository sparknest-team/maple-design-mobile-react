import { flushSync } from "react-dom";
import { Activity, StrictMode, createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { InfiniteScroll, type InfiniteScrollInstance, type InfiniteScrollStatus } from "../index";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it("moves the scroll listener when React replaces an element matched by the same selector", () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => frames.push(callback));
  const load = vi.fn();
  const tree = (key: string) => <InfiniteScroll target="#feed" immediate={false} onLoad={load}>
    <div id="feed" key={key} />
  </InfiniteScroll>;
  const view = render(tree("old"));
  const previous = view.container.querySelector<HTMLElement>("#feed")!;
  Object.defineProperties(previous, {scrollHeight: {value: 400}, clientHeight: {value: 100}});
  fireEvent.scroll(previous);
  expect(frames).toHaveLength(1);
  const obsolete = frames[0];

  view.rerender(tree("new"));
  const current = view.container.querySelector<HTMLElement>("#feed")!;
  expect(current).not.toBe(previous);
  Object.defineProperties(current, {scrollHeight: {value: 600}, clientHeight: {value: 100}});
  expect(frames).toHaveLength(2);
  act(() => obsolete(0));
  act(() => frames[1](0));
  expect(load).not.toHaveBeenCalled();

  previous.scrollTop = 300;
  fireEvent.scroll(previous);
  expect(frames).toHaveLength(2);
  current.scrollTop = 500;
  fireEvent.scroll(current);
  expect(frames).toHaveLength(3);
  act(() => frames[2](0));
  expect(load).toHaveBeenCalledOnce();
});

it("binds an initially missing selector when the target appears on a later render", () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => frames.push(callback));
  const load = vi.fn();
  const tree = (visible: boolean) => <InfiniteScroll target="#feed" immediate={false} onLoad={load}>
    {visible && <div id="feed" />}
  </InfiniteScroll>;
  const view = render(tree(false));
  expect(frames).toHaveLength(0);
  view.rerender(tree(true));
  const target = view.container.querySelector<HTMLElement>("#feed")!;
  Object.defineProperties(target, {scrollHeight: {value: 400}, clientHeight: {value: 100}});
  target.scrollTop = 300;
  expect(frames).toHaveLength(1);
  act(() => frames[0](0));
  expect(load).toHaveBeenCalledOnce();
});
it("locks each request until the parent changes status, including synchronous repeated checks", () => {
  const api = createRef<InfiniteScrollInstance>(), load = vi.fn(), retry = vi.fn(), change = vi.fn();
  const tree = (status: InfiniteScrollStatus, disabled = false) => <InfiniteScroll immediate={false}
    ref={api} status={status} disabled={disabled} onLoad={load} onRetry={retry} onStatusChange={change}
    error={run => <button onClick={run}>Try again</button>} finished="Done"/>;
  const view = render(tree("idle"));
  act(() => { api.current!.check(); api.current!.check(); });
  expect(load).toHaveBeenCalledTimes(1);
  expect(change.mock.calls).toEqual([["loading"]]);
  view.rerender(tree("idle"));
  act(() => api.current!.check());
  expect(load).toHaveBeenCalledTimes(1);
  view.rerender(tree("error", true));
  fireEvent.click(screen.getByRole("button", {name:"Try again"}));
  expect(retry).not.toHaveBeenCalled();
  view.rerender(tree("error"));
  fireEvent.click(screen.getByRole("button", {name:"Try again"}));
  act(() => api.current!.retry());
  expect(retry).toHaveBeenCalledTimes(1);
  view.rerender(tree("loading"));
  view.rerender(tree("finished"));
  expect(screen.getByRole("status").textContent).toBe("Done");
  view.rerender(tree("idle"));
  act(() => api.current!.check());
  expect(load).toHaveBeenCalledTimes(2);
});
it.each(["idle", "error"] as const)("stops after the status callback unmounts an %s scroller", status => {
  const api = createRef<InfiniteScrollInstance>(), load = vi.fn(), retry = vi.fn();
  const notify = vi.fn(() => view.unmount());
  const view = render(<InfiniteScroll ref={api} status={status} immediate={false}
    onStatusChange={notify} onLoad={load} onRetry={retry}/>);
  const handle = api.current!;
  act(() => status === "idle" ? handle.check() : handle.retry());
  expect(notify).toHaveBeenCalledExactlyOnceWith("loading");
  expect(load).not.toHaveBeenCalled();
  expect(retry).not.toHaveBeenCalled();
});

it("can load again after a status callback synchronously disables loading", () => {
  const api = createRef<InfiniteScrollInstance>(), load = vi.fn();
  const notify = vi.fn(() => {
    if (notify.mock.calls.length === 1) flushSync(() => view.rerender(tree(true)));
  });
  const tree = (disabled: boolean) => <InfiniteScroll ref={api} immediate={false}
    disabled={disabled} onStatusChange={notify} onLoad={load} loading="Working"/>;
  const view = render(tree(false));
  act(() => api.current!.check());
  expect(load).not.toHaveBeenCalled();
  expect(screen.queryByRole("status")).toBeNull();

  view.rerender(tree(false));
  act(() => api.current!.check());
  expect(load).toHaveBeenCalledOnce();
  expect(notify.mock.calls).toEqual([["loading"], ["loading"]]);
  expect(screen.getByRole("status").textContent).toBe("Working");
});

it("measures the inner scrolling target against its own viewport and ignores hidden roots", () => {
  const api = createRef<InfiniteScrollInstance>(), load = vi.fn();
  const view = render(<div hidden><InfiniteScroll ref={api} immediate={false} bottomOffset={10}
    target="#feed" onLoad={load}><div id="feed" /></InfiniteScroll></div>);
  const feed = view.container.querySelector<HTMLElement>("#feed")!;
  Object.defineProperties(feed, {scrollHeight:{value:400}, clientHeight:{value:100}});
  feed.scrollTop = 300;
  act(() => api.current!.check());
  expect(load).not.toHaveBeenCalled();
  view.container.firstElementChild!.removeAttribute("hidden");
  feed.scrollTop = 289;
  act(() => api.current!.check());
  expect(load).not.toHaveBeenCalled();
  feed.scrollTop = 290;
  act(() => api.current!.check());
  expect(load).toHaveBeenCalledTimes(1);
});
it("ignores dequeued checks after rebinding and after unmount", () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(cb => frames.push(cb));
  const load = vi.fn();
  const tree = (target: string) => <><div id="old" /><div id="new" /><InfiniteScroll target={target} onLoad={load}/></>;
  const view = render(tree("#old"));
  const old = frames[0];
  view.rerender(tree("#new"));
  act(() => old(0));
  expect(load).not.toHaveBeenCalled();
  const next = frames.at(-1)!;
  view.unmount();
  act(() => next(0));
  expect(load).not.toHaveBeenCalled();
});

it("uses the scaled inner edge of a bordered ancestor and resolves CSS pixel offsets", () => {
  const api = createRef<InfiniteScrollInstance>(), load = vi.fn();
  const view = render(<div style={{overflowY:"auto"}}><InfiniteScroll ref={api} immediate={false}
    bottomOffset="5px" onLoad={load} /></div>);
  const target = view.container.firstElementChild as HTMLDivElement;
  Object.defineProperties(target, {
    clientTop: {value:20}, clientHeight: {value:100}, offsetHeight: {value:140},
  });
  vi.spyOn(target, "getBoundingClientRect").mockReturnValue(new DOMRect(0,10,100,280));
  const detector = target.querySelector('[class$="__detector"]')!;
  const rect = vi.spyOn(detector, "getBoundingClientRect").mockReturnValue(new DOMRect(0,256,0,0));
  act(() => api.current!.check());
  expect(load).not.toHaveBeenCalled();
  rect.mockReturnValue(new DOMRect(0,255,0,0));
  act(() => api.current!.check());
  expect(load).toHaveBeenCalledTimes(1);
});

it("loads at the physical end of a viewport with fractional layout coordinates", () => {
  const api = createRef<InfiniteScrollInstance>(), load = vi.fn();
  const view = render(<div style={{overflowY:"auto"}}><InfiniteScroll ref={api} immediate={false} onLoad={load}/></div>);
  const target = view.container.firstElementChild as HTMLDivElement;
  Object.defineProperties(target, {offsetHeight:{value:160}, clientHeight:{value:160}, scrollHeight:{value:311}});
  vi.spyOn(target, "getBoundingClientRect").mockReturnValue(new DOMRect(0,302.46,100,160));
  vi.spyOn(target.querySelector('[class$="__detector"]')!, "getBoundingClientRect")
    .mockReturnValue(new DOMRect(0,462.71,100,0));
  target.scrollTop = 149;
  act(() => api.current!.check());
  expect(load).not.toHaveBeenCalled();
  target.scrollTop = 150.5;
  act(() => api.current!.check());
  expect(load).toHaveBeenCalledTimes(1);
});

it("skips the initial resize notification when immediate is false and coalesces later checks", () => {
  let resized: () => void = () => {};
  const disconnect = vi.fn();
  const previous = Object.getOwnPropertyDescriptor(window, "ResizeObserver");
  Object.defineProperty(window, "ResizeObserver", {configurable:true, value:class {
    constructor(callback: () => void) { resized = callback; }
    observe() {}
    disconnect = disconnect;
  }});
  try {
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation(cb => frames.push(cb));
    const load = vi.fn();
    const view = render(<InfiniteScroll immediate={false} onLoad={load} />);
    act(() => resized());
    expect(frames).toHaveLength(0);
    act(() => { resized(); resized(); });
    expect(frames).toHaveLength(1);
    act(() => frames[0](0));
    expect(load).toHaveBeenCalledTimes(1);
    view.unmount();
    act(() => resized());
    expect(disconnect).toHaveBeenCalledTimes(1);
    expect(frames).toHaveLength(1);
  } finally {
    if (previous) Object.defineProperty(window, "ResizeObserver", previous);
    else Reflect.deleteProperty(window, "ResizeObserver");
  }
});

it("checks a resuming viewport even when the first mount was not immediate", async () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => frames.push(callback));
  const load = vi.fn();
  const tree = (mode: "visible" | "hidden") => <StrictMode>
    <Activity mode={mode}>
      <InfiniteScroll immediate={false} onLoad={load} />
    </Activity>
  </StrictMode>;
  const view = render(tree("visible"));
  await act(async () => {});
  expect(frames).toHaveLength(0);

  view.rerender(tree("hidden"));
  view.rerender(tree("visible"));
  expect(frames.length).toBeGreaterThan(0);
  act(() => frames.forEach(frame => frame(0)));
  expect(load).toHaveBeenCalledOnce();
});
