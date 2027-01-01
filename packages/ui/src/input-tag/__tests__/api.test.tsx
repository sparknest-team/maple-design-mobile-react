import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { InputTag, inputTagProps, type InputTagEmits } from "..";

afterEach(cleanup);
it("removes successive closable tags during batched Backspace events", () => {
  const changed = vi.fn();
  const removed = vi.fn();
  const fixed = {value:"fixed",label:"Fixed"};
  render(<InputTag defaultValue={["first","last",fixed]} onChange={changed} onRemove={removed}/>);
  const input = screen.getByRole("textbox");
  act(() => {
    fireEvent.keyDown(input,{key:"Backspace"});
    fireEvent.keyDown(input,{key:"Backspace"});
  });
  expect(changed.mock.calls.map(([v]) => v)).toEqual([["first",fixed],[fixed]]);
  expect(removed.mock.calls.map(([value])=>value)).toEqual(["last","first"]);
  expect(screen.getByText("Fixed")).toBeTruthy();
});

it("keeps the supplied model authoritative during batched Backspace events", () => {
  const changed = vi.fn();
  render(<InputTag value={["first","last"]} onChange={changed}/>);
  const input = screen.getByRole("textbox");
  act(() => {
    fireEvent.keyDown(input,{key:"Backspace"});
    fireEvent.keyDown(input,{key:"Backspace"});
  });
  expect(changed.mock.calls.map(([v]) => v)).toEqual([["first"],["first"]]);
});

it("checks uniqueness against the latest tag model while retaining the draft", () => {
  const changed = vi.fn();
  render(<InputTag defaultValue={["first"]} defaultInputValue="next" retainInputValue uniqueValue onChange={changed}/>);
  const input = screen.getByRole("textbox");
  act(() => {
    fireEvent.keyDown(input,{key:"Enter"});
    fireEvent.keyDown(input,{key:"Enter"});
  });
  expect(changed.mock.calls.map(([v]) => v)).toEqual([["first","next"]]);
});

it("uses the cleared draft for consecutive Enter and Backspace events", () => {
  const changed = vi.fn();
  render(<InputTag defaultValue={["first"]} defaultInputValue="next" onChange={changed}/>);
  const input = screen.getByRole("textbox");
  act(() => {
    fireEvent.keyDown(input,{key:"Enter"});
    fireEvent.keyDown(input,{key:"Enter"});
    fireEvent.keyDown(input,{key:"Backspace"});
  });
  expect(changed.mock.calls.map(([v]) => v)).toEqual([["first","next"],["first"]]);
});

it("exposes independent defaults and validates count and debounce bounds", () => {
  expect(inputTagProps.defaultValue.default()).toEqual([]);
  expect(inputTagProps.defaultValue.default()).not.toBe(inputTagProps.defaultValue.default());
  expect(inputTagProps.defaultValue.default({multiple:false})).toBeNull();
  expect(inputTagProps.minSearchLength.validator(0)).toBe(true);
  expect(inputTagProps.maxTagCount.validator(1.5)).toBe(false);
  expect(inputTagProps.searchDelay.validator(Infinity)).toBe(false);
});

it("emits the source index and mapped metadata after filtering a nested group", () => {
  const selected = vi.fn<NonNullable<InputTagEmits["onSelect"]>>();
  const raw = {code:7,name:"Paris",badge:{closable:false},render:()=>null};
  render(<InputTag fieldNames={{value:"code",label:"name",tagProps:"badge"}} onSelect={selected}
    options={["Tokyo",{isGroup:true,label:"Europe",options:["London",raw]}]}/>);
  const field = screen.getByRole("combobox");
  fireEvent.focus(field);
  fireEvent.change(field,{target:{value:"Par"}});
  fireEvent.keyDown(field,{key:"Enter"});
  expect(selected).toHaveBeenCalledTimes(1);
  const [value,option] = selected.mock.calls[0]!;
  expect(value).toBe(7);
  expect(option).toMatchObject({index:2,origin:"options",value:7,label:"Paris",disabled:false});
  expect(option.raw).toBe(raw);
  expect(option.tagProps).toBe(raw.badge);
  expect(option.render).toBe(raw.render);
});

it.each(["direct", "popup"] as const)("removes the originally clicked occurrence across a batch in %s mode", async editMode => {
  const change = vi.fn(), remove = vi.fn();
  const initial = ["start", "dup", "separator", "dup", "tail"];
  render(<InputTag editMode={editMode} defaultOpen defaultValue={initial}
    onChange={change} onRemove={remove} />);
  const area = editMode === "direct" ? screen : within(screen.getByRole("dialog"));
  const first = area.getByRole("button", { name: /关闭 start|Close start/ });
  const secondDuplicate = area.getAllByRole("button", { name: /关闭 dup|Close dup/ })[1];
  await act(async () => {
    fireEvent.click(first);
    fireEvent.click(secondDuplicate);
    expect(change).toHaveBeenCalledTimes(editMode === "direct" ? 2 : 0);
    if (editMode !== "direct") fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter", ctrlKey: true });
  });
  expect(remove.mock.calls.map(([value]) => value)).toEqual(["start", "dup"]);
  expect(change.mock.calls.map(([value]) => value)).toEqual(editMode === "direct"
    ? [["dup", "separator", "dup", "tail"], ["dup", "separator", "tail"]]
    : [["dup", "separator", "tail"]]);
});
