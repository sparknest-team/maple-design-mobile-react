import { Activity, createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Form, type FormInstance } from "../index";
import { Input } from "../../input";
afterEach(cleanup);

it("moves nested feedback to its visible owner and withdraws a detached or read-only presentation", () => {
  const ref = createRef<FormInstance>();
  const model = {first:"", second:""};
  const tree = (first: boolean, pretty = false) => <Form ref={ref} model={model}><Form.Item label="Contact">
    <Form.Item noStyle>
      {first && <Form.Item noStyle field="first" readPretty={pretty}><Input aria-label="First"/></Form.Item>}
      <Form.Item noStyle field="second"><Input aria-label="Second" aria-describedby="external"/></Form.Item>
    </Form.Item>
  </Form.Item></Form>;
  const view = render(tree(true));
  const second = screen.getByRole("textbox",{name:"Second"});
  const description = () => {
    const ids = second.getAttribute("aria-describedby")?.split(" ") ?? [];
    return ids.filter(id => id !== "external").map(id => document.getElementById(id)?.textContent).join(" ");
  };
  act(() => ref.current!.setFields({first:{message:"First error"}, second:{message:"Second error"}}));
  expect(description()).toContain("First error");
  expect(description()).toContain("Second error");
  view.rerender(tree(true,true));
  expect(description()).toBe("Second error");
  act(() => ref.current!.setFields({first:{message:"Hidden error"}}));
  view.rerender(tree(true));
  expect(description()).toBe("Second error");
  act(() => ref.current!.setFields({first:{message:"Visible again"}}));
  expect(description()).toContain("Visible again");
  view.rerender(tree(false));
  expect(description()).toBe("Second error");
  act(() => ref.current!.clearValidate());
  expect(second.getAttribute("aria-describedby")).toBe("external");
});

it("handles identical errors from two fields and clears each source separately", () => {
  const ref = createRef<FormInstance>();
  render(<Form ref={ref} model={{a:"",b:""}}><Form.Item label="Group">
    <Form.Item field="a" noStyle><Input aria-label="A"/></Form.Item>
    <Form.Item field="b" noStyle><Input aria-label="B"/></Form.Item>
  </Form.Item></Form>);
  act(() => ref.current!.setFields({a:{message:"Required"},b:{message:"Required"}}));
  expect(screen.getAllByRole("alert").map(item => item.textContent)).toEqual(["Required"]);
  act(() => ref.current!.clearValidate("a"));
  expect(screen.getByRole("alert").textContent).toBe("Required");
  fireEvent.focus(screen.getByRole("textbox",{name:"B"}));
  act(() => ref.current!.clearValidate("b"));
  expect(screen.queryByRole("alert")).toBeNull();
});

it("preserves focus and the control node when the middle field changes ownership", () => {
  const ref = createRef<FormInstance>();
  const tree = (noStyle: boolean) => <Form ref={ref} model={{name:""}}><Form.Item label="Outer">
    <Form.Item noStyle={noStyle} label="Inner"><Form.Item noStyle field="name"><Input aria-label="Name"/></Form.Item></Form.Item>
  </Form.Item></Form>;
  const view = render(tree(true));
  act(() => ref.current!.setFields({name:{message:"Check name"}}));
  const input = screen.getByRole("textbox");
  act(() => input.focus());
  const previous = input.getAttribute("aria-describedby");
  view.rerender(tree(false));
  expect(document.activeElement).toBe(input);
  expect(input.getAttribute("aria-describedby")).not.toBe(previous);
  expect(document.getElementById(input.getAttribute("aria-describedby")!)?.textContent).toBe("Check name");
  expect(screen.getAllByRole("alert")).toHaveLength(1);
});

it("restores the latest feedback for a cached field and unregisters an unmounted field", () => {
  const ref = createRef<FormInstance>();
  const model = { active: "", cached: "" };
  const tree = (visible: boolean, mounted = true) => (
    <Form ref={ref} model={model}>
      <Form.Item label="Budget">
        <Form.Item noStyle field="active"><Input aria-label="Active budget" /></Form.Item>
        {mounted && <Activity mode={visible ? "visible" : "hidden"}>
          <Form.Item noStyle field="cached"><Input aria-label="Cached budget" /></Form.Item>
        </Activity>}
      </Form.Item>
    </Form>
  );
  const view = render(tree(true));
  const control = screen.getByRole("textbox", { name: "Active budget" });
  const description = () => {
    const id = control.getAttribute("aria-describedby");
    return id ? document.getElementById(id)?.textContent : undefined;
  };

  act(() => ref.current!.setFields({ active: { message: "Active error" }, cached: { message: "Old cached error" } }));
  expect(description()).toContain("Old cached error");
  view.rerender(tree(false));
  expect(description()).toBe("Active error");

  act(() => ref.current!.setFields({ cached: { message: "New cached error" } }));
  expect(description()).toBe("Active error");
  act(() => ref.current!.clearValidate("active"));
  expect(description()).toBeUndefined();

  view.rerender(tree(true));
  expect(description()).toBe("New cached error");
  view.rerender(tree(false));
  act(() => ref.current!.clearValidate("cached"));
  view.rerender(tree(true));
  expect(description()).toBeUndefined();

  view.rerender(tree(false, false));
  act(() => ref.current!.setFields({ cached: { message: "Unmounted error" } }));
  view.rerender(tree(true));
  expect(description()).toBeUndefined();
});
