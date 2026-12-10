import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { flushSync } from "react-dom";
import { Activity, createRef, useLayoutEffect } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { Picker } from "..";
import type { PickerInstance } from "../props";
afterEach(cleanup);

function finishTransition(wheel: Element) {
  const event = new Event("transitionend", {bubbles:true});
  Object.defineProperty(event, "propertyName", {value:"transform"});
  fireEvent(wheel, event);
}

it.each(["settle", "cancel"] as const)("publishes both columns only after intervening motion ends (%s)", outcome => {
  const change = vi.fn(), valueChange = vi.fn();
  const first = [{text:"Morning"}, {text:"Afternoon"}];
  const second = [{text:"Standard"}, {text:"Express"}];
  const view = render(<Picker columns={[first, second]} onChange={change} onValueChange={valueChange} />);
  const [delivery, speed] = view.getAllByRole("listbox");
  const afternoon = view.getByRole("option", {name:"Afternoon"});
  fireEvent.click(afternoon);
  if (outcome === "settle") fireEvent.click(view.getByRole("option", {name:"Express"}));
  else {
    fireEvent.touchStart(speed!, {touches:[{identifier:1, clientY:100}]});
    fireEvent.touchMove(speed!, {touches:[{identifier:1, clientY:70}]});
  }
  finishTransition(delivery!.firstElementChild!);
  expect(afternoon.getAttribute("aria-selected")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  expect(valueChange).not.toHaveBeenCalled();

  if (outcome === "settle") finishTransition(speed!.firstElementChild!);
  else fireEvent.touchCancel(speed!, {touches:[]});
  const index = outcome === "settle" ? 1 : 0;
  const values = ["Afternoon", second[index]!.text];
  expect(change).toHaveBeenCalledExactlyOnceWith(values, [1, index], [first[1], second[index]]);
  expect(valueChange).toHaveBeenCalledExactlyOnceWith(values);
});

it.each(["parent", "child"] as const)("retires the old cascade branch when the %s wheel finishes first", first => {
  const change = vi.fn(), publish = vi.fn();
  const children = [{text:"Default"}, {text:"Alternative"}];
  const columns = [{text:"North",children}, {text:"South",children}];
  const view = render(<Picker cascade columns={columns} onChange={change} onValueChange={publish} />);
  const [parent, child] = view.getAllByRole("listbox").map(list => list.firstElementChild!);
  fireEvent.click(view.getByRole("option", {name:"South"}));
  fireEvent.click(view.getByRole("option", {name:"Alternative"}));
  if (first === "child") finishTransition(child!);
  expect(change).not.toHaveBeenCalled();
  expect(publish).not.toHaveBeenCalled();
  act(() => {
    finishTransition(parent!);
    finishTransition(child!);
  });
  expect(change).toHaveBeenCalledExactlyOnceWith(["South","Default"], [1,0], [columns[1],children[0]]);
  expect(publish).toHaveBeenCalledExactlyOnceWith(["South","Default"]);
  expect(view.getByRole("option", {name:"Default"}).getAttribute("aria-selected")).toBe("true");
});

it("cancels descendant motion when confirmation adopts a new cascade branch", () => {
  const ref = createRef<PickerInstance>(), change = vi.fn(), confirm = vi.fn();
  const children = [{text:"Default"}, {text:"Alternative"}];
  const columns = [{text:"North",children}, {text:"South",children}];
  const view = render(<Picker cascade ref={ref} columns={columns} onChange={change} onConfirm={confirm} />);
  const [, child] = view.getAllByRole("listbox").map(list => list.firstElementChild!);
  fireEvent.click(view.getByRole("option", {name:"South"}));
  fireEvent.click(view.getByRole("option", {name:"Alternative"}));
  act(() => {
    ref.current!.confirm();
    finishTransition(child!);
  });
  expect(confirm).toHaveBeenCalledExactlyOnceWith(["South","Default"], [1,0], [columns[1],children[0]]);
  expect(change).not.toHaveBeenCalled();
});

it("confirms the visible transform mid-animation without publishing the stale destination",()=>{
  const ref=createRef<PickerInstance>(), confirm=vi.fn(), change=vi.fn(), cancel=vi.fn();
  const options=[{text:"A"},{text:"B"},{text:"C"}];
  const {getByRole}=render(<Picker ref={ref} columns={[options]} onChange={change} onConfirm={confirm} onCancel={cancel}/>);
  fireEvent.click(getByRole("option",{name:"C"}));
  const wheel=getByRole("listbox").firstElementChild as HTMLElement;
  const original=window.getComputedStyle.bind(window);
  const computed=vi.spyOn(window,"getComputedStyle").mockImplementation(el=>{
    if(el===wheel)return {transform:"matrix(1,0,0,1,0,66)"} as CSSStyleDeclaration;
    return original(el);
  });
  try { act(()=>ref.current!.confirm()); } finally { computed.mockRestore(); }
  expect(confirm.mock.calls).toEqual([[["B"],[1],[options[1]]]]);
  expect(getByRole("option",{name:"B"}).getAttribute("aria-selected")).toBe("true");
  fireEvent.transitionEnd(wheel,{propertyName:"transform"});
  act(()=>ref.current!.cancel());
  expect(cancel.mock.calls).toEqual(confirm.mock.calls);
  expect(change).not.toHaveBeenCalled();
});
it("retains cascading candidates until an external value changes",()=>{
  const change=vi.fn(), confirm=vi.fn();
  const tree=[{value:1,text:"North",children:[{value:11,text:"City A"}]},{value:2,text:"South",children:[{value:21,text:"City B"}]}];
  const view = (value: number[]) => <Picker cascade value={value} title="Region" columns={tree}
    onChange={change} onConfirm={confirm} confirmButtonText="Apply" />;
  const {getByRole, rerender} = render(view([1,11]));
  fireEvent.keyDown(getByRole("listbox",{name:"Region 1"}),{key:"End"});
  expect(change.mock.calls).toEqual([[[2,21],[1,0],[tree[1],tree[1].children[0]]]]);
  expect(getByRole("option",{name:"City B"}).getAttribute("aria-selected")).toBe("true");
  fireEvent.click(getByRole("button",{name:"Apply"}));
  expect(confirm.mock.calls[0][0]).toEqual([2,21]);
  rerender(view([1,11]));
  expect(getByRole("option",{name:"City A"}).getAttribute("aria-selected")).toBe("true");
});

it.each([false, true])("restarts wheel selection from the current model when revealed (controlled=%s)", controlled => {
  const columns = [[{text:"Standard"}, {text:"Express"}]];
  const initial = ["Standard"];
  const change = vi.fn(), valueChange = vi.fn(), confirm = vi.fn();
  const picker = createRef<PickerInstance>();
  function Host({mode, confirmOnReveal=false}: {mode: "visible" | "hidden"; confirmOnReveal?: boolean}) {
    useLayoutEffect(() => {
      if (confirmOnReveal) picker.current?.confirm();
    }, [confirmOnReveal]);
    return <Activity mode={mode}>
      <Picker ref={picker} columns={columns} value={controlled ? initial : undefined} defaultValue={initial}
        onChange={change} onValueChange={valueChange} onConfirm={confirm} confirmButtonText="Apply" />
    </Activity>;
  }
  const view = render(<Host mode="visible" />);
  fireEvent.keyDown(view.getByRole("listbox"), {key:"End"});
  expect(view.getByRole("option", {name:"Express"}).getAttribute("aria-selected")).toBe("true");
  expect(valueChange).toHaveBeenCalledExactlyOnceWith(["Express"]);

  view.rerender(<Host mode="hidden" />);
  view.rerender(<Host mode="visible" confirmOnReveal />);

  const expected = controlled ? "Standard" : "Express";
  expect(view.getByRole("option", {name:expected}).getAttribute("aria-selected")).toBe("true");
  expect(change).toHaveBeenCalledTimes(1);
  expect(valueChange).toHaveBeenCalledTimes(1);
  expect(confirm).toHaveBeenCalledExactlyOnceWith([expected], [controlled ? 0 : 1], [columns[0]![controlled ? 0 : 1]]);
  fireEvent.click(view.getByRole("button", {name:"Apply"}));
  expect(confirm.mock.calls[1]?.[0]).toEqual([expected]);
});

it.each(["value", "columns"] as const)("retires an unchanged wheel when the external %s is replaced", source => {
  const first = [{ text: "A" }, { text: "B" }, { text: "C" }];
  const second = [{ text: "X" }, { text: "Y" }];
  const columns = [first, second];
  const value = ["A", "X"];
  const change = vi.fn(), publish = vi.fn(), confirm = vi.fn();
  const ref = createRef<PickerInstance>();
  const picker = (choices: typeof columns, selected: typeof value) => <Picker
    ref={ref} columns={choices} value={selected} onChange={change} onValueChange={publish} onConfirm={confirm} />;
  const { getAllByRole, getByRole, rerender } = render(picker(columns, value));
  const wheel = getAllByRole("listbox")[0].firstElementChild as HTMLElement;

  fireEvent.click(getByRole("option", { name: "C" }));
  expect(wheel.style.transitionDuration).toBe("200ms");
  if (source === "value") rerender(picker(columns, ["A", "Y"]));
  else rerender(picker([first, [{ text: "Replacement" }]], value));
  expect(getAllByRole("listbox")[0].firstElementChild).toBe(wheel);
  expect(wheel.style.transitionDuration).toBe("0ms");
  const transition = new Event("transitionend", { bubbles: true });
  Object.defineProperty(transition, "propertyName", { value: "transform" });
  fireEvent(wheel, transition);
  act(() => ref.current!.confirm());

  expect(change).not.toHaveBeenCalled();
  expect(publish).not.toHaveBeenCalled();
  expect(confirm.mock.lastCall?.[0]).toEqual(["A", source === "value" ? "Y" : "Replacement"]);
});
it("retires imperative actions while the dynamic popup is closed and forwards Escape close requests",()=>{
  const ref=createRef<PickerInstance>(), confirm=vi.fn(), cancel=vi.fn(), opening=vi.fn();
  const view=(open:boolean)=><Picker dynamic open={open} ref={ref} popupContainer={false} title="Stops"
    columns={[[{text:"East"}]]} onOpenChange={opening} onConfirm={confirm} onCancel={cancel}/>;
  const {getByRole,rerender}=render(view(false));
  act(()=>{ref.current!.confirm();ref.current!.cancel();});
  expect(confirm).not.toHaveBeenCalled();
  expect(cancel).not.toHaveBeenCalled();
  rerender(view(true));
  expect(getByRole("dialog",{name:"Stops"}).hasAttribute("mp-picker-cover")).toBe(true);
  act(()=>ref.current!.confirm());
  expect(confirm.mock.calls[0][0]).toEqual(["East"]);
  fireEvent.keyDown(getByRole("listbox",{name:"Stops 1"}),{key:"Escape"});
  expect(opening).toHaveBeenCalledWith(false);
  rerender(view(false));
  act(()=>ref.current!.confirm());
  expect(confirm).toHaveBeenCalledTimes(1);
});

it("keeps saved instance methods in sync with the current region, popup and mount", () => {
  const ref = createRef<PickerInstance>();
  const oldConfirm = vi.fn(), confirm = vi.fn(), cancel = vi.fn();
  const regions = [
    { text: "North", children: [{ text: "City A" }] },
    { text: "South", children: [{ text: "City B" }] },
  ];
  const props = { ref, columns: regions, cascade: true, dynamic: true, popupContainer: false as const };
  const view = render(<Picker {...props} open value={["North"]} onConfirm={oldConfirm} />);
  const saved = ref.current!;
  view.rerender(<Picker {...props} open value={["South"]} onConfirm={confirm} onCancel={cancel} />);
  act(() => saved.confirm());
  expect(oldConfirm).not.toHaveBeenCalled();
  expect(confirm).toHaveBeenCalledExactlyOnceWith(["South", "City B"], [1, 0], [regions[1], regions[1].children[0]]);
  view.rerender(<Picker {...props} open={false} onConfirm={confirm} onCancel={cancel} />);
  act(() => { saved.confirm(); saved.cancel(); });
  expect(confirm).toHaveBeenCalledTimes(1);
  expect(cancel).not.toHaveBeenCalled();
  view.rerender(<Picker {...props} open disabled onConfirm={confirm} onCancel={cancel} />);
  act(() => { saved.confirm(); saved.cancel(); });
  expect(confirm).toHaveBeenCalledTimes(1);
  expect(cancel).toHaveBeenCalledExactlyOnceWith(["North", "City A"], [0, 0], [regions[0], regions[0].children[0]]);
  view.unmount();
  act(() => { saved.confirm(); saved.cancel(); });
  expect(oldConfirm).not.toHaveBeenCalled();
  expect(confirm).toHaveBeenCalledTimes(1);
  expect(cancel).toHaveBeenCalledTimes(1);
});

it("requests the selected values after change and retains the candidate", () => {
  const events: string[] = [];
  const view = render(<Picker value={["A"]} columns={[{text:"A"},{text:"B"}]}
    onChange={(values, indexes) => events.push("change " + values[0] + " " + indexes[0])}
    onValueChange={values => events.push("value " + values[0])} />);
  fireEvent.keyDown(view.getByRole("listbox"), {key:"End"});
  expect(events).toEqual(["change B 1", "value B"]);
  expect(view.getByRole("option", {name:"B"}).getAttribute("aria-selected")).toBe("true");
});

it("keeps the newer keyboard selection made during a change notification", () => {
  const changes: string[] = [];
  const publish = vi.fn();
  const view = render(<Picker columns={[{ text: "A" }, { text: "B" }]} onValueChange={publish}
    onChange={([value]) => {
      changes.push(String(value));
      if (value === "B") {
        view.getByRole("listbox").dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
      }
    }} />);
  fireEvent.keyDown(view.getByRole("listbox"), { key: "End" });
  expect(changes).toEqual(["B", "A"]);
  expect(publish).toHaveBeenCalledExactlyOnceWith(["A"]);
  expect(view.getByRole("option", { name: "A" }).getAttribute("aria-selected")).toBe("true");
});

it("advances and confirms the latest selection within one batch", () => {
  const columns = [{ text: "A" }, { text: "B" }, { text: "C" }];
  const ref = createRef<PickerInstance>();
  const publish = vi.fn(), confirm = vi.fn();
  const view = render(<Picker ref={ref} columns={columns} onValueChange={publish} onConfirm={confirm} />);
  const list = view.getByRole("listbox");

  act(() => {
    list.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    list.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    ref.current!.confirm();
  });

  expect(publish.mock.calls).toEqual([[["B"]], [["C"]]]);
  expect(confirm).toHaveBeenCalledExactlyOnceWith(["C"], [2], [columns[2]]);
});

it("discards the model update when change synchronously replaces the columns", () => {
  const publish = vi.fn();
  const view = render(<Picker columns={[{text:"A"},{text:"B"}]} onValueChange={publish}
    onChange={() => flushSync(() => view.rerender(<Picker columns={[{text:"Replacement"}]} onValueChange={publish} />))} />);
  fireEvent.keyDown(view.getByRole("listbox"), {key:"End"});
  expect(publish).not.toHaveBeenCalled();
  expect(view.getByRole("option", {name:"Replacement"}).getAttribute("aria-selected")).toBe("true");
});


it("reconciles visible columns and wheel sizing without losing retained candidates or focus", () => {
  const columns = [[{ text: "North" }, { text: "South" }], [{ text: "Morning" }, { text: "Evening" }]];
  const value = ["North", "Evening"];
  const change = vi.fn(), cancel = vi.fn();
  const view = (columnsCount: number, height: number) => <Picker value={value} columns={columns}
    columnsCount={columnsCount} optionHeight={height} columnLabels={["Zone", "Slot"]}
    cancelButtonText="Cancel" onChange={change} onCancel={cancel} />;
  const { getByRole, queryByRole, rerender } = render(view(2, 44));
  const retained = getByRole("listbox", { name: "Zone" });
  retained.focus();
  fireEvent.keyDown(retained, { key: "End" });
  rerender(view(1, 32));
  expect(queryByRole("listbox", { name: "Slot" })).toBeNull();
  expect(document.activeElement).toBe(retained);
  expect(getByRole("option", { name: "South" }).getAttribute("aria-selected")).toBe("true");
  rerender(view(2, 40));
  expect(getByRole("listbox", { name: "Zone" })).toBe(retained);
  expect(getByRole("option", { name: "Evening" }).getAttribute("aria-selected")).toBe("true");
  expect(change).toHaveBeenCalledTimes(1);
  fireEvent.click(getByRole("button", { name: "Cancel" }));
  expect(cancel.mock.calls[0][0]).toEqual(["South", "Evening"]);
});

it.each(["height", "visible count", "column count"] as const)("centers an animated candidate silently after a %s change", resized => {
  const columns = [[{ text: "A" }, { text: "B" }, { text: "C" }], [{ text: "X" }, { text: "Y" }]];
  const value = ["A", "X"];
  const change = vi.fn(), publish = vi.fn(), confirm = vi.fn();
  const ref = createRef<PickerInstance>();
  const picker = (resize = false) => <Picker ref={ref} columns={columns} value={value}
    optionHeight={resize && resized === "height" ? 88 : 44}
    optionCount={resize && resized === "visible count" ? 8 : 6}
    columnsCount={resize && resized === "column count" ? 1 : 2}
    onChange={change} onValueChange={publish} onConfirm={confirm} />;
  const view = render(picker());
  const list = view.getAllByRole("listbox")[0];
  const wheel = list.firstElementChild as HTMLElement;
  list.focus();
  fireEvent.click(view.getByRole("option", { name: "C" }));
  fireEvent.click(view.getByRole("option", { name: "Y" }));
  expect(wheel.style.transitionDuration).toBe("200ms");

  view.rerender(picker(true));
  expect(view.getAllByRole("listbox")[0]).toBe(list);
  expect(document.activeElement).toBe(list);
  expect(wheel.style.transitionDuration).toBe("0ms");
  expect(wheel.style.transform).toBe(`translateY(${resized === "visible count" ? 66 : resized === "height" ? 44 : 22}px)`);
  const transition = new Event("transitionend", { bubbles: true });
  Object.defineProperty(transition, "propertyName", { value: "transform" });
  fireEvent(wheel, transition);
  act(() => ref.current!.confirm());
  expect(view.getByRole("option", { name: "C" }).getAttribute("aria-selected")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  expect(publish).not.toHaveBeenCalled();
  expect(confirm.mock.lastCall?.[0]).toEqual(resized === "column count" ? ["C"] : ["C", "Y"]);
});

it("drops an animated candidate when the source changes along with the layout", () => {
  const columns = [[{ text: "A" }, { text: "B" }], [{ text: "X" }, { text: "Y" }]];
  const value = ["A", "X"];
  const ref = createRef<PickerInstance>();
  const confirm = vi.fn(), change = vi.fn();
  const view = render(<Picker columns={columns} value={value} ref={ref} onConfirm={confirm} onChange={change} />);
  fireEvent.click(view.getByRole("option", { name: "B" }));
  view.rerender(<Picker columns={columns} value={["A", "Y"]} optionHeight={60}
    ref={ref} onConfirm={confirm} onChange={change} />);
  act(() => ref.current!.confirm());
  expect(confirm.mock.lastCall?.[0]).toEqual(["A", "Y"]);
  expect(change).not.toHaveBeenCalled();
});

it.each([false, true])("keeps a touch-scrolled disabled row unconfirmable (reduced motion: %s)", reducedMotion => {
  const fieldNames = { disabled: "unavailable" };
  const options = [
    { text: "Morning", value: 0 },
    { text: "Noon", value: 1, unavailable: true },
    { text: "Evening", value: 2 },
  ];
  const change = vi.fn(), publish = vi.fn(), confirm = vi.fn(), cancel = vi.fn();
  const ref = createRef<PickerInstance>();
  const now = vi.spyOn(window.performance, "now").mockReturnValue(100);
  vi.stubGlobal("matchMedia", () => Object.assign(new EventTarget(), { matches: reducedMotion }));
  try {
    const view = render(<Picker ref={ref} columns={options} fieldNames={fieldNames} confirmButtonText="Save"
      onChange={change} onValueChange={publish} onConfirm={confirm} onCancel={cancel} />);
    const list = view.getByRole("listbox");
    const wheel = list.firstElementChild!;
    fireEvent.click(view.getByRole("option", { name: "Noon" }));
    finishTransition(wheel);
    expect(change).not.toHaveBeenCalled();

    fireEvent.touchStart(list, { touches: [{ identifier: 1, clientY: 145 }] });
    now.mockReturnValue(450);
    fireEvent.touchMove(list, { touches: [{ identifier: 1, clientY: 100 }] });
    fireEvent.touchEnd(list, { touches: [] });
    expect(publish).toHaveBeenCalledTimes(reducedMotion ? 1 : 0);
    finishTransition(wheel);
    finishTransition(wheel);
    expect(change).toHaveBeenCalledExactlyOnceWith([1], [1], [options[1]]);
    expect(publish).toHaveBeenCalledExactlyOnceWith([1]);
    expect(view.getByRole("button", { name: "Save" })).toHaveProperty("disabled", true);
    expect(list.hasAttribute("aria-activedescendant")).toBe(false);
    act(() => ref.current?.confirm());
    expect(confirm).not.toHaveBeenCalled();
    act(() => ref.current?.cancel());
    expect(cancel).toHaveBeenCalledExactlyOnceWith([1], [1], [options[1]]);

    fireEvent.keyDown(list, { key: "ArrowDown" });
    fireEvent.click(view.getByRole("button", { name: "Save" }));
    expect(confirm).toHaveBeenCalledExactlyOnceWith([2], [2], [options[2]]);
  } finally {
    now.mockRestore();
    vi.unstubAllGlobals();
  }
});
