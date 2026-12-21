import { LocaleProvider } from "../../locale-provider";
import { enUS } from "../../locale";
import { createRef, useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { Form, type FormInstance, type FormValidateTrigger } from "../index";
import { Switch } from "../../switch";
import { Input } from "../../input";
afterEach(cleanup);

it.each(["field", "submit"] as const)("validates the model written in the same batch (%s)", async mode => {
  const ref = createRef<FormInstance>();
  const seen = vi.fn(), completed = vi.fn(), submitted = vi.fn();
  let finish!: () => void;
  const gate = new Promise<void>(resolve => { finish = resolve; });
  const rule = async (
    value: unknown, context: { model: Readonly<Record<string, unknown>> | undefined },
  ) => {
    seen(value, context.model);
    await gate;
    return value === "blocked" ? "Blocked value" : true;
  };
  function Owner() {
    const [model, setModel] = useState<Record<string, unknown>>({ a: "initial", b: "other" });
    return <Form ref={ref} model={model} onModelChange={setModel} onSubmitFailed={event => {
      submitted(event.values);
      completed(event.errors);
    }}>
      <Form.Item field="a" rules={[rule]} validateTrigger={[]}><Input /></Form.Item>
      <Form.Item field="b" />
    </Form>;
  }
  const view = render(<Owner />);
  let validation: Promise<unknown> | undefined;
  act(() => {
    ref.current!.setFields({ a: { value: "blocked" }, b: { value: "updated" } });
    if (mode === "field") validation = ref.current!.validateField("a", completed);
    else fireEvent.submit(ref.current!);
  });
  await waitFor(() => expect(seen).toHaveBeenCalledExactlyOnceWith("blocked", { a: "blocked", b: "updated" }));
  await act(async () => { finish(); await gate; await validation; });
  const error = { a: expect.objectContaining({ field: "a", message: "Blocked value" }) };
  expect(completed).toHaveBeenCalledExactlyOnceWith(error);
  expect(submitted.mock.calls).toEqual(mode === "submit" ? [[{ a: "blocked", b: "updated" }]] : []);
  expect(view.getByRole("alert").textContent).toBe("Blocked value");
});

it("retains supplied field feedback after a rule throws and isolates concurrent retries", async () => {
  const ref = createRef<FormInstance>();
  const tasks: { resolve(value: true): void; reject(error: Error): void }[] = [];
  const rule = () => new Promise<true>((resolve, reject) => tasks.push({ resolve, reject }));
  const rules = () => rule();
  const { container } = render(<Form ref={ref} model={{ name: "saved" }}>
    <Form.Item field="name" label="Name" rules={rules} validateTrigger={[]} feedback><Input /></Form.Item>
  </Form>);
  const spinner = () => container.querySelector(".mp-input-feedback--validating");
  act(() => ref.current!.setFields({ name: { message: "Already in use" } }));
  expect(screen.getByRole("alert").textContent).toBe("Already in use");
  const offline = new Error("Offline");
  const validate = () => ref.current!.validate().catch((error: unknown) => error);
  let first!: ReturnType<typeof validate>;
  let second!: ReturnType<typeof validate>;
  act(() => { first = validate(); second = validate(); });
  expect(spinner()).not.toBeNull();
  await act(async () => { tasks[0].reject(offline); expect(await first).toBe(offline); });
  expect(spinner()).not.toBeNull();
  await act(async () => { tasks[1].reject(offline); expect(await second).toBe(offline); });
  expect(spinner()).toBeNull();
  const message = screen.getByRole("alert");
  expect(message.textContent).toBe("Already in use");
  const description = screen.getByRole("textbox").getAttribute("aria-describedby");
  expect(document.getElementById(description!)?.contains(message)).toBe(true);
  await act(async () => {
    const retry = validate();
    tasks[2].resolve(true);
    expect(await retry).toBeUndefined();
  });
  expect(screen.queryByRole("alert")).toBeNull();
});

it("validates registered nested fields, reports accessible errors and clears one field", async () => {
  const ref = createRef<FormInstance>();
  const failed = vi.fn();
  const success = vi.fn();
  const submitted = vi.fn();
  const rules = {"rows[0].name": (value: unknown) => !!value || "Enter name"};
  const tree = (name: string) => <Form ref={ref} model={{rows: [{name}]}} rules={rules}
    onSubmit={submitted} onSubmitSuccess={success} onSubmitFailed={failed}>
    <Form.Item field="rows[0].name" label="Name"><Input /></Form.Item>
  </Form>;
  const view = render(tree(""));
  fireEvent.submit(ref.current!);
  await waitFor(() => expect(failed).toHaveBeenCalledTimes(1));
  expect(screen.getByText("Enter name").id).toBe(screen.getByRole("textbox").getAttribute("aria-describedby"));
  expect(failed.mock.calls[0][0].errors["rows[0].name"].message).toBe("Enter name");
  expect(submitted).toHaveBeenCalledTimes(1);
  act(() => ref.current!.clearValidate("rows[0].name"));
  expect(screen.queryByText("Enter name")).toBeNull();
  view.rerender(tree("Ada"));
  fireEvent.submit(ref.current!);
  await waitFor(() => expect(success.mock.calls[0][0]).toEqual({rows:[{name:"Ada"}]}));
});

it.each([true, false])("stops the old submit notification when a result handler submits again (valid: %s)", async valid => {
  const ref = createRef<FormInstance>();
  const submitted = vi.fn();
  const model = { name: "Ada" };
  const pending: Array<(message?: string) => void> = [];
  const rules = async () => {
    const message = await new Promise<string | undefined>(resolve => pending.push(resolve));
    return message ?? true;
  };
  let retried = false;
  const requestAgain = vi.fn(() => {
    if (retried) return;
    retried = true;
    fireEvent.submit(ref.current!);
  });
  render(<Form ref={ref} model={model} onSubmit={submitted}
    onSubmitSuccess={valid ? requestAgain : undefined}
    onSubmitFailed={valid ? undefined : requestAgain}>
    <Form.Item field="name" rules={rules} validateTrigger={[]}><Input /></Form.Item>
  </Form>);

  fireEvent.submit(ref.current!);
  await waitFor(() => expect(pending).toHaveLength(1));
  await act(async () => pending[0](valid ? undefined : "Original error"));
  await waitFor(() => expect(pending).toHaveLength(2));
  expect(requestAgain).toHaveBeenCalledOnce();
  expect(submitted).not.toHaveBeenCalled();

  await act(async () => pending[1]());
  expect(submitted).toHaveBeenCalledExactlyOnceWith({ values: model, errors: undefined }, expect.anything());
});

it.each([true, false])("delivers only the newest pending submission to the current handlers (valid: %s)", async valid => {
  const ref = createRef<FormInstance>();
  const model = { name: "Ada" };
  const tasks: Array<(valid: boolean) => void> = [];
  const rule = async () => {
    const accepted = await new Promise<boolean>(resolve => tasks.push(resolve));
    return accepted || "Unavailable";
  };
  const callbacks = () => ({ onSubmit: vi.fn(), onSubmitSuccess: vi.fn(), onSubmitFailed: vi.fn() });
  const previous = callbacks();
  const current = callbacks();
  const tree = (handlers: ReturnType<typeof callbacks>) => <Form ref={ref} model={model} {...handlers}>
    <Form.Item field="name" rules={rule} validateTrigger={[]}><Input /></Form.Item>
  </Form>;
  const view = render(tree(previous));
  fireEvent.submit(ref.current!);
  fireEvent.submit(ref.current!);
  await waitFor(() => expect(tasks).toHaveLength(2));
  view.rerender(tree(current));

  await act(async () => tasks[1](valid));
  await act(async () => tasks[0](!valid));

  for (const callback of Object.values(previous)) expect(callback).not.toHaveBeenCalled();
  expect(current.onSubmit).toHaveBeenCalledTimes(1);
  const [result, event] = current.onSubmit.mock.calls[0];
  const failure = {name: expect.objectContaining({message: "Unavailable"})};
  const errors = valid ? undefined : failure;
  expect(result).toEqual({values: model, errors});
  expect(current.onSubmitSuccess.mock.calls).toEqual(valid ? [[model, event]] : []);
  expect(current.onSubmitFailed.mock.calls).toEqual(valid ? [] : [[result, event]]);
});

it("suppresses obsolete submit events and field feedback when model changes mid-validation", async () => {
  let complete!: () => void;
  const pending = new Promise<void>(resolve => { complete = resolve; });
  const submitted = vi.fn();
  const ref = createRef<FormInstance>();
  const rule = async (value: unknown) => { if (value === "old") { await pending; return "Stale error"; } return true; };
  const tree = (name: string) => <Form ref={ref} model={{name}} onSubmit={submitted}>
    <Form.Item field="name" rules={rule} label="Name"><Input /></Form.Item>
  </Form>;
  const view = render(tree("old"));
  fireEvent.submit(ref.current!);
  view.rerender(tree("new"));
  fireEvent.submit(ref.current!);
  await waitFor(() => expect(submitted).toHaveBeenCalledTimes(1));
  await act(async () => { complete(); await pending; });
  expect(submitted).toHaveBeenCalledTimes(1);
  expect(submitted.mock.calls[0][0]).toEqual({values:{name:"new"}, errors:undefined});
  expect(screen.queryByText("Stale error")).toBeNull();
});

it("runs only configured input triggers and validates the committed controlled model", async () => {
  const inspect = vi.fn();
  const rule = (value: unknown) => { inspect(value); return true; };
  function Example({trigger}: {trigger?: FormValidateTrigger | FormValidateTrigger[]}) {
    const [name, setName] = useState<string | null>("a");
    return <Form model={{name}}><Form.Item field="name" label="Name" rules={rule} validateTrigger={trigger}>
      <Input clearable value={name} onChange={setName} />
    </Form.Item></Form>;
  }
  const view = render(<Example />);
  const input = screen.getByRole("textbox");
  fireEvent.focus(input);
  fireEvent.change(input, {target:{value:"b"}});
  expect(inspect).not.toHaveBeenCalled();
  fireEvent.blur(input);
  await waitFor(() => expect(inspect.mock.calls).toEqual([["b"]]));
  view.rerender(<Example trigger={["input","focus"]}/>);
  fireEvent.focus(input);
  fireEvent.compositionStart(input);
  fireEvent.change(input, {target:{value:"丙"}});
  expect(inspect.mock.calls).toEqual([["b"],["b"]]);
  fireEvent.compositionEnd(input);
  await waitFor(() => expect(inspect.mock.calls).toEqual([["b"],["b"],["丙"]]));
  view.rerender(<Example trigger="clear"/>);
  fireEvent.blur(input);
  fireEvent.click(screen.getByRole("button"));
  await waitFor(() => expect(inspect.mock.calls.at(-1)).toEqual([""]));
  expect(inspect).toHaveBeenCalledTimes(4);
});

it("validates Switch changes with the updated value and honors the blur trigger", async () => {
  const inspect = vi.fn();
  const rule = (value: unknown) => { inspect(value); return true; };
  function Example() {
    const [enabled, setEnabled] = useState(false);
    return <Form model={{enabled}}><Form.Item field="enabled" label="Updates" rules={rule} validateTrigger={["change","blur"]}>
      <Switch value={enabled} onChange={value => setEnabled(value === true)}/>
    </Form.Item></Form>;
  }
  render(<Example/>);
  const control = screen.getByRole("switch");
  fireEvent.focus(control);
  expect(inspect).not.toHaveBeenCalled();
  fireEvent.click(control);
  await waitFor(() => expect(inspect.mock.calls).toEqual([[true]]));
  fireEvent.blur(control);
  await waitFor(() => expect(inspect.mock.calls).toEqual([[true],[true]]));
});

it("keeps an editor draft local, focuses it on a blocked submission and releases the form after cancel", async () => {
  const ref = createRef<FormInstance>();
  const failed = vi.fn();
  const submitted = vi.fn();
  const inspect = vi.fn();
  const rule = (value: unknown) => { inspect(value); return true; };
  render(<Form ref={ref} model={{name:"saved"}} onSubmitFailed={failed} onSubmit={submitted}>
    <Form.Item field="name" label="Name" rules={rule} validateTrigger={["input", "focus", "blur"]}>
      <Input editMode="popup" defaultOpen defaultValue="saved"/>
    </Form.Item>
  </Form>);
  const draft = screen.getByRole("textbox");
  fireEvent.change(draft, {target:{value:"new draft"}});
  fireEvent.submit(ref.current!);
  expect(failed.mock.calls[0][0]).toEqual({values:{name:"saved"}, errors:{editing:{field:"editing",message:"请先完成当前字段编辑"}}});
  expect(document.activeElement).toBe(draft);
  expect(submitted).not.toHaveBeenCalled();
  expect(inspect).not.toHaveBeenCalled();
  fireEvent.keyDown(draft,{key:"Escape"});
  fireEvent.submit(ref.current!);
  await waitFor(() => expect(submitted.mock.calls[0][0]).toEqual({values:{name:"saved"}, errors:undefined}));
  expect(inspect.mock.calls).toEqual([["saved"]]);
});

it("validates the draft and nested candidate model before running the commit guard", async () => {
  const original = {rows:[{name:"saved", priority:1}]};
  const seen = vi.fn();
  const guard = vi.fn(() => true);
  const change = vi.fn();
  const rule = (value: unknown, context: {model?: Readonly<Record<string, unknown>>}) => {
    seen(value, context.model);
    return value === "accepted" || "Choose another name";
  };
  render(<Form model={original}><Form.Item field="rows[0].name" rules={rule} validateTrigger={[]}>
    <Input editMode="popup" defaultOpen defaultValue="saved" beforeCommit={guard} onChange={change}/>
  </Form.Item></Form>);
  const input = screen.getByRole("textbox");
  const confirm = screen.getByRole("button", {name:"确认"});
  fireEvent.change(input,{target:{value:"short"}});
  fireEvent.click(confirm);
  expect((await within(screen.getByRole("dialog")).findByRole("alert")).textContent).toBe("Choose another name");
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(guard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(seen.mock.calls[0]).toEqual(["short",{rows:[{name:"short",priority:1}]}]);
  fireEvent.change(input,{target:{value:"accepted"}});
  fireEvent.click(confirm);
  await waitFor(() => expect(change).toHaveBeenCalledTimes(1));
  expect(guard).toHaveBeenCalledTimes(1);
  expect(change.mock.calls[0][0]).toBe("accepted");
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(original.rows[0].name).toBe("saved");
});

it("closes the draft and discards pending validation when the editor is rebound to another field", async () => {
  let finish!: () => void;
  const pending = new Promise<void>(resolve => { finish = resolve; });
  const started = vi.fn();
  const guard = vi.fn(() => true);
  const change = vi.fn();
  const model = {first:"same", second:"same"};
  const rule = async () => { started(); await pending; return true; };
  const tree = (field: string) => <Form model={model}>
    <Form.Item field={field} rules={rule} validateTrigger={[]}>
      <Input editMode="popup" defaultOpen value="same" beforeCommit={guard} onChange={change}/>
    </Form.Item>
  </Form>;
  const view = render(tree("first"));
  fireEvent.change(screen.getByRole("textbox"), {target:{value:"draft"}});
  fireEvent.click(screen.getByRole("button",{name:"确认"}));
  expect(started).toHaveBeenCalledTimes(1);
  view.rerender(tree("second"));
  await act(async () => { finish(); await pending; });
  expect(guard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("keeps a rejected Switch draft inside its editor and clears the error on cancel", async () => {
  const change = vi.fn();
  render(<Form model={{enabled:true}}><Form.Item field="enabled" rules={(value: unknown) => value === true || "Keep enabled"}>
    <Switch editMode="popup" defaultOpen value onChange={change}/>
  </Form.Item></Form>);
  fireEvent.click(screen.getByRole("switch"));
  fireEvent.click(screen.getByRole("button",{name:"确认"}));
  expect((await within(screen.getByRole("dialog")).findByRole("alert")).textContent).toBe("Keep enabled");
  fireEvent.click(screen.getByRole("button",{name:"关闭"}));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.queryByText("Keep enabled")).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it("replaces help with the announced field error and restores help after clearing", async () => {
  const ref = createRef<FormInstance>();
  render(<Form ref={ref} model={{name:""}}><Form.Item label="Name" field="name" required help="Enter a name">
    <Input />
  </Form.Item></Form>);
  await act(async () => { await ref.current!.validate(); });
  expect(screen.queryByText("Enter a name")).toBeNull();
  const input = screen.getByRole("textbox");
  expect(input.getAttribute("aria-describedby")).toBe(screen.getByRole("alert").closest("[id]")!.id);
  act(() => ref.current!.clearValidate());
  expect(screen.queryByRole("alert")).toBeNull();
  expect(input.getAttribute("aria-describedby")).toBe(screen.getByText("Enter a name").id);
});

it("reports an open field editor using the form locale", () => {
  const failed = vi.fn();
  const ref = createRef<FormInstance>();
  render(<LocaleProvider locale="en-US" messages={{"en-US": enUS}}>
    <Form ref={ref} onSubmitFailed={failed}>
      <Form.Item field="name" label="Name"><Input editMode="popup" defaultOpen /></Form.Item>
    </Form>
  </LocaleProvider>);
  fireEvent.submit(ref.current!);
  expect(failed.mock.calls[0][0].errors.editing).toEqual({
    field: "editing", message: "Finish editing the current field first.",
  });
});
