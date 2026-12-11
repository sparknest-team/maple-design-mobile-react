import { createPortal } from "react-dom";
import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { OptionList, optionId } from "../OptionList";
import { optionCatalog, optionKey } from "../options";
import { useSelectNavigation } from "../useSelectNavigation";

afterEach(cleanup);

it("names nested groups and assigns unique DOM ids to repeated typed values", () => {
  const choose = vi.fn();
  const {entries} = optionCatalog([{isGroup:true,label:"Ports",options:[0,"0",{isGroup:true,label:"Old",options:[{label:"Closed",value:0,disabled:true}]}]}]);
  render(<OptionList id="ports" entries={entries} multiple selected={new Set([optionKey(0)])} onChoose={choose} onActive={() => {}}/>);
  expect(screen.getByRole("group",{name:"Ports"})).toBeTruthy();
  expect(screen.getByRole("group",{name:"Old"})).toBeTruthy();
  const items = screen.getAllByRole("option");
  expect(new Set(items.map(item => item.id)).size).toBe(3);
  expect(items[0].id).toBe(optionId("ports", optionKey(0)));
  expect(items.map(item => item.getAttribute("aria-selected"))).toEqual(["true","false","true"]);
  fireEvent.click(items[2]);
  expect(choose).not.toHaveBeenCalled();
  fireEvent.click(items[1]);
  expect(choose.mock.calls[0][0].value).toBe("0");
});

it("turns a stationary mobile tap into a selection and leaves scrolling and nested controls alone", () => {
  const choose = vi.fn();
  const {entries} = optionCatalog(["Harbor"]);
  render(<OptionList id="ports" entries={entries} selected={new Set()} onChoose={choose} onActive={() => {}}
    renderOption={() => <><span>Harbor</span><button>Details</button></>}/>);
  const point = {identifier:4, clientX:10, clientY:10};
  const name = screen.getByText("Harbor");
  const end = (target:Element) => fireEvent.touchEnd(target, {touches:[],changedTouches:[point],cancelable:true});
  fireEvent.touchStart(name,{touches:[point]});
  end(name);
  expect(choose).toHaveBeenCalledTimes(1);
  fireEvent.touchStart(name,{touches:[point]});
  fireEvent.touchMove(name,{changedTouches:[{...point,clientY:25}]});
  end(name);
  const details = screen.getByRole("button");
  fireEvent.touchStart(details,{touches:[point]});
  end(details);
  expect(choose).toHaveBeenCalledTimes(1);
});

it("does not let portaled pointer and touch events take over a row interaction", () => {
  const choose = vi.fn(), activate = vi.fn();
  const {entries} = optionCatalog(["Harbor"]);
  render(<OptionList id="ports" entries={entries} selected={new Set()} onChoose={choose} onActive={activate}
    renderOption={() => <>Harbor{createPortal(<span>External status</span>, document.body)}</>}/>);
  const label = screen.getByText("Harbor");
  const external = screen.getByText("External status");
  const touch = {identifier: 9, clientX: 10, clientY: 10};
  fireEvent.pointerOver(external, {pointerType: "mouse"});
  expect(activate).not.toHaveBeenCalled();
  fireEvent.touchStart(label, {touches: [touch]});
  expect(fireEvent.touchEnd(external, {touches: [], changedTouches: [touch], cancelable: true})).toBe(true);
  expect(choose).not.toHaveBeenCalled();
  fireEvent.touchEnd(label, {touches: [], changedTouches: [touch], cancelable: true});
  expect(choose).toHaveBeenCalledOnce();
});
it("reveals a keyboard target when its virtual group mounts later", async () => {
  const viewport = document.createElement("div");
  viewport.className = "mp-virtual-list";
  viewport.setAttribute("data-virtual-list-viewport", "");
  document.body.append(viewport);
  Object.defineProperty(viewport, "clientHeight", {value:100});
  viewport.getBoundingClientRect = () => new DOMRect(0, 0, 200, 100);
  const scrollTo = vi.fn();
  viewport.scrollTo = scrollTo;
  const selectedKey = optionKey("Remote stop");
  const row = document.createElement("li");
  row.id = optionId("routes", selectedKey);
  row.getBoundingClientRect = () => new DOMRect(0, 360, 200, 24);
  const { entries } = optionCatalog([{isGroup:true,label:"Far routes",options:["Remote stop"]}]);
  const { result, unmount } = renderHook(() => useSelectNavigation({
    entries, open:true, virtual:true, selectedKey, listId:"routes", viewport,
    onOpenChange:vi.fn(), onChoose:vi.fn(),
  }));
  try {
    expect(result.current.activeId).toBeUndefined();
    await act(async () => { viewport.append(row); });
    expect(result.current.activeId).toBe(row.id);
    expect(scrollTo).toHaveBeenCalledExactlyOnceWith(0, 284);

    act(() => result.current.cancelInitialScroll());
    await act(async () => { row.remove(); });
    expect(result.current.activeId).toBeUndefined();
    await act(async () => { viewport.append(row); });
    expect(result.current.activeId).toBe(row.id);
    expect(scrollTo).toHaveBeenCalledOnce();
  } finally {
    unmount();
    viewport.remove();
  }
});
