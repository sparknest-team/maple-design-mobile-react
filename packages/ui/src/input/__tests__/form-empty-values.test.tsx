import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Form, type FormInstance } from "../../form";
import Input from "../Input";

afterEach(cleanup);

it("validates a direct Input using its own empty values instead of its Form.Item list", async () => {
  const ref = createRef<FormInstance>();
  const tree = (emptyValues: readonly unknown[]) => <Form ref={ref} model={{ code: "unassigned" }} emptyValues={[null]}>
    <Form.Item field="code" label="Code" required emptyValues={[""]}>
      <Input value="unassigned" emptyValues={emptyValues} />
    </Form.Item>
  </Form>;
  const view = render(tree(["unassigned"]));
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("");
  await act(async () => {
    expect(await ref.current?.validate()).toMatchObject({ code: { value: "unassigned", isRequiredError: true } });
  });
  view.rerender(tree([""]));
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("unassigned");
  await act(async () => { expect(await ref.current?.validate()).toBeUndefined(); });
});

it("uses the Input empty-value policy before committing a popup draft", async () => {
  const publish = vi.fn();
  const guard = vi.fn(() => true);
  render(<Form model={{ code: "A01" }} emptyValues={[null]}>
    <Form.Item field="code" label="Code" required>
      <Input value="A01" editMode="popup" aria-label="Code" emptyValues={["unassigned"]}
        onChange={publish} beforeCommit={guard} />
    </Form.Item>
  </Form>);
  fireEvent.click(screen.getByRole("button", { name: "Code" }));
  const dialog = screen.getByRole("dialog");
  const input = within(dialog).getByRole("textbox");
  const confirm = within(dialog).getByRole("button", { name: "确认" });
  fireEvent.change(input, { target: { value: "unassigned" } });
  await act(async () => { fireEvent.click(confirm); });
  expect(within(dialog).getByRole("alert")).toBeTruthy();
  expect(guard).not.toHaveBeenCalled();
  expect(publish).not.toHaveBeenCalled();
  fireEvent.change(input, { target: { value: "B02" } });
  await act(async () => { fireEvent.click(confirm); });
  expect(guard).toHaveBeenCalledOnce();
  expect(publish.mock.calls.map(([v]) => v)).toEqual(["B02"]);
});
