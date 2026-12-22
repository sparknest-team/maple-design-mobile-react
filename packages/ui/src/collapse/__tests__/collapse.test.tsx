import { createPortal } from "react-dom";
import { IconChevronDown } from "@maple-design/icons-react/icon-chevron-down";
import { Activity, createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Collapse, CollapseItem, type CollapseInstance } from "../index";
afterEach(cleanup);

it("publishes the proposed names before the change event for headers and toggleAll", () => {
  const api = createRef<CollapseInstance>();
  const events: Array<[string, Array<string | number>, string?]> = [];
  render(<Collapse ref={api} value={[1]}
    onValueChange={names=>events.push(["value",names])}
    onChange={(names,event)=>events.push(["change",names,event.type])}>
    <Collapse.Item name={1} title="First">One</Collapse.Item>
    <Collapse.Item name="second" title="Second">Two</Collapse.Item>
  </Collapse>);
  const second = screen.getByRole("button", {name:"Second"});
  fireEvent.keyDown(second, {key:"Enter"});
  act(()=>api.current!.toggleAll({expand:"inverse"}));
  expect(events).toEqual([
    ["value",[1,"second"]],["change",[1,"second"],"keydown"],
    ["value",["second"]],["change",["second"],"change"],
  ]);
  expect(second.getAttribute("aria-expanded")).toBe("false");
});


it("links headings, buttons and panels and accepts Space in accordion mode", () => {
  const onChange = vi.fn();
  render(<Collapse defaultValue={[1,2]} accordion destroyOnHide onChange={onChange}>
    <CollapseItem name={1} title="First" headingLevel={2}>One</CollapseItem>
    <Collapse.Item name={2} title="Second" region={false}>Two</Collapse.Item>
  </Collapse>);
  const first = screen.getByRole("button", {name:"First"}), second = screen.getByRole("button", {name:"Second"});
  expect(screen.getByRole("heading", {level:2}).contains(first)).toBe(true);
  expect(screen.getByRole("region", {name:"First"}).id).toBe(first.getAttribute("aria-controls"));
  expect(screen.queryByText("Two")).toBeNull();
  fireEvent.keyDown(second, {key:" "});
  expect(onChange.mock.calls[0]).toEqual([[2],expect.any(KeyboardEvent)]);
  expect(second.getAttribute("aria-expanded")).toBe("true");
  expect(screen.queryByText("One")).toBeNull();
  expect(screen.getByText("Two").parentElement?.getAttribute("role")).toBeNull();
});
it("keeps controlled state, isolates extra actions and applies icon precedence", () => {
  const change = vi.fn(), parent = vi.fn(() => "parent"), child = vi.fn(() => "child");
  const tree = (value: number[]) => <Collapse value={value} onChange={change} expandIcon={parent} expandIconPosition="right">
    <CollapseItem name={1} title="First" expandIcon={child} extra={<button>Save</button>}>Draft</CollapseItem>
    <CollapseItem name={2} title="Second" disabled/>
  </Collapse>;
  const view = render(tree([]));
  fireEvent.click(screen.getByText("Save"));fireEvent.click(screen.getByText("Second"));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("First"));
  expect(change.mock.calls[0]).toEqual([[1],expect.any(MouseEvent)]);
  expect(screen.getByRole("button",{name:/First/}).getAttribute("aria-expanded")).toBe("false");
  view.rerender(tree([1]));
  expect(child).toHaveBeenLastCalledWith({expanded:true,disabled:false,position:"right"});
  expect(parent).toHaveBeenLastCalledWith({expanded:false,disabled:true,position:"right"});
});
it("toggles the header without treating a portaled title action as a header click", () => {
  const change = vi.fn(), action = vi.fn();
  render(<Collapse onChange={change}><Collapse.Item name="draft"
    title={<>Draft{createPortal(<button type="button" onClick={action}>Save draft</button>, document.body)}</>}
  /></Collapse>);
  fireEvent.click(screen.getByRole("button", {name:"Save draft"}));
  expect(action).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name:"Draft"}));
  expect(change).toHaveBeenCalledExactlyOnceWith(["draft"], expect.any(MouseEvent));
});

it("toggles registered names, preserving disabled entries and tracking renames and unmounts", () => {
  const api = createRef<CollapseInstance>(), change = vi.fn();
  const tree = (name: string, disable: boolean, extra: boolean, accordion = false) => <Collapse ref={api} onChange={change} accordion={accordion} defaultValue={[1]}>
    <Collapse.Item name={1} title="One" disabled={disable}/><Collapse.Item name={name} title="Next"/>
    {extra && <Collapse.Item name="other" title="Other"/>}</Collapse>;
  const view = render(tree("two",true,true));
  act(() => api.current!.toggleAll({expand:"inverse",skipDisabled:true}));
  expect(change.mock.calls[0][0]).toEqual([1,"two","other"]);
  view.rerender(tree("renamed",false,false));
  act(() => api.current!.toggleAll({expand:"inverse",skipDisabled:true}));
  expect(change.mock.calls[1][0]).toEqual(["renamed"]);
  view.rerender(tree("renamed",false,false,true));
  act(() => api.current!.toggleAll({expand:true}));
  expect(change).toHaveBeenCalledTimes(2);
});

it.each([false, true])("inverts twice in one batch with the correct ownership (controlled=%s)", controlled => {
  const api = createRef<CollapseInstance>(), change = vi.fn();
  render(<Collapse ref={api} {...(controlled ? {value:["a","b"]} : {defaultValue:["a","b"]})} onChange={change}>
    <Collapse.Item name="a" title="A" />
    <Collapse.Item name="b" title="B" disabled />
    <Collapse.Item name="c" title="C" />
  </Collapse>);
  act(() => {
    api.current!.toggleAll({expand:"inverse", skipDisabled:true});
    api.current!.toggleAll({expand:"inverse", skipDisabled:true});
  });
  expect(change.mock.calls.map(([names]) => names)).toEqual([["b","c"], controlled ? ["b","c"] : ["a","b"]]);
  expect(screen.getByRole("button", {name:"A"}).getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByRole("button", {name:"B"}).getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByRole("button", {name:"C"}).getAttribute("aria-expanded")).toBe("false");
});

it("shares the new header state with a command inside its change callback", () => {
  const api = createRef<CollapseInstance>(), received: string[][] = [];
  render(<Collapse ref={api} defaultValue={["a"]} onChange={(names, event) => {
    received.push(names.map(String));
    if (event.type === "click") api.current!.toggleAll({expand:"inverse"});
  }}>
    <Collapse.Item name="a" title="A" />
    <Collapse.Item name="b" title="B" />
  </Collapse>);
  fireEvent.click(screen.getByRole("button", {name:"B"}));
  expect(received).toEqual([["a","b"], []]);
  expect(screen.getByRole("button", {name:"B"}).getAttribute("aria-expanded")).toBe("false");
});

it("uses the latest panel state and callback through a retained toggleAll command", () => {
  const api = createRef<CollapseInstance>(), first = vi.fn(), next = vi.fn();
  const tree = (value: string[], onChange: typeof first, accordion = false) =>
    <Collapse ref={api} value={value} onChange={onChange} accordion={accordion}>
      <Collapse.Item name="summary" title="Summary" />
      <Collapse.Item name="history" title="History" disabled />
    </Collapse>;
  const view = render(tree(["summary"], first));
  const toggleAll = api.current!.toggleAll;
  view.rerender(tree(["history"], next));
  act(() => toggleAll({expand:"inverse", skipDisabled:true}));
  expect(first).not.toHaveBeenCalled();
  expect(next).toHaveBeenCalledExactlyOnceWith(["summary","history"], expect.any(Event));
  view.rerender(tree(["summary"], next, true));
  act(() => toggleAll({expand:false}));
  expect(next).toHaveBeenCalledOnce();
  view.unmount();
  act(() => toggleAll({expand:true}));
  expect(next).toHaveBeenCalledOnce();
});

it("settles an interrupted closing panel when its Activity is shown again", () => {
  const tree = (expanded: boolean, hidden: boolean) => <Activity mode={hidden ? "hidden" : "visible"}>
    <Collapse value={expanded ? ["draft"] : []} destroyOnHide>
      <Collapse.Item name="draft" title="Draft">Draft contents</Collapse.Item>
    </Collapse>
  </Activity>;
  const view = render(tree(true, false));
  const panel = screen.getByRole("region");
  const brand = panel.className.split("-collapse")[0];
  panel.style.setProperty("--" + brand + "-collapse-motion-duration", "200ms");
  const animation = {onfinish: null, cancel: vi.fn()};
  Object.defineProperty(panel, "animate", {value: () => animation});
  view.rerender(tree(false, false));
  expect(panel.hidden).toBe(false);
  expect(screen.getByText("Draft contents")).toBeTruthy();

  view.rerender(tree(false, true));
  expect(animation.cancel).toHaveBeenCalledOnce();
  view.rerender(tree(false, false));
  expect(panel.hidden).toBe(true);
  expect(screen.queryByText("Draft contents")).toBeNull();
  expect(screen.getByRole("button", {name:"Draft"}).getAttribute("aria-expanded")).toBe("false");
});

it("retains the body during exit and ignores an interrupted exit after reopening", () => {
  const tree = (value: string[]) => <Collapse value={value} destroyOnHide>
    <CollapseItem name="draft" title="Draft"><input defaultValue="Original"/></CollapseItem>
  </Collapse>;
  const view = render(tree(["draft"]));
  const panel = screen.getByRole("region");
  const duration = Array.from(panel.classList)[0].split("-collapse")[0];
  panel.style.setProperty("--"+duration+"-collapse-motion-duration","200ms");
  const animations: {onfinish: (() => void) | null; cancel: ReturnType<typeof vi.fn>}[] = [];
  Object.defineProperty(panel,"animate",{value: () => {
    const animation = {onfinish:null, cancel:vi.fn()};
    animations.push(animation);
    return animation;
  }});
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.change(input,{target:{value:"Edited"}});
  view.rerender(tree([]));
  expect(panel.hidden).toBe(false);
  expect(input.isConnected).toBe(true);
  view.rerender(tree(["draft"]));
  expect(animations[0].cancel).toHaveBeenCalled();
  expect(animations[0].onfinish).toBeNull();
  act(() => animations[1].onfinish!());
  expect(screen.getByRole("textbox")).toBe(input);
  expect(input.value).toBe("Edited");
  view.rerender(tree([]));
  act(() => animations[2].onfinish!());
  expect(panel.hidden).toBe(true);
  expect(input.isConnected).toBe(false);
});

it("uses the Maple chevron inside the icon wrapper on both sides of the heading", () => {
  const draw = (position: "left" | "right") => <Collapse expandIconPosition={position}>
    <Collapse.Item name="details" title="Details">Contents</Collapse.Item>
  </Collapse>;
  const view = render(draw("left"));
  const expected = render(<IconChevronDown />).container.querySelector("path")!.getAttribute("d");
  const trigger = screen.getByRole("button", {name:"Details"});
  for (const position of ["left", "right"] as const) {
    view.rerender(draw(position));
    const wrap = position === "left" ? trigger.firstElementChild : trigger.lastElementChild;
    expect(wrap?.querySelector(".mp-icon.mp-collapse-item__expand-icon svg path")?.getAttribute("d")).toBe(expected);
  }
  fireEvent.keyDown(trigger, {key:"Enter"});
  expect(screen.getByRole("region", {name:"Details"}).id).toBe(trigger.getAttribute("aria-controls"));
});

it("propagates flush from Collapse to CollapseItem and allows per-item boolean overrides", () => {
  const draw = (groupFlush: boolean) => (
    <Collapse flush={groupFlush} defaultValue={["a", "b", "c"]}>
      <Collapse.Item name="a" title="Inherited">A</Collapse.Item>
      <Collapse.Item name="b" title="OptOut" flush={false}>B</Collapse.Item>
      <Collapse.Item name="c" title="OptIn" flush={true}>C</Collapse.Item>
    </Collapse>
  );
  const view = render(draw(true));
  const root = view.container.querySelector(".mp-collapse")!;
  expect(root.classList.contains("mp-collapse--flush")).toBe(true);
  let items = view.container.querySelectorAll(".mp-collapse-item");
  expect(items[0]!.classList.contains("mp-collapse-item--flush")).toBe(true);
  expect(items[1]!.classList.contains("mp-collapse-item--flush")).toBe(false);
  expect(items[2]!.classList.contains("mp-collapse-item--flush")).toBe(true);

  view.rerender(draw(false));
  expect(root.classList.contains("mp-collapse--flush")).toBe(false);
  items = view.container.querySelectorAll(".mp-collapse-item");
  expect(items[0]!.classList.contains("mp-collapse-item--flush")).toBe(false);
  expect(items[1]!.classList.contains("mp-collapse-item--flush")).toBe(false);
  expect(items[2]!.classList.contains("mp-collapse-item--flush")).toBe(true);
});
