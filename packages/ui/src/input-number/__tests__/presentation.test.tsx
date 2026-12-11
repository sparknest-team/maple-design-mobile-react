import { Activity } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { InputNumber } from "../index";

afterEach(cleanup);

it("can commit a draft from the input callback before React renders", () => {
  const update = vi.fn(), commit = vi.fn();
  let input: HTMLInputElement;
  render(<InputNumber defaultValue={3} max={10} onValueChange={update} onCommit={commit}
    onInput={() => input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }))} />);
  input = screen.getByRole<HTMLInputElement>("spinbutton");
  fireEvent.change(input, { target: { value: "12" } });
  expect(update.mock.calls).toEqual([[10]]);
  expect(commit.mock.calls.map(([value]) => value)).toEqual([10]);
  expect(input.value).toBe("10");
});

it.each(["enter", "blur", "popup"])("commits the latest typed number immediately through %s", async action => {
  const change = vi.fn(), commit = vi.fn();
  const guard = vi.fn(() => true);
  render(<InputNumber defaultValue={3} max={10} editMode={action === "popup" ? "popup" : "direct"}
    defaultOpen={action === "popup"} beforeCommit={guard} onValueChange={change} onCommit={commit} />);
  const input = screen.getByRole<HTMLInputElement>("spinbutton");
  await act(async () => {
    fireEvent.change(input, { target: { value: "12" } });
    if (action === "blur") {
      fireEvent.blur(input);
    } else {
      fireEvent.keyDown(input, { key: "Enter", ctrlKey: action === "popup" });
      if (action === "enter") fireEvent.blur(input);
    }
  });
  expect(guard).toHaveBeenCalledWith({ value: 10, previousValue: 3 }, expect.any(Function), expect.any(Object));
  expect(change.mock.calls).toEqual([[10]]);
  expect(commit.mock.calls.map(([value]) => value)).toEqual([10]);
});


it.each([false, true])("steps through the latest candidate within a batch (controlled=%s)", controlled => {
  const changed = vi.fn(), stepped = vi.fn();
  render(<InputNumber defaultValue={3} value={controlled ? 3 : undefined} max={5}
    onValueChange={changed} onStep={stepped} />);
  const field = screen.getByRole<HTMLInputElement>("spinbutton");
  act(() => {
    fireEvent.keyDown(field, { key: "ArrowUp" });
    fireEvent.keyDown(field, { key: "ArrowUp" });
    fireEvent.keyDown(field, { key: "ArrowUp" });
    fireEvent.keyDown(field, { key: "ArrowDown" });
  });
  expect(changed.mock.calls.map(([value]) => value)).toEqual([4, 5, 4]);
  expect(stepped.mock.calls.map(([value, direction]) => [value, direction]))
    .toEqual([[4, "plus"], [5, "plus"], [4, "minus"]]);
  expect(field.value).toBe(controlled ? "3" : "4");
});

it("publishes an immediate reversal to the original uncontrolled value", () => {
  const changed = vi.fn();
  render(<InputNumber defaultValue={3} onValueChange={changed} />);
  const field = screen.getByRole<HTMLInputElement>("spinbutton");
  act(() => {
    fireEvent.keyDown(field, { key: "ArrowUp" });
    fireEvent.keyDown(field, { key: "ArrowDown" });
  });
  expect(changed.mock.calls.map(([value]) => value)).toEqual([4, 3]);
  expect(field.value).toBe("3");
});

it("preserves an uncontrolled value when switching into read-only presentation", () => {
  const renderRead = vi.fn((value:number|null|undefined, text:string) => <em>{value == null ? "Empty" : text}</em>);
  const view = render(<InputNumber defaultValue={2} />);
  const input = screen.getByRole("spinbutton");
  fireEvent.change(input,{target:{value:"3"}});
  fireEvent.blur(input);
  view.rerender(<InputNumber defaultValue={2} readPretty renderRead={renderRead}/>);
  expect(screen.getByText("3").tagName).toBe("EM");
  expect(renderRead).toHaveBeenLastCalledWith(3,"3");
  view.rerender(<InputNumber value={null} readPretty renderRead={renderRead}/>);
  expect(renderRead).toHaveBeenLastCalledWith(null,"");
});
it("cancels typed drafts, validates a clamped candidate, retries and commits it once", async () => {
  let resolve: ((allowed?:boolean)=>void) | undefined;
  const guard = vi.fn((_payload:unknown, done:(allowed?:boolean)=>void) => {resolve=done;});
  const update = vi.fn(), changed = vi.fn(), committed = vi.fn();
  render(<InputNumber editMode="popup" defaultOpen defaultValue={2} max={10} mode="input"
    beforeCommit={guard} onValueChange={update} onChange={changed} onCommit={committed}/>);
  let field = await screen.findByRole("spinbutton") as HTMLInputElement;
  fireEvent.change(field,{target:{value:"8"}});
  fireEvent.keyDown(field,{key:"Escape"});
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button",{expanded:false}));
  field = await screen.findByRole("spinbutton") as HTMLInputElement;
  expect(field.value).toBe("2");
  fireEvent.change(field,{target:{value:"15."}});
  fireEvent.keyDown(field,{key:"Enter"});
  expect(guard.mock.calls[0]?.[0]).toEqual({value:10, previousValue:2});
  await act(async () => resolve?.(false));
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(within(screen.getByRole("dialog")).getAllByRole("button").at(-1)!);
  await act(async () => resolve?.());
  expect(update).toHaveBeenCalledExactlyOnceWith(10);
  expect(update).toHaveBeenCalledBefore(changed);
  expect(changed.mock.calls.map(c=>c[0])).toEqual([10]);
  expect(committed.mock.calls.map(c=>c[0])).toEqual([10]);
  expect(screen.queryByRole("dialog")).toBeNull();
});
it("commits an undefined clear once while leaving the saved value untouched during editing", async () => {
  const changed = vi.fn();
  render(<InputNumber editMode="popup" defaultValue={4} defaultOpen mode="input" clearable
    renderClearIcon={({buttonProps}) => <button {...buttonProps}>Erase draft</button>} onChange={changed}/>);
  fireEvent.click(await screen.findByText("Erase draft"));
  expect((screen.getByRole("spinbutton") as HTMLInputElement).value).toBe("");
  expect(changed).not.toHaveBeenCalled();
  fireEvent.keyDown(screen.getByRole("spinbutton"),{key:"Enter"});
  expect(changed.mock.calls.map(c=>c[0])).toEqual([undefined]);
});

it("passes form and validation attributes to the direct and popup editors", () => {
  const field = (popup: boolean) => <>
    <form id="order" aria-label="Order" />
    <InputNumber defaultValue={3} aria-label="Quantity" name="count" form="order" required
      inputMode="numeric" autoComplete="on" aria-invalid={false}
      editMode={popup ? "popup" : "direct"} defaultOpen={popup}/>
  </>;
  const view = render(field(false));
  function checkEditor() {
    const editor = view.getByRole("spinbutton", {name:"Quantity"}) as HTMLInputElement;
    expect(editor.form).toBe(view.getByRole("form", {name:"Order"}));
    expect(new FormData(editor.form!).get("count")).toBe("3");
    expect(editor.required).toBe(true);
    expect([editor.inputMode, editor.autocomplete, editor.getAttribute("aria-invalid")]).toEqual(["numeric", "off", "false"]);
  }
  checkEditor();
  view.rerender(field(true));
  checkEditor();
});

it("leaves shortcuts in a nested dialog to that dialog", () => {
  const changed = vi.fn();
  render(<InputNumber editMode="popup" defaultOpen defaultValue={2} onChange={changed}
    suffix={<div role="dialog" aria-label="Lookup"><input aria-label="Lookup text" /></div>} />);
  const field = screen.getByRole("spinbutton");
  fireEvent.change(field, {target: {value: "7"}});
  const lookup = screen.getByRole("textbox", {name: "Lookup text"});
  for (const keys of [{key: "Enter", ctrlKey: true}, {key: "Enter", metaKey: true}, {key: "Escape"}]) {
    expect(fireEvent.keyDown(lookup, keys)).toBe(true);
  }
  expect(changed).not.toHaveBeenCalled();
  expect(screen.getAllByRole("dialog")).toHaveLength(2);
  fireEvent.keyDown(field, {key: "Enter", ctrlKey: true});
  expect(changed.mock.calls.map(call => call[0])).toEqual([7]);
});

it("proposes numeric input and steps through the public field while the owner controls the value", () => {
  const update = vi.fn(), step = vi.fn();
  render(<InputNumber editMode="direct" value={2} max={10} modelEvent="input"
    onValueChange={update} onStep={step} plus="Increase quantity"/>);
  const field = screen.getByRole<HTMLInputElement>("spinbutton");
  fireEvent.change(field, {target: {value: "-"}});
  expect(update).not.toHaveBeenCalled();
  fireEvent.change(field, {target: {value: "15"}});
  expect(update.mock.calls).toEqual([[15]]);
  fireEvent.blur(field);
  expect(update.mock.calls).toEqual([[15], [10]]);
  expect(field.value).toBe("2");
  fireEvent.click(screen.getByText("Increase quantity"));
  expect(update.mock.calls).toEqual([[15], [10], [3]]);
  expect(step).toHaveBeenCalledOnce();
  expect(field.value).toBe("2");
});

it("reports direct approval errors and restores the saved number before retrying", async () => {
  const cause = new Error("Quantity unavailable");
  const guard = vi.fn().mockRejectedValueOnce(cause).mockResolvedValueOnce(true);
  const notify = vi.fn(), update = vi.fn();
  render(<InputNumber defaultValue={2} beforeCommit={guard} onCommitError={notify} onValueChange={update} />);
  const input = screen.getByRole<HTMLInputElement>("spinbutton");
  fireEvent.change(input, {target: {value: "7"}});
  await act(async () => { fireEvent.keyDown(input, {key: "Enter"}); });
  expect(notify).toHaveBeenCalledExactlyOnceWith(cause);
  expect(update).not.toHaveBeenCalled();
  expect(input.value).toBe("2");
  fireEvent.change(input, {target: {value: "8"}});
  await act(async () => { fireEvent.keyDown(input, {key: "Enter"}); });
  expect(update).toHaveBeenCalledExactlyOnceWith(8);
});

it("shows a deferred approval error in the panel and retries the same draft", async () => {
  const cause = new Error("Quantity unavailable");
  const guard = vi.fn().mockRejectedValueOnce(cause).mockResolvedValueOnce(true);
  const notify = vi.fn(), update = vi.fn();
  render(<InputNumber editMode="popup" defaultOpen defaultValue={2}
    beforeCommit={guard} onCommitError={notify} onValueChange={update} />);
  const input = await screen.findByRole<HTMLInputElement>("spinbutton");
  fireEvent.change(input, {target: {value: "7"}});
  await act(async () => { fireEvent.keyDown(input, {key: "Enter"}); });
  expect(within(screen.getByRole("dialog")).getByRole("alert").textContent).toBe(cause.message);
  expect(input.value).toBe("7");
  expect(update).not.toHaveBeenCalled();
  expect(notify).not.toHaveBeenCalled();
  await act(async () => { fireEvent.keyDown(input, {key: "Enter"}); });
  expect(guard.mock.calls.map(([payload]) => payload)).toEqual([
    {value: 7, previousValue: 2}, {value: 7, previousValue: 2},
  ]);
  expect(update).toHaveBeenCalledExactlyOnceWith(7);
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("clears the deferred draft from the panel footer before confirming", () => {
  const update = vi.fn();
  const empty = vi.fn(() => null);
  render(<InputNumber editMode="popup" defaultOpen clearable emptyValue={empty} value={4}
    renderClearIcon={({buttonProps}) => <button {...buttonProps} aria-label="Erase input">Erase input</button>} onValueChange={update} />);
  const panel = screen.getByRole("dialog");
  const input = within(panel).getByRole<HTMLInputElement>("spinbutton");
  fireEvent.change(input, {target: {value: "12."}});
  fireEvent.click(within(panel).getByRole("button", {name: /^(clear|清空|清除)$/i}));
  expect(empty).toHaveBeenCalledOnce();
  expect(input.value).toBe("");
  expect(update).not.toHaveBeenCalled();
  fireEvent.keyDown(input, {key: "Enter"});
  expect(update).toHaveBeenCalledExactlyOnceWith(null);
});

it("discards uncommitted text when footer clear resolves to the existing default", () => {
  const update = vi.fn();
  render(<InputNumber editMode="popup" defaultOpen clearable defaultValue={4}
    renderClearIcon={({buttonProps}) => <button {...buttonProps} aria-label="Erase input">Erase input</button>} onValueChange={update} />);
  const panel = screen.getByRole("dialog");
  const input = within(panel).getByRole<HTMLInputElement>("spinbutton");
  fireEvent.change(input, {target: {value: "27"}});
  fireEvent.click(within(panel).getByRole("button", {name: /^(clear|清空|清除)$/i}));
  expect(input.value).toBe("4");
  fireEvent.keyDown(input, {key: "Enter"});
  expect(update).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("does not consume Enter during numeric composition in a deferred editor", () => {
  const update = vi.fn();
  render(<InputNumber editMode="popup" defaultOpen defaultValue={4} mode="input" onValueChange={update} />);
  const input = screen.getByRole<HTMLInputElement>("spinbutton");
  fireEvent.compositionStart(input);
  fireEvent.change(input, {target: {value: "12"}});
  expect(fireEvent.keyDown(input, {key: "Enter"})).toBe(true);
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(update).not.toHaveBeenCalled();
  fireEvent.compositionEnd(input, {data: "12"});
  fireEvent.keyDown(input, {key: "Enter"});
  expect(update).toHaveBeenCalledExactlyOnceWith(12);
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("applies size and loading feedback to the deferred reference and the reading view", () => {
  const view = render(<InputNumber editMode="popup" size="xl" defaultValue={4} aria-label="Quantity" loading />);
  const trigger = screen.getByRole("button", {name: "Quantity"});
  expect(trigger.classList.contains("mp-field-presentation__reference--size-xl")).toBe(true);
  expect(trigger.closest('[aria-busy="true"]')?.querySelector(".mp-pending-feedback")).toBeTruthy();
  fireEvent.click(trigger);
  expect(screen.getByRole("spinbutton").getAttribute("disabled")).toBeNull();
  view.rerender(<InputNumber readPretty defaultValue={4} aria-label="Quantity" loading />);
  expect(view.container.querySelector('[aria-busy="true"] .mp-pending-feedback')).toBeTruthy();
  expect(screen.queryByRole("spinbutton")).toBeNull();
});


it("allows a fresh direct commit when restored after hiding during a guard", async () => {
  const attempts: { signal: AbortSignal; finish: () => void }[] = [];
  const beforeCommit: NonNullable<React.ComponentProps<typeof InputNumber>["beforeCommit"]> =
    (_, finish, { signal }) => { attempts.push({ signal, finish }); };
  const commit = vi.fn();
  const draw = (mode: "visible" | "hidden") => (
    <Activity mode={mode}>
      <InputNumber defaultValue={2} beforeCommit={beforeCommit} onCommit={commit} />
    </Activity>
  );
  const view = render(draw("visible"));
  const input = screen.getByRole<HTMLInputElement>("spinbutton");
  fireEvent.change(input, { target: { value: "5" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(attempts).toHaveLength(1);
  expect(input.readOnly).toBe(true);

  view.rerender(draw("hidden"));
  expect(attempts[0].signal.aborted).toBe(true);
  await act(async () => attempts[0].finish());
  expect(commit).not.toHaveBeenCalled();
  view.rerender(draw("visible"));
  expect(screen.getByRole("spinbutton")).toBe(input);
  expect(input.readOnly).toBe(false);
  expect(input.value).toBe("2");

  fireEvent.change(input, { target: { value: "8" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(attempts).toHaveLength(2);
  await act(async () => attempts[1].finish());
  expect(commit).toHaveBeenCalledExactlyOnceWith(8, expect.any(Event));
});

it("confirms the latest numeric steps even before the popup renders them", async () => {
  const values = vi.fn(), commits = vi.fn();
  const guard = vi.fn(() => true);
  render(<InputNumber editMode="popup" defaultOpen defaultValue={3} max={5}
    beforeCommit={guard} onValueChange={values} onCommit={commits} />);
  const input = screen.getByRole("spinbutton");

  await act(async () => {
    fireEvent.keyDown(input, { key: "ArrowUp" });
    fireEvent.keyDown(input, { key: "ArrowUp" });
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(values).not.toHaveBeenCalled();
    fireEvent.keyDown(input, { key: "Enter" });
  });
  expect(guard).toHaveBeenCalledExactlyOnceWith(
    { value: 5, previousValue: 3 }, expect.any(Function), expect.any(Object),
  );
  expect(values).toHaveBeenCalledExactlyOnceWith(5);
  expect(commits).toHaveBeenCalledExactlyOnceWith(5, expect.any(Event));
});

it("keeps an immediate reversal to the original value in the popup draft", () => {
  const values = vi.fn();
  render(<InputNumber editMode="popup" defaultOpen defaultValue={3} onValueChange={values} />);
  const input = screen.getByRole<HTMLInputElement>("spinbutton");

  act(() => {
    fireEvent.keyDown(input, { key: "ArrowUp" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
  });
  expect(input.value).toBe("3");
  expect(values).not.toHaveBeenCalled();
});

it("keeps a typed reversal when stepping and blurring within one popup batch", async () => {
  const values = vi.fn();
  render(<InputNumber editMode="popup" defaultOpen defaultValue={3} onValueChange={values} />);
  const input = screen.getByRole<HTMLInputElement>("spinbutton");

  act(() => {
    fireEvent.keyDown(input, { key: "ArrowUp" });
    fireEvent.change(input, { target: { value: "33" } });
    fireEvent.change(input, { target: { value: "3" } });
    fireEvent.blur(input);
  });
  expect(input.value).toBe("3");
  expect(values).not.toHaveBeenCalled();
  await act(async () => {
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Enter" });
  });
  expect(values).toHaveBeenCalledExactlyOnceWith(2);
});

it.each([false, true])("ignores queued edits and stepping after cancellation (controlled: %s)", async controlled => {
  const parsed = vi.fn((text: string) => text);
  const keyed = vi.fn();
  const pasted = vi.fn();
  const changed = vi.fn();
  const openChanged = vi.fn();
  render(<InputNumber aria-label="Quantity" editMode="popup" defaultOpen open={controlled ? true : undefined}
    defaultValue={5} plus="Add" parser={parsed} onKeyDown={keyed} onPaste={pasted}
    onOpenChange={openChanged} onValueChange={changed} />);
  const dialog = within(screen.getByRole("dialog"));
  const input = dialog.getByRole<HTMLInputElement>("spinbutton");
  const step = dialog.getByText("Add").closest("button")!;
  await act(async () => {
    fireEvent.keyDown(input, { key: "Escape" });
    keyed.mockClear();
    fireEvent.paste(input, { clipboardData: { getData: () => "9" } });
    fireEvent.input(input, { target: { value: "9" } });
    fireEvent.click(step, { detail: 0 });
    fireEvent.keyDown(input, { key: "Enter" });
  });
  expect(openChanged).toHaveBeenCalledExactlyOnceWith(false);
  expect(parsed).not.toHaveBeenCalled();
  expect(keyed).not.toHaveBeenCalled();
  expect(pasted).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();

  if (!controlled) fireEvent.click(screen.getByRole("button", { name: "Quantity" }));
  const resumed = within(screen.getByRole("dialog"));
  const next = resumed.getByRole<HTMLInputElement>("spinbutton");
  expect(next.value).toBe("5");
  fireEvent.input(next, { target: { value: "7" } });
  expect(parsed).toHaveBeenCalledExactlyOnceWith("7");
  fireEvent.keyDown(next, { key: "Enter" });
  expect(changed).toHaveBeenCalledExactlyOnceWith(7);
});

it("retires a held step when the owner ignores the cancellation request", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  try {
    const changed = vi.fn();
    render(<InputNumber aria-label="Quantity" editMode="popup" open defaultValue={5} plus="Add"
      onValueChange={changed} />);
    const first = screen.getByRole<HTMLInputElement>("spinbutton");
    const button = screen.getByText("Add").closest("button")!;
    const pointer = new MouseEvent("pointerdown", { button: 0, bubbles: true, cancelable: true });
    Object.defineProperty(pointer, "isPrimary", { value: true });
    fireEvent(button, pointer);
    expect(first.value).toBe("6");
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "取消" })); });
    await act(async () => { await vi.advanceTimersByTimeAsync(1400); });
    const next = screen.getByRole<HTMLInputElement>("spinbutton");
    expect(next.value).toBe("6");
    expect(changed).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText("Add").closest("button")!, { detail: 0 });
    expect(next.value).toBe("7");
    fireEvent.keyDown(next, { key: "Enter" });
    expect(changed).toHaveBeenCalledExactlyOnceWith(7);
  } finally {
    vi.useRealTimers();
  }
});
