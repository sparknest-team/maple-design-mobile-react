import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { List, type ListInstance } from "..";

afterEach(()=>{cleanup();vi.restoreAllMocks();vi.unstubAllGlobals();});
function observeRows() {
  const active=new Set<()=>void>();
  const observations=new WeakMap<Element,()=>void>();
  class Observer {
    constructor(private notify:()=>void) {}
    observe(element:Element) {
      active.add(this.notify);
      observations.set(element,this.notify);
    }
    disconnect() {active.delete(this.notify);}
  }
  vi.stubGlobal("ResizeObserver",Observer);
  const sizes=new Map<number,number>();
  vi.spyOn(HTMLElement.prototype,"getBoundingClientRect").mockImplementation(function(this:HTMLElement){
    const index=Number(this.dataset.virtualListIndex);
    return {height:sizes.get(index) ?? 20} as DOMRect;
  });
  return {sizes,observations,resize:()=>act(()=>{for (const notify of [...active]) notify();})};
}
const rows=Array.from({length:60},(_,id)=>({id}));

it("renders from the live scroll position when viewport resize arrives ahead of scroll", () => {
  const {resize} = observeRows();
  const onScroll = vi.fn();
  render(<List data={rows} onScroll={onScroll}
    virtualListProps={{height:"50%",fixedSize:true,estimatedSize:20,buffer:0,itemKey:"id"}}
    renderItem={({item}) => <List.Item>Row {item.id}</List.Item>}/>);
  const contents = screen.getByRole("list"), viewport = contents.parentElement!;
  let clientHeight = 60;
  Object.defineProperty(viewport,"clientHeight",{get:() => clientHeight});
  resize();
  expect(contents.children).toHaveLength(3);

  viewport.scrollTop = 240;
  clientHeight = 80;
  resize();
  expect(screen.getAllByRole("listitem").map(item => item.textContent)).toEqual(["Row 12","Row 13","Row 14","Row 15"]);
  expect(onScroll).not.toHaveBeenCalled();
  fireEvent.scroll(viewport);
  expect(onScroll).toHaveBeenCalledOnce();
});

it("ignores a queued resize from a replaced viewport", () => {
  const {resize,observations} = observeRows();
  const list = (component:"section"|"div") => <List data={rows}
    virtualListProps={{height:"50%",fixedSize:true,estimatedSize:20,buffer:0,component}}/>;
  const view = render(list("div"));
  const oldViewport = screen.getByRole("list").parentElement!;
  Object.defineProperty(oldViewport,"clientHeight",{value:60});
  resize();
  const late = observations.get(oldViewport)!;

  view.rerender(list("section"));
  const contents = screen.getByRole("list");
  expect(oldViewport.isConnected).toBe(false);
  Object.defineProperty(contents.parentElement!,"clientHeight",{value:80});
  resize();
  expect(contents.children).toHaveLength(4);
  act(() => late());
  expect(contents.children).toHaveLength(4);
});

it("corrects the latest command after a preceding row grows and respects browser scroll before its event",()=>{
  const {sizes,resize}=observeRows();
  const ref=createRef<ListInstance>();
  function list(data:typeof rows) {
    return <List ref={ref} data={data} virtualListProps={{height:60,estimatedSize:20,itemKey:"id",buffer:2}}
      renderItem={({item})=><List.Item>{item.id}</List.Item>}/>;
  }
  const view=render(list(rows));
  const viewport=screen.getByRole("list").parentElement!;
  act(()=>{ref.current!.scrollIntoView({index:30});ref.current!.scrollIntoView({index:10});});
  expect(viewport.scrollTop).toBe(200);
  view.rerender(list([...rows]));
  sizes.set(9,50);
  resize();
  expect(viewport.scrollTop).toBe(230);
  viewport.scrollTop=100;
  sizes.set(9,80);
  resize();
  expect(viewport.scrollTop).toBe(100);
});
it("honors the configured fixed size even when the first measured row is taller",()=>{
  const {sizes}=observeRows();
  sizes.set(0,80);
  const ref=createRef<ListInstance>();
  render(<List ref={ref} data={rows} virtualListProps={{height:60,fixedSize:true,estimatedSize:20}}
    renderItem={({item})=><List.Item>{item.id}</List.Item>}/>);
  act(()=>ref.current!.scrollIntoView({index:10}));
  expect(screen.getByRole("list").parentElement!.scrollTop).toBe(200);
});

it.each([["auto", 19], ["top", 34], ["bottom", 19]] as const)(
  "uses the rendered row and live viewport for %s alignment before resize fires",
  (align, expected) => {
    observeRows();
    const ref = createRef<ListInstance>();
    render(<List ref={ref} data={rows}
      virtualListProps={{ height: 60, estimatedSize: 20, itemKey: "id" }} />);
    const content = screen.getByRole("list");
    const viewport = content.parentElement!;
    const row = content.querySelector<HTMLElement>('[data-virtual-list-index="1"]')!;
    Object.defineProperties(viewport, {
      clientHeight: { value: 50 },
      clientTop: { value: 2 },
      getBoundingClientRect: { value: () => ({ top: 100 }) },
    });
    Object.defineProperty(row, "getBoundingClientRect", { value: () => ({
      height: 35, top: 136 - viewport.scrollTop, bottom: 171 - viewport.scrollTop,
    }) });

    act(() => ref.current!.scrollIntoView({ key: 1, align }));
    expect(viewport.scrollTop).toBe(expected);
  },
);

it("corrects an offscreen jump against the mounted row even when its height is cached", () => {
  observeRows();
  const ref = createRef<ListInstance>();
  render(<List ref={ref} data={rows}
    virtualListProps={{ height: 60, estimatedSize: 20, fixedSize: true, buffer: 0, itemKey: "id" }} />);
  const viewport = screen.getByRole("list").parentElement!;
  viewport.scrollTop = 200;
  fireEvent.scroll(viewport);
  expect(viewport.querySelector('[data-virtual-list-index="10"]')).toBeTruthy();
  viewport.scrollTop = 0;
  fireEvent.scroll(viewport);
  expect(viewport.querySelector('[data-virtual-list-index="10"]')).toBeNull();

  vi.mocked(HTMLElement.prototype.getBoundingClientRect).mockImplementation(function(this: HTMLElement) {
    if (this === viewport) return { top: 0 } as DOMRect;
    const index = Number(this.dataset.virtualListIndex);
    const top = 8 + index * 20 - viewport.scrollTop;
    return { height: 20, top, bottom: top + 20 } as DOMRect;
  });

  act(() => ref.current!.scrollIntoView({ key: 10, align: "top" }));
  expect(viewport.scrollTop).toBe(208);

  act(() => {
    ref.current!.scrollIntoView({ key: 0 });
    ref.current!.scrollIntoView({ key: 10 });
  });
  expect(viewport.scrollTop).toBe(208);
  expect(viewport.querySelector('[data-virtual-list-index="10"]')).toBeTruthy();
});

it("leaves a fully visible auto target alone when earlier rows later grow", () => {
  const { sizes, resize } = observeRows();
  const ref = createRef<ListInstance>();
  render(<List ref={ref} data={rows} virtualListProps={{ height: 60, estimatedSize: 20 }} />);
  const viewport = screen.getByRole("list").parentElement!;
  act(() => ref.current!.scrollIntoView({ index: 1, align: "auto" }));
  sizes.set(0, 100);
  resize();
  expect(viewport.scrollTop).toBe(0);
});

it("uses the live scroll range when aligning a rendered last row", () => {
  observeRows();
  const ref = createRef<ListInstance>();
  render(<List ref={ref} data={rows}
    virtualListProps={{ height: 60, estimatedSize: 20, threshold: rows.length }} />);
  const content = screen.getByRole("list");
  const viewport = content.parentElement!;
  const last = content.lastElementChild!;
  Object.defineProperties(viewport, {
    clientHeight: { value: 50 },
    scrollHeight: { value: 1270 },
    getBoundingClientRect: { value: () => ({ top: 0 }) },
  });
  Object.defineProperty(last, "getBoundingClientRect", { value: () => ({
    height: 90, top: 1180 - viewport.scrollTop, bottom: 1270 - viewport.scrollTop,
  }) });

  act(() => ref.current!.scrollIntoView({ index: rows.length - 1, align: "bottom" }));
  expect(viewport.scrollTop).toBe(1220);
});

it.each([0, -1, NaN, Infinity])("uses a 30px fixed fallback for invalid estimated size %s", estimatedSize => {
  observeRows();
  const ref = createRef<ListInstance>();
  render(<List ref={ref} data={rows} virtualListProps={{ height: 60, fixedSize: true, estimatedSize }} />);
  act(() => ref.current!.scrollIntoView({ index: 10 }));
  expect(screen.getByRole("list").parentElement!.scrollTop).toBe(300);
});

it("keeps the user's viewport when switching row sizing or virtualization mode", () => {
  const { sizes, resize } = observeRows();
  const ref = createRef<ListInstance>();
  function list(fixedSize: boolean, estimatedSize: number, threshold: number) {
    return <List data={rows} ref={ref} virtualListProps={{ height: 60, fixedSize, estimatedSize, threshold }}/>;
  }
  const view = render(list(true, 20, 0));
  const viewport = screen.getByRole("list").parentElement!;
  act(() => ref.current!.scrollIntoView({ index: 10 }));
  view.rerender(list(true, 40, 0));
  expect(viewport.scrollTop).toBe(200);
  act(() => ref.current!.scrollIntoView({ index: 10 }));
  expect(viewport.scrollTop).toBe(400);
  view.rerender(list(false, 40, 0));
  expect(viewport.scrollTop).toBe(400);
  act(() => ref.current!.scrollIntoView({ index: 10 }));
  const top = viewport.scrollTop;
  view.rerender(list(false, 40, 100));
  sizes.set(4, 120);
  resize();
  expect(viewport.scrollTop).toBe(top);
});

it("uses the live scroll position when sizing or virtualization changes before scroll fires", () => {
  observeRows();
  const onScroll = vi.fn();
  const list = (estimatedSize: number, threshold: number) => <List data={rows} onScroll={onScroll}
    virtualListProps={{ height: 60, fixedSize: true, estimatedSize, threshold, buffer: 0, itemKey: "id" }}
    renderItem={({item}) => <List.Item>Row {item.id}</List.Item>}/>;
  const view = render(list(20, 0));
  const viewport = screen.getByRole("list").parentElement!;
  const renderedRows = () => screen.getAllByRole("listitem").map(item => item.textContent);

  viewport.scrollTop = 240;
  view.rerender(list(40, 0));
  expect(renderedRows()).toEqual(["Row 6", "Row 7"]);

  view.rerender(list(40, 100));
  expect(renderedRows()).toHaveLength(rows.length);
  viewport.scrollTop = 440;
  view.rerender(list(40, 0));
  expect(renderedRows()).toEqual(["Row 11", "Row 12"]);
  expect(onScroll).not.toHaveBeenCalled();
});

it("retains the last measured viewport while hidden and realigns on reveal", () => {
  const { resize } = observeRows();
  const ref = createRef<ListInstance>();
  render(<List data={rows} ref={ref} virtualListProps={{ height: "50%", fixedSize: true, estimatedSize: 20, buffer: 0 }} />);
  const viewport = screen.getByRole("list").parentElement!;
  let height = 80;
  Object.defineProperty(viewport, "clientHeight", { get: () => height });
  resize();
  act(() => ref.current!.scrollIntoView({ index: 20, align: "bottom" }));
  expect(viewport.scrollTop).toBe(340);
  height = 0;
  resize();
  expect(viewport.scrollTop).toBe(340);
  expect(viewport.querySelectorAll("[data-virtual-list-index]")).toHaveLength(4);
  height = 120;
  resize();
  expect(viewport.scrollTop).toBe(300);
  expect(viewport.querySelectorAll("[data-virtual-list-index]")).toHaveLength(6);
});

it("starts with a usable virtual window before a zero-height viewport can be measured", () => {
  observeRows();
  render(<List data={rows} virtualListProps={{ height: 0, fixedSize: true, estimatedSize: 20, buffer: 0 }} />);
  expect(screen.getByRole("list").children).toHaveLength(10);
});

it("keeps zero-height rows at the start of the viewport observable until they reappear", () => {
  const { sizes, resize } = observeRows();
  const ref = createRef<ListInstance>();
  render(<List data={rows} ref={ref} virtualListProps={{ height: 60, estimatedSize: 20, buffer: 0 }} />);
  const body = screen.getByRole("list");
  const viewport = body.parentElement!;
  vi.spyOn(viewport, "getClientRects").mockReturnValue({ length: 1 } as DOMRectList);
  act(() => ref.current!.scrollIntoView({ index: 5 }));
  sizes.set(5, 0);
  sizes.set(6, 0);
  resize();
  expect(body.firstElementChild?.getAttribute("data-virtual-list-index")).toBe("5");
  expect(body.querySelector('[data-virtual-list-index="6"]')).toBeTruthy();
  sizes.set(5, 40);
  resize();
  expect(viewport.scrollTop).toBe(100);
  expect(body.lastElementChild?.getAttribute("data-virtual-list-index")).toBe("7");
});
