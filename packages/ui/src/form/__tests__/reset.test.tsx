import { createRef, useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Form, type FormInstance } from "../index";
import { Input } from "../../input";
afterEach(cleanup);

it.each([false, true])("composes setFields and resetFields in the same update (reentrant=%s)", reentrant => {
  const ref = createRef<FormInstance>();
  const changed = vi.fn();
  const initial = { a: "Initial A", b: "Initial B" };
  function editRemainingFields() {
    ref.current!.setFields({ b: { value: "New B" } });
    ref.current!.resetFields("a");
  }
  function Owner() {
    const [model, setModel] = useState<Record<string, unknown>>(initial);
    return <Form ref={ref} model={model} onModelChange={next => {
      changed(next);
      setModel(next);
      if (reentrant && changed.mock.calls.length === 1) editRemainingFields();
    }}>
      <Form.Item field="a" />
      <Form.Item field="b" />
      <output>{String(model.a)} / {String(model.b)}</output>
    </Form>;
  }
  const view = render(<Owner />);
  act(() => {
    ref.current!.setFields({ a: { value: "New A" } });
    if (!reentrant) editRemainingFields();
  });
  expect(changed.mock.calls).toEqual([
    [{ a: "New A", b: "Initial B" }],
    [{ a: "New A", b: "New B" }],
    [{ a: "Initial A", b: "New B" }],
  ]);
  expect(view.getByText("Initial A / New B")).toBeTruthy();
  expect(initial).toEqual({ a: "Initial A", b: "Initial B" });
});

it("uses the controlled model again after the owner rejects an edit", () => {
  const ref = createRef<FormInstance>();
  const changed = vi.fn();
  render(<Form ref={ref} model={{ a: "Initial A", b: "Initial B" }} onModelChange={changed}>
    <Form.Item field="a" />
    <Form.Item field="b" />
  </Form>);
  act(() => ref.current!.setFields({ a: { value: "Rejected" } }));
  act(() => ref.current!.setFields({ b: { value: "New B" } }));
  expect(changed.mock.calls).toEqual([
    [{ a: "Rejected", b: "Initial B" }],
    [{ a: "Initial A", b: "New B" }],
  ]);
});

it("restores per-mount snapshots, including nested values, and preserves unregistered siblings", () => {
  const ref = createRef<FormInstance>();
  const changed = vi.fn();
  const reset = vi.fn();
  const initial = {rows:[{payload:{tags:["old"]}, other:"unchanged"}], sibling:1};
  const tree = (model: typeof initial, key: number) => <Form ref={ref} model={model} onModelChange={changed} onReset={reset}>
    <Form.Item key={key} field="rows[0].payload"/>
    <Form.Item field="sibling"/>
    <button type="reset">Reset</button>
  </Form>;
  const view = render(tree(initial, 1));
  initial.rows[0].payload.tags.push("later");
  const current = {rows:[{payload:{tags:["new"]},other:"keep"}],sibling:2};
  view.rerender(tree(current, 1));
  act(() => ref.current!.resetFields("rows[0].payload"));
  const restored = changed.mock.calls[0][0];
  expect(restored).toEqual({rows:[{payload:{tags:["old"]},other:"keep"}],sibling:2});
  restored.rows[0].payload.tags.push("modified result");
  expect(current.rows[0].payload.tags).toEqual(["new"]);
  fireEvent.click(screen.getByRole("button",{name:"Reset"}));
  expect(reset).toHaveBeenCalledTimes(1);
  expect(changed.mock.calls[1][0]).toEqual({rows:[{payload:{tags:["old"]},other:"keep"}],sibling:1});
  view.rerender(tree(current, 2));
  view.rerender(tree(initial, 2));
  act(() => ref.current!.resetFields(["rows[0].payload"]));
  expect(changed.mock.calls[2][0].rows[0].payload.tags).toEqual(["new"]);
});

it("patches only registered fields and clears feedback independently of model changes", () => {
  const ref = createRef<FormInstance>();
  const changed = vi.fn();
  const view = render(<Form ref={ref} model={{a:1,b:2}} onModelChange={changed}>
    <Form.Item field="a" label="A"><Input /></Form.Item>
    <Form.Item field="b" label="B"><Input /></Form.Item>
  </Form>);
  act(() => ref.current!.setFields({a:{value:undefined,message:"Required"},b:{message:"Review",status:"danger"},other:{value:3}}));
  expect(changed.mock.calls).toEqual([[{a:undefined,b:2}]]);
  expect(screen.getByLabelText("A").getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByLabelText("B").getAttribute("aria-invalid")).toBe("true");
  expect(view.getByText("Review")).toBeTruthy();
  act(() => ref.current!.resetFields("a"));
  expect(screen.queryByText("Required")).toBeNull();
  expect(view.getByText("Review")).toBeTruthy();
  act(() => ref.current!.clearValidate("b"));
  expect(screen.queryByText("Review")).toBeNull();
});

it("aborts a pending save only when its editor belongs to the reset selection", async () => {
  const ref = createRef<FormInstance>();
  let finish!: (allowed: boolean) => void;
  const promise = new Promise<boolean>(resolve => { finish = resolve; });
  const guard = vi.fn(() => promise);
  const changed = vi.fn();
  render(<Form ref={ref} model={{name:"initial",other:true}}>
    <Form.Item field="name"><Input editMode="popup" defaultOpen defaultValue="initial" beforeCommit={guard} onChange={changed}/></Form.Item>
    <Form.Item field="other"/>
  </Form>);
  fireEvent.change(screen.getByRole("textbox"), {target:{value:"candidate"}});
  fireEvent.click(screen.getByRole("button",{name:"确认"}));
  expect(guard).toHaveBeenCalledTimes(1);
  act(() => ref.current!.resetFields("other"));
  expect(screen.getByRole("dialog").getAttribute("aria-busy")).toBe("true");
  act(() => ref.current!.resetFields("name"));
  expect(screen.queryByRole("dialog")).toBeNull();
  await act(async () => { finish(true); await promise; });
  expect(changed).not.toHaveBeenCalled();
});
