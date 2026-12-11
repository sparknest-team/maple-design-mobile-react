import { useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DirectSelect } from "../DirectSelect";
import { Select, type SelectTriggerOptions } from "../index";

afterEach(cleanup);

it.each(["disabled", "readOnly", "option", "replace", "unmount"] as const)(
  "does not remove a tag when its close callback changes selection ownership (%s)",
  change => {
    const onValueChange = vi.fn(), onRemove = vi.fn();
    let replace = true;
    const onClose = vi.fn(() => {
      if (replace) flushSync(() => view.rerender(draw(true)));
    });
    const draw = (changed: boolean) => changed && change === "unmount" ? null : <Select
      editMode="direct" multiple value={changed && change === "replace" ? ["second"] : ["first", "second"]}
      disabled={changed && change === "disabled"} readOnly={changed && change === "readOnly"}
      options={[
        {value: "first", label: "First", disabled: changed && change === "option",
          tagProps: {closeButtonAriaLabel: "Remove first", onClose}},
        {value: "second", label: "Second"},
      ]}
      onValueChange={onValueChange} onRemove={onRemove}
    />;
    const view = render(draw(false));
    fireEvent.click(screen.getByRole("button", {name: "Remove first"}));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(onRemove).not.toHaveBeenCalled();

    replace = false;
    view.rerender(draw(false));
    fireEvent.click(screen.getByRole("button", {name: "Remove first"}));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["second"]);
    expect(onRemove).toHaveBeenCalledExactlyOnceWith("first");
  },
);

it.each([false, true])("preserves explicit active-item ownership and restores the default on undefined (custom=%s)", custom => {
  type ActiveItem = Pick<import("../index").SelectProps, "aria-activedescendant">;
  const withoutActiveItem = { "aria-activedescendant": null } as unknown as ActiveItem;
  const draw = (activeItem?: ActiveItem) => <Select editMode="direct" defaultOpen filterable
    aria-label="Port" options={["North", "South"]} {...activeItem}
    renderTrigger={custom ? ({buttonProps}) => <button {...buttonProps}>Choose port</button> : undefined} />;
  const view = render(draw());
  const field = screen.getByRole("combobox", {name: "Port"});
  fireEvent.keyDown(field, {key: "ArrowDown"});
  const list = screen.getByRole("listbox");
  expect(field.getAttribute("aria-controls")).toBe(list.id);
  expect(list.contains(document.getElementById(field.getAttribute("aria-activedescendant")!))).toBe(true);

  view.rerender(draw({"aria-activedescendant": "provided-item"}));
  expect(field.getAttribute("aria-activedescendant")).toBe("provided-item");
  view.rerender(draw(withoutActiveItem));
  fireEvent.keyDown(field, {key: "ArrowDown"});
  expect(field.hasAttribute("aria-activedescendant")).toBe(false);
  expect(field.getAttribute("aria-controls")).toBe(list.id);

  view.rerender(draw({"aria-activedescendant": undefined}));
  expect(list.contains(document.getElementById(field.getAttribute("aria-activedescendant")!))).toBe(true);
});

it.each(["replace", "lock", "unmount"] as const)("discards a direct clear after its empty factory updates the field (%s)", action => {
  const update = vi.fn(), change = vi.fn(), clear = vi.fn(), query = vi.fn();
  const emptyValue = vi.fn(() => {
    flushSync(() => view.rerender(draw(true)));
    return null;
  });
  const draw = (changed: boolean) => changed && action === "unmount" ? null : <Select
    editMode="direct" clearable filterable aria-label="Port" options={["North", "South"]}
    value={changed && action === "replace" ? "South" : "North"}
    readOnly={changed && action === "lock"} emptyValue={emptyValue} onValueChange={update}
    onInputValueChange={query} onChange={change} onClear={clear} />;
  const view = render(draw(false));
  fireEvent.click(screen.getByRole("button", {name: /^(清空|Clear)$/i}));
  expect(emptyValue).toHaveBeenCalledOnce();
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(clear).not.toHaveBeenCalled();
  expect(query).not.toHaveBeenCalled();
  expect(screen.queryByRole<HTMLInputElement>("combobox", {name: "Port"})?.value)
    .toBe({ replace: "South", lock: "North", unmount: undefined }[action]);
});

it.each([false, true])("honors the native fieldset around a portaled menu (custom=%s)", async (custom) => {
  const selected = vi.fn(), openChange = vi.fn();
  const trigger = custom ? ({buttonProps}: Parameters<NonNullable<import("../index").SelectProps["renderTrigger"]>>[0]) =>
    <button {...buttonProps}>Choose dock</button> : undefined;
  const view = render(<fieldset>
    <legend><Select editMode="direct" aria-label="Legend dock" options={["Central"]}/></legend>
    <Select editMode="direct" aria-label="Dock" defaultOpen options={["North", "South"]}
      popupContainer={document.body} renderTrigger={trigger} onValueChange={selected} onOpenChange={openChange}/>
  </fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const input = screen.getByRole("combobox", {name:"Dock"});
  const staleOption = screen.getByRole("option", {name:"North"});
  expect(group.contains(staleOption)).toBe(false);

  act(() => {
    group.disabled = true;
    fireEvent.click(staleOption);
  });
  expect(selected).not.toHaveBeenCalled();
  await waitFor(() => expect(input.getAttribute("aria-expanded")).toBe("false"));
  expect(openChange.mock.calls).toEqual([[false]]);
  expect(screen.queryByRole("option", {name:"North"})).toBeNull();

  const legendInput = screen.getByRole("combobox", {name:"Legend dock"});
  expect(legendInput.matches(":disabled")).toBe(false);
  fireEvent.click(legendInput);
  expect(await screen.findByRole("option", {name:"Central"})).toBeTruthy();
  group.disabled = false;
  await waitFor(() => expect(input.matches(":disabled")).toBe(false));
  fireEvent.click(input);
  fireEvent.click(await screen.findByRole("option", {name:"South"}));
  expect(selected).toHaveBeenCalledExactlyOnceWith("South");
});


it("keeps the selection and its clear action inside the decorated field", () => {
  render(<Select editMode="direct" defaultValue="dock" options={["dock"]} clearable
    renderLabel={() => <span>Dock name</span>} />);
  const field = screen.getByRole("combobox").closest(".mp-field-decorator");
  const clear = field?.querySelector("button.mp-field-decorator__clear-btn");
  expect(field?.contains(screen.getByText("Dock name"))).toBe(true);
  expect(clear).toBeTruthy();
  fireEvent.click(clear!);
  expect(screen.queryByText("Dock name")).toBeNull();
  expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe("false");
});

it.each([false, true])("lets a portaled option action keep its own click and focus (virtual=%s)", virtual => {
  const select = vi.fn(), details = vi.fn();
  render(<Select editMode="direct" defaultOpen options={["North", "South"]} onValueChange={select}
    triggerProps={{clickOutsideToClose: false, preventFocus: true}}
    virtualListProps={virtual ? {height: 96, estimatedSize: 32} : undefined}
    renderOption={option => <>{option.label}{option.value === "North" &&
      createPortal(<button type="button" onClick={details}>View details</button>, document.body)}</>} />);
  const input = screen.getByRole("combobox");
  const action = screen.getByRole("button", {name: "View details"});
  expect(fireEvent.mouseDown(action)).toBe(true);
  act(() => action.focus());
  fireEvent.keyDown(action, {key: "Enter"});
  fireEvent.click(action);
  expect(details).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(action);
  expect(select).not.toHaveBeenCalled();
  expect(input.getAttribute("aria-expanded")).toBe("true");

  fireEvent.click(screen.getByRole("option", {name: "North"}));
  expect(select).toHaveBeenCalledExactlyOnceWith("North");
});

it.each([
  [false, 0, [["Alpha"], ["Alpha", "Beta"]], []],
  [false, 1, [["Alpha"]], ["Beta"]],
  [true, 1, [["Alpha"], ["Beta"]], []],
] as const)("uses the current selection in a nested option click (controlled=%s, limit=%s)", async (controlled, limit, expected, exceeded) => {
  const changed = vi.fn(), limited = vi.fn();
  const selected = vi.fn(() => {
    if (selected.mock.calls.length === 1) fireEvent.click(screen.getByRole("option", { name: "Beta" }));
  });
  render(<Select editMode="direct" defaultOpen multiple limit={limit} options={["Alpha", "Beta"]}
    {...(controlled ? { value: [] } : {})}
    onValueChange={selected} onChange={changed} onExceedLimit={limited} />);
  fireEvent.click(await screen.findByRole("option", { name: "Alpha" }));
  expect(selected.mock.calls).toEqual(expected.map(value => [value]));
  expect(changed.mock.calls.map(([value]) => value)).toEqual([...expected].reverse());
  expect(limited.mock.calls.map(([value]) => value)).toEqual(exceeded);
});

it("keeps both removals when closing two tags in one update", () => {
  const changed = vi.fn();
  render(<Select editMode="direct" multiple defaultValue={["Alpha", "Beta"]} options={["Alpha", "Beta"]} onChange={changed} />);
  const alpha = screen.getByRole("button", { name: /Alpha/ });
  const beta = screen.getByRole("button", { name: /Beta/ });
  act(() => {
    fireEvent.click(beta);
    fireEvent.click(alpha);
  });
  expect(changed.mock.calls.map(([value]) => value)).toEqual([["Alpha"], []]);
});

it("submits both deferred choices made in one update", async () => {
  const changed = vi.fn();
  render(<Select editMode="popup" defaultOpen multiple needConfirm options={["Alpha", "Beta"]} onChange={changed} />);
  const alpha = await screen.findByRole("option", { name: "Alpha" });
  const beta = screen.getByRole("option", { name: "Beta" });
  act(() => {
    fireEvent.click(alpha);
    fireEvent.click(beta);
  });
  expect(changed).not.toHaveBeenCalled();
  const accept = screen.getByRole("button", { name: /确定|确认|confirm/i });
  await act(async () => { fireEvent.click(accept); });
  expect(changed.mock.calls.map(([value]) => value)).toEqual([["Alpha", "Beta"]]);
});

it("connects the field to the active option and emits raw values without accepting a refused selection", async () => {
  const change = vi.fn();
  render(<DirectSelect aria-label="Destination" value={0} options={[0,"0",false]} onChange={change}/>);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.keyDown(input,{key:"Enter"});
  const list = await screen.findByRole("listbox");
  expect(input.getAttribute("aria-controls")).toBe(list.id);
  fireEvent.keyDown(input,{key:"ArrowDown"});
  expect(document.getElementById(input.getAttribute("aria-activedescendant")!)?.getAttribute("aria-selected")).toBe("false");
  fireEvent.keyDown(input,{key:"Enter"});
  expect(change.mock.calls[0][0]).toBe("0");
  expect(change.mock.calls[0][1].type).toBe("keydown");
  expect(input.getAttribute("aria-expanded")).toBe("false");
  fireEvent.keyDown(input,{key:"Enter"});
  expect(screen.getAllByRole("option").map(node => node.getAttribute("aria-selected"))).toEqual(["true","false","false"]);
});

it("reports a multi-select limit and keeps locked values when clearing", async () => {
  const limit = vi.fn(), change = vi.fn();
  render(<DirectSelect multiple clearable defaultValue={[0,"locked"]} limit={2}
    options={[0,"candidate",{value:"locked",disabled:true}]} onExceedLimit={limit} onChange={change}/>);
  fireEvent.click(screen.getByRole("combobox"));
  fireEvent.click(await screen.findByRole("option",{name:"candidate"}));
  expect(limit.mock.calls[0][0]).toBe("candidate");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button",{name:/^(清空|清除|Clear)$/i}));
  expect(change.mock.calls[0][0]).toEqual(["locked"]);
});

it("shows remote results without an extra local label filter", async () => {
  const load = vi.fn(async (query:string) => query ? [{value:"ABC",label:"Harbor"}] : []);
  render(<DirectSelect filterable defaultOpen options={load} searchDelay={0}/>);
  expect(await screen.findByText("暂无数据")).toBeTruthy();
  expect(screen.queryByRole("listbox")).toBeNull();
  fireEvent.change(screen.getByRole("combobox"), {target:{value:"port"}});
  expect(await screen.findByRole("option",{name:"Harbor"})).toBeTruthy();
  expect(load).toHaveBeenLastCalledWith("port",expect.anything());
});

it("loads the first typed query when typing opens the dropdown", async () => {
  const load = vi.fn(async (query:string) => query ? ["Found"] : []);
  render(<DirectSelect options={load} filterable clearable searchDelay={0}/>);
  expect(screen.queryByRole("button",{name:/^(清空|清除|Clear)$/i})).toBeNull();
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"First"}});
  expect(await screen.findByRole("option",{name:"Found"})).toBeTruthy();
  expect(load.mock.calls.map(([query])=>query)).toEqual(["","First"]);
});

it("removes the last eligible tag including folded tags and respects a refused controlled change", () => {
  const change = vi.fn(), remove = vi.fn();
  render(<DirectSelect multiple maxTagCount={1} value={["one","two","fixed"]} options={["one","two",{value:"fixed",disabled:true}]}
    onChange={change} onRemove={remove}/>);
  const input = screen.getByRole("combobox");
  fireEvent.keyDown(input,{key:"Backspace",isComposing:true});
  expect(remove).not.toHaveBeenCalled();
  fireEvent.keyDown(input,{key:"Backspace"});
  expect(change.mock.calls[0][0]).toEqual(["one","fixed"]);
  expect(remove).toHaveBeenLastCalledWith("two");
  fireEvent.click(screen.getByRole("button",{name:/one/}));
  expect(change.mock.calls[1][0]).toEqual(["two","fixed"]);
  expect(screen.getByRole("button",{name:/one/})).toBeTruthy();
  expect(screen.getByText("+2")).toBeTruthy();
});


it.each(["disabled", "readOnly"] as const)("closes a live direct menu when %s changes and waits for the next activation", flag => {
  const openChange = vi.fn();
  const menu = (blocked: boolean, open?: boolean) => (
    <DirectSelect aria-label="Depot" defaultOpen options={["North", "South"]} {...{[flag]: blocked}}
      open={open} onOpenChange={openChange} />
  );
  const view = render(menu(false));
  const input = screen.getByRole("combobox", {name:"Depot"});
  expect(input.getAttribute("aria-expanded")).toBe("true");
  view.rerender(menu(true));
  expect(input.getAttribute("aria-expanded")).toBe("false");
  view.rerender(menu(false));
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(openChange.mock.calls).toEqual([[false]]);
  fireEvent.keyDown(input, {key:"Enter"});
  expect(input.getAttribute("aria-expanded")).toBe("true");
  expect(openChange.mock.calls).toEqual([[false], [true]]);
  view.rerender(menu(true, true));
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(openChange.mock.calls).toEqual([[false], [true], [false]]);
  view.rerender(menu(false, false));
  expect(input.getAttribute("aria-expanded")).toBe("false");
});

it("uses Select visibility and container while nested presentation overrides width and retention", async () => {
  const onOpenChange = vi.fn();
  const triggerProps = {
    popupContainer: "#nested-select-portal",
    autoFitPopupWidth: false,
    unmountOnClose: false,
    popupStyle: { width: 272 },
  } satisfies SelectTriggerOptions;
  function demo(open: boolean, popupContainer?: false) {
    return <>
      <div id="nested-select-portal" />
      <div data-testid="select-host">
        <Select editMode="direct" open={open} options={["North", "South"]}
          onOpenChange={onOpenChange} popupContainer={popupContainer} autoFitPopupWidth unmountOnClose
          triggerProps={triggerProps} />
      </div>
    </>;
  }
  const view = render(demo(true, false));
  const list = await screen.findByRole("listbox");
  const panel = list.closest<HTMLElement>("[data-placement]")!;
  expect(screen.getByTestId("select-host").contains(panel)).toBe(true);
  await waitFor(() => expect(panel.style.width).toBe("272px"));
  fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });
  expect(onOpenChange.mock.calls).toEqual([[false]]);
  expect(list.isConnected).toBe(true);
  view.rerender(demo(false, false));
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(list.isConnected).toBe(true);
  view.rerender(demo(true));
  const reopened = await screen.findByRole("listbox");
  expect(reopened.closest("#nested-select-portal")).not.toBeNull();
});

it("keeps the published legacy trigger shape while Select owns visibility and disabled state", () => {
  const nestedChange = vi.fn();
  render(<Select editMode="direct" open={false} disabled options={["North"]}
    triggerProps={{ open: true, defaultOpen: true, disabled: false, onOpenChange: nestedChange }} />);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  expect(input.disabled).toBe(true);
  fireEvent.keyDown(input, { key: "Enter" });
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(nestedChange).not.toHaveBeenCalled();
});

it.each([false, true])("reports scroll only while its retained menu is active (virtual: %s)", async virtual => {
  const onDropdownScroll = vi.fn();
  const onDropdownReachBottom = vi.fn();
  const props = {
    editMode: "direct" as const,
    options: ["North", "South"],
    unmountOnClose: false,
    scrollbar: { type: "track" as const },
    virtualListProps: virtual ? { height: 180, estimatedSize: 32 } : undefined,
    onDropdownScroll,
    onDropdownReachBottom,
  };
  const view = render(<Select {...props} open />);
  const list = await screen.findByRole("listbox");
  const viewport = virtual ? list.querySelector(".mp-virtual-list")! : list.parentElement!;
  fireEvent.scroll(viewport);
  expect(onDropdownScroll).toHaveBeenCalledTimes(1);
  view.rerender(<Select {...props} open={false} />);
  expect(viewport.isConnected).toBe(true);
  onDropdownScroll.mockClear();
  onDropdownReachBottom.mockClear();
  fireEvent.scroll(viewport);
  expect(onDropdownScroll).not.toHaveBeenCalled();
  expect(onDropdownReachBottom).not.toHaveBeenCalled();
  view.rerender(<Select {...props} open />);
  fireEvent.scroll(viewport);
  expect(onDropdownScroll).toHaveBeenCalledTimes(1);
});

it("uses declarative option indexes for keyboard navigation across groups", async () => {
  const onValueChange = vi.fn();
  render(<Select editMode="direct" defaultOpen options={["Unindexed"]} onValueChange={onValueChange}>
    <Select.Option index={30} value="south">South</Select.Option>
    <Select.OptGroup label="Regional">
      <Select.Option index={20} value="central" disabled>Central</Select.Option>
      <Select.Option index={10} value="north">North</Select.Option>
    </Select.OptGroup>
  </Select>);
  const field = screen.getByRole("combobox");
  const south = await screen.findByRole("option", { name: "South" });
  const north = screen.getByRole("option", { name: "North" });
  expect(screen.getAllByRole("option").map(option => option.textContent)).toEqual([
    "South", "Central", "North", "Unindexed",
  ]);
  expect(field.getAttribute("aria-activedescendant")).toBe(north.id);
  fireEvent.keyDown(field, { key: "ArrowDown" });
  expect(field.getAttribute("aria-activedescendant")).toBe(south.id);
  fireEvent.keyDown(field, { key: "Enter" });
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("south");
});

it.each(["replace", "remove"] as const)("uses fresh option data when onKeyDown will %s the highlighted row", mode => {
  const changed = vi.fn();
  const initial = { id: "north", version: 1 };
  const updated = { id: "north", version: 2 };
  const south = { id: "south", version: 1 };
  function Owner() {
    const [updatedOptions, setUpdatedOptions] = useState(false);
    const value = updatedOptions ? updated : initial;
    const options = mode === "remove" && updatedOptions
      ? [{ id: south, label: "South" }]
      : [{ id: value, label: "North" }, { id: south, label: "South" }];
    return <Select editMode="direct" defaultOpen options={options} fieldNames={{ value: "id" }}
      onValueChange={changed} onKeyDown={event => {
        if (event.key === "Enter" && !updatedOptions) flushSync(() => setUpdatedOptions(true));
      }} />;
  }
  render(<Owner />);
  const input = screen.getByRole("combobox");
  fireEvent.keyDown(input, { key: "Enter" });
  expect(changed.mock.calls).toEqual(mode === "replace" ? [[updated]] : []);
  if (mode === "remove") fireEvent.keyDown(input, { key: "Enter" });
  expect(changed.mock.calls).toEqual(mode === "replace" ? [[updated]] : [[south]]);
});

it.each([false, true])("preserves selections disabled by the direct clear factory (multiple=%s)", multiple => {
  const updated = vi.fn(), clear = vi.fn();
  const emptyValue = vi.fn(() => {
    flushSync(() => view.rerender(draw(true)));
    return null;
  });
  const draw = (disabled: boolean) => <Select editMode="direct" multiple={multiple} clearable
    options={[{ value: "north", label: "North", disabled }, { value: "south", label: "South" }]}
    value={multiple ? ["north", "south"] : "north"} emptyValue={emptyValue} onValueChange={updated} onClear={clear} />;
  const view = render(draw(false));
  fireEvent.click(view.getByRole("button", { name: /^(清空|Clear)$/i }));
  expect(emptyValue).toHaveBeenCalledOnce();
  expect(updated).toHaveBeenCalledExactlyOnceWith(multiple ? ["north"] : "north");
  expect(clear).toHaveBeenCalledOnce();
});
