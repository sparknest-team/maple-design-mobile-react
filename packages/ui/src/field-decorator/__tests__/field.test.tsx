import { Input, InputGroup } from "../../input";
import { Textarea } from "../../textarea";
import { InputNumber } from "../../input-number";
import { FormItem } from "../../form";
import { createRef } from "react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import FieldDecorator from "../index";
afterEach(cleanup);
it("names the native control and preserves its focus when clearing a numeric zero", () => {
  const clear = vi.fn(),
    bubble = vi.fn(),
    ref = createRef<HTMLElement>();
  render(
    <div onClick={bubble}>
      <FieldDecorator
        tag="span"
        ref={ref}
        id="code"
        title="Order"
        placeholder="Code"
        hint
        value={0}
        clearable
        loading
        onClear={clear}
      >
        <input id="code" />
      </FieldDecorator>
    </div>,
  );
  const input = screen.getByRole("textbox", { name: "Code" });
  input.focus();
  const button = screen.getByRole("button");
  expect(fireEvent.mouseDown(button)).toBe(false);
  fireEvent.click(button);
  expect(document.activeElement).toBe(input);
  expect(bubble).not.toHaveBeenCalled();
  expect(clear).toHaveBeenCalledTimes(1);
  expect(ref.current?.tagName).toBe("SPAN");
  expect(ref.current?.getAttribute("aria-busy")).toBe("true");
  expect(ref.current?.title).toBe("Order");
});
it("separates readonly and loading from emptiness, composition, and multiline hints", () => {
  const view = (value: unknown, readOnly = false, composing = false) => (
    <FieldDecorator
      hint
      hintCenter={false}
      placeholder="Code"
      value={value}
      clearable
      readOnly={readOnly}
      composing={composing}
      loading
      loadingMode="line"
      variant="filled"
    />
  );
  const { container, rerender } = render(view([]));
  const root = container.firstElementChild!;
  expect(root.className).toContain("--multiline");
  expect(root.className).not.toContain("--floating");
  expect(root.querySelector("fieldset")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
  rerender(view([], false, true));
  expect(root.className).toContain("--floating");
  rerender(view(false, true));
  expect(screen.queryByRole("button")).toBeNull();
  rerender(view(false));
  expect(screen.getByRole("button")).toBeTruthy();
});

it("suppresses focus class, floating hint, and hover/focus border rules when disabled or readOnly", () => {
  const styles = readFileSync(resolve(__dirname, "../style/field-decorator.less"), "utf8");
  expect(styles).toContain("&--variant-outline:where(:hover):not(&--disabled):not(&--readonly) &__border-state");
  expect(styles).toContain("&&--variant-outline&--focus:not(&--disabled):not(&--readonly) > &__border-state");
  expect(styles).toContain("&&--variant-outline:focus-within:not(&--disabled):not(&--readonly) > &__border-state");
  expect(styles).toContain("&&--variant-filled&--focus:not(&--disabled):not(&--readonly)");
  expect(styles).toContain("&&--variant-standard:focus-within:not(&--disabled):not(&--readonly) > &__border-state");
  expect(styles).toContain("&&--focus:not(&--disabled):not(&--readonly) &__placeholder");

  const { container, rerender } = render(
    <FieldDecorator hint placeholder="Name" focused readOnly />,
  );
  const root = container.firstElementChild!;
  expect(root.className).not.toContain("--focus");
  expect(root.className).not.toContain("--floating");
  rerender(<FieldDecorator hint placeholder="Name" focused disabled />);
  expect(root.className).not.toContain("--focus");
  expect(root.className).not.toContain("--floating");
  rerender(<FieldDecorator hint placeholder="Name" focused />);
  expect(root.className).toContain("--focus");
  expect(root.className).toContain("--floating");
});

it("applies configured defaults to standalone shells and keeps explicit props authoritative", () => {
  FieldDecorator.setPropsDefaults({
    tag: "span",
    variant: "filled",
    hint: true,
  });
  try {
    const view = render(<FieldDecorator placeholder="Reference" />);
    expect(view.container.firstElementChild?.tagName).toBe("SPAN");
    expect(view.container.firstElementChild?.className).toContain(
      "--variant-filled",
    );
    view.rerender(
      <FieldDecorator
        tag="div"
        variant="standard"
        hint={false}
        placeholder="Reference"
      />,
    );
    expect(view.container.firstElementChild?.tagName).toBe("DIV");
    expect(view.container.querySelector("label")).toBeNull();
  } finally {
    FieldDecorator.setPropsDefaults({
      tag: undefined,
      variant: undefined,
      hint: undefined,
    });
  }
});

it("applies the configured hint to embedded fields with field, group and outer label precedence", () => {
  const fields = (hint?: boolean) => (
    <>
      <Input hint={hint} placeholder="Name" />
      <Textarea hint={hint} placeholder="Notes" />
      <InputNumber hint={hint} placeholder="Count" />
    </>
  );
  const view = render(fields());
  const hints = () =>
    view.container.querySelectorAll("label[class$='__placeholder']").length;
  expect(hints()).toBe(0);
  try {
    FieldDecorator.setPropsDefaults({ hint: true });
    view.rerender(<InputGroup>{fields()}</InputGroup>);
    expect(hints()).toBe(3);
    view.rerender(<InputGroup hint={false}>{fields()}</InputGroup>);
    expect(hints()).toBe(0);
    view.rerender(<InputGroup hint={false}>{fields(true)}</InputGroup>);
    expect(hints()).toBe(3);
    view.rerender(<FormItem label="Delivery">{fields(true)}</FormItem>);
    expect(hints()).toBe(0);
    expect(screen.getByPlaceholderText("Notes")).toBeTruthy();
  } finally {
    FieldDecorator.setPropsDefaults({ hint: undefined });
  }
});

it("ignores a frame from the previous root when a new tag takes over the hint geometry", () => {
  const frames: FrameRequestCallback[] = [];
  const raf = vi
    .spyOn(window, "requestAnimationFrame")
    .mockImplementation((callback) => frames.push(callback));
  const cancel = vi
    .spyOn(window, "cancelAnimationFrame")
    .mockImplementation(() => {});
  try {
    const view = render(<FieldDecorator tag="div" />);
    const first = view.container.firstElementChild!;
    window.dispatchEvent(new Event("resize"));
    const stale = frames.shift()!;
    view.rerender(<FieldDecorator tag="span" />);
    const root = view.container.firstElementChild as HTMLElement;
    const middle = root.querySelector("span")!;
    Object.defineProperty(root, "clientWidth", { value: 300 });
    Object.defineProperty(middle, "offsetWidth", { value: 140 });
    Object.defineProperty(middle, "offsetLeft", { value: 15 });
    root.style.direction = "rtl";
    act(() => stale(0));
    expect(first).not.toBe(root);
    expect(
      root.style.getPropertyValue("--mp-internal-field-content-width"),
    ).toBe("");
    window.dispatchEvent(new Event("resize"));
    act(() => {
      for (const callback of frames.splice(0)) callback(0);
    });
    expect(
      root.style.getPropertyValue("--mp-internal-field-content-offset"),
    ).toBe("145px");
    expect(
      root.style.getPropertyValue("--mp-internal-field-content-width"),
    ).toBe("140px");
  } finally {
    raf.mockRestore();
    cancel.mockRestore();
  }
});

it("remeasures the logical hint offset when a shadow host changes direction", async () => {
  const host = document.createElement("div");
  host.dir = "ltr";
  document.body.append(host);
  const container = document.createElement("div");
  host.attachShadow({mode: "open"}).append(container);
  const view = render(<FieldDecorator hint placeholder="Code"><input /></FieldDecorator>, {container});
  const root = container.firstElementChild as HTMLElement;
  const content = root.querySelector("span")!;
  Object.defineProperty(root, "clientWidth", { value: 300 });
  Object.defineProperty(content, "offsetWidth", { value: 140 });
  Object.defineProperty(content, "offsetLeft", { value: 15 });
  const computedStyle = window.getComputedStyle.bind(window);
  const css = vi.spyOn(window, "getComputedStyle").mockImplementation((element, pseudo) => {
    const style = computedStyle(element, pseudo);
    return element === root ? ({...style, direction: host.dir} as CSSStyleDeclaration) : style;
  });
  try {
    window.dispatchEvent(new Event("resize"));
    await waitFor(() => expect(root.style.getPropertyValue("--mp-internal-field-content-offset")).toBe("15px"));
    await act(async () => { host.dir = "rtl"; });
    await waitFor(() => expect(root.style.getPropertyValue("--mp-internal-field-content-offset")).toBe("145px"));
    expect(root.style.getPropertyValue("--mp-internal-field-hint-origin")).toBe("right center");
  } finally {
    view.unmount();
    css.mockRestore();
    host.remove();
  }
});
