import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { AutoComplete } from "..";
afterEach(cleanup);
const confirm = () => within(screen.getByRole("dialog")).queryByRole("button",{name:/确认|确定|confirm/i});

it("opens the mobile editor by default and retains a rejected free-text draft", async () => {
  const update = vi.fn();
  const change=vi.fn(), guard=vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  render(<AutoComplete aria-label="Destination" defaultValue="Port" options={["Port"]}
    onValueChange={update} onChange={change} beforeCommit={guard}/>);
  const field=screen.getByRole("button",{name:"Destination"});
  fireEvent.click(field);
  expect(confirm()).toBeNull();
  const input=screen.getByRole("combobox");
  fireEvent.change(input,{target:{value:"Market"}});
  fireEvent.click(confirm()!);
  await waitFor(()=>expect((confirm() as HTMLButtonElement).disabled).toBe(false));
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(confirm()!);
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(field.textContent).toContain("Market");
  expect(change.mock.calls.map(([value])=>value)).toEqual(["Market"]);
  expect(update).toHaveBeenCalledOnce();
  expect(update).toHaveBeenCalledBefore(change);
});

it("discards a selected draft on Escape when confirmation is required", async () => {
  const change=vi.fn();
  render(<AutoComplete defaultOpen needConfirm shouldOpen={()=>true} options={["Port"]} onChange={change}/>);
  fireEvent.click(await screen.findByRole("option"));
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(screen.getByRole("combobox"),{key:"Escape"});
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it("keeps a swipe inside the list and commits a tap once with the original record", async () => {
  const raw={value:12,label:"Port"};
  const select=vi.fn(),change=vi.fn();
  render(<AutoComplete defaultOpen shouldOpen={()=>true} options={[raw]} onSelect={select} onChange={change}/>);
  const row=await screen.findByRole("option",{name:"Port"});
  const start={identifier:4,clientX:12,clientY:20}, moved={...start,clientY:60};
  fireEvent.touchStart(row,{touches:[start]});
  fireEvent.touchMove(row,{touches:[moved],changedTouches:[moved]});
  fireEvent.touchEnd(row,{touches:[],changedTouches:[moved]});
  expect(change).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog")).toBeTruthy();
  fireEvent.touchStart(row,{touches:[start]});
  fireEvent.touchEnd(row,{touches:[],changedTouches:[start]});
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(select.mock.calls.map(([v,info])=>[v,info.raw])).toEqual([["12",raw]]);
  expect(change.mock.calls.map(([v])=>v)).toEqual(["12"]);
});

it.each(["Escape", "Close"] as const)("does not report queued option activation after %s", async action => {
  const selected = vi.fn(), changed = vi.fn();
  render(<AutoComplete aria-label="Destination" editMode="popup" defaultOpen options={["Harbor"]}
    shouldOpen={() => true} onSelect={selected} onValueChange={changed}/>);
  const dialog = screen.getByRole("dialog");
  const input = within(dialog).getByRole("combobox");
  const row = within(dialog).getByRole("option", {name:"Harbor"});
  const close = within(dialog).getByRole("button", {name:/^(close|关闭)$/i});

  act(() => {
    if (action === "Escape") fireEvent.keyDown(input, {key:"Escape"});
    else fireEvent.click(close);
    fireEvent.keyDown(input, {key:"Enter"});
    fireEvent.click(row);
  });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(selected).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole("button", {name:"Destination"}));
  fireEvent.click(await screen.findByRole("option", {name:"Harbor"}));
  expect(selected.mock.calls.map(([value]) => value)).toEqual(["Harbor"]);
  expect(changed).toHaveBeenCalledExactlyOnceWith("Harbor");
});

it("allows later choices when the owner keeps the deferred editor open", async () => {
  const selected = vi.fn(), changed = vi.fn(), requested = vi.fn();
  render(<AutoComplete aria-label="Destination" editMode="popup" open options={["Harbor"]}
    shouldOpen={() => true} onSelect={selected} onValueChange={changed} onOpenChange={requested}/>);
  const input = screen.getByRole("combobox");
  const row = await screen.findByRole("option", {name:"Harbor"});

  await act(async () => {
    fireEvent.keyDown(input, {key:"Escape"});
    fireEvent.keyDown(input, {key:"Enter"});
    fireEvent.click(row);
  });
  expect(requested.mock.calls).toEqual([[false]]);
  expect(selected).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog")).toBeTruthy();
  fireEvent.click(row);
  expect(selected.mock.calls.map(([value]) => value)).toEqual(["Harbor"]);
  expect(changed).toHaveBeenCalledExactlyOnceWith("Harbor");
});


it("ignores queued typing and clearing after a controlled editor asks to close", () => {
  const onInput = vi.fn(), onSearch = vi.fn(), onClear = vi.fn(), onOpenChange = vi.fn();
  render(<AutoComplete aria-label="Destination" editMode="popup" open defaultValue="Harbor"
    clearable onInput={onInput} onSearch={onSearch} onClear={onClear} onOpenChange={onOpenChange} />);
  const dialog = within(screen.getByRole("dialog"));
  const input = dialog.getByRole<HTMLInputElement>("combobox");
  const clear = dialog.getByRole("button", {name:/^清空$|^清除$|^Clear$/i});

  act(() => {
    fireEvent.keyDown(input, {key:"Escape"});
    fireEvent.change(input, {target:{value:"Obsolete"}});
    fireEvent.click(clear);
  });
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(input.value).toBe("Harbor");
  expect(onInput).not.toHaveBeenCalled();
  expect(onSearch).not.toHaveBeenCalled();
  expect(onClear).not.toHaveBeenCalled();
});

it("stops clear and search when an editor callback disables the owning fieldset", () => {
  const onInput = vi.fn(), onSearch = vi.fn(), onValueChange = vi.fn();
  const disableOwner = () => { owner.disabled = true; };
  const view = render(<fieldset><AutoComplete aria-label="Destination" editMode="popup" open
    defaultValue="Harbor" clearable onClear={disableOwner}
    onInput={value => { onInput(value); disableOwner(); }}
    onSearch={onSearch} onValueChange={onValueChange} /></fieldset>);
  const owner = view.container.querySelector("fieldset")!;
  const dialog = within(screen.getByRole("dialog"));
  const input = dialog.getByRole<HTMLInputElement>("combobox");

  act(() => {
    fireEvent.click(dialog.getByRole("button", {name:/^清空$|^清除$|^Clear$/i}));
    expect(owner.disabled).toBe(true);
    expect(input.value).toBe("Harbor");
    expect(onInput).not.toHaveBeenCalled();
    owner.disabled = false;
    fireEvent.change(input, {target:{value:"Obsolete"}});
    expect(owner.disabled).toBe(true);
    expect(onInput).toHaveBeenCalledExactlyOnceWith("Obsolete");
    expect(onSearch).not.toHaveBeenCalled();
  });
  expect(onValueChange).not.toHaveBeenCalled();
});

it("renders the mobile selection editor shell, header toolbar, Empty state, and conditional footer", () => {
  render(<AutoComplete aria-label="Email" placeholder="请输入邮箱" editMode="popup" defaultOpen options={["a@qq.com"]} />);
  const dialog = screen.getByRole("dialog");
  expect(within(dialog).getByRole("heading", { level: 2 }).textContent).toBe("请输入");
  expect(dialog.querySelector(".mp-field-presentation__toolbar .mp-field-presentation__close")).toBeTruthy();
  expect(within(dialog).queryByRole("button", { name: /^(cancel|取消)$/i })).toBeNull();
  expect(dialog.querySelector(".mp-field-presentation__footer")).toBeNull();
  const surface = dialog.querySelector(".mp-selection-editor.mp-selection-editor--auto-complete.mp-selection-editor--mobile");
  expect(surface).toBeTruthy();
  expect(surface?.querySelector(".mp-auto-complete > .mp-input")).toBeTruthy();
  expect(surface?.querySelector(".mp-auto-complete > .mp-auto-complete__dropdown .mp-select-dropdown-empty .mp-empty")).toBeTruthy();

  fireEvent.change(within(dialog).getByRole("combobox"), { target: { value: "user" } });
  const footer = dialog.querySelector(".mp-field-presentation__footer");
  expect(footer).toBeTruthy();
  expect(footer?.contains(confirm()!)).toBe(true);
});
