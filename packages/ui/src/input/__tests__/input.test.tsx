import { flushSync } from "react-dom";
import { Textarea } from "../../textarea";
import { FieldDecorator } from "../../field-decorator";
import { Loading } from "../../loading";
import { Form } from "../../form";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createRef, StrictMode, useState } from "react";
import {
  render,
  screen,
  fireEvent,
  cleanup,
  act,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { type InputHandle, Input, InputPassword, InputGroup, InputGroupLabel, inputProps } from "../index";
afterEach(cleanup);

it.each(["ordinary input", "composition end"] as const)(
  "preserves the next IME draft while restoring a rejected edit from %s",
  async previousEdit => {
    const onValueChange = vi.fn();
    const view = render(<Input value="server" editMode="direct" onValueChange={onValueChange} />);
    const input = screen.getByRole<HTMLInputElement>("textbox");

    if (previousEdit === "composition end") {
      fireEvent.compositionStart(input);
      fireEvent.input(input, { target: { value: "旧" }, isComposing: true });
      fireEvent.compositionEnd(input, { data: "旧" });
    } else {
      fireEvent.input(input, { target: { value: "旧" } });
    }
    expect(onValueChange.mock.calls).toEqual([["旧"]]);

    fireEvent.compositionStart(input);
    fireEvent.input(input, { target: { value: "新一轮组词" }, isComposing: true });
    input.setSelectionRange(2, 3, "backward");
    await act(() => Promise.resolve());
    expect(input.value).toBe("新一轮组词");
    expect([input.selectionStart, input.selectionEnd, input.selectionDirection]).toEqual([2, 3, "backward"]);
    expect(onValueChange.mock.calls).toEqual([["旧"]]);

    view.rerender(<Input value="approved" editMode="direct" onValueChange={onValueChange} />);
    expect(input.value).toBe("新一轮组词");
    fireEvent.compositionEnd(input, { data: "新一轮组词" });
    fireEvent.input(input, { target: { value: "新一轮组词" }, inputType: "insertFromComposition" });
    await act(() => Promise.resolve());
    expect(onValueChange.mock.calls).toEqual([["旧"], ["新一轮组词"]]);
    expect(input.value).toBe("approved");
  },
);

it.each(["replace", "readOnly", "unmount"] as const)("discards a normalized direct edit that changes the field synchronously (%s)", action => {
  const update = vi.fn(), change = vi.fn();
  const wordSlice = vi.fn((text: string, limit: number) => {
    flushSync(() => view.rerender(draw(true)));
    return text.slice(0, limit);
  });
  const draw = (changed: boolean) => changed && action === "unmount" ? null : <Input
    aria-label="Shipping code" maxLength={4} wordSlice={wordSlice}
    value={changed && action === "replace" ? "new" : "base"}
    readOnly={changed && action === "readOnly"} onValueChange={update} onChange={change} />;
  const view = render(draw(false));
  fireEvent.input(screen.getByRole("textbox", {name: "Shipping code"}), {target: {value: "excess"}});
  expect(wordSlice).toHaveBeenCalledExactlyOnceWith("excess", 4);
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(screen.queryByRole<HTMLInputElement>("textbox", {name: "Shipping code"})?.value)
    .toBe({replace: "new", readOnly: "base", unmount: undefined}[action]);
});

it.each(["replace", "readOnly", "unmount"] as const)("preserves changes made by the direct clear factory (%s)", action => {
  const update = vi.fn(), change = vi.fn(), commit = vi.fn();
  const emptyValue = vi.fn(() => {
    flushSync(() => view.rerender(draw(true)));
    return null;
  });
  const draw = (changed: boolean) => changed && action === "unmount" ? null : <Input
    aria-label="Shipping code" clearable emptyValue={emptyValue}
    value={changed && action === "replace" ? "new" : "base"}
    readOnly={changed && action === "readOnly"} onValueChange={update} onChange={change} onCommit={commit} />;
  const view = render(draw(false));
  fireEvent.click(screen.getByRole("button", {name: "清空"}));
  expect(emptyValue).toHaveBeenCalledOnce();
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();
  expect(screen.queryByRole<HTMLInputElement>("textbox", {name: "Shipping code"})?.value)
    .toBe({replace: "new", readOnly: "base", unmount: undefined}[action]);
});

it("blocks imperative opening inside a disabled fieldset except for the first legend", () => {
  const field = createRef<InputHandle>(), legend = createRef<InputHandle>();
  const openField = vi.fn(), openLegend = vi.fn();
  render(<fieldset disabled>
    <legend><Input editMode="popup" instanceRef={legend} aria-label="Legend editor"
      defaultValue="Legend" onOpenChange={openLegend} /></legend>
    <Input editMode="popup" instanceRef={field} aria-label="Record"
      defaultValue="Saved" onOpenChange={openField} />
  </fieldset>);

  act(() => field.current?.select());
  expect(openField).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
  act(() => legend.current?.select());
  expect(openLegend).toHaveBeenCalledExactlyOnceWith(true);
  expect(screen.getByRole("dialog", {name:"Legend editor"})).toBeTruthy();
});

it("closes a portaled input and drops its draft when its native fieldset is disabled", async () => {
  const update = vi.fn(), open = vi.fn();
  const view = render(<fieldset><Input editMode="popup" defaultValue="Saved"
    aria-label="Record" onValueChange={update} onOpenChange={open} /></fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const openEditor = () => fireEvent.click(screen.getByRole("button", {name:"Record"}));
  openEditor();
  const dialog = screen.getByRole("dialog");
  expect(group.contains(dialog)).toBe(false);
  const input = within(dialog).getByRole("textbox");
  fireEvent.change(input, {target:{value:"Draft"}});
  await act(async () => {
    group.disabled = true;
    fireEvent.keyDown(input, {key:"Enter"});
  });
  expect(update).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(open.mock.calls).toEqual([[true], [false]]);

  await act(async () => { group.disabled = false; });
  expect(screen.queryByRole("dialog")).toBeNull();
  openEditor();
  expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("Saved");
});

it("discards a pending popup commit when the reference fieldset becomes disabled", async () => {
  let finish!: (allow: boolean) => void;
  let signal: AbortSignal | undefined;
  const update = vi.fn();
  const view = render(<fieldset><Input editMode="popup" defaultValue="Saved"
    aria-label="Record" onValueChange={update}
    beforeCommit={(_payload, _done, context) => {
      signal = context.signal;
      return new Promise<boolean>(resolve => { finish = resolve; });
    }} /></fieldset>);
  const group = view.container.querySelector("fieldset")!;
  fireEvent.click(screen.getByRole("button", {name:"Record"}));
  const input = screen.getByRole("textbox");
  fireEvent.change(input, {target:{value:"Draft"}});
  fireEvent.keyDown(input, {key:"Enter"});
  expect(signal?.aborted).toBe(false);

  await act(async () => {
    group.disabled = true;
    finish(true);
  });
  expect(update).not.toHaveBeenCalled();
  expect(signal?.aborted).toBe(true);
  expect(screen.queryByRole("dialog")).toBeNull();
});

it.each([["Input", Input], ["Textarea", Textarea]] as const)(
  "%s keeps the native autofocus target current for a dialog",
  (_name, Field) => {
    const dialog = (autoFocus: boolean, readPretty = false) => (
      <dialog>
        <button type="button">Cancel</button>
        <Field aria-label="Editor" autoFocus={autoFocus} readPretty={readPretty} />
      </dialog>
    );
    const view = render(dialog(false));
    const control = () => view.container.querySelector("input, textarea");
    const editor = control();
    expect(editor?.hasAttribute("autofocus")).toBe(false);

    view.rerender(dialog(true));
    expect(control()).toBe(editor);
    expect(editor?.hasAttribute("autofocus")).toBe(true);

    view.rerender(dialog(true, true));
    expect(control()).toBeNull();
    view.rerender(dialog(true));
    expect(control()?.hasAttribute("autofocus")).toBe(true);

    view.rerender(dialog(false));
    expect(control()?.hasAttribute("autofocus")).toBe(false);
  },
);

it.each(["readonly", "disabled", "unmounted", "replacement"] as const)("uses the current Input after Enter's keydown callback (%s)", state => {
  const commit = vi.fn(), enter = vi.fn(), update = vi.fn();
  const keydown = vi.fn(() => {
    flushSync(() => view.rerender(state === "unmounted" ? null : field(true)));
  });
  const field = (afterKey = false) => <Input defaultValue="Initial"
    value={afterKey && state === "replacement" ? "External value" : undefined}
    readOnly={afterKey && state === "readonly"}
    disabled={afterKey && state === "disabled"}
    onKeyDown={keydown} onCommit={commit} onPressEnter={enter} onValueChange={update} />;
  const view = render(field());
  const input = view.getByRole("textbox");
  fireEvent.focus(input);
  fireEvent.change(input, { target: { value: "Draft" } });
  fireEvent.keyDown(input, { key: "Enter" });

  expect(keydown).toHaveBeenCalledOnce();
  expect(update).toHaveBeenCalledExactlyOnceWith("Draft");
  expect(commit).not.toHaveBeenCalled();
  expect(enter).toHaveBeenCalledTimes(state === "replacement" ? 1 : 0);
  const current = view.container.querySelector("input");
  const expected = { readonly: "Draft", disabled: "Draft", unmounted: undefined, replacement: "External value" };
  expect(current?.value).toBe(expected[state]);
});

it.each(["readonly", "disabled", "fieldset", "unmounted"] as const)(
  "drops the clear if onClear makes the input unavailable (%s)", state => {
    const change = vi.fn(), update = vi.fn(), commit = vi.fn();
    const clear = vi.fn(() => {
      if (state === "fieldset") {
        view.container.querySelector("fieldset")!.disabled = true;
      } else {
        flushSync(() => view.rerender(state === "unmounted" ? null : field(true)));
      }
    });
    const field = (locked = false) => <fieldset><Input editMode="direct" defaultValue="Saved" clearable
      readOnly={locked && state === "readonly"} disabled={locked && state === "disabled"}
      onClear={clear} onChange={change} onValueChange={update} onCommit={commit} /></fieldset>;
    const view = render(field());
    fireEvent.click(view.getByRole("button", { name: "清空" }));

    expect(clear).toHaveBeenCalledTimes(1);
    expect(change).not.toHaveBeenCalled();
    expect(update).not.toHaveBeenCalled();
    expect(commit).not.toHaveBeenCalled();
    const input = view.queryByRole("textbox") as HTMLInputElement | null;
    expect(input?.value).toBe(state === "unmounted" ? undefined : "Saved");

    view.rerender(field());
    view.container.querySelector("fieldset")!.disabled = false;
    clear.mockImplementation(() => {});
    fireEvent.click(view.getByRole("button", { name: "清空" }));
    expect(update).toHaveBeenCalledExactlyOnceWith("");
    expect(commit).toHaveBeenCalledExactlyOnceWith("", expect.anything());
  },
);

describe("Input direct-edit contract", () => {
  it("reports clicks from the field root and keeps nested controls independently focusable", async () => {
    const clicked = vi.fn();
    const user = userEvent.setup();
    const field = (disabled = false) => <Input defaultValue="Ada" clearable
      disabled={disabled} prefix={<span>Prefix</span>} suffix={<button>Action</button>}
      onClick={event => clicked(event.currentTarget, event.target)} />;
    const view = render(field());
    const root = view.container.firstElementChild;
    const prefix = screen.getByText("Prefix");
    const input = screen.getByRole("textbox");
    await user.click(prefix);
    expect(document.activeElement).toBe(input);
    expect(clicked).toHaveBeenLastCalledWith(root, prefix);
    await user.click(input);
    expect(clicked).toHaveBeenLastCalledWith(root, input);
    const action = screen.getByRole("button", { name: "Action" });
    await user.click(action);
    expect(document.activeElement).toBe(action);
    expect(clicked).toHaveBeenLastCalledWith(root, action);
    await user.click(screen.getByRole("button", { name: "清空" }));
    expect(document.activeElement).toBe(input);
    expect(clicked).toHaveBeenCalledTimes(3);
    view.rerender(field(true));
    await user.click(prefix);
    expect(clicked).toHaveBeenCalledTimes(3);
    view.rerender(<Input readPretty value="Grace" onClick={event => clicked(event.currentTarget, event.target)} />);
    const text = screen.getByText("Grace");
    await user.click(text);
    expect(clicked).toHaveBeenLastCalledWith(root, text);
  });
  it("reserves suffix space only when the password has a toggle or suffix content", () => {
    const view = render(<InputPassword visibilityToggle={false} />);
    const suffix = () => view.container.querySelector(".mp-field-decorator__suffix");
    expect(suffix()).toBeNull();
    view.rerender(<InputPassword visibilityToggle={false} suffix={<small>Required</small>} />);
    expect(suffix()?.textContent).toBe("Required");
    expect(screen.queryByRole("button")).toBeNull();
    view.rerender(<InputPassword />);
    expect(suffix()?.contains(screen.getByRole("button"))).toBe(true);
  });
  it("displays a committed read view and restores the native editor when switched back", () => {
    const ref = createRef<HTMLInputElement>();
    const view = render(<InputPassword ref={ref} defaultValue="secret" visibility />);
    expect(ref.current?.value).toBe("secret");
    view.rerender(<InputPassword ref={ref} defaultValue="secret" visibility readPretty />);
    expect(screen.getByText("••••••")).toBeDefined();
    expect(view.container.textContent).not.toContain("secret");
    expect(ref.current).toBeNull();
    view.rerender(<InputPassword ref={ref} defaultValue="secret" visibility />);
    expect(ref.current?.value).toBe("secret");
  });
  it("uses the empty policy and custom read renderer without an editable control", () => {
    const view = render(<Input readPretty value="unset" emptyValues={["unset"]} emptyText="No value" />);
    expect(screen.getByText("No value")).toBeDefined();
    expect(screen.queryByRole("textbox")).toBeNull();
    view.rerender(<Input readPretty value="42" renderRead={(value) => <strong>Order {value}</strong>} />);
    expect(screen.getByText("Order 42").tagName).toBe("STRONG");
  });
  it("owns uncontrolled state and only reads defaultValue initially", () => {
    const change = vi.fn();
    const { rerender } = render(
      <Input defaultValue="first" onChange={change} />,
    );
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "edited" },
    });
    rerender(<Input defaultValue="later" onChange={change} />);
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "edited",
    );
    rerender(<Input key="new" defaultValue="later" onChange={change} />);
    expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("later");
    expect(change).toHaveBeenCalledTimes(1);
    expect(change.mock.calls[0][0]).toBe("edited");
  });
  it.each(["", null])(
    "does not fall back from controlled %s to defaultValue",
    (value) => {
      render(<Input value={value} defaultValue="fallback" />);
      expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("");
    },
  );
  it("honors controlled rejection and external updates", () => {
    const change = vi.fn();
    const { rerender } = render(<Input value="fixed" onChange={change} />);
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "attempt" },
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "fixed",
    );
    rerender(<Input value="external" onChange={change} />);
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "external",
    );
  });
  it("works with a controlled React state owner", async () => {
    function Demo() {
      const [value, setValue] = useState<string | null>("");
      return <Input value={value} onChange={setValue} />;
    }
    render(<Demo />);
    await userEvent.setup().type(screen.getByRole("textbox"), "React");
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "React",
    );
  });
  it("clears to null once, keeps focus, and does not commit again on blur", async () => {
    const commit = vi.fn();
    function Demo() {
      const [value, setValue] = useState<string | null>("hello");
      return (
        <Input
          value={value}
          onChange={setValue}
          emptyValue={null}
          clearable
          onCommit={commit}
        />
      );
    }
    render(<Demo />);
    await userEvent.setup().click(screen.getByRole("button", { name: "清空" }));
    expect(document.activeElement).toBe(screen.getByRole("textbox"));
    fireEvent.blur(screen.getByRole("textbox"));
    expect(commit).toHaveBeenCalledTimes(1);
    expect(commit.mock.calls[0][0]).toBe(null);
  });
  it("clears an unfocused uncontrolled value without a second blur commit", () => {
    const update = vi.fn();
    const commit = vi.fn();
    render(
      <Input
        defaultValue="hello" onValueChange={update}
        emptyValue={null}
        clearable
        onCommit={commit}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "清空" }));
    fireEvent.blur(screen.getByRole("textbox"));
    expect(commit).toHaveBeenCalledTimes(1);
    expect(commit.mock.calls[0][0]).toBe(null);
    expect(update).toHaveBeenCalledExactlyOnceWith(null);
  });
  it("uses an empty-value factory and recognizes a custom empty sentinel", () => {
    const change = vi.fn();
    render(
      <Input
        defaultValue="hello"
        emptyValues={["EMPTY"]}
        emptyValue={() => "EMPTY"}
        clearable
        onChange={change}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "清空" }));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("");
    expect(change.mock.calls[0][0]).toBe("EMPTY");
  });
  it("does not overwrite a controlled value when the owner rejects clearing", () => {
    const commit = vi.fn();
    render(<Input value="fixed" clearable onCommit={commit} />);
    fireEvent.click(screen.getByRole("button", { name: "清空" }));
    fireEvent.blur(screen.getByRole("textbox"));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "fixed",
    );
    expect(commit).toHaveBeenCalledTimes(1);
  });
  it("keeps IME drafts untruncated and publishes composition end only once", () => {
    const update = vi.fn();
    const change = vi.fn();
    render(<Input maxLength={2} onValueChange={update} onChange={change} />);
    const input = screen.getByRole("textbox");
    fireEvent.compositionStart(input);
    fireEvent.change(input, { target: { value: "zhong" } });
    expect(update).not.toHaveBeenCalled();
    expect(change).not.toHaveBeenCalled();
    expect((input as HTMLInputElement).value).toBe("zhong");
    fireEvent.compositionEnd(input, {
      data: "中文",
      target: { value: "中文" },
    });
    fireEvent.input(input, { target: { value: "中文" } });
    expect(change).toHaveBeenCalledTimes(1);
    expect(change.mock.calls[0][0]).toBe("中文");
    expect(update).toHaveBeenCalledExactlyOnceWith("中文");
  });
  it("preserves an IME draft across owner updates and restores the latest accepted value", () => {
    const change = vi.fn();
    const { rerender } = render(<Input value="old" onChange={change} />);
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.compositionStart(input);
    fireEvent.change(input, { target: { value: "draft" } });
    rerender(<Input value="replacement" onChange={change} />);
    expect(input.value).toBe("draft");
    expect(change).not.toHaveBeenCalled();
    fireEvent.compositionEnd(input, { target: { value: "完成" } });
    expect(change.mock.calls.map(([value]) => value)).toEqual(["完成"]);
    expect(input.value).toBe("replacement");
  });
  it("deduplicates the raw IME input even when normalization shortens the proposal", () => {
    const change = vi.fn();
    render(<Input value="" maxLength={1} onChange={change} />);
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.compositionStart(input);
    fireEvent.compositionEnd(input, { target: { value: "中文" } });
    fireEvent.input(input, { target: { value: "中文" } });
    expect(change.mock.calls.map(([value]) => value)).toEqual(["中"]);
    expect(input.value).toBe("");
    fireEvent.compositionStart(input);
    fireEvent.compositionEnd(input, { target: { value: "中文" } });
    expect(change.mock.calls.map(([value]) => value)).toEqual(["中", "中"]);
  });
  it("normalizes number text, keeps position zero, and supplies a decimal keyboard", () => {
    const change = vi.fn();
    render(<Input type="number" onChange={change} />);
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, {
      target: { value: "a-1.2.3", selectionStart: 0, selectionEnd: 0 },
    });
    expect(input.value).toBe("1.23");
    expect(input.selectionStart).toBe(0);
    expect(input.type).toBe("text");
    expect(input.inputMode).toBe("decimal");
  });
  it("does not split surrogate pairs and supports custom character counting", () => {
    const { rerender } = render(<Input maxLength={1} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "😀" } });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("");
    rerender(
      <Input
        maxLength={2}
        wordLength={(text) => Array.from(text).length}
        wordSlice={(text, n) => Array.from(text).slice(0, n).join("")}
      />,
    );
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "😀中文" },
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "😀中",
    );
  });
  it("marks error-only limits without truncating and announces the count", () => {
    render(<Input maxLength={{ length: 2, errorOnly: true }} showWordLimit />);
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "long" },
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "long",
    );
    expect(screen.getByRole("textbox").getAttribute("aria-invalid")).toBe(
      "true",
    );
    expect(screen.getByText("4/2")).toBeTruthy();
  });
  it("preserves uncommitted whitespace and publishes the trimmed model once across Enter and blur", () => {
    const change = vi.fn(),
      commit = vi.fn(),
      enter = vi.fn();
    render(
      <Input
        modelModifiers={{ trim: true }}
        onChange={change}
        onCommit={commit}
        onPressEnter={enter}
      />,
    );
    const input = screen.getByRole("textbox");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: " hi " } });
    expect((input as HTMLInputElement).value).toBe(" hi ");
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.blur(input);
    expect(commit).toHaveBeenCalledTimes(1);
    expect(commit.mock.calls[0][0]).toBe("hi");
    expect(change.mock.calls.map(([text]) => text)).toEqual(["hi"]);
    expect(enter).toHaveBeenCalledTimes(1);
  });
  it.each(["Enter", "blur"])("commits the latest uncontrolled input during a reentrant %s", action => {
    const commit = vi.fn();
    const update = vi.fn(() => {
      const field = screen.getByRole("textbox");
      if (action === "Enter") fireEvent.keyDown(field, {key: "Enter"});
      else fireEvent.blur(field);
    });
    render(<Input defaultValue="old" modelModifiers={{trim: true}} onValueChange={update} onCommit={commit} />);
    const field = screen.getByRole("textbox");
    fireEvent.focus(field);
    fireEvent.change(field, {target: {value: " new "}});
    expect(update).toHaveBeenCalledExactlyOnceWith("new");
    expect(commit.mock.calls.map(([value]) => value)).toEqual(["new"]);
    expect((field as HTMLInputElement).value).toBe("new");
    fireEvent.blur(field);
    expect(commit).toHaveBeenCalledTimes(1);
  });

  it("respects prevented Enter, composing Enter and legacy key code 229", () => {
    const enter = vi.fn();
    const { rerender } = render(
      <Input onPressEnter={enter} onKeyDown={(e) => e.preventDefault()} />,
    );
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
    expect(enter).not.toHaveBeenCalled();
    rerender(<Input onPressEnter={enter} />);
    fireEvent.keyDown(screen.getByRole("textbox"), {
      key: "Enter",
      keyCode: 229,
    });
    fireEvent.compositionStart(screen.getByRole("textbox"));
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
    expect(enter).not.toHaveBeenCalled();
  });
  it.each([{ disabled: true }, { readOnly: true }])(
    "blocks edits and clearing for %j",
    (state) => {
      const change = vi.fn();
      render(
        <Input {...state} defaultValue="fixed" clearable onChange={change} />,
      );
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "changed" },
      });
      expect(change).not.toHaveBeenCalled();
      expect(screen.queryByRole("button", { name: "清空" })).toBeNull();
    },
  );
  it("forwards group label attributes and refs to the span used for the input description", () => {
    const ref = createRef<HTMLSpanElement>();
    Input.GroupLabel.setPropsDefaults({title: "Global"});
    const view = render(<Input.Group>
      <InputGroupLabel ref={ref} id="domain-suffix">.com</InputGroupLabel>
      <Input aria-label="Domain" aria-describedby="domain-suffix"/>
    </Input.Group>);
    expect(ref.current).toBe(screen.getByText(".com"));
    expect(ref.current?.tagName).toBe("SPAN");
    expect(ref.current?.hasAttribute("title")).toBe(false);
    expect(screen.getByRole("textbox", {name: "Domain", description: ".com"})).toBeTruthy();
    view.rerender(<Input.GroupLabel ref={ref} title="Explicit">.org</Input.GroupLabel>);
    expect(ref.current?.title).toBe("Explicit");
    view.unmount();
    expect(ref.current).toBeNull();
  });
  it("inherits nested group settings and allows explicit false overrides", () => {
    render(
      <InputGroup variant="outline" size="lg" disabled readOnly>
        <InputGroupLabel>https://</InputGroupLabel>
        <InputGroup>
          <Input aria-label="blocked" />
          <Input aria-label="override" disabled={false} readOnly={false} />
        </InputGroup>
      </InputGroup>,
    );
    expect(
      (screen.getByLabelText("blocked") as HTMLInputElement).disabled,
    ).toBe(true);
    const input = screen.getByLabelText("override") as HTMLInputElement;
    expect(input.disabled).toBe(false);
    expect(input.readOnly).toBe(false);
    expect(input.closest(".mp-field-decorator")?.className).toContain(
      "--variant-outline",
    );
    expect(input.closest(".mp-field-decorator")?.className).toContain(
      "--size-lg",
    );
  });
  it("forwards refs and native attributes to the input, loading does not disable", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <StrictMode>
        <Input
          ref={ref}
          name="email"
          required
          ariaLabel="邮箱"
          loading
          autoComplete="one-time-code"
        />
      </StrictMode>,
    );
    expect(ref.current).toBe(screen.getByRole("textbox"));
    expect(ref.current?.name).toBe("email");
    expect(ref.current?.required).toBe(true);
    expect(ref.current?.autocomplete).toBe("off");
    expect(ref.current?.disabled).toBe(false);
    expect(ref.current?.getAttribute("aria-busy")).toBe("true");
  });
  it("supports uncontrolled and controlled password visibility", () => {
    const ref = createRef<HTMLInputElement>(),
      change = vi.fn();
    const { rerender } = render(
      <InputPassword
        ref={ref}
        defaultValue="secret"
        onVisibilityChange={change}
      />,
    );
    const show = screen.getByRole("button", { name: "显示密码" });
    const eye = show.querySelector("svg");
    expect(eye?.getAttribute("role")).toBe("img");
    expect(eye?.getAttribute("aria-hidden")).toBe("true");
    const originalPath = eye?.querySelector("path")?.getAttribute("d");
    fireEvent.click(show);
    const hide = screen.getByRole("button", { name: "隐藏密码" });
    expect(hide.getAttribute("aria-pressed")).toBe("true");
    expect(hide.querySelector("path")?.getAttribute("d")).not.toBe(originalPath);
    expect(ref.current?.type).toBe("text");
    expect(ref.current?.value).toBe("secret");
    expect(change).toHaveBeenCalledWith(true);
    rerender(
      <InputPassword
        ref={ref}
        visibility={false}
        onVisibilityChange={change}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "显示密码" }));
    expect(ref.current?.type).toBe("password");
  });
  it("reports every password toggle in order and preserves controlled visibility during a batch", () => {
    const ref = createRef<HTMLInputElement>();
    const report = vi.fn();
    const password = (visibility?: boolean) => <InputPassword ref={ref} visibility={visibility} defaultValue="secret"
      onVisibilityChange={visible => report("change", visible)}
      onVisibilityUpdate={visible => report("update", visible)}/>;
    const view = render(password());
    const toggle = screen.getByRole("button", { pressed: false });
    const input = ref.current!;
    act(() => {
      input.focus();
      input.setSelectionRange(1, 4, "backward");
    });
    fireEvent.mouseDown(toggle);
    act(() => {
      toggle.click();
      toggle.click();
      toggle.click();
    });
    expect(report.mock.calls).toEqual([
      ["change", true], ["update", true], ["change", false], ["update", false], ["change", true], ["update", true],
    ]);
    expect(input.type).toBe("text");
    expect(document.activeElement).toBe(input);
    expect([input.selectionStart, input.selectionEnd, input.selectionDirection]).toEqual([1, 4, "backward"]);

    view.rerender(password(false));
    report.mockClear();
    act(() => {
      toggle.click();
      toggle.click();
    });
    expect(report.mock.calls).toEqual([["change", true], ["update", true], ["change", true], ["update", true]]);
    expect(input.type).toBe("password");
  });

  it("honors a native disabled fieldset on the password toggle and exempts its first legend", () => {
    const instance = createRef<HTMLInputElement>(), legendInput = createRef<HTMLInputElement>();
    const update = vi.fn(), legendUpdate = vi.fn();
    const view = render(<fieldset>
      <legend><InputPassword ref={legendInput} defaultValue="label" onVisibilityUpdate={legendUpdate} /></legend>
      <InputPassword ref={instance} defaultValue="secret" onVisibilityUpdate={update} />
    </fieldset>);
    const group = view.container.querySelector("fieldset")!;
    const [legendToggle, toggle] = screen.getAllByRole("button", { name: "显示密码" });

    group.disabled = true;
    expect(toggle.matches(":disabled")).toBe(true);
    expect(legendToggle.matches(":disabled")).toBe(false);
    fireEvent.click(toggle);
    fireEvent.click(legendToggle);
    expect(instance.current?.type).toBe("password");
    expect(update).not.toHaveBeenCalled();
    expect(legendInput.current?.type).toBe("text");
    expect(legendUpdate).toHaveBeenCalledExactlyOnceWith(true);

    group.disabled = false;
    fireEvent.click(toggle);
    expect(instance.current?.type).toBe("text");
    expect(update).toHaveBeenCalledExactlyOnceWith(true);
  });
  it("preserves the current native selection when a controlled visibility request is delayed", () => {
    const ref = createRef<HTMLInputElement>();
    const field = (visibility?: boolean) =>
      <InputPassword ref={ref} defaultValue="secret" visibility={visibility} />;
    const view = render(field(false));
    const input = ref.current!;
    input.setSelectionRange(1, 3);
    fireEvent.click(screen.getByRole("button", { name: "显示密码" }));
    expect(input.type).toBe("password");
    input.setSelectionRange(2, 5, "backward");
    view.rerender(field(true));
    expect(ref.current).toBe(input);
    expect([input.selectionStart, input.selectionEnd, input.selectionDirection]).toEqual([2, 5, "backward"]);
    view.rerender(field());
    expect(input.type).toBe("text");
    fireEvent.click(screen.getByRole("button", { name: "隐藏密码" }));
    expect(input.type).toBe("password");
    expect([input.selectionStart, input.selectionEnd, input.selectionDirection]).toEqual([2, 5, "backward"]);
  });
  it("disables password toggling from the group context", () => {
    render(
      <InputGroup disabled>
        <InputPassword defaultValue="secret" />
      </InputGroup>,
    );
    expect(
      (screen.getByRole("button", { name: "显示密码" }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);
  });
  it("restores the initial uncontrolled value on form reset without emitting edits", async () => {
    const change = vi.fn(),
      commit = vi.fn();
    render(
      <form aria-label="form">
        <Input defaultValue="initial" onChange={change} onCommit={commit} />
      </form>,
    );
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "edited" },
    });
    change.mockClear();
    await act(async () => {
      (screen.getByRole("form") as HTMLFormElement).reset();
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "initial",
    );
    expect(change).not.toHaveBeenCalled();
    expect(commit).not.toHaveBeenCalled();
  });
  it("keeps controlled form reset values and honors cancelled resets", async () => {
    const { rerender } = render(
      <form aria-label="form">
        <Input value="controlled" />
      </form>,
    );
    await act(async () => {
      (screen.getByRole("form") as HTMLFormElement).reset();
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "controlled",
    );
    rerender(
      <form aria-label="form" onReset={(e) => e.preventDefault()}>
        <Input defaultValue="initial" />
      </form>,
    );
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "edited" },
    });
    await act(async () => {
      (screen.getByRole("form") as HTMLFormElement).reset();
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "edited",
    );
  });
});

describe("Input deferred editing", () => {
  const mode = "popup" as const;
  it("cycles keyboard focus inside the popup and cancels on backdrop press", () => {
    const change = vi.fn();
    render(<Input editMode="popup" defaultOpen value="saved" onChange={change} />);
    const dialog = screen.getByRole("dialog");
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    const field = screen.getByRole("textbox");
    const close = screen.getByRole("button", { name: "关闭" });
    const confirm = screen.getByRole("button", { name: "确认" });
    expect(document.activeElement).toBe(field);
    close.focus();
    fireEvent.keyDown(close, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(confirm);
    fireEvent.keyDown(confirm, { key: "Tab" });
    expect(document.activeElement).toBe(close);
    fireEvent.change(field, { target: { value: "discard" } });
    fireEvent.mouseDown(dialog.parentElement!);
    expect(change).not.toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it.each([
    { shadowMode: "open", portal: false },
    { shadowMode: "closed", portal: false },
    { shadowMode: "open", portal: true },
    { shadowMode: "closed", portal: true },
  ] as const)("cycles focus in a $shadowMode shadow root with portal=$portal", ({ shadowMode, portal }) => {
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: shadowMode });
    const mount = document.createElement("div");
    const overlayContainer = document.createElement("div");
    shadow.append(mount, overlayContainer);
    document.body.append(host);
    const view = render(<Input editMode="popup" aria-label="Name" defaultValue="Saved"
      popupContainer={portal ? overlayContainer : false} />, { container: mount });
    try {
      const reference = within(mount).getByRole("button", { name: "Name" });
      fireEvent.click(reference);
      const dialog = within(portal ? overlayContainer : mount).getByRole("dialog");
      const field = within(dialog).getByRole("textbox");
      const close = within(dialog).getByRole("button", { name: "关闭" });
      const confirm = within(dialog).getByRole("button", { name: "确认" });
      expect(shadow.activeElement).toBe(field);

      close.focus();
      expect(fireEvent.keyDown(close, { key: "Tab", shiftKey: true })).toBe(false);
      expect(shadow.activeElement).toBe(confirm);
      expect(fireEvent.keyDown(confirm, { key: "Tab" })).toBe(false);
      expect(shadow.activeElement).toBe(close);

      fireEvent.keyDown(field, { key: "Escape" });
      expect(shadow.activeElement).toBe(reference);
    } finally {
      view.unmount();
      host.remove();
    }
  });
  it.each([false, true])("only reports editor clicks inside the field DOM (portal: %s)", external => {
    const clicked = vi.fn();
    const view = render(<Input editMode={mode} aria-label="Name"
      popupContainer={external ? document.body : false}
      onClick={event => clicked(event.currentTarget, event.target)} />);
    const trigger = screen.getByRole("button", { name: "Name" });
    fireEvent.click(trigger);
    const root = view.container.firstElementChild;
    expect(clicked).toHaveBeenCalledExactlyOnceWith(root, trigger);
    const field = screen.getByRole("textbox");
    expect(root?.contains(field)).toBe(!external);
    fireEvent.click(field);
    expect(clicked).toHaveBeenCalledTimes(external ? 1 : 2);
    expect(clicked).toHaveBeenLastCalledWith(root, external ? trigger : field);
  });
  it("keeps edits in a draft, cancels without publishing, and confirms once", async () => {
    const changed = vi.fn();
    render(<Input editMode={mode} aria-label="Name" defaultValue="first" onChange={changed} />);
    const trigger = screen.getByRole("button", { name: "Name" });
    fireEvent.click(trigger);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "discard" } });
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    expect(changed).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(trigger);
    fireEvent.click(trigger);
    const field = screen.getByRole("textbox") as HTMLInputElement;
    expect(field.value).toBe("first");
    fireEvent.change(field, { target: { value: "second" } });
    fireEvent.keyDown(field, { key: "Enter" });
    expect(changed.mock.calls.map(call => call[0])).toEqual(["second"]);
    expect(trigger.textContent).toBe("second");
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("rejects a guard, displays its error, and permits retrying the draft", async () => {
    const update = vi.fn();
    const guard = vi.fn().mockRejectedValueOnce(new Error("Try again")).mockResolvedValueOnce(true);
    const change = vi.fn();
    render(<Input editMode={mode} defaultOpen beforeCommit={guard} onValueChange={update} onChange={change} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "proposal" } });
    const confirm = screen.getByRole("button", { name: "确认" });
    await act(async () => { fireEvent.click(confirm); });
    expect(screen.getByRole("alert").textContent).toBe("Try again");
    expect(update).not.toHaveBeenCalled();
    expect(change).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(confirm); });
    expect(guard.mock.calls[1][0]).toEqual({ value: "proposal", previousValue: "" });
    expect(change).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledExactlyOnceWith("proposal");
  });
  it("discards an unfinished composition when the owner replaces a value and keeps the editor open", () => {
    const change = vi.fn(), toggle = vi.fn();
    const editor = (value: string) => <Input editMode={mode} open value={value} onChange={change} onOpenChange={toggle} />;
    const view = render(editor("旧值"));
    const previous = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.compositionStart(previous);
    fireEvent.input(previous, { target: { value: "候选" }, isComposing: true });
    fireEvent.keyDown(previous, { key: "Enter", isComposing: true });
    expect(change).not.toHaveBeenCalled();
    view.rerender(editor("外部更新"));
    expect(toggle.mock.calls).toEqual([[false]]);
    const field = screen.getByRole("textbox") as HTMLInputElement;
    expect(field.value).toBe("外部更新");
    expect(document.activeElement).toBe(field);
    fireEvent.compositionEnd(previous, { target: { value: "过期候选" } });
    fireEvent.input(previous, { target: { value: "过期候选" } });
    expect(field.value).toBe("外部更新");
    fireEvent.change(field, { target: { value: "新草稿" } });
    fireEvent.keyDown(field, { key: "Enter" });
    expect(change.mock.calls.map(call => call[0])).toEqual(["新草稿"]);
  });
  it("aborts callback guards on external replacement and ignores late approval", async () => {
    let finish: ((ok: boolean) => void) | undefined;
    let signal: AbortSignal | undefined;
    const change = vi.fn(), toggle = vi.fn();
    const options = { editMode: mode, open: true, onChange: change, onOpenChange: toggle } as const;
    const { rerender } = render(<Input {...options} value="old"
      beforeCommit={(_payload, done, context) => { finish = done; signal = context.signal; }} />);
    expect(toggle).not.toHaveBeenCalled();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "draft" } });
    fireEvent.click(screen.getByRole("button", { name: "确认" }));
    expect(signal?.aborted).toBe(false);
    rerender(<Input {...options} value="replacement" />);
    expect(signal?.aborted).toBe(true);
    expect(toggle.mock.calls).toEqual([[false]]);
    await act(async () => { finish?.(true); });
    expect(change).not.toHaveBeenCalled();
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("replacement");
  });
});

it("preserves the backward selection when numeric normalization removes text", () => {
  render(<Input type="number" />);
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.input(input, { target: { value: "12x34", selectionStart: 1, selectionEnd: 4, selectionDirection: "backward" } });
  expect(input.value).toBe("1234");
  expect([input.selectionStart, input.selectionEnd, input.selectionDirection]).toEqual([1, 3, "backward"]);
});

it("restores a backward selection against the value accepted by the owner", async () => {
  function Field() {
    const [value, setValue] = useState("1234");
    return <Input value={value} onChange={text => setValue(text?.replace(/[^0-9]/g, "") ?? "")} />;
  }
  render(<Field />);
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.input(input, { target: { value: "12x34", selectionStart: 1, selectionEnd: 4, selectionDirection: "backward" } });
  await act(async () => {});
  expect(input.value).toBe("1234");
  expect([input.selectionStart, input.selectionEnd, input.selectionDirection]).toEqual([1, 3, "backward"]);
  fireEvent.input(input, { target: { value: "1x2534", selectionStart: 2, selectionEnd: 2 } });
  await act(async () => {});
  expect(input.value).toBe("12534");
  expect([input.selectionStart, input.selectionEnd]).toEqual([1, 1]);
});

it("keeps the native buffer and listeners owned by Input while forwarding field metadata", () => {
  const paste = vi.fn(), nativeInput = vi.fn(), change = vi.fn();
  render(<Input name="parcel" className="tracking-field" data-route="north" pattern="[0-9]+"
    defaultValue="12" maxLength={3} onPaste={paste} onInput={nativeInput} onChange={change} />);
  const field = screen.getByRole("textbox") as HTMLInputElement;
  expect([field.value, field.type, field.disabled, field.readOnly]).toEqual(["12", "text", false, false]);
  expect(field.hasAttribute("size")).toBe(false);
  expect(field.closest(".tracking-field")).not.toBeNull();
  expect(field.classList.contains("tracking-field")).toBe(false);
  expect([field.name, field.dataset.route, field.pattern]).toEqual(["parcel", "north", "[0-9]+"]);
  fireEvent.paste(field);
  fireEvent.input(field, { target: { value: "12345" } });
  expect(paste).toHaveBeenCalledTimes(1);
  expect(nativeInput).toHaveBeenCalledTimes(1);
  expect(change.mock.calls[0][0]).toBe("123");
});

it("masks a visible password when the form enters read mode, and honors an explicit field override", () => {
  const draw = (readPretty: boolean, override?: boolean) => <Form readPretty={readPretty}>
    <Input.Group><Input.GroupLabel>Access</Input.GroupLabel>
      <Input.Password visibility value="example-pass" readPretty={override} /></Input.Group>
  </Form>;
  const view = render(draw(false));
  expect(view.getByRole("textbox")).toBeTruthy();
  view.rerender(draw(true));
  expect(view.container.textContent).toContain("••••••");
  expect(view.container.innerHTML).not.toContain("example-pass");
  view.rerender(draw(true, false));
  expect((view.getByRole("textbox") as HTMLInputElement).value).toBe("example-pass");
});

it.each([false, "false"] as const)("restores an explicit native busy hint (%s) after loading", hint => {
  const onChange = vi.fn();
  const props = { "aria-busy": hint, onChange };
  const view = render(<Input {...props} loading loadingMode="line"/>);
  const input = screen.getByRole("textbox");
  expect(input.getAttribute("aria-busy")).toBe("true");
  fireEvent.change(input, {target: {value: "updated"}});
  expect(onChange.mock.calls[0][0]).toBe("updated");
  view.rerender(<Input {...props}/>);
  expect(input.getAttribute("aria-busy")).toBe("false");
  view.rerender(<Input aria-busy={true}/>);
  expect(input.getAttribute("aria-busy")).toBe("true");
  expect(view.container.querySelector(".mp-loading")).toBeNull();
});

it("names the popup and its trigger from the live form label unless the input has an explicit name", () => {
  const draw = (label: string, props: React.ComponentProps<typeof Input> = {}) =>
    <Form><Form.Item label={label}><Input editMode="popup" placeholder="Enter a nickname" {...props}/></Form.Item></Form>;
  const view = render(draw("Account"));
  const trigger = screen.getByRole("button", {name: "Account"});
  fireEvent.click(trigger);
  const panel = screen.getByRole("dialog", {name: "Account"});
  expect(screen.getByRole("textbox", {name: "Account"})).toBeTruthy();
  view.rerender(draw("Profile"));
  expect(screen.getByRole("dialog", {name: "Profile"})).toBe(panel);
  view.rerender(draw("Profile", {"aria-label":"Display name"}));
  expect(screen.getByRole("dialog", {name: "Display name"})).toBe(panel);
  view.rerender(draw("Profile", {ariaLabel:"Nickname", "aria-label":"Account name"}));
  expect(screen.getByRole("dialog", {name: "Nickname"})).toBe(panel);
  expect(screen.getByRole("button", {name: "Nickname"})).toBe(trigger);
  view.rerender(draw("Profile", {ariaLabel: "", "aria-label": "Account name"}));
  expect(screen.getByRole("dialog", {name: "Account name"})).toBe(panel);
  expect(screen.getByRole("button", {name: "Account name"})).toBe(trigger);
  expect(screen.getByRole("textbox", {name: "Account name"})).toBeTruthy();
  view.rerender(draw("Profile"));
  expect(screen.getByRole("dialog", {name: "Profile"})).toBe(panel);
});

it("clears only the popup draft, preserves null, and restores input focus until confirmation", () => {
  const change = vi.fn(), clear = vi.fn(), empty = vi.fn(() => null);
  const props = {editMode:"popup" as const, clearable:true, defaultValue:"Sam", emptyValue:empty, onClear:clear, onChange:change};
  const view = render(<Input {...props}/>);
  const open = () => fireEvent.click(screen.getByRole("button", {name:"Sam"}));
  open();
  const clickClear = () => fireEvent.click(screen.getAllByRole("button",{name:"清空"}).at(-1)!);
  clickClear();
  const input = screen.getByRole("textbox") as HTMLInputElement;
  expect(input.value).toBe("");
  expect(document.activeElement).toBe(input);
  clickClear();
  expect(empty).toHaveBeenCalledTimes(1);
  expect(clear).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(input,{key:"Escape"});
  open();
  expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("Sam");
  view.rerender(<Input {...props} loading/>);
  expect(screen.queryByTitle("清空")).toBeNull();
  view.rerender(<Input {...props}/>);
  clickClear();
  fireEvent.keyDown(screen.getByRole("textbox"),{key:"Enter"});
  expect(change.mock.calls.map(args=>args[0])).toEqual([null]);
});

it("retains a cleared popup draft after a rejected save and prevents a second clear while saving", async () => {
  let decide: ((accepted: boolean) => void) | undefined;
  const beforeCommit = vi.fn(() => new Promise<boolean>(resolve => { decide = resolve; }));
  const change = vi.fn(), clear = vi.fn();
  render(<Input clearable editMode="popup" defaultValue="Sam" beforeCommit={beforeCommit} onClear={clear} onChange={change}/>);
  fireEvent.click(screen.getByRole("button", {name: "Sam"}));
  const clearDraft = screen.getByTitle("清空") as HTMLButtonElement;
  expect(clearDraft.getAttribute("aria-label")).toBe("清空");
  expect(clearDraft.querySelector('svg[aria-hidden="true"]')).toBeTruthy();
  expect(clearDraft.textContent).toBe("");
  fireEvent.click(clearDraft);
  fireEvent.keyDown(screen.getByRole("textbox"), {key:"Enter"});
  expect(clearDraft.disabled).toBe(true);
  fireEvent.click(clearDraft);
  expect(clear).toHaveBeenCalledTimes(1);
  await act(async () => decide?.(false));
  expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("");
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(screen.getByRole("textbox"), {key:"Enter"});
  await act(async () => decide?.(true));
  expect(change.mock.calls.map(args => args[0])).toEqual([""]);
  expect(screen.queryByRole("dialog")).toBeNull();
});


it("uses Loading defaults and field-sized custom icons in the suffix", () => {
  try {
    Loading.setPropsDefaults({type: "wave", color: "tomato", tip: "Checking"});
    const view = render(<Input loading size="sm" />);
    const wave = view.container.querySelector<HTMLElement>(".mp-loading__wave");
    expect(wave?.style.width).toBe("14px");
    expect(wave?.firstElementChild).toHaveProperty("style.backgroundColor", "tomato");
    view.rerender(<FieldDecorator loading size="sm" loadingIcon={<i>Custom</i>} />);
    expect(view.container.querySelector(".mp-loading__wave")).toBeNull();
    const indicator = screen.getByText("Custom").parentElement!;
    expect(indicator.style.fontSize).toBe("14px");
    expect(indicator.style.color).toBe("tomato");
    expect(screen.getByText("Checking")).toBeTruthy();
    view.rerender(<Input loading loadingMode="line" />);
    expect(screen.queryByText("Checking")).toBeNull();
  } finally {
    Loading.setPropsDefaults({type: undefined, color: undefined, tip: undefined});
  }
});

it("keeps the counted draft busy until asynchronous confirmation settles", async () => {
  let finish!: (allow: boolean) => void;
  const changed = vi.fn();
  const view = render(<Input defaultOpen editMode="popup" maxLength={2} showWordLimit
    aria-busy="false" wordLength={text => Array.from(text).length}
    wordSlice={(text, limit) => Array.from(text).slice(0, limit).join("")}
    beforeCommit={() => new Promise<boolean>(resolve => { finish = resolve; })} onChange={changed} />);
  const field = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.change(field, {target: {value: "😀中文"}});
  expect(field.value).toBe("😀中");
  expect(screen.getByText("2/2")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", {name: "确认"}));
  expect(view.container.ownerDocument.querySelector(".mp-field-decorator__loading-icon")).toBeTruthy();
  expect(field.disabled).toBe(true);
  expect(field.getAttribute("aria-busy")).toBe("true");
  await act(async () => { finish(false); });
  expect(view.container.ownerDocument.querySelector(".mp-field-decorator__loading-icon")).toBeNull();
  expect(field.disabled).toBe(false);
  expect(field.getAttribute("aria-busy")).toBe("false");
  expect(field.value).toBe("😀中");
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name: "确认"}));
  await act(async () => { finish(true); });
  expect(changed.mock.calls.map(call => call[0])).toEqual(["😀中"]);
});

it("accepts HTML popup containers from other documents before and after adoption", () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  try {
    const foreign = frame.contentDocument!.createElement("main");
    const validate = inputProps.popupContainer.validator;
    expect(validate(document.createElement("main"))).toBe(true);
    expect(validate(foreign)).toBe(true);
    document.adoptNode(foreign);
    expect(validate(foreign)).toBe(true);
    expect(validate(document.createElementNS("http://www.w3.org/2000/svg", "svg"))).toBe(false);
    expect(validate({ownerDocument: document, namespaceURI: foreign.namespaceURI})).toBe(false);
  } finally {
    frame.remove();
  }
});

it("keeps an outer draft editable after a nested dialog unmounts during composition", () => {
  const change = vi.fn();
  const editor = (nested: boolean) => <Input editMode="popup" defaultOpen defaultValue="first"
    aria-label="Outer field" onChange={change}
    suffix={nested && <div role="dialog" aria-label="Lookup"><input aria-label="Lookup text" /></div>} />;
  const view = render(editor(true));
  const outer = screen.getByRole("textbox", {name: "Outer field"});
  fireEvent.change(outer, { target: { value: "saved draft" } });
  const lookup = screen.getByRole("textbox", {name: "Lookup text"});
  fireEvent.compositionStart(lookup);
  fireEvent.keyDown(lookup, {key: "Enter", isComposing: true});
  expect(change).not.toHaveBeenCalled();
  view.rerender(editor(false));
  fireEvent.keyDown(outer, { key: "Enter" });
  expect(change.mock.calls.map(call => call[0])).toEqual(["saved draft"]);
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("keeps readonly password visibility controlled and preserves the suffix while toggling", () => {
  const change = vi.fn(), visibilityChange = vi.fn();
  const draw = (visibility: boolean, disabled = false) => <Input.Group disabled={disabled}>
    <Input.Password readOnly value="sample" aria-label="Password" visibility={visibility}
      suffix={<span>Caps Lock</span>} onVisibilityChange={visibilityChange} onChange={change} />
  </Input.Group>;
  const view = render(draw(false));
  const field = screen.getByLabelText<HTMLInputElement>("Password");
  const toggle = screen.getByRole<HTMLButtonElement>("button", {pressed: false});
  const suffix = screen.getByText("Caps Lock");
  const icon = () => toggle.querySelector("svg")!;
  expect(icon().getAttribute("viewBox")).toBe("0 0 24 24");
  expect(icon().getAttribute("aria-hidden")).toBe("true");
  fireEvent.click(toggle);
  expect(visibilityChange.mock.calls).toEqual([[true]]);
  expect(field.type).toBe("password");
  view.rerender(draw(true, true));
  expect(toggle.disabled).toBe(true);
  expect(icon().getAttribute("viewBox")).toBe("0 0 48 48");
  expect(screen.getByRole("button", {pressed: true})).toBe(toggle);
  expect(screen.getByText("Caps Lock")).toBe(suffix);
  fireEvent.click(toggle);
  expect(visibilityChange).toHaveBeenCalledTimes(1);
  expect(field.readOnly).toBe(true);
  expect(field.type).toBe("text");
  expect(change).not.toHaveBeenCalled();
});

it("preserves group label IDs containing nonbreaking spaces when adding form help", () => {
  const suffixId = "address\u00a0suffix";
  render(<Form><Form.Item label="Website" help="Enter a domain">
    <Input.Group>
      <Input.GroupLabel id="protocol">https://</Input.GroupLabel>
      <Input.Group>
        <Input aria-label="Domain" aria-describedby={`protocol\t${suffixId}\nprotocol`} />
        <Input.GroupLabel id={suffixId}>.com</Input.GroupLabel>
      </Input.Group>
    </Input.Group>
  </Form.Item></Form>);
  const field = screen.getByRole("textbox");
  const ids = field.getAttribute("aria-describedby")!.split(" ");
  expect(ids.slice(0, 2)).toEqual(["protocol", suffixId]);
  expect(ids.map(id => document.getElementById(id)?.textContent)).toEqual(["https://", ".com", "Enter a domain"]);
});

it("labels the popup reference and renders its decorative direction icon next to the value", () => {
  const view = render(<Input editMode="popup" defaultValue="Release notes" size="lg" aria-label="Topic" />);
  const trigger = screen.getByRole("button", { name: "Topic" });
  expect(trigger.classList.contains("mp-field-presentation__reference--size-lg")).toBe(true);
  expect(trigger.textContent).toBe("Release notes");
  expect(trigger.lastElementChild?.tagName.toLowerCase()).toBe("svg");
  expect(trigger.lastElementChild?.getAttribute("aria-hidden")).toBe("true");
  fireEvent.keyDown(trigger, { key: "F2" });
  expect(screen.getByRole("dialog")).toBeTruthy();
  view.rerender(<Input readPretty defaultValue="Release notes" size="lg" aria-label="Topic" />);
  expect(view.container.querySelector(".mp-field-presentation__read--size-lg")?.textContent).toBe("Release notes");
});

it("opens and cancels the editor without requesting a page scroll", () => {
  render(<Input editMode="popup" aria-label="Topic" defaultValue="Release notes" />);
  const trigger = screen.getByRole("button", { name: "Topic" });
  const focus = vi.spyOn(HTMLElement.prototype, "focus");
  try {
    fireEvent.keyDown(trigger, { key: "F2" });
    const field = screen.getByRole("textbox");
    expect(document.activeElement).toBe(field);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    focus.mockClear();
    fireEvent.keyDown(field, { key: "Escape" });
    expect(document.activeElement).toBe(trigger);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
  } finally {
    focus.mockRestore();
  }
});

it.each([Input, Textarea])("trims a custom clear proposal once and preserves the clear commit", Field => {
  const model = vi.fn(), commit = vi.fn(), clear = vi.fn();
  function Owner() {
    const [value, setValue] = useState<string | null>("initial");
    return <Field value={value} editMode="direct" clearable emptyValue={() => " reset "}
      modelModifiers={{trim: true}} onClear={clear} onCommit={commit}
      onValueChange={next => { model(next); setValue(next); }} />;
  }
  render(<Owner />);
  const input = screen.getByRole("textbox") as HTMLInputElement | HTMLTextAreaElement;
  fireEvent.focus(input);
  fireEvent.click(screen.getByRole("button"));
  expect(input.value).toBe("reset");
  fireEvent.blur(input);
  expect(model.mock.calls).toEqual([["reset"]]);
  expect(clear).toHaveBeenCalledTimes(1);
  expect(commit.mock.calls.map(([value]) => value)).toEqual([" reset "]);
});

it("selects a deferred field through its public handle and respects the current group state", () => {
  const instance = createRef<InputHandle>(), native = createRef<HTMLInputElement>();
  const change = vi.fn();
  const tree = (readOnly: boolean) => <Input.Group readOnly={readOnly}><Input ref={native} instanceRef={instance}
    aria-label="Name" editMode="popup" defaultValue="Reed" onChange={change} /></Input.Group>;
  const view = render(tree(true));
  const { select, blur, focus } = instance.current!;
  act(() => select());
  expect(native.current).toBeNull();
  view.rerender(tree(false));
  act(() => select());
  const field = screen.getByRole("textbox") as HTMLInputElement;
  expect(native.current).toBe(field);
  expect(instance.current?.inputRef).toBe(field);
  expect([field.selectionStart, field.selectionEnd]).toEqual([0, 4]);
  act(() => blur());
  expect(document.activeElement).not.toBe(field);
  act(() => focus());
  expect(document.activeElement).toBe(field);
  view.rerender(tree(true));
  expect(native.current).toBeNull();
  expect(instance.current?.inputRef).toBeNull();
  expect(change).not.toHaveBeenCalled();
  view.unmount();
  expect(instance.current).toBeNull();
});

it.each([false, true])("ignores text events queued after cancelling the editor (controlled: %s)", async controlled => {
  const typed = vi.fn();
  const pasted = vi.fn();
  const pressedEnter = vi.fn();
  const compositionStart = vi.fn();
  const compositionEnd = vi.fn();
  const slice = vi.fn((value: string, limit: number) => value.slice(0, limit));
  const changed = vi.fn();
  const requested = vi.fn();
  render(<Input aria-label="Delivery note" editMode="popup" defaultOpen
    open={controlled ? true : undefined} defaultValue="seed" maxLength={4} wordSlice={slice}
    onInput={typed} onPaste={pasted} onPressEnter={pressedEnter} onOpenChange={requested}
    onCompositionStart={compositionStart} onCompositionEnd={compositionEnd} onValueChange={changed} />);
  const input = screen.getByRole<HTMLInputElement>("textbox");
  await act(async () => {
    fireEvent.keyDown(input, { key: "Escape" });
    fireEvent.paste(input, { clipboardData: { getData: () => "obsolete" } });
    fireEvent.input(input, { target: { value: "obsolete" } });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.compositionStart(input);
    fireEvent.compositionEnd(input, { data: "旧" });
  });
  expect(requested.mock.calls).toEqual([[false]]);
  for (const effect of [typed, pasted, pressedEnter, compositionStart, compositionEnd, slice, changed]) {
    expect(effect).not.toHaveBeenCalled();
  }
  if (!controlled) fireEvent.click(screen.getByRole("button", { name: "Delivery note" }));
  const next = screen.getByRole<HTMLInputElement>("textbox");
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
  expect(pressedEnter).toHaveBeenCalledOnce();
  expect(changed).toHaveBeenCalledExactlyOnceWith("新");
});

it("discards an active composition when the owner keeps the cancelled editor open", async () => {
  const ended = vi.fn();
  const changed = vi.fn();
  const requested = vi.fn();
  render(<Input aria-label="Delivery note" editMode="popup" open defaultValue="seed"
    onOpenChange={requested} onCompositionEnd={ended} onValueChange={changed} />);
  const old = screen.getByRole<HTMLInputElement>("textbox");
  old.focus();
  fireEvent.compositionStart(old);
  fireEvent.input(old, { target: { value: "未" }, isComposing: true });
  expect(old.value).toBe("未");
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "关闭" })); });
  expect(requested).toHaveBeenCalledExactlyOnceWith(false);
  const next = screen.getByRole<HTMLInputElement>("textbox");
  expect(next).not.toBe(old);
  expect(next.value).toBe("seed");
  expect(document.activeElement).toBe(next);
  fireEvent.compositionEnd(old, { data: "未完成" });
  expect(ended).not.toHaveBeenCalled();
  fireEvent.input(next, { target: { value: "new" } });
  fireEvent.keyDown(next, { key: "Enter" });
  expect(changed).toHaveBeenCalledExactlyOnceWith("new");
});

it("discards an input composition that ends inside a disabled native fieldset", () => {
  const inputChange = vi.fn(), enter = vi.fn();
  const view = render(<fieldset><Input defaultValue="Saved" onValueChange={inputChange} onPressEnter={enter} /></fieldset>);
  const fieldset = view.container.querySelector("fieldset")!;
  const input = screen.getByRole<HTMLInputElement>("textbox");
  act(() => input.focus());
  fireEvent.compositionStart(input);
  fireEvent.input(input, {target:{value:"Draft"}, inputType:"insertCompositionText", isComposing:true});
  fieldset.disabled = true;
  fireEvent.compositionEnd(input, {target:{value:"Stale draft"}, data:"Stale draft"});
  fireEvent.keyDown(input, {key:"Enter"});
  expect(input.value).toBe("Saved");
  expect(inputChange).not.toHaveBeenCalled();
  expect(enter).not.toHaveBeenCalled();

  fieldset.disabled = false;
  fireEvent.input(input, {target:{value:"Fresh"}});
  expect(inputChange).toHaveBeenCalledExactlyOnceWith("Fresh");
  expect(input.value).toBe("Fresh");
});
