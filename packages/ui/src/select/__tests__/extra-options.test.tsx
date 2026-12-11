import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Select from "..";

afterEach(cleanup);

it("clears the popup query after choosing a remote option without requesting an empty search", async () => {
  vi.useFakeTimers();
  const loader = vi.fn((query: string) => query === "pi" ? ["Pier"] : []);
  const onSearch = vi.fn();
  const onInputValueChange = vi.fn();
  const onValueChange = vi.fn();
  try {
    render(<Select editMode="popup" defaultOpen multiple options={loader} searchDelay={10}
      onSearch={onSearch} onInputValueChange={onInputValueChange} onValueChange={onValueChange} />);
    await act(async () => {});
    const popup = within(screen.getByRole("dialog"));
    const input = popup.getByRole<HTMLInputElement>("combobox");
    fireEvent.change(input, {target: {value: "pi"}});
    await act(async () => vi.advanceTimersByTime(10));
    fireEvent.keyDown(input, {key: "Enter"});
    expect(popup.getByRole("option", {name: "Pier"}).getAttribute("aria-selected")).toBe("true");
    expect(input.value).toBe("");
    expect(onInputValueChange.mock.calls).toEqual([["pi"], [""]]);
    expect(onValueChange).not.toHaveBeenCalled();
    await act(async () => vi.advanceTimersByTime(20));
    expect(onSearch.mock.calls).toEqual([["pi"]]);
    expect(loader.mock.calls).toEqual([["", expect.anything()], ["pi", expect.anything()]]);
  } finally {
    vi.useRealTimers();
  }
});

it.each([
  {retainInputValue: false, reopenedQuery: "", updates: [["Pi"], [""]]},
  {retainInputValue: true, reopenedQuery: "Pi", updates: [["Pi"]]},
])("waits for the controlled popup to close before updating the query (retain: $retainInputValue)", async ({retainInputValue, reopenedQuery, updates}) => {
  const requested = vi.fn();
  const onInputValueChange = vi.fn();
  const draw = (open: boolean) => <Select editMode="popup" open={open} multiple options={["Pier", "Harbor"]}
    filterable={{retainInputValue}} onOpenChange={requested} onInputValueChange={onInputValueChange} />;
  const view = render(draw(true));
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.change(input, {target: {value: "Pi"}});
  fireEvent.keyDown(input, {key: "Escape"});
  expect(requested.mock.calls).toEqual([[false]]);
  expect(input.value).toBe("Pi");
  expect(onInputValueChange.mock.calls).toEqual([["Pi"]]);

  view.rerender(draw(false));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  view.rerender(draw(true));
  expect(screen.getByRole<HTMLInputElement>("combobox").value).toBe(reopenedQuery);
  expect(onInputValueChange.mock.calls).toEqual(updates);
});

it("shows the selected label in the retained single-selection query before confirming", () => {
  const onValueChange = vi.fn();
  const onInputValueChange = vi.fn();
  render(<Select editMode="popup" defaultOpen needConfirm options={["Pier", "Harbor"]}
    filterable={{retainInputValue: true}} onValueChange={onValueChange} onInputValueChange={onInputValueChange} />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.change(input, {target: {value: "Pi"}});
  fireEvent.click(screen.getByRole("option", {name: "Pier"}));
  expect(input.value).toBe("Pier");
  expect(onInputValueChange.mock.calls).toEqual([["Pi"], ["Pier"]]);
  expect(onValueChange).not.toHaveBeenCalled();
});

it("asks the query owner to clear the filter without changing a controlled value", () => {
  const onInputValueChange = vi.fn();
  render(<Select editMode="popup" defaultOpen multiple filterable options={["Pier", "Harbor"]}
    inputValue="Pi" onInputValueChange={onInputValueChange} />);
  fireEvent.click(screen.getByRole("option", {name: "Pier"}));
  expect(onInputValueChange).toHaveBeenCalledExactlyOnceWith("");
  expect(screen.getByRole<HTMLInputElement>("combobox").value).toBe("Pi");
});

it("preserves the mapped selected label when options disappear and independently hides extra menu rows", () => {
  const value={code:12}, fieldNames={value:"code",label:"text"};
  const common={value,fieldNames,editMode:"direct" as const,defaultOpen:true};
  const view=render(<Select {...common} options={[{code:value,text:"Harbor"}]}/>);
  const input=screen.getByRole("combobox") as HTMLInputElement;
  view.rerender(<Select {...common} options={[]}/>);
  expect(screen.getByRole("option",{name:"Harbor"})).toBeTruthy();
  expect(input.value).toBe("Harbor");
  view.rerender(<Select {...common} options={[]} showExtraOptions={false}/>);
  expect(screen.queryAllByRole("option")).toEqual([]);
  expect(input.value).toBe("Harbor");
  view.rerender(<Select {...common} options={[]} fallbackOption={false}/>);
  expect(input.value).toBe("");
  view.rerender(<Select {...common} options={[{code:value,text:"New harbor"}]}/>);
  expect(input.value).toBe("New harbor");
});

it("adds a typed candidate once and gives real data priority over a custom fallback", async () => {
  const change=vi.fn();
  const common={multiple:true, filterable:true, creatable:true, editMode:"direct" as const, defaultOpen:true,
    defaultValue:["old"], onValueChange:change, fallbackOption:(id:unknown)=>({value:String(id),label:"New "+id})};
  const view=render(<Select {...common} options={["real"]}/>);
  const field=screen.getByRole("combobox");
  fireEvent.change(field,{target:{value:"old"}});
  expect(screen.getAllByRole("option")).toHaveLength(1);
  fireEvent.change(field,{target:{value:"pier"}});
  fireEvent.click(screen.getByRole("option",{name:"New pier"}));
  expect(change.mock.calls[0][0]).toEqual(["old","pier"]);
  view.rerender(<Select {...common} options={[{value:"pier",label:"Pier 1"}]}/>);
  expect(await screen.findByRole("option",{name:"Pier 1"})).toBeTruthy();
  expect(screen.queryByRole("option",{name:"New pier"})).toBeNull();
});

it("shows the cached selected option after reopening the popup and commits a new typed option", async () => {
  const change=vi.fn();
  const props={defaultValue:"a", filterable:true, creatable:true, onValueChange:change, "aria-label":"Stop"};
  const view=render(<Select {...props} options={[{value:"a",label:"Harbor"}]}/>);
  view.rerender(<Select {...props} options={[]}/>);
  const field=screen.getByRole("button",{name:"Stop"});
  expect(field.textContent).toBe("Harbor");
  fireEvent.click(field);
  const panel=within(screen.getByRole("dialog"));
  expect(panel.getByRole("option",{name:"Harbor"}).getAttribute("aria-selected")).toBe("true");
  fireEvent.change(panel.getByRole("combobox"),{target:{value:"Pier"}});
  fireEvent.click(panel.getByRole("option",{name:"Pier"}));
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(field.textContent).toBe("Pier");
  expect(change).toHaveBeenCalledWith("Pier");
});

it("keeps a newly selected remote label when the next query removes its row before confirmation", async () => {
  const loader=vi.fn(async (query:string)=>query === "city" ? [{value:1,label:"Harbor"}] : []);
  render(<Select options={loader} multiple aria-label="Stops" searchDelay={0}/>);
  const field=screen.getByRole("button",{name:"Stops"});
  fireEvent.click(field);
  const panel=within(screen.getByRole("dialog")), input=panel.getByRole("combobox");
  fireEvent.change(input,{target:{value:"city"}});
  fireEvent.click(await panel.findByRole("option",{name:"Harbor"}));
  fireEvent.change(input,{target:{value:"other"}});
  await waitFor(()=>expect(loader).toHaveBeenLastCalledWith("other",expect.anything()));
  await panel.findByRole("option",{name:"Harbor"});
  const buttons=panel.getAllByRole("button");
  fireEvent.click(buttons[buttons.length-1]);
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(field.textContent).toBe("Harbor");
});

it.each(["direct", "popup"] as const)("allows a single new value in %s mode with filtering disabled", async editMode => {
  const change = vi.fn();
  render(<Select editMode={editMode} defaultOpen creatable filterable={false} onValueChange={change}/>);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  expect(input.readOnly).toBe(false);
  fireEvent.change(input,{target:{value:"Harbor"}});
  fireEvent.click(await screen.findByRole("option",{name:"Harbor"}));
  expect(change).toHaveBeenCalledWith("Harbor");
});
