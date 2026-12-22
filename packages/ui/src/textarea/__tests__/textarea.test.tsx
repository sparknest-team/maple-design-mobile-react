import { createPortal, flushSync } from "react-dom";
import { createRef, useState } from "react";
import { Form } from "../../form";
import { Input } from "../../input";
import { Loading } from "../../loading";
import { Switch } from "../../switch";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { Textarea, type TextareaHandle } from "../index";

afterEach(cleanup);

it.each(["replace", "lock", "unmount"] as const)("discards a normalized direct edit that changes the textarea (%s)", action => {
  const update = vi.fn(), change = vi.fn();
  const wordSlice = vi.fn((text: string, limit: number) => {
    flushSync(() => view.rerender(draw(true)));
    return text.slice(0, limit);
  });
  const draw = (changed: boolean) => changed && action === "unmount" ? null : <Textarea
    aria-label="Delivery notes" maxLength={4} wordSlice={wordSlice}
    value={changed && action === "replace" ? "new" : "base"}
    readOnly={changed && action === "lock"} onValueChange={update} onChange={change} />;
  const view = render(draw(false));
  fireEvent.input(screen.getByRole("textbox", {name: "Delivery notes"}), {target: {value: "excess"}});
  expect(wordSlice).toHaveBeenCalledExactlyOnceWith("excess", 4);
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(screen.queryByRole<HTMLTextAreaElement>("textbox", {name: "Delivery notes"})?.value)
    .toBe({replace: "new", lock: "base", unmount: undefined}[action]);
});

it.each(["replace", "lock", "unmount"] as const)("discards a clear whose empty-value factory changes the textarea (%s)", action => {
  const update = vi.fn(), change = vi.fn(), commit = vi.fn();
  const emptyValue = vi.fn(() => {
    flushSync(() => view.rerender(draw(true)));
    return null;
  });
  const draw = (changed: boolean) => changed && action === "unmount" ? null : <Textarea
    aria-label="Delivery notes" clearable emptyValue={emptyValue}
    value={changed && action === "replace" ? "new" : "base"}
    readOnly={changed && action === "lock"} onValueChange={update} onChange={change} onCommit={commit} />;
  const view = render(draw(false));
  fireEvent.click(screen.getByRole("button", {name: "清空"}));
  expect(emptyValue).toHaveBeenCalledOnce();
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();
  expect(screen.queryByRole<HTMLTextAreaElement>("textbox", {name: "Delivery notes"})?.value)
    .toBe({replace: "new", lock: "base", unmount: undefined}[action]);
});

it.each([Input, Textarea])("preserves a newer text edit made after a native reset in the same turn", async Field => {
  const change = vi.fn();
  const view = render(<form><Field defaultValue="Initial" onChange={change} /></form>);
  const field = view.getByRole("textbox") as HTMLInputElement | HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: "Before reset" } });
  change.mockClear();
  await act(async () => {
    field.form!.reset();
    fireEvent.change(field, { target: { value: "After reset" } });
  });
  expect(field.value).toBe("After reset");
  expect(change.mock.calls.map(([value]) => value)).toEqual(["After reset"]);
  await act(async () => field.form!.reset());
  expect(field.value).toBe("Initial");
  expect(change).toHaveBeenCalledOnce();
});

it("inserts a newline, commits on blur, then clears to the configured empty value", async () => {
  const user = userEvent.setup();
  const commit = vi.fn();
  render(<Textarea aria-label="Notes" hint={false} maxLength={5} showWordLimit clearable emptyValue={null} onCommit={commit} />);
  const field = screen.getByRole("textbox", { name: "Notes" }) as HTMLTextAreaElement;
  await user.type(field, "ab{Enter}cdx");
  expect(field.value).toBe("ab\ncd");
  expect(screen.getByText("5/5")).toBeTruthy();
  expect(commit).not.toHaveBeenCalled();
  await user.tab();
  expect(commit.mock.calls[0]?.[0]).toBe("ab\ncd");
  await user.click(screen.getByRole("button"));
  expect(commit.mock.calls.at(-1)?.[0]).toBeNull();
  expect(document.activeElement).toBe(field);
});

it("publishes composed text once and protects a read-only value", () => {
  const change = vi.fn();
  const { rerender } = render(<Textarea onChange={change} />);
  const field = screen.getByRole("textbox");
  fireEvent.compositionStart(field);
  fireEvent.change(field, { target: { value: "拼" } });
  expect(change).not.toHaveBeenCalled();
  fireEvent.compositionEnd(field);
  expect(change.mock.calls.map(call => call[0])).toEqual(["拼"]);
  rerender(<Textarea readOnly value="固定" onChange={change} />);
  fireEvent.change(field, { target: { value: "修改" } });
  expect(change).toHaveBeenCalledTimes(1);
});

it("keeps multiline popup drafts private until confirmation", async () => {
  const change = vi.fn();
  const user = userEvent.setup();
  render(<Textarea editMode="popup" defaultValue="A" onChange={change} />);
  await user.click(screen.getByRole("button", { name: "A" }));
  const field = screen.getByRole("textbox");
  await user.type(field, "{End}{Enter}B");
  expect(change).not.toHaveBeenCalled();
  await user.click(screen.getByRole("dialog").querySelectorAll("button")[1]!);
  expect(change.mock.calls[0]?.[0]).toBe("A\nB");
});

it.each([Input, Textarea])("preserves the empty model across cancel, confirm and reopening the popup", async Field => {
  const user = userEvent.setup();
  const change = vi.fn();
  const emptyValue = vi.fn(() => "unset");
  render(<Field ariaLabel="Delivery note" editMode="popup" defaultValue="Ring twice" clearable
    emptyValues={["unset"]} emptyValue={emptyValue} onChange={change} />);
  const open = () => user.click(screen.getByRole("button", { name: "Delivery note" }));
  const clear = () => user.click(screen.getByTitle("清空"));
  await open();
  await clear();
  expect(change).not.toHaveBeenCalled();
  await user.keyboard("{Escape}");
  await open();
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("Ring twice");
  await clear();
  await user.click(screen.getByRole("button", { name: "确认" }));
  expect(change.mock.calls.map(call => call[0])).toEqual(["unset"]);
  await open();
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("");
  await clear();
  expect(emptyValue).toHaveBeenCalledTimes(Field === Input ? 2 : 3);
  await user.type(screen.getByRole("textbox"), "Leave outside");
  await user.click(screen.getByRole("button", { name: "确认" }));
  expect(change.mock.calls.map(call => call[0])).toEqual(["unset", "Leave outside"]);
});

it("restores the textarea default in the popup footer and leaves direct clear independent", async () => {
  const user = userEvent.setup();
  const update = vi.fn();
  const cleared = vi.fn();
  const props = {defaultValue:"Template", value:"Saved note", clearable:true, onValueChange:update, onClear:cleared};
  const view = render(<Textarea {...props} editMode="popup" defaultOpen/>);
  const field = screen.getByRole<HTMLTextAreaElement>("textbox");
  await user.click(screen.getByTitle("清空"));
  expect(field.value).toBe("Template");
  expect(update).not.toHaveBeenCalled();
  expect(cleared).not.toHaveBeenCalled();
  await user.keyboard("{Escape}");
  expect(update).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", {name:"Saved note"}));
  await user.click(screen.getByTitle("清空"));
  await user.click(screen.getByRole("button", {name:"确认"}));
  expect(update.mock.calls).toEqual([["Template"]]);
  view.rerender(<Textarea {...props} editMode="direct"/>);
  await user.click(screen.getByRole("button"));
  expect(update.mock.calls).toEqual([["Template"], [""]]);
  expect(cleared).toHaveBeenCalledOnce();
});

it.each([Input, Textarea])("validates the controlled field after a custom clear and after blur", async Control => {
  const cleared = vi.fn();
  function Example() {
    const [notes, setNotes] = useState<string | null>("First draft");
    return <Form model={{ notes }}>
      <Form.Item label="Notes" field="notes" validateTrigger={["clear", "blur"]}
        rules={(value: unknown) => Boolean(value) || "Add delivery notes"}>
        <Control value={notes} onChange={setNotes} clearable onClear={cleared}
          renderClearIcon={({buttonProps}) => <button {...buttonProps}>Erase</button>} />
      </Form.Item>
    </Form>;
  }
  const user = userEvent.setup();
  render(<Example/>);
  const field = screen.getByRole("textbox", { name: "Notes" });
  await user.click(screen.getByText("Erase"));
  expect(cleared).toHaveBeenCalledTimes(1);
  expect(document.activeElement).toBe(field);
  const error = await screen.findByText("Add delivery notes");
  expect(field.getAttribute("aria-invalid")).toBe("true");
  expect(field.getAttribute("aria-describedby")?.split(" ").some(id =>
    document.getElementById(id)?.contains(error))).toBe(true);
  await user.type(field, "Leave by the door");
  await user.tab();
  await waitFor(() => expect(screen.queryByText("Add delivery notes")).toBeNull());
  expect(field.getAttribute("aria-invalid")).not.toBe("true");
});

it("restores a backward multiline selection after the owner filters an edit", async () => {
  function Notes() {
    const [value, setValue] = useState("AB\nCD");
    return <Textarea value={value} onChange={next => setValue((next ?? "").replace(/!/g, ""))} />;
  }
  render(<Notes />);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.input(field, { target: { value: "AB!\nCD", selectionStart: 1, selectionEnd: 5, selectionDirection: "backward" } });
  await act(async () => {});
  expect(field.value).toBe("AB\nCD");
  expect([field.selectionStart, field.selectionEnd, field.selectionDirection]).toEqual([1, 4, "backward"]);
  fireEvent.input(field, { target: { value: "AB\nC!2D", selectionStart: 6, selectionEnd: 6 } });
  await act(async () => {});
  expect(field.value).toBe("AB\nC2D");
  expect([field.selectionStart, field.selectionEnd]).toEqual([5, 5]);
});

it("leaves the new composition selection alone after a rejected edit", async () => {
  render(<Textarea value={"AB\nCD"} />);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.input(field, { target: { value: "AB!\nCD", selectionStart: 2, selectionEnd: 2 } });
  fireEvent.compositionStart(field);
  fireEvent.input(field, { target: { value: "AB\n中文CD" }, isComposing: true });
  field.setSelectionRange(3, 5, "forward");
  await act(async () => {});
  expect([field.value, field.selectionStart, field.selectionEnd]).toEqual(["AB\n中文CD", 3, 5]);
});

it("keeps an IME Escape inside the editor and discards the draft on a subsequent Escape", async () => {
  const outer = vi.fn(), changed = vi.fn();
  render(<div onKeyDown={outer}><Textarea editMode="popup" defaultOpen defaultValue="A" onChange={changed} /></div>);
  const field = screen.getByRole("textbox");
  fireEvent.change(field, { target: { value: "uncommitted" } });
  fireEvent.keyDown(field, { key: "Escape", keyCode: 229 });
  expect(screen.getByRole("dialog")).toBeTruthy();
  fireEvent.keyDown(field, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(outer).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();
});

it("protects native editing and autofill while forwarding textarea metadata from JavaScript callers", () => {
  const paste = vi.fn(), composition = vi.fn(), topInput = vi.fn(), change = vi.fn();
  render(<Textarea rows={3} defaultValue="AB" maxLength={4} name="notes" cols={24} wrap="hard"
    autoComplete="street-address" onPaste={paste} onCompositionUpdate={composition} onInput={topInput} onChange={change} />);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  expect([field.value, field.rows, field.disabled, field.readOnly]).toEqual(["AB", 3, false, false]);
  expect([field.name, field.cols, field.wrap, field.autocomplete]).toEqual(["notes", 24, "hard", "off"]);
  expect(field.hasAttribute("enterkeyhint")).toBe(false);
  expect(field).not.toBe(document.activeElement);
  fireEvent.paste(field);
  fireEvent.compositionUpdate(field);
  fireEvent.input(field, { target: { value: "ABCDE" } });
  expect(paste).toHaveBeenCalledTimes(1);
  expect(composition).toHaveBeenCalledTimes(1);
  expect(topInput).toHaveBeenCalledTimes(1);
  expect(change.mock.calls[0][0]).toBe("ABCD");
});

it.each([Input, Textarea])("falls back to unrestricted editing for malformed length settings", Control => {
  const { rerender } = render(<Control showWordLimit />);
  const field = screen.getByRole("textbox");
  for (const [index, invalid] of [null, -1, Infinity, NaN, "2", [], { length: -2 }, { length: 2, errorOnly: "false" }].entries()) {
    rerender(<Control maxLength={invalid as number} showWordLimit />);
    const text = "unrestricted" + index;
    fireEvent.change(field, { target: { value: text } });
    expect((field as HTMLInputElement | HTMLTextAreaElement).value).toBe(text);
    expect(field.hasAttribute("aria-invalid")).toBe(false);
    expect(screen.queryByText(/\/\d+$/)).toBeNull();
  }
  rerender(<Control maxLength={{ length: 2, errorOnly: true }} showWordLimit />);
  expect(field.getAttribute("aria-invalid")).toBe("true");
  fireEvent.change(field, { target: { value: "ok" } });
  expect(field.hasAttribute("aria-invalid")).toBe(false);
  expect(screen.getByText("2/2")).toBeTruthy();
});

it("applies independent field and group defaults, with explicit overrides and reset", () => {
  Input.Group.setPropsDefaults({ disabled: true });
  Input.setPropsDefaults({ maxLength: 2 });
  Input.Password.setPropsDefaults({ defaultVisibility: true });
  Textarea.setPropsDefaults({ rows: 5 });
  try {
    const { getByLabelText } = render(<Input.Group>
      <Input aria-label="Code" disabled={false} />
      <Input.Password aria-label="Password" />
      <Textarea aria-label="Default rows" />
      <Textarea aria-label="Explicit rows" rows={3} />
    </Input.Group>);
    const field = getByLabelText("Code") as HTMLInputElement;
    fireEvent.input(field, { target: { value: "123" } });
    expect(field.value).toBe("12");
    expect(field.disabled).toBe(false);
    const password = getByLabelText("Password") as HTMLInputElement;
    expect([password.type, password.disabled]).toEqual(["text", true]);
    expect((getByLabelText("Default rows") as HTMLTextAreaElement).rows).toBe(5);
    expect((getByLabelText("Explicit rows") as HTMLTextAreaElement).rows).toBe(3);
  } finally {
    Input.Group.setPropsDefaults({ disabled: undefined });
    Input.setPropsDefaults({ maxLength: undefined });
    Input.Password.setPropsDefaults({ defaultVisibility: undefined });
    Textarea.setPropsDefaults({ rows: undefined });
  }
  const view = render(<Input.Group><Input aria-label="Reset" /></Input.Group>);
  const field = view.getByLabelText("Reset") as HTMLInputElement;
  fireEvent.input(field, { target: { value: "123" } });
  expect([field.disabled, field.value]).toEqual([false, "123"]);
});

it.each([Input, Textarea])("resets an empty sentinel silently and preserves its raw value for read mode", async (Field) => {
  const commit = vi.fn();
  const field = (readPretty: boolean) => (
    <form aria-label="form">
      <Field defaultValue="unset" emptyValues={["unset"]} readPretty={readPretty}
        renderRead={value => <span>raw={value}</span>} onCommit={commit} />
    </form>
  );
  const view = render(field(false));
  const input = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
  await act(async () => input.form!.reset());
  expect(input.value).toBe("");
  fireEvent.blur(input);
  expect(commit).not.toHaveBeenCalled();
  view.rerender(field(true));
  expect(screen.getByText("raw=unset")).toBeDefined();
});

it("resets text controls through the current external form after its owner is replaced", async () => {
  const change = vi.fn();
  const fields = <>
    <Input form="parcel-form" aria-label="Recipient" defaultValue="First" onChange={change} />
    <Textarea form="parcel-form" aria-label="Notes" defaultValue="Initial" onChange={change} />
  </>;
  const view = render(<>{fields}{null}</>);
  view.rerender(<>{fields}<form id="parcel-form" key="original" /></>);
  const original = document.getElementById("parcel-form") as HTMLFormElement;
  const inputs = screen.getAllByRole("textbox") as (HTMLInputElement | HTMLTextAreaElement)[];
  inputs.forEach(input => fireEvent.change(input, { target: { value: "Draft" } }));
  view.rerender(<>{fields}<form id="parcel-form" key="replacement" /></>);
  const replacement = document.getElementById("parcel-form") as HTMLFormElement;
  expect(replacement).not.toBe(original);
  expect(inputs.every(input => input.isConnected && input.form === replacement)).toBe(true);
  change.mockClear();
  await act(async () => original.reset());
  expect(inputs.map(input => input.value)).toEqual(["Draft", "Draft"]);
  await act(async () => replacement.reset());
  expect(inputs.map(input => input.value)).toEqual(["First", "Initial"]);
  expect(change).not.toHaveBeenCalled();
});

it("discards a queued reset when the field acquires another owner", async () => {
  render(<>
    <form id="first-parcel" />
    <form id="second-parcel" />
    <Input form="first-parcel" defaultValue="Initial" />
  </>);
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.change(input, { target: { value: "Draft" } });
  await act(async () => {
    input.form!.reset();
    input.setAttribute("form", "second-parcel");
  });
  expect(input.value).toBe("Draft");
  await act(async () => input.form!.reset());
  expect(input.value).toBe("Initial");
});

it("continues to reset fields inside a detached form", async () => {
  const view = render(<form><Textarea defaultValue="Initial" /></form>);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: "Draft" } });
  view.container.remove();
  await act(async () => field.form!.reset());
  expect(field.value).toBe("Initial");
});

it.each([Input, Textarea])("shows loading in read and popup modes and releases the pending editor after a refused save", async Field => {
  let finish: ((allowed:boolean) => void) | undefined;
  const beforeCommit = () => new Promise<boolean>(resolve => { finish = resolve; });
  const props = {defaultValue:"Sam", ariaLabel:"Name", beforeCommit};
  const view = render(<Field {...props} loading readPretty/>);
  expect(view.container.querySelector('.mp-field-presentation__read[aria-busy=true] .mp-pending-feedback')).toBeTruthy();
  view.rerender(<Field {...props} loading editMode="popup"/>);
  const trigger = screen.getByRole("button",{name:"Name"});
  expect(trigger.tagName).toBe("DIV");
  expect(trigger.getAttribute("aria-disabled")).toBeNull();
  expect(trigger.querySelector(".mp-pending-feedback")).toBeTruthy();
  fireEvent.click(trigger);
  const field = screen.getByRole("textbox") as HTMLInputElement;
  expect(field.disabled).toBe(false);
  view.rerender(<Field {...props} editMode="popup"/>);
  expect(trigger.querySelector(".mp-pending-feedback")).toBeNull();
  fireEvent.change(field,{target:{value:"Alex"}});
  fireEvent.click(screen.getByRole("button", {name:"确认"}));
  expect(trigger.getAttribute("aria-busy")).toBe("true");
  expect(field.getAttribute("aria-busy")).toBe("true");
  expect(field.disabled).toBe(true);
  await act(async () => finish?.(false));
  expect(field.disabled).toBe(false);
  expect(field.value).toBe("Alex");
  expect(trigger.querySelector(".mp-pending-feedback")).toBeNull();
  expect(field.getAttribute("aria-busy")).not.toBe("true");
});

it.each([Input, Textarea])("restores the explicit native validity state after a field error clears", Field => {
  const view = render(<Field aria-invalid={false} />);
  const control = view.getByRole("textbox");
  expect(control.getAttribute("aria-invalid")).toBe("false");
  view.rerender(<Field aria-invalid="spelling" status="danger" />);
  expect(control.getAttribute("aria-invalid")).toBe("true");
  view.rerender(<Field aria-invalid="spelling" />);
  expect(control.getAttribute("aria-invalid")).toBe("spelling");
});

it.each([Input, Textarea])("resets a composing field using the current empty-value policy", async Field => {
  const change = vi.fn(), commit = vi.fn();
  const draw = (emptyValues: string[], readPretty = false) => <form>
    <Field defaultValue="unset" emptyValues={emptyValues} readPretty={readPretty}
      renderRead={value => <span>raw={value}</span>} onChange={change} onCommit={commit} />
  </form>;
  const view = render(draw([]));
  const input = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
  expect(input.value).toBe("unset");
  view.rerender(draw(["unset"]));
  fireEvent.focus(input);
  fireEvent.compositionStart(input);
  fireEvent.input(input, {target: {value: "draft"}, isComposing: true});
  await act(async () => input.form!.reset());
  expect(input.value).toBe("");
  fireEvent.compositionEnd(input);
  fireEvent.blur(input);
  expect(change).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();
  view.rerender(draw(["unset"], true));
  expect(view.getByText("raw=unset")).toBeTruthy();
});

it("locks the editor body including custom suffix actions while validating a multiline draft", async () => {
  let finish!: (allow: boolean) => void;
  const update = vi.fn();
  const changed = vi.fn();
  render(<Textarea defaultOpen editMode="popup" defaultValue="Original" onValueChange={update} onChange={changed}
    beforeCommit={() => new Promise<boolean>(resolve => { finish = resolve; })}
    suffix={<button type="button">Insert note</button>} />);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  const suffix = screen.getByRole("button", {name: "Insert note"});
  const panel = screen.getByRole("dialog");
  const confirm = screen.getByRole("button", {name: "确认"});
  fireEvent.change(field, {target: {value: "First\nSecond"}});
  fireEvent.click(screen.getByRole("button", {name: "确认"}));
  expect(panel.getAttribute("aria-busy")).toBe("true");
  expect(field.disabled).toBe(true);
  expect(confirm.getAttribute("aria-busy")).toBe("true");
  expect(confirm.querySelector(".mp-button__loading")).toBeTruthy();
  const body = suffix.closest("[inert]");
  expect(body?.contains(field)).toBe(true);
  expect(body).not.toBe(panel);
  await act(async () => { finish(false); });
  expect(suffix.closest("[inert]")).toBeNull();
  expect(field.value).toBe("First\nSecond");
  expect(field.disabled).toBe(false);
  expect(confirm.getAttribute("aria-busy")).not.toBe("true");
  expect(confirm.querySelector(".mp-button__loading")).toBeNull();
  expect(update).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name: "确认"}));
  await act(async () => { finish(true); });
  expect(changed.mock.calls.map(call => call[0])).toEqual(["First\nSecond"]);
  expect(update).toHaveBeenCalledOnce();
  expect(update).toHaveBeenCalledBefore(changed);
});

it("keeps the deferred editor, reference and textarea named as the form or field label changes", () => {
  const draw = (label: string, props: React.ComponentProps<typeof Textarea> = {}) => (
    <Form><span id="notes-caption">Delivery notes</span>
      <Form.Item label={label}><Textarea editMode="popup" placeholder="Enter details" {...props}/></Form.Item>
    </Form>
  );
  const view = render(draw("Instructions"));
  const trigger = screen.getByRole("button", { name: "Instructions" });
  fireEvent.click(trigger);
  const panel = screen.getByRole("dialog", { name: "Instructions" });
  const field = screen.getByRole("textbox", { name: "Instructions" });
  function check(name: string) {
    expect(screen.getByRole("dialog", { name })).toBe(panel);
    expect(screen.getByRole("textbox", { name })).toBe(field);
    expect(screen.getByRole("button", { name })).toBe(trigger);
  }
  view.rerender(draw("Remarks"));
  check("Remarks");
  view.rerender(draw("Remarks", { "aria-label": "Special requests" }));
  check("Special requests");
  view.rerender(draw("Remarks", { ariaLabel: "Customer notes", "aria-label": "Special requests" }));
  check("Customer notes");
  view.rerender(draw("Remarks", { ariaLabel: "Customer notes", "aria-labelledby": "notes-caption" }));
  check("Delivery notes");
  view.rerender(draw("Remarks"));
  check("Remarks");
});

it.each([Input, Textarea])("renders configured Loading feedback after the read value and removes it when settled", Field => {
  try {
    Loading.setPropsDefaults({ type: "wave", size: "xl", tip: "Checking notes" });
    const props = { readPretty: true, defaultValue: "Saved notes", renderRead: () => <strong>Published notes</strong> };
    const view = render(<Field {...props} loading/>);
    const text = screen.getByText("Published notes");
    const status = screen.getByRole("status");
    expect(text.parentElement?.getAttribute("aria-busy")).toBe("true");
    expect(text.nextElementSibling?.contains(status)).toBe(true);
    expect(status.querySelector(".mp-loading__wave--sm")).toBeTruthy();
    expect(status.textContent).toBe("Checking notes");
    view.rerender(<Field {...props} aria-busy={false}/>);
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByText("Published notes")).toBe(text);
    expect(text.parentElement?.getAttribute("aria-busy")).toBe("false");
  } finally {
    Loading.setPropsDefaults({ type: undefined, size: undefined, tip: undefined });
  }
});

it.each([Input, Textarea])("keeps the popup reference name while rendering the configured small loading indicator", Field => {
  try {
    Loading.setPropsDefaults({ type: "wave", size: "xl", color: "tomato", tip: "Checking notes" });
    const props = { defaultValue: "Saved notes", editMode: "popup" as const };
    const view = render(<Field {...props} loading/>);
    const trigger = screen.getByRole("button", { name: "Saved notes" });
    expect(trigger.getAttribute("aria-busy")).toBe("true");
    const wave = trigger.querySelector(".mp-loading__wave--sm");
    expect(wave?.firstElementChild).toHaveProperty("style.backgroundColor", "tomato");
    expect(trigger.querySelector(".mp-loading__tip--sm")?.textContent).toBe("Checking notes");
    view.rerender(<Field {...props}/>);
    expect(screen.getByRole("button", { name: "Saved notes" })).toBe(trigger);
    expect(trigger.querySelector(".mp-pending-feedback")).toBeNull();
    expect(trigger.hasAttribute("aria-busy")).toBe(false);
  } finally {
    Loading.setPropsDefaults({ type: undefined, size: undefined, color: undefined, tip: undefined });
  }
});


it("delivers capture and bubble clicks on the field and preserves native focus ownership", async () => {
  const calls: Array<[string, HTMLElement, EventTarget]> = [];
  const field = (readPretty = false) => <Textarea value="Notes" readPretty={readPretty} clearable
    prefix={<span>Prefix</span>} suffix={<button>Action</button>}
    onClickCapture={event => calls.push(["capture", event.currentTarget, event.target])}
    onClick={event => calls.push(["bubble", event.currentTarget, event.target])} />;
  const user = userEvent.setup();
  const view = render(field());
  const root = view.container.firstElementChild;
  const prefix = screen.getByText("Prefix");
  await user.click(prefix);
  expect(document.activeElement).toBe(screen.getByRole("textbox"));
  expect(calls.splice(0)).toEqual([["capture", root, prefix], ["bubble", root, prefix]]);
  const action = screen.getByRole("button", { name: "Action" });
  await user.click(action);
  expect(document.activeElement).toBe(action);
  expect(calls.splice(0)).toEqual([["capture", root, action], ["bubble", root, action]]);
  const clear = screen.getByRole("button", { name: "清空" });
  await user.click(clear);
  expect(calls.splice(0)).toEqual([["capture", root, clear]]);
  view.rerender(field(true));
  const read = screen.getByText("Notes");
  await user.click(read);
  expect(calls).toEqual([["capture", read, read], ["bubble", read, read]]);
});

it.each([false, true])("delivers clicks once to the reference or the editor (portal: %s)", external => {
  const clicked = vi.fn();
  render(<Textarea editMode="popup" aria-label="Notes" popupContainer={external ? document.body : false}
    prefix={<span>Draft prefix</span>} onClick={event => clicked(event.currentTarget, event.target)} />);
  const trigger = screen.getByRole("button", { name: "Notes" });
  fireEvent.click(trigger);
  expect(clicked).toHaveBeenCalledExactlyOnceWith(trigger, trigger);
  const prefix = screen.getByText("Draft prefix");
  fireEvent.click(prefix);
  expect(clicked).toHaveBeenCalledTimes(2);
  expect(clicked.mock.calls[1][0]).toBe(screen.getByRole("textbox").closest(".mp-textarea"));
  expect(clicked.mock.calls[1][1]).toBe(prefix);
});

it.each([false, true])("keeps externally mounted slot actions outside field clicks, including disabled=%s", disabled => {
  const capture = vi.fn(), bubble = vi.fn(), action = vi.fn();
  const suffix = <><button onClick={action}>Inside</button>
    {createPortal(<button onClick={action}>Outside</button>, document.body)}</>;
  render(<Textarea disabled={disabled} suffix={suffix} onClick={bubble} onClickCapture={capture} />);
  fireEvent.click(screen.getByRole("button", {name:"Outside"}));
  expect(action).toHaveBeenCalledTimes(1);
  expect(capture).not.toHaveBeenCalled();
  expect(bubble).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name:"Inside"}));
  expect(action).toHaveBeenCalledTimes(2);
  expect(capture).toHaveBeenCalledTimes(1);
  expect(bubble).toHaveBeenCalledTimes(1);
});

it("opens the group editor through its handle and selects the entire multiline value", () => {
  const instance = createRef<TextareaHandle>(), native = createRef<HTMLTextAreaElement>();
  const change = vi.fn();
  const tree = (readOnly: boolean) => <Input.Group readOnly={readOnly}><Textarea
    defaultValue={"A\nB"} editMode="popup" ref={native} instanceRef={instance} onChange={change} /></Input.Group>;
  const view = render(tree(true));
  const { focus, select, blur } = instance.current!;
  act(() => focus());
  expect(native.current).toBeNull();
  view.rerender(tree(false));
  act(() => select());
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  expect(instance.current?.textareaRef).toBe(field);
  expect(native.current).toBe(field);
  expect([field.selectionStart, field.selectionEnd]).toEqual([0, 3]);
  act(() => blur());
  expect(document.activeElement).not.toBe(field);
  act(() => focus());
  expect(document.activeElement).toBe(field);
  view.rerender(tree(true));
  expect(native.current).toBeNull();
  expect(instance.current?.textareaRef).toBeNull();
  expect(change).not.toHaveBeenCalled();
  view.unmount();
  expect(instance.current).toBeNull();
});

it.each([Input, Textarea])("discards incoming text from a composition cancelled by native reset", async Field => {
  const change = vi.fn(), commit = vi.fn();
  render(<form><Field defaultValue="Initial" onChange={change} onCommit={commit} /></form>);
  const field = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
  fireEvent.focus(field);
  fireEvent.compositionStart(field);
  fireEvent.input(field, { target: { value: "候选" }, isComposing: true });
  await act(async () => field.form!.reset());
  expect(field.value).toBe("Initial");

  fireEvent.input(field, { target: { value: "过期" }, isComposing: true });
  expect(field.value).toBe("Initial");
  fireEvent.compositionEnd(field, { target: { value: "过期" }, data: "过期" });
  expect(field.value).toBe("Initial");
  fireEvent.input(field, { target: { value: "过期" }, isComposing: false, inputType: "insertCompositionText" });
  expect(field.value).toBe("Initial");
  expect(change).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();

  fireEvent.compositionStart(field);
  fireEvent.input(field, { target: { value: "重新输入" }, isComposing: true });
  fireEvent.compositionEnd(field, { target: { value: "重新输入" }, data: "重新输入" });
  fireEvent.blur(field);
  expect(field.value).toBe("重新输入");
  expect(change.mock.calls.map(([value]) => value)).toEqual(["重新输入"]);
  expect(commit.mock.calls.map(([value]) => value)).toEqual(["重新输入"]);
});

it.each([false, true])("ignores text events queued after cancelling the editor (controlled: %s)", async controlled => {
  const typed = vi.fn();
  const pasted = vi.fn();
  const keydown = vi.fn();
  const compositionStart = vi.fn();
  const compositionEnd = vi.fn();
  const slice = vi.fn((value: string, limit: number) => value.slice(0, limit));
  const changed = vi.fn();
  const requested = vi.fn();
  render(<Textarea aria-label="Delivery note" editMode="popup" defaultOpen
    open={controlled ? true : undefined} defaultValue="seed" maxLength={4} wordSlice={slice}
    onInput={typed} onPaste={pasted} onKeyDown={keydown} onOpenChange={requested}
    onCompositionStart={compositionStart} onCompositionEnd={compositionEnd} onValueChange={changed} />);
  const input = screen.getByRole<HTMLTextAreaElement>("textbox");
  await act(async () => {
    fireEvent.keyDown(input, { key: "Escape" });
    keydown.mockClear();
    fireEvent.paste(input, { clipboardData: { getData: () => "obsolete" } });
    fireEvent.input(input, { target: { value: "obsolete" } });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.compositionStart(input);
    fireEvent.compositionEnd(input, { data: "旧" });
  });
  expect(requested.mock.calls).toEqual([[false]]);
  for (const effect of [typed, pasted, keydown, compositionStart, compositionEnd, slice, changed]) {
    expect(effect).not.toHaveBeenCalled();
  }
  if (!controlled) fireEvent.click(screen.getByRole("button", { name: "Delivery note" }));
  const next = screen.getByRole<HTMLTextAreaElement>("textbox");
  expect(next.value).toBe("seed");
  fireEvent.paste(next, { clipboardData: { getData: () => "新" } });
  fireEvent.compositionStart(next);
  fireEvent.input(next, { target: { value: "新" }, isComposing: true });
  fireEvent.compositionEnd(next, { data: "新" });
  expect(next.value).toBe("新");
  expect(pasted).toHaveBeenCalledOnce();
  expect(typed).toHaveBeenCalledOnce();
  expect(compositionStart).toHaveBeenCalledOnce();
  expect(compositionEnd).toHaveBeenCalledOnce();
  expect(changed).not.toHaveBeenCalled();
  fireEvent.keyDown(next, { key: "Enter" });
  expect(keydown).toHaveBeenCalledOnce();
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "确认" }));
  expect(changed).toHaveBeenCalledExactlyOnceWith("新");
});

it("discards an active composition when the owner keeps the cancelled editor open", async () => {
  const ended = vi.fn();
  const changed = vi.fn();
  const requested = vi.fn();
  render(<Textarea aria-label="Delivery note" editMode="popup" open defaultValue="seed"
    onOpenChange={requested} onCompositionEnd={ended} onValueChange={changed} />);
  const old = screen.getByRole<HTMLTextAreaElement>("textbox");
  old.focus();
  fireEvent.compositionStart(old);
  fireEvent.input(old, { target: { value: "未" }, isComposing: true });
  expect(old.value).toBe("未");
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "关闭" })); });
  expect(requested).toHaveBeenCalledExactlyOnceWith(false);
  const next = screen.getByRole<HTMLTextAreaElement>("textbox");
  expect(next).not.toBe(old);
  expect(next.value).toBe("seed");
  expect(document.activeElement).toBe(next);
  fireEvent.compositionEnd(old, { data: "未完成" });
  expect(ended).not.toHaveBeenCalled();
  fireEvent.input(next, { target: { value: "new" } });
  fireEvent.click(screen.getByRole("button", { name: "确认" }));
  expect(changed).toHaveBeenCalledExactlyOnceWith("new");
});

it("preserves component BEM host roots on div references and opens popup from explicit form labels", async () => {
  const user = userEvent.setup();
  const view = render(
    <Form>
      <Form.Item label="Safety notice">
        <Textarea editMode="popup" defaultValue="Wear helmet" />
      </Form.Item>
      <Form.Item label="Notify team">
        <Switch editMode="popup" defaultChecked />
      </Form.Item>
    </Form>
  );
  const trigger = screen.getByRole("button", { name: "Safety notice" });
  expect(trigger.tagName).toBe("DIV");
  expect(trigger.closest(".mp-textarea")?.className).toContain("mp-textarea--popup");
  expect(trigger.closest(".mp-textarea")?.className).toContain("mp-field-presentation-host");

  const switchTrigger = screen.getByRole("button", { name: "Notify team" });
  expect(switchTrigger.tagName).toBe("DIV");
  expect(switchTrigger.closest(".mp-switch")?.className).toContain("mp-switch--popup");
  expect(switchTrigger.closest(".mp-switch")?.className).toContain("mp-field-presentation-host");

  await user.click(view.getByText("Safety notice"));
  await waitFor(() => expect(screen.getByRole("dialog", { name: "Safety notice" })).toBeTruthy());
});
