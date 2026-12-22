import { LocaleProvider } from "../../locale-provider";
import { createPortal, flushSync } from "react-dom";
import { onTestFinished } from "vitest";
import { createRef, useState } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Tabs, {
  TabPane,
  TabNav,
  TabItem,
  TabsNavs,
  TabsItems,
  type TabsName,
} from "..";
afterEach(cleanup);
it("distinguishes numeric and string identities and links only existing panels", () => {
  render(
    <Tabs>
      <section>
        <TabsNavs aria-label="Navigation">
          <TabNav name={1}>Number</TabNav>
          <TabNav name="1">Text</TabNav>
        </TabsNavs>
      </section>
      <TabsItems>
        <TabItem name={1}>First panel</TabItem>
      </TabsItems>
    </Tabs>,
  );
  const [one, two] = screen.getAllByRole("tab");
  expect(one!.id).not.toBe(two!.id);
  expect(one!.getAttribute("aria-controls")).toBe(
    screen.getByRole("tabpanel").id,
  );
  expect(two!.hasAttribute("aria-controls")).toBe(false);
  expect(screen.getByRole("tablist", { name: "Navigation" })).toBeTruthy();
});
it("keeps manual focus separate from selection and skips disabled tabs", () => {
  const change = vi.fn();
  render(
    <Tabs activationMode="manual" onChange={change}>
      <TabPane name="A" />
      <TabPane name="B" disabled />
      <TabPane name="C" />
    </Tabs>,
  );
  const [a, , c] = screen.getAllByRole("tab");
  fireEvent.keyDown(a!, { key: "ArrowRight" });
  expect(document.activeElement).toBe(c);
  expect(a!.getAttribute("aria-selected")).toBe("true");
  fireEvent.click(c!);
  expect(change).toHaveBeenCalledWith("C");
  expect(c!.getAttribute("aria-selected")).toBe("true");
});
it("leaves controlled selection with its parent and reports the proposed value before change", () => {
  const valueChange = vi.fn(),
    change = vi.fn(),
    click = vi.fn();
  render(
    <Tabs value="A" onValueChange={valueChange} onChange={change} onTabClick={click}>
      <TabPane name="A" />
      <TabPane name="B" />
    </Tabs>,
  );
  const [a, b] = screen.getAllByRole("tab");
  fireEvent.click(a!);
  fireEvent.click(b!);
  expect(a!.getAttribute("aria-selected")).toBe("true");
  expect(valueChange.mock.calls).toEqual([["B"]]);
  expect(change.mock.calls).toEqual([["B"]]);
  expect(valueChange).toHaveBeenCalledBefore(change);
  expect(click).toHaveBeenCalledTimes(2);
});
it.each([false, true])("selects from the correct state when several clicks land in one batch (controlled=%s)", controlled => {
  const change = vi.fn();
  render(<Tabs {...(controlled ? {value:"A"} : {defaultValue:"A"})} onChange={change}>
    <TabPane name="A" />
    <TabPane name="B" />
  </Tabs>);
  const [a,b] = screen.getAllByRole("tab");
  act(() => {
    b!.click();
    b!.click();
    a!.click();
  });
  expect(change.mock.calls.flat()).toEqual(controlled ? ["B","B"] : ["B","A"]);
  expect(a!.getAttribute("aria-selected")).toBe("true");
});

it("leaves canceled and composing tab shortcuts with the caller", () => {
  const remove = vi.fn(), change = vi.fn();
  let canceled = true;
  render(<div onKeyDownCapture={event => { if (canceled) event.preventDefault(); }}>
    <Tabs editable onDelete={remove} onChange={change}>
      <TabPane name="A" />
      <TabPane name="B" />
    </Tabs>
  </div>);
  const first = screen.getByRole("tab", {name:"A"});
  const second = screen.getByRole("tab", {name:"B"});
  first.focus();
  fireEvent.keyDown(first, {key:"Delete"});
  fireEvent.keyDown(first, {key:"ArrowRight"});
  expect(document.activeElement).toBe(first);
  canceled = false;
  fireEvent.keyDown(first, {key:"Delete", isComposing:true});
  fireEvent.keyDown(first, {key:"ArrowRight", keyCode:229});
  fireEvent.keyDown(first, {key:"ArrowRight", altKey:true});
  expect(document.activeElement).toBe(first);
  expect(remove).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(first, {key:"ArrowRight"});
  expect(document.activeElement).toBe(second);
  expect(change).toHaveBeenCalledExactlyOnceWith("B");
  fireEvent.keyDown(second, {key:"Delete"});
  expect(remove).toHaveBeenCalledExactlyOnceWith("B", expect.any(KeyboardEvent));
});

it("keeps the selected tab when an application redirects keyboard focus", () => {
  const change = vi.fn();
  const outside = createRef<HTMLButtonElement>();
  render(<>
    <Tabs onChange={change} onFocus={event => {
      if (event.target.textContent === "B") outside.current?.focus();
    }}>
      <TabPane name="A" />
      <TabPane name="B" />
      <TabPane name="C" />
    </Tabs>
    <button ref={outside}>External action</button>
  </>);
  const first = screen.getByRole("tab", {name:"A"});
  first.focus();
  fireEvent.keyDown(first, {key:"ArrowRight"});
  expect(document.activeElement).toBe(outside.current);
  expect(first.getAttribute("aria-selected")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  first.focus();
  fireEvent.keyDown(first, {key:"End"});
  expect(screen.getByRole("tab", {name:"C"})).toBe(document.activeElement);
  expect(change).toHaveBeenCalledExactlyOnceWith("C");
});

it("does not activate a tab disabled synchronously by its focus handler", () => {
  const change = vi.fn();
  function View() {
    const [disabled, setDisabled] = useState(false);
    return <Tabs onChange={change} onFocus={event => {
      if (event.target.textContent === "B") flushSync(() => setDisabled(true));
    }}>
      <TabPane name="A" />
      <TabPane name="B" disabled={disabled} />
      <TabPane name="C" />
    </Tabs>;
  }
  render(<View />);
  const [a,b,c] = screen.getAllByRole<HTMLButtonElement>("tab");
  fireEvent.keyDown(a!, {key:"ArrowRight"});
  expect(b!.disabled).toBe(true);
  expect(a!.getAttribute("aria-selected")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(a!, {key:"ArrowRight"});
  expect(document.activeElement).toBe(c);
  expect(change).toHaveBeenCalledExactlyOnceWith("C");
});

it("honors per-panel lazy mounting and destruction and restores focus from a removed input", () => {
  const view = (value: string) => (
    <Tabs value={value} lazyLoad>
      <TabPane name="A" destroyOnHide>
        <input aria-label="Editor" />
      </TabPane>
      <TabPane name="B">
        <input aria-label="Draft" />
      </TabPane>
    </Tabs>
  );
  const host = render(view("A"));
  expect(screen.queryByLabelText("Draft")).toBeNull();
  act(() => screen.getByLabelText("Editor").focus());
  host.rerender(view("B"));
  expect(screen.queryByLabelText("Editor")).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole("tab", { name: "B" }));
  const draft = screen.getByLabelText("Draft");
  host.rerender(view("A"));
  expect(screen.getByLabelText("Draft")).toBe(draft);
});
it("restores adjacent focus after deleting and activates the final tab after adding", async () => {
  function Editable() {
    const [names, setNames] = useState<TabsName[]>(["A", "B", "C"]);
    return (
      <Tabs
        editable
        showAddButton
        autoSwitch
        onDelete={(name) => setNames(names.filter((n) => n !== name))}
        onAdd={() => setNames([...names, "D"])}
      >
        {names.map((name) => (
          <TabPane key={name} name={name} />
        ))}
      </Tabs>
    );
  }
  render(<Editable />);
  const b = screen.getByRole("tab", { name: "B" });
  act(() => b.focus());
  fireEvent.keyDown(b, { key: "Delete" });
  expect(document.activeElement).toBe(screen.getByRole("tab", { name: "C" }));
  await act(async () => {
    fireEvent.click(screen.getAllByRole("button").at(-1)!);
  });
  expect(
    screen.getByRole("tab", { name: "D" }).getAttribute("aria-selected"),
  ).toBe("true");
});
it.each(["dom", "provider"] as const)("uses %s direction for arrows and swipes and ignores gestures inside an editor", source => {
  render(
    <LocaleProvider dir={source === "provider" ? "rtl" : "ltr"}>{createPortal(<Tabs dir={source === "dom" ? "rtl" : undefined} swipeable>
      <TabPane name="A">
        <input aria-label="Editor" />
      </TabPane>
      <TabPane name="B">Body</TabPane>
    </Tabs>, document.body)}</LocaleProvider>,
  );
  const editor = screen.getByRole("textbox");
  fireEvent.touchStart(editor, { touches: [{ identifier: 1, clientX: 0, clientY: 0 }] });
  fireEvent.touchEnd(editor, {
    touches: [],
    changedTouches: [{ identifier: 1, clientX: 100, clientY: 0 }],
  });
  expect(
    screen.getByRole("tab", { name: "A" }).getAttribute("aria-selected"),
  ).toBe("true");
  fireEvent.keyDown(screen.getByRole("tab", { name: "A" }), {
    key: "ArrowLeft",
  });
  expect(
    screen.getByRole("tab", { name: "B" }).getAttribute("aria-selected"),
  ).toBe("true");
  const panel = screen.getByRole("tabpanel");
  fireEvent.touchStart(panel, { touches: [{ identifier: 1, clientX: 100, clientY: 0 }] });
  fireEvent.touchEnd(panel, {
    touches: [],
    changedTouches: [{ identifier: 1, clientX: 0, clientY: 0 }],
  });
  expect(
    screen.getByRole("tab", { name: "A" }).getAttribute("aria-selected"),
  ).toBe("true");
});

it("honors configured Maple size defaults and explicit overrides", () => {
  Tabs.setPropsDefaults({ size: "sm" });
  try {
    const view = render(<Tabs />);
    expect(
      view.container.firstElementChild?.classList.contains("mp-tabs--size-sm"),
    ).toBe(true);
    view.rerender(<Tabs size="xl" />);
    expect(
      view.container.firstElementChild?.classList.contains("mp-tabs--size-xl"),
    ).toBe(true);
  } finally {
    Tabs.setPropsDefaults({ size: undefined });
  }
});

it("exposes resize and aligns an overflowing tab to a numeric offset", () => {
  const ref = createRef<{ resize: () => void }>();
  render(
    <Tabs scrollPosition={15} scrollButtons>
      <TabsNavs ref={ref}>
        <TabNav name="A" />
      </TabsNavs>
    </Tabs>,
  );
  const list = screen.getByRole("tablist"),
    tab = screen.getByRole("tab");
  Object.defineProperties(list, {
    clientWidth: { value: 100 },
    scrollWidth: { value: 300 },
  });
  vi.spyOn(list, "getBoundingClientRect").mockReturnValue({
    left: 10,
    width: 100,
  } as DOMRect);
  vi.spyOn(tab, "getBoundingClientRect").mockReturnValue({
    left: 60,
    width: 20,
  } as DOMRect);
  act(() => ref.current!.resize());
  expect(list.scrollLeft).toBe(35);
  const buttons = screen.getAllByRole("button");
  expect(buttons).toHaveLength(2);
  fireEvent.click(buttons[1]!);
  expect(list.scrollLeft).toBe(135);
});

it("waits for a new enabled tab to render before switching after Add", async () => {
  const add = vi.fn();
  const valueChange = vi.fn(), change = vi.fn();
  const view = (names: string[]) => <Tabs editable showAddButton autoSwitch onAdd={add} onValueChange={valueChange} onChange={change}>
    {names.map(name => <TabPane name={name} key={name} />)}
  </Tabs>;
  const host = render(view(["A", "B"]));
  await act(async () => { fireEvent.click(screen.getAllByRole("button").at(-1)!); });
  expect(add).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  expect(screen.getByRole("tab", {name: "A"}).getAttribute("aria-selected")).toBe("true");
  host.rerender(view(["A", "B", "C"]));
  expect(change.mock.calls).toEqual([["C"]]);
  expect(screen.getByRole("tab", {name: "C"}).getAttribute("aria-selected")).toBe("true");

  fireEvent.click(screen.getAllByRole("button").at(-1)!);
  fireEvent.click(screen.getByRole("tab", {name: "B"}));
  host.rerender(view(["A", "B", "C", "D"]));
  expect(change.mock.calls).toEqual([["C"], ["B"]]);
  expect(valueChange.mock.calls).toEqual(change.mock.calls);
  expect(screen.getByRole("tab", {name: "B"}).getAttribute("aria-selected")).toBe("true");
});

it("uses pane defaults when deriving keyboard navigation and the associated panels", () => {
  TabPane.setPropsDefaults({title:"Draft",disabled:true});
  onTestFinished(() => TabPane.setPropsDefaults({title:undefined,disabled:undefined}));
  const rows = <><TabPane name={0}>First</TabPane><TabPane name={1} title="Ready" disabled={false}>Second</TabPane></>;
  const view = render(<Tabs activationMode="automatic">{rows}</Tabs>);
  const ready = screen.getByRole("tab",{name:"Ready"});
  expect(ready.getAttribute("aria-selected")).toBe("true");
  expect(screen.getByRole("tabpanel").textContent).toBe("Second");
  TabPane.setPropsDefaults({disabled:false});
  view.rerender(<Tabs activationMode="automatic">{rows}</Tabs>);
  fireEvent.keyDown(ready,{key:"Home"});
  expect(screen.getByRole("tab",{name:"Draft"}).getAttribute("aria-selected")).toBe("true");
  expect(screen.getByRole("tabpanel").textContent).toBe("First");
});

it("ignores keyboard activation and deletion dispatched to a disabled tab", () => {
  const remove = vi.fn();
  const change = vi.fn();
  render(<Tabs editable onDelete={remove} onChange={change}>
    <TabPane name="one" title="First">First content</TabPane>
    <TabPane name="off" title="Unavailable" disabled>Unavailable content</TabPane>
    <TabPane name="last" title="Last">Last content</TabPane>
  </Tabs>);
  const disabled = screen.getByRole("tab", {name: "Unavailable"});
  fireEvent.keyDown(disabled, {key: "End"});
  fireEvent.keyDown(disabled, {key: "Delete"});
  expect(screen.getByRole("tabpanel").textContent).toBe("First content");
  expect(change).not.toHaveBeenCalled();
  expect(remove).not.toHaveBeenCalled();
});

it("uses portal direction for keyboard and overflow scrolling, including live DOM overrides", async () => {
  const ref = createRef<{ resize(): void }>();
  const tree = <LocaleProvider dir="rtl">
    {createPortal(<Tabs activationMode="manual" scrollButtons>
      <TabsNavs ref={ref}><TabNav name="A" /><TabNav name="B" disabled /><TabNav name="C" /></TabsNavs>
    </Tabs>, document.body)}
  </LocaleProvider>;
  render(tree);
  const list = screen.getByRole("tablist");
  const [first, , last] = screen.getAllByRole("tab");
  Object.defineProperties(list, { clientWidth: { value: 100 }, scrollWidth: { value: 300 } });
  act(() => ref.current!.resize());
  const next = screen.getAllByRole("button")[1]!;
  expect(next.textContent).toBe("‹");
  fireEvent.keyDown(first!, { key: "ArrowLeft" });
  expect(document.activeElement).toBe(last);
  expect(first!.getAttribute("aria-selected")).toBe("true");
  fireEvent.wheel(list, { deltaY: 12 });
  fireEvent.click(next);
  expect(list.scrollLeft).toBe(-112);
  await act(async () => { list.dir = "ltr"; });
  expect(next.textContent).toBe("›");
  fireEvent.keyDown(last!, { key: "ArrowLeft" });
  expect(document.activeElement).toBe(first);
  fireEvent.wheel(list, { deltaY: 12 });
  fireEvent.click(next);
  expect(list.scrollLeft).toBe(0);
});

it("keeps portaled title actions outside tab focus, selection and deletion", () => {
  const changed = vi.fn(), clicked = vi.fn(), deleted = vi.fn(), saved = vi.fn();
  render(<Tabs editable onChange={changed} onTabClick={clicked} onDelete={deleted}>
    <TabPane name="A" title="Overview" />
    <TabPane name="B" title={<>
      Tracking
      {createPortal(<button type="button" onClick={saved}>Save note elsewhere</button>, document.body)}
    </>} />
  </Tabs>);
  const external = screen.getByRole("button", { name: "Save note elsewhere" });
  const first = screen.getByRole("tab", { name: "Overview" });
  const second = screen.getByRole("tab", { name: "Tracking" });
  act(() => external.focus());
  expect(first.tabIndex).toBe(0);
  expect(fireEvent.keyDown(external, { key: "ArrowRight" })).toBe(true);
  expect(fireEvent.keyDown(external, { key: "Delete" })).toBe(true);
  fireEvent.click(external);
  expect(saved).toHaveBeenCalledOnce();
  expect(changed).not.toHaveBeenCalled();
  expect(clicked).not.toHaveBeenCalled();
  expect(deleted).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(external);
  fireEvent.click(second);
  expect(changed).toHaveBeenCalledExactlyOnceWith("B");
  expect(clicked).toHaveBeenCalledOnce();
});

it("handles swipes from content while ignoring a portaled surface outside the panes", () => {
  const changed = vi.fn();
  render(<Tabs swipeable onChange={changed}>
    <TabPane name="A">
      Swipe in the panel
      {createPortal(<div>Floating notes outside the tabs</div>, document.body)}
    </TabPane>
    <TabPane name="B">Next panel</TabPane>
  </Tabs>);
  const external = screen.getByText("Floating notes outside the tabs");
  const panel = screen.getByRole("tabpanel");
  function swipe(target: HTMLElement) {
    fireEvent.touchStart(target, { touches: [{ identifier: 1, clientX: 100, clientY: 0 }] });
    fireEvent.touchEnd(target, { touches: [], changedTouches: [{ identifier: 1, clientX: 0, clientY: 0 }] });
  }
  swipe(external);
  expect(changed).not.toHaveBeenCalled();
  expect(panel.hidden).toBe(false);
  swipe(panel);
  expect(changed).toHaveBeenCalledExactlyOnceWith("B");
});

it("forwards native touch callbacks and lets an application cancel tab swiping", () => {
  const change = vi.fn();
  const cancel = vi.fn();
  let allowStart = false;
  let allowEnd = false;
  render(<Tabs swipeable onChange={change}>
    <Tabs.TabsNavs>
      <Tabs.TabNav name="first" title="First" />
      <Tabs.TabNav name="second" title="Second" />
    </Tabs.TabsNavs>
    <Tabs.TabsItems
      onTouchStart={event => { if (!allowStart) event.preventDefault(); }}
      onTouchEnd={event => { if (!allowEnd) event.preventDefault(); }}
      onTouchCancel={cancel}
    >
      <Tabs.TabItem name="first">First panel</Tabs.TabItem>
      <Tabs.TabItem name="second">Second panel</Tabs.TabItem>
    </Tabs.TabsItems>
  </Tabs>);
  const panel = screen.getByRole("tabpanel");
  const start = () => fireEvent.touchStart(panel, { touches: [{ identifier: 1, clientX: 130, clientY: 10 }] });
  const end = () => fireEvent.touchEnd(panel, { touches: [], changedTouches: [{ identifier: 1, clientX: 10, clientY: 10 }] });

  allowEnd = true;
  start();
  end();
  expect(change).not.toHaveBeenCalled();

  allowStart = true;
  allowEnd = false;
  start();
  end();
  expect(change).not.toHaveBeenCalled();

  allowEnd = true;
  start();
  fireEvent.touchCancel(panel, { touches: [], changedTouches: [{ identifier: 1 }] });
  end();
  expect(cancel).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();

  start();
  end();
  expect(change).toHaveBeenCalledExactlyOnceWith("second");
});

it("switches only for the touch that started the swipe and skips disabled tabs", () => {
  const change = vi.fn();
  render(<Tabs swipeable onChange={change}>
    <TabPane name="A">First panel</TabPane>
    <TabPane name="B" disabled>Disabled panel</TabPane>
    <TabPane name="C">Last panel</TabPane>
  </Tabs>);
  const panel = screen.getByRole("tabpanel");
  const finger = { identifier: 1, clientX: 120, clientY: 10 };
  const foreign = { identifier: 2, clientX: 20, clientY: 10 };
  const start = () => fireEvent.touchStart(panel, { touches: [finger] });
  const end = (points: typeof finger[], remaining: typeof finger[] = []) =>
    fireEvent.touchEnd(panel, { touches: remaining, changedTouches: points });

  start();
  end([foreign], [finger]);
  fireEvent.touchCancel(panel, { touches: [finger], changedTouches: [foreign] });
  expect(change).not.toHaveBeenCalled();
  end([{ ...finger, clientX: 20 }]);
  expect(change).toHaveBeenCalledExactlyOnceWith("C");

  const last = screen.getByRole("tabpanel");
  fireEvent.touchStart(last, { touches: [{ ...finger, clientX: 20 }] });
  fireEvent.touchEnd(last, {
    touches: [],
    changedTouches: [{ ...finger, clientX: 100, clientY: 120 }],
  });
  expect(change).toHaveBeenCalledTimes(1);
});


it("blocks mouse activation and edit actions as soon as the owning fieldset is disabled", () => {
  const change = vi.fn(), click = vi.fn(), add = vi.fn(), remove = vi.fn();
  const view = render(<fieldset><Tabs editable showAddButton trigger="hover"
    onChange={change} onTabClick={click} onAdd={add} onDelete={remove}>
    <TabPane name="A" title="Overview">Overview content</TabPane>
    <TabPane name="B" title="Tracking">Tracking content</TabPane>
  </Tabs></fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const tracking = screen.getByRole("tab", {name:"Tracking"});
  const addButton = screen.getByRole("button", {name:/新增|添加|Add/i});
  const closeButton = screen.getByRole("button", {name:/关闭.*Tracking|Close.*Tracking/i});
  function hover() {
    const event = new MouseEvent("pointerover", {bubbles:true});
    Object.defineProperty(event, "pointerType", {value:"mouse"});
    fireEvent(tracking, event);
  }

  act(() => {
    group.disabled = true;
    hover();
    fireEvent.click(tracking);
    fireEvent.click(addButton);
    fireEvent.click(closeButton);
  });
  expect(screen.getByRole("tab", {name:"Overview"}).getAttribute("aria-selected")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  expect(click).not.toHaveBeenCalled();
  expect(add).not.toHaveBeenCalled();
  expect(remove).not.toHaveBeenCalled();

  group.disabled = false;
  hover();
  fireEvent.click(tracking);
  fireEvent.click(addButton);
  fireEvent.click(closeButton);
  expect(change).toHaveBeenCalledExactlyOnceWith("B");
  expect(click).toHaveBeenCalledOnce();
  expect(add).toHaveBeenCalledOnce();
  expect(remove).toHaveBeenCalledOnce();
});

it("discards an in-progress swipe if its fieldset becomes disabled", () => {
  const change = vi.fn();
  const view = render(<fieldset><Tabs swipeable onChange={change}>
    <TabPane name="A">Overview content</TabPane>
    <TabPane name="B">Tracking content</TabPane>
  </Tabs></fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const panel = screen.getByRole("tabpanel");
  const start = () => fireEvent.touchStart(panel, {touches:[{identifier:1, clientX:120, clientY:10}]});
  const end = () => fireEvent.touchEnd(panel, {touches:[], changedTouches:[{identifier:1, clientX:10, clientY:10}]});

  start();
  group.disabled = true;
  end();
  expect(change).not.toHaveBeenCalled();
  group.disabled = false;
  end();
  expect(change).not.toHaveBeenCalled();
  start();
  end();
  expect(change).toHaveBeenCalledExactlyOnceWith("B");
});

it("propagates flush from Tabs to TabPane and allows per-pane boolean overrides without leaking DOM attributes", () => {
  const draw = (tabsFlush: boolean) => (
    <Tabs flush={tabsFlush}>
      <TabPane name="a" title="Inherited">A</TabPane>
      <TabPane name="b" title="OptOut" flush={false}>B</TabPane>
      <TabPane name="c" title="OptIn" flush={true}>C</TabPane>
    </Tabs>
  );
  const view = render(draw(true));
  const root = view.container.querySelector(".mp-tabs")!;
  expect(root.classList.contains("mp-tabs--flush")).toBe(true);
  expect(root.hasAttribute("flush")).toBe(false);
  let panes = view.container.querySelectorAll(".mp-tabs__pane");
  expect(panes[0]!.classList.contains("mp-tabs__pane--flush")).toBe(true);
  expect(panes[1]!.classList.contains("mp-tabs__pane--flush")).toBe(false);
  expect(panes[2]!.classList.contains("mp-tabs__pane--flush")).toBe(true);

  view.rerender(draw(false));
  expect(root.classList.contains("mp-tabs--flush")).toBe(false);
  panes = view.container.querySelectorAll(".mp-tabs__pane");
  expect(panes[0]!.classList.contains("mp-tabs__pane--flush")).toBe(false);
  expect(panes[1]!.classList.contains("mp-tabs__pane--flush")).toBe(false);
  expect(panes[2]!.classList.contains("mp-tabs__pane--flush")).toBe(true);
});
