import { createRef } from "react";
import { afterEach, it, expect, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InputTag, type InputTagInstance } from "..";

afterEach(cleanup);

it("commits all same-batch tag removals from the popup draft", () => {
  const changed = vi.fn();
  render(<InputTag defaultOpen editMode="popup" value={["first", "last", "third"]} onChange={changed}/>);
  const panel = within(screen.getByRole("dialog"));
  const input = panel.getByRole("textbox");
  const confirm = panel.getAllByRole("button").at(-1)!;
  act(() => {
    fireEvent.keyDown(input, {key:"Backspace"});
    fireEvent.keyDown(input, {key:"Backspace"});
    expect(changed).not.toHaveBeenCalled();
    fireEvent.click(confirm);
  });
  expect(changed.mock.calls.map(([v]) => v)).toEqual([["first"]]);
});

it("uses current labels, fallbacks and remembered labels across presentation changes", () => {
  const ref = createRef<InputTagInstance>();
  const view = render(<InputTag ref={ref} defaultValue={[7,"missing"]} options={[{value:7,label:"Paris"}]}/>);
  act(()=>ref.current!.focus());
  expect(document.activeElement).toBe(ref.current!.inputRef);
  act(()=>ref.current!.blur());
  expect(document.activeElement).not.toBe(ref.current!.inputRef);
  view.rerender(<InputTag ref={ref} readPretty fallbackOption={v=>v==="missing"?{label:"Rome"}:undefined}/>);
  expect(screen.getByText("Paris, Rome")).toBeTruthy();
  expect(ref.current!.inputRef).toBeUndefined();
  view.rerender(<InputTag readPretty value={[]} emptyText="None" renderRead={({text})=><strong>{text}</strong>}/>);
  expect(screen.getByText("None").tagName).toBe("STRONG");
});

it("opens by ref and keeps draft edits isolated across cancellation, rejection and acceptance", async () => {
  const user = userEvent.setup();
  const ref = createRef<InputTagInstance>();
  const key = Symbol("source");
  const nested = new Array<string>(3);
  nested[0] = "old";
  const record = {value:7,label:"Old",meta:{[key]:nested}};
  const change = vi.fn();
  let accept = false;
  const guard = vi.fn(({value}: {value: unknown})=>{
    const [draft] = value as [typeof record];
    expect(draft.meta[key]).not.toBe(nested);
    expect(draft.meta[key]).toHaveLength(3);
    expect(1 in draft.meta[key]).toBe(false);
    draft.meta[key][0] = "changed";
    return accept;
  });
  render(<InputTag ref={ref} editMode="popup" defaultValue={[record]} onChange={change} beforeCommit={guard}/>);
  act(()=>ref.current!.focus());
  expect(document.activeElement).toBe(ref.current!.inputRef);
  await user.type(ref.current!.inputRef!,"Paris{Enter}{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(change).not.toHaveBeenCalled();
  act(()=>ref.current!.focus());
  const panel = screen.getByRole("dialog");
  expect(within(panel).queryByText("Paris")).toBeNull();
  await user.type(ref.current!.inputRef!,"Rome{Enter}");
  const confirm = within(panel).getAllByRole("button").at(-1)!;
  await user.click(confirm);
  expect(guard).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();
  expect(nested[0]).toBe("old");
  accept = true;
  await user.click(confirm);
  expect(change).toHaveBeenCalledTimes(1);
  expect(change.mock.calls[0]![0][1]).toBe("Rome");
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("selects a grouped candidate inside the editor and commits only on confirmation", async () => {
  const user = userEvent.setup(), change = vi.fn();
  render(<InputTag defaultOpen editMode="popup" options={[{isGroup:true,label:"Cities",options:[{value:1,label:"Paris"}]}]} onChange={change}/>);
  const panel = screen.getByRole("dialog");
  fireEvent.change(within(panel).getByRole("combobox"),{target:{value:"Par"}});
  await user.click(within(panel).getByRole("option",{name:"Paris"}));
  expect(change).not.toHaveBeenCalled();
  await user.click(within(panel).getAllByRole("button").at(-1)!);
  expect(change.mock.calls[0]?.[0]).toEqual([1]);
  expect(screen.getByRole("button",{name:"Paris"})).toBeTruthy();
});

it("ignores queued tag actions after its editor is cancelled", async () => {
  const selected = vi.fn(), removed = vi.fn(), cleared = vi.fn(), pressed = vi.fn(), changed = vi.fn();
  render(<InputTag editMode="popup" aria-label="Cities" defaultOpen defaultValue={["Rome"]} options={["Paris"]}
    clearable renderClearIcon={({buttonProps}) => <button {...buttonProps} data-testid="clear-tags">Clear</button>}
    onSelect={selected} onRemove={removed} onClear={cleared} onPressEnter={pressed} onChange={changed}/>);
  const dialog = screen.getByRole("dialog");
  const input = within(dialog).getByRole("combobox");
  act(() => input.focus());
  fireEvent.change(input, {target:{value:"Par"}});
  const candidate = await within(dialog).findByRole("option", {name:"Paris"});
  const remove = within(dialog).getByRole("button", {name:/Rome/});
  const clear = within(dialog).getByTestId("clear-tags");

  act(() => {
    fireEvent.keyDown(dialog, {key:"Escape"});
    fireEvent.keyDown(input, {key:"Enter"});
    fireEvent.click(candidate);
    fireEvent.click(remove);
    fireEvent.click(clear);
  });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(selected).not.toHaveBeenCalled();
  expect(removed).not.toHaveBeenCalled();
  expect(cleared).not.toHaveBeenCalled();
  expect(pressed).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole("button", {name:"Cities"}));
  const reopened = within(screen.getByRole("dialog"));
  const nextInput = reopened.getByRole("combobox");
  act(() => nextInput.focus());
  fireEvent.change(nextInput, {target:{value:"Par"}});
  fireEvent.click(await reopened.findByRole("option", {name:"Paris"}));
  fireEvent.click(reopened.getByRole("button", {name:/Rome/}));
  expect(selected.mock.calls.map(([value]) => value)).toEqual(["Paris"]);
  expect(removed.mock.calls.map(([value]) => value)).toEqual(["Rome"]);
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(reopened.getByRole("button", {name:/confirm|确定|确认/i}));
  expect(changed.mock.calls.map(([v]) => v)).toEqual([["Paris"]]);
});

it.each([false, true])("ignores queued native tag input after cancellation (controlled: %s)", async controlled => {
  const pasted = vi.fn(), keyed = vi.fn(), typed = vi.fn(), composed = vi.fn(), updated = vi.fn(), opened = vi.fn();
  render(<InputTag editMode="popup" aria-label="Cities" defaultOpen open={controlled ? true : undefined}
    onPaste={pasted} onKeyDown={keyed} onInput={typed} onCompositionEnd={composed}
    onInputValueChange={updated} onOpenChange={opened} />);
  const dialog = within(screen.getByRole("dialog"));
  const old = dialog.getByRole<HTMLInputElement>("textbox");

  await act(async () => {
    fireEvent.click(dialog.getByRole("button", {name:/^(close|关闭)$/i}));
    fireEvent.paste(old, {clipboardData:{getData:()=>"Stale"}});
    fireEvent.input(old, {target:{value:"Stale"}});
    fireEvent.compositionStart(old);
    fireEvent.compositionEnd(old, {data:"Stale"});
    fireEvent.keyDown(old, {key:"Enter"});
  });

  expect(opened).toHaveBeenCalledExactlyOnceWith(false);
  for (const callback of [pasted, keyed, typed, composed, updated]) expect(callback).not.toHaveBeenCalled();
  if (!controlled) fireEvent.click(screen.getByRole("button", {name:"Cities"}));
  const current = within(screen.getByRole("dialog")).getByRole<HTMLInputElement>("textbox");
  expect(current.value).toBe("");
  fireEvent.input(current, {target:{value:"Paris"}});
  expect(updated.mock.calls.map(([value]) => value)).toEqual(["Paris"]);
});

it("keeps the candidate list above confirmation and stages a keyboard selection once", async () => {
  const selected = vi.fn(), changed = vi.fn();
  render(<InputTag editMode="popup" aria-label="Cities" defaultOpen defaultValue={["Rome"]}
    options={["Paris", "Parma"]} onSelect={selected} onChange={changed} />);
  const dialog = within(screen.getByRole("dialog"));
  const input = dialog.getByRole("combobox");
  act(() => input.focus());
  fireEvent.change(input, {target:{value:"Par"}});
  const list = await dialog.findByRole("listbox");
  const confirm = dialog.getByRole("button", {name:/confirm|确定|确认/i});
  expect(list.closest("[data-placement]")).toBeNull();
  expect(list.compareDocumentPosition(confirm) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(input.getAttribute("aria-controls")).toBe(list.id);

  fireEvent.keyDown(input, {key:"ArrowDown"});
  expect(input.getAttribute("aria-activedescendant")).toBe(within(list).getByRole("option", {name:"Parma"}).id);
  fireEvent.keyDown(input, {key:"Enter"});
  expect(selected.mock.calls.map(([value]) => value)).toEqual(["Parma"]);
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(confirm);
  expect(changed.mock.calls.map(([v]) => v)).toEqual([["Rome","Parma"]]);
});
