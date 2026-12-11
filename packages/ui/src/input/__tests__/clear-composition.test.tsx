import { useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormFieldContext } from "../../form/context";
import { InputNumber } from "../../input-number";
import { Textarea } from "../../textarea";
import { Input } from "../index";

afterEach(cleanup);

for (const [name, Field] of [["Input", Input], ["Textarea", Textarea]] as const) {
  it(name + " resets through a late external form owner after the tree moves into a closed shadow root", async () => {
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "closed" });
    const container = document.createElement("div");
    const mount = document.createElement("div");
    const form = document.createElement("form");
    form.id = "external-reset-owner";
    container.append(mount);
    document.body.append(host, container);
    const changes: (string | null)[] = [];
    const view = render(<Field editMode="direct" form={form.id} defaultValue="Seed"
      onChange={value => changes.push(value)} />, { container: mount });
    try {
      const field = view.getByRole("textbox") as HTMLInputElement | HTMLTextAreaElement;
      expect(field.form).toBeNull();
      container.prepend(form);
      fireEvent.change(field, { target: { value: "Edited" } });
      expect(changes).toEqual(["Edited"]);
      expect(field.form).toBe(form);
      await act(async () => { shadow.append(container); });
      expect(field.form).toBe(form);
      await act(async () => form.reset());
      expect(field.value).toBe("Seed");
      expect(changes).toEqual(["Edited"]);
    } finally {
      view.unmount();
      container.remove();
      host.remove();
    }
  });
}

for (const [name, Field] of [["Input", Input], ["Textarea", Textarea]] as const) {
  it(name + " only focuses the editor for decorations inside its native root", () => {
    render(<Field editMode="direct" prefix={<>
      <span>Local decoration</span>
      {createPortal(<span>Portal decoration</span>, document.body)}
    </>} />);
    const field = screen.getByRole("textbox");
    expect(fireEvent.mouseDown(screen.getByText("Portal decoration"))).toBe(true);
    expect(document.activeElement).not.toBe(field);
    expect(fireEvent.mouseDown(screen.getByText("Local decoration"))).toBe(false);
    expect(document.activeElement).toBe(field);
  });

  it(name + " preserves the clear control during composition and resolves the empty value after onClear", () => {
    const events: string[] = [];
    let replacement = "initial";
    render(<FormFieldContext.Provider value={{ notify: event => events.push("form:" + event) }}>
      <Field editMode="direct" value="accepted" clearable onClear={() => {
        events.push("clear");
        replacement = "empty";
      }} emptyValue={() => { events.push("resolve"); return replacement; }}
        onChange={value => events.push("update:" + value)} onCommit={value => events.push("commit:" + value)} />
    </FormFieldContext.Provider>);
    const field = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
    const button = screen.getByRole("button");
    act(() => field.focus());
    fireEvent.compositionStart(field);
    fireEvent.change(field, { target: { value: "候选" } });
    expect(screen.getByRole("button")).toBe(button);
    events.length = 0;
    fireEvent.click(button);
    expect(events).toEqual([]);
    expect(field.value).toBe("候选");
    fireEvent.compositionEnd(field);
    expect(events).toEqual(["form:input", "update:候选"]);
    expect(field.value).toBe("accepted");
    events.length = 0;
    fireEvent.click(button);
    expect(events).toEqual(["clear", "form:clear", "resolve", "form:input", "update:empty", "commit:empty", "form:change"]);
    fireEvent.blur(field);
    expect(events.at(-1)).toBe("form:blur");
    expect(events.filter(event => event.startsWith("commit:"))).toHaveLength(1);
  });

  it(name + " notifies the form of clear input even if the factory returns the current value", () => {
    const events: string[] = [];
    render(<FormFieldContext.Provider value={{ notify: event => events.push(event) }}>
      <Field editMode="direct" defaultValue="keep" emptyValue={() => "keep"} clearable
        onChange={value => events.push("update:" + value)} onCommit={() => events.push("commit")} />
    </FormFieldContext.Provider>);
    fireEvent.click(screen.getByRole("button"));
    expect(events.slice(0, 3)).toEqual(["clear", "input", "update:keep"]);
    expect(events).not.toContain("commit");
    expect(events).not.toContain("change");
  });

  it.each(["", "Replacement"])(name + " does not commit again after the owner synchronously displays %j", accepted => {
    const commits: (string | null)[] = [];
    function Host() {
      const [value, setValue] = useState<string | null>("Initial");
      return <Field editMode="direct" value={value} clearable emptyValue=""
        onValueChange={() => flushSync(() => setValue(accepted))}
        onCommit={next => commits.push(next)} />;
    }
    render(<Host />);
    const field = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
    act(() => field.focus());
    fireEvent.click(screen.getByRole("button"));
    expect(field.value).toBe(accepted);
    expect(commits).toEqual([""]);
    fireEvent.blur(field);
    expect(commits).toEqual([""]);
  });
}

for (const [name, Field] of [["Input", Input], ["Textarea", Textarea]] as const) {
  it.each([false, true])(name + " trims the model once after composition while preserving the local editing buffer (controlled=%s)", controlled => {
    const proposals: (string | null)[] = [], commits: (string | null)[] = [];
    function Host() {
      const [value, accept] = useState<string | null>("");
      return <Field editMode="direct" {...(controlled ? {value} : {})} modelModifiers={{trim: true}}
        maxLength={3} onChange={next => { proposals.push(next); accept(next); }}
        onCommit={next => commits.push(next)} />;
    }
    render(<Host />);
    const field = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
    fireEvent.focus(field);
    fireEvent.compositionStart(field);
    fireEvent.change(field, {target: {value: " 中文字 "}});
    expect(proposals).toEqual([]);
    fireEvent.compositionEnd(field, {target: {value: " 中文字 "}});
    expect(proposals).toEqual(["中文"]);
    expect(field.value).toBe(controlled ? "中文" : " 中文");
    fireEvent.blur(field);
    expect(field.value).toBe("中文");
    expect(proposals).toEqual(["中文"]);
    expect(commits).toEqual(["中文"]);
  });
}

for (const [name, Field] of [["Input", Input], ["Textarea", Textarea]] as const) {
  it.each(["parent", null])(name + " releases a controlled value (%s) into an empty editable field", owner => {
    const proposals: (string | null)[] = [];
    const draw = (value?: string | null) => <Field editMode="direct" defaultValue="seed" value={value}
      onChange={next => proposals.push(next)} />;
    const view = render(draw());
    const field = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
    fireEvent.change(field, {target: {value: "previous draft"}});
    view.rerender(draw(owner));
    expect(field.value).toBe(owner ?? "");
    view.rerender(draw());
    expect(field.value).toBe("");
    expect(proposals).toEqual(["previous draft"]);
    fireEvent.change(field, {target: {value: "fresh draft"}});
    expect(field.value).toBe("fresh draft");
    expect(proposals).toEqual(["previous draft", "fresh draft"]);
  });
}

for (const [name, Field] of [["Input", Input], ["Textarea", Textarea]] as const) {
  it.each(["disabled", "readOnly"] as const)(name + " discards native preedit when it becomes %s", lock => {
    const proposals: (string | null)[] = [], commits: (string | null)[] = [];
    const draw = (locked: boolean) => <Field editMode="direct" defaultValue="saved" {...{[lock]:locked}}
      onChange={next => proposals.push(next)} onCommit={next => commits.push(next)} />;
    const view = render(draw(false));
    const field = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
    act(() => field.focus());
    fireEvent.compositionStart(field);
    fireEvent.input(field, {target:{value:"旧候选"}, inputType:"insertCompositionText", isComposing:true});
    expect(field.value).toBe("旧候选");

    view.rerender(draw(true));
    expect(field.value).toBe("saved");
    view.rerender(draw(false));
    act(() => field.focus());
    fireEvent.compositionEnd(field, {target:{value:"旧候选"}, data:"旧候选"});
    fireEvent.input(field, {target:{value:"旧候选"}, inputType:"insertFromComposition"});
    expect(field.value).toBe("saved");
    expect(proposals).toEqual([]);
    expect(commits).toEqual([]);

    fireEvent.compositionStart(field);
    fireEvent.input(field, {target:{value:"新文本"}, inputType:"insertCompositionText", isComposing:true});
    fireEvent.compositionEnd(field, {data:"新文本"});
    fireEvent.blur(field);
    expect(field.value).toBe("新文本");
    expect(proposals).toEqual(["新文本"]);
    expect(commits).toEqual(["新文本"]);
  });
}

it.each(["insertText", "insertFromPaste"])("accepts a fresh %s after ignoring a composition echo", inputType => {
  const changes: (string | number | null | undefined)[] = [];
  const publish = (value: (typeof changes)[number]) => changes.push(value);
  const view = render(<>
    <Input aria-label="Name" editMode="direct" value="seed" onValueChange={publish} />
    <Textarea aria-label="Notes" editMode="direct" value="seed" onValueChange={publish} />
    <InputNumber aria-label="Quantity" editMode="direct" value={5} modelEvent="input" onValueChange={publish} />
  </>);
  try {
    const controls = [
      { field: screen.getByRole<HTMLInputElement>("textbox", { name: "Name" }), text: "新词", accepted: "seed", proposal: "新词" },
      { field: screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Notes" }), text: "新词", accepted: "seed", proposal: "新词" },
      { field: screen.getByRole<HTMLInputElement>("spinbutton", { name: "Quantity" }), text: "12", accepted: "5", proposal: 12 },
    ];
    for (const { field, text, accepted, proposal } of controls) {
      changes.length = 0;
      fireEvent.compositionStart(field);
      fireEvent.compositionEnd(field, { target: { value: text }, data: text });
      fireEvent.input(field, { target: { value: text }, inputType: "insertFromComposition" });
      expect(changes).toEqual([proposal]);
      fireEvent.blur(field);
      expect(field.value).toBe(accepted);
      changes.length = 0;
      fireEvent.focus(field);
      fireEvent.input(field, { target: { value: text }, inputType });
      expect(changes).toEqual([proposal]);
    }
  } finally { view.unmount(); }
});
