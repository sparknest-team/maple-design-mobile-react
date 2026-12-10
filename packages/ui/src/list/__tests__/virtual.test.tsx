import { Activity, createRef, useLayoutEffect } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { List, type ListInstance } from "..";

afterEach(cleanup);
const rows=Array.from({length:100},(_,index)=>({id:"parcel-"+index,index}));
it("windows rows, aligns by key or index, and reports a single scroll from the virtual viewport",()=>{
  const ref=createRef<ListInstance>(), scroll=vi.fn();
  render(<List ref={ref} data={rows} onScroll={scroll}
    virtualListProps={{height:90,estimatedSize:30,buffer:0,itemKey:"id"}}
    renderItem={({item})=><List.Item>{item.id}</List.Item>}/>);
  const viewport=screen.getByRole("list").parentElement!;
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
  act(()=>ref.current!.scrollIntoView({key:"parcel-50",align:"bottom"}));
  expect(viewport.scrollTop).toBe(1440);
  expect(screen.getAllByRole("listitem").map(node=>node.textContent)).toEqual(["parcel-48","parcel-49","parcel-50"]);
  act(()=>ref.current!.scrollIntoView({index:49,align:"auto"}));
  expect(viewport.scrollTop).toBe(1440);
  viewport.scrollTop=300;
  fireEvent.scroll(viewport);
  expect(scroll.mock.calls.map(call=>call[0].target)).toEqual([viewport]);
  expect(screen.getAllByRole("listitem")[0]?.textContent).toBe("parcel-10");
});
it("retains multi-root rows below the threshold and gives explicit children precedence",()=>{
  const ref=createRef<ListInstance>();
  const view=render(<List ref={ref} data={rows.slice(0,2)} virtualListProps={{threshold:2,component:"section"}}
    renderItem={({item})=><><List.Item>{item.id}</List.Item><List.Item>Details</List.Item></>}/>);
  expect(screen.getByRole("list").parentElement?.tagName).toBe("SECTION");
  expect(screen.getAllByRole("listitem")).toHaveLength(4);
  view.rerender(<List ref={ref} data={rows} virtualListProps={{}}><List.Item>Manual</List.Item></List>);
  act(()=>ref.current!.scrollIntoView({index:50}));
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  expect(screen.getByText("Manual")).toBeTruthy();
});

it("retains the reading offset across shadow host direction changes and vertical jumps", async () => {
  const host = document.createElement("section");
  host.dir = "rtl";
  const shadow = host.attachShadow({mode: "open"});
  const mount = document.createElement("div");
  shadow.append(mount);
  document.body.append(host);
  const ref = createRef<ListInstance>();
  const view = render(<List ref={ref} data={rows} virtualListProps={{height: 90, fixedSize: true}}
    renderItem={({item}) => <List.Item style={{width: 1000}}>{item.id}</List.Item>}/>,
  {container: mount, baseElement: mount});
  try {
    const viewport = view.getByRole("list").parentElement!;
    viewport.scrollLeft = -120;
    fireEvent.scroll(viewport);
    await act(async () => { host.dir = "ltr"; });
    expect(viewport.scrollLeft).toBe(120);
    act(() => ref.current!.scrollIntoView({index: 30}));
    expect(viewport.scrollTop).toBe(900);
    expect(viewport.scrollLeft).toBe(120);
    await act(async () => { host.dir = "rtl"; });
    expect(viewport.scrollLeft).toBe(-120);
    expect(viewport.scrollTop).toBe(900);
  } finally {
    view.unmount();
    host.remove();
  }
});

it("restores a virtual viewport on Activity reveal and respects a new layout command", () => {
  const ref = createRef<ListInstance>();
  const onScroll = vi.fn();
  function Fixture({visible, jump}: {visible: boolean; jump?: number}) {
    useLayoutEffect(() => {
      if (visible && jump !== undefined) ref.current?.scrollIntoView({index: jump});
    }, [visible, jump]);
    return <Activity mode={visible ? "visible" : "hidden"}>
      <List ref={ref} data={rows} onScroll={onScroll}
        virtualListProps={{height: 90, estimatedSize: 30, fixedSize: true, buffer: 0, itemKey: "id"}}
        renderItem={({item}) => <List.Item>{item.id}</List.Item>}/>
    </Activity>;
  }
  const view = render(<Fixture visible/>);
  const viewport = screen.getByRole("list").parentElement!;
  Object.assign(viewport, {scrollTop: 900, scrollLeft: 25});
  fireEvent.scroll(viewport);
  view.rerender(<Fixture visible={false}/>);
  Object.assign(viewport, {scrollTop: 0, scrollLeft: 0});
  fireEvent.scroll(viewport);
  view.rerender(<Fixture visible/>);
  expect([viewport.scrollTop, viewport.scrollLeft]).toEqual([900, 25]);
  expect(screen.getAllByRole("listitem")[0]?.textContent).toBe("parcel-30");
  expect(onScroll).toHaveBeenCalledTimes(1);
  view.rerender(<Fixture visible={false}/>);
  Object.assign(viewport, {scrollTop: 0, scrollLeft: 0});
  view.rerender(<Fixture visible jump={46}/>);
  expect([viewport.scrollTop, viewport.scrollLeft]).toEqual([1380, 25]);
  expect(screen.getAllByRole("listitem")[0]?.textContent).toBe("parcel-46");
});
