import { useState } from "react";
import { createPortal } from "react-dom";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Form } from "../index";
import { Input } from "../../input";

afterEach(cleanup);

it("keeps submit and reset scoped to their native form across React portals", async () => {
  const outerSubmit = vi.fn();
  const outerReset = vi.fn();
  const innerSubmit = vi.fn();
  const innerReset = vi.fn();
  const outerValidation = vi.fn((_value: unknown) => true);
  const outerChanged = vi.fn();

  function Owner() {
    const [model, setModel] = useState<Record<string, unknown>>({ name: "Initial" });
    return <Form id="outer-form" aria-label="Outer form" model={model} onModelChange={next => {
      outerChanged(next);
      setModel(next);
    }} onSubmitSuccess={outerSubmit} onReset={outerReset}>
      <Form.Item field="name" label="Outer name" rules={outerValidation} validateTrigger={[]}>
        <Input value={String(model.name)} />
      </Form.Item>
      <output>{String(model.name)}</output>
      <button type="button" onClick={() => setModel({ name: "Edited" })}>Edit outer field</button>
      {createPortal(
        <Form aria-label="Inner form" model={{ name: "Inner" }} onSubmitSuccess={innerSubmit} onReset={innerReset}>
          <Form.Item field="name" />
          <button type="submit">Submit inner</button>
          <button type="reset">Reset inner</button>
        </Form>, document.body)}
      {createPortal(<form aria-label="Plain form">
        <input aria-label="Plain input" defaultValue="Plain initial" />
        <button type="reset">Reset plain</button>
      </form>, document.body)}
      {createPortal(<>
        <button type="submit" form="outer-form">Submit outer</button>
        <button type="reset" form="outer-form">Reset outer</button>
      </>, document.body)}
    </Form>;
  }

  render(<Owner />);
  fireEvent.click(screen.getByRole("button", { name: "Edit outer field" }));
  const plain = screen.getByRole("form", { name: "Plain form" });
  const plainInput = screen.getByRole<HTMLInputElement>("textbox", { name: "Plain input" });
  fireEvent.change(plainInput, { target: { value: "Changed" } });
  fireEvent.click(screen.getByRole("button", { name: "Reset plain" }));
  expect(plainInput.value).toBe("Plain initial");

  expect(fireEvent.submit(plain)).toBe(true);
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Submit inner" })); });
  fireEvent.click(screen.getByRole("button", { name: "Reset inner" }));
  expect(innerSubmit).toHaveBeenCalledExactlyOnceWith({ name: "Inner" }, expect.anything());
  expect(innerReset).toHaveBeenCalledTimes(1);
  expect(outerValidation).not.toHaveBeenCalled();
  expect(outerSubmit).not.toHaveBeenCalled();
  expect(outerReset).not.toHaveBeenCalled();
  expect(outerChanged).not.toHaveBeenCalled();
  expect(screen.getByText("Edited")).toBeTruthy();

  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Submit outer" })); });
  expect(outerValidation).toHaveBeenCalledTimes(1);
  expect(outerSubmit).toHaveBeenCalledExactlyOnceWith({ name: "Edited" }, expect.anything());
  fireEvent.click(screen.getByRole("button", { name: "Reset outer" }));
  expect(outerReset).toHaveBeenCalledTimes(1);
  expect(outerChanged).toHaveBeenCalledExactlyOnceWith({ name: "Initial" });
  expect(screen.getByText("Initial")).toBeTruthy();
});
