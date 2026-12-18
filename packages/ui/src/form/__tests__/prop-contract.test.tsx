import { createRef } from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Input } from "../../input";
import { InputNumber } from "../../input-number";
import { Textarea } from "../../textarea";
import { Form, FormItem, formProps, useFormErrorDescription, type FormInstance } from "../index";

afterEach(() => {
  cleanup();
  Form.setPropsDefaults({ layout: undefined });
  FormItem.setPropsDefaults({ labelComponent: undefined, feedback: undefined });
});

it("keeps root and item defaults independent and renders status only for opted-in controls", () => {
  expect(formProps.editMode.validator("popup")).toBe(true);
  expect(formProps.editMode.validator("dblclick")).toBe(false);
  expect(formProps.layout.default).toBe("vertical");
  expect(formProps.labelColProps.default()).not.toBe(formProps.labelColProps.default());
  Form.setPropsDefaults({ layout: "inline" });
  Form.Item.setPropsDefaults({ labelComponent: "span", feedback: true });
  const view = render(<Form>
    <FormItem label="Contact" validateStatus="warning" rowClass={["outer", { grouped: true }]} contentClass={{ controls: true }}>
      <Input /><Textarea /><InputNumber />
    </FormItem>
    <Form.Item feedback={false} labelComponent="label" label="Comment" validateStatus="danger"><Input /></Form.Item>
  </Form>);
  expect(view.container.querySelector("form")?.classList.contains("mp-form-layout-inline")).toBe(true);
  expect(screen.getByRole("group", { name: "Contact" }).classList.contains("controls")).toBe(true);
  expect(screen.getByText("Contact").tagName).toBe("SPAN");
  expect(screen.getByRole("textbox", { name: "Comment" })).toBeTruthy();
  expect(view.container.querySelectorAll(".outer.grouped .mp-input-feedback--warning[aria-hidden=true]")).toHaveLength(3);
  expect(view.container.querySelectorAll(".mp-input-feedback--danger")).toHaveLength(0);
});

it("shows pending and successful validation and ignores a result after clearValidate", async () => {
  const ref = createRef<FormInstance>();
  let finish!: () => void;
  const rule = () => new Promise<boolean>(resolve => { finish = () => resolve(true); });
  const view = render(<Form ref={ref} model={{ name: "Ada" }}>
    <Form.Item field="name" label="Name" feedback rules={rule}><Input /></Form.Item>
  </Form>);
  let result!: ReturnType<FormInstance["validate"]>;
  act(() => { result = ref.current!.validate(); });
  const pendingIcon = view.container.querySelector(".mp-input-feedback--validating svg");
  expect(pendingIcon?.getAttribute("role")).toBe("img");
  expect(pendingIcon?.getAttribute("aria-hidden")).toBe("true");
  expect(pendingIcon?.getAttribute("stroke-width")).toBe("4");
  await act(async () => { finish(); await result; });
  expect(view.container.querySelector(".mp-input-feedback--success")).toBeTruthy();
  act(() => { result = ref.current!.validate(); ref.current!.clearValidate("name"); });
  await act(async () => { finish(); await result; });
  expect(view.container.querySelector(".mp-input-feedback")).toBeNull();
});

it("makes the current help description available to a custom control and removes stale IDs", () => {
  function CustomControl() {
    const { errorId, describe } = useFormErrorDescription();
    return <input aria-label="Address" aria-describedby={describe(["hint", errorId].filter(Boolean).join(" "))} />;
  }
  const tree = (help?: string) => <Form><Form.Item help={help}><CustomControl /></Form.Item></Form>;
  const view = render(tree("Street and number"));
  const input = screen.getByRole("textbox");
  expect(input.getAttribute("aria-describedby")).toBe("hint " + screen.getByText("Street and number").id);
  view.rerender(tree());
  expect(input.getAttribute("aria-describedby")).toBe("hint");
});
