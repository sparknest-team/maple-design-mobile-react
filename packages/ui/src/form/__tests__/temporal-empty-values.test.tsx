import { createRef } from "react";
import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Date as DateField } from "../../date";
import { Time } from "../../time";
import { TimeRange } from "../../time-range";
import { Form, type FormInstance } from "../index";

afterEach(cleanup);

it.each([["Date", DateField], ["Time", Time]] as const)(
  "uses the active %s empty-value policy when validating a required item",
  async (_, Field) => {
    const ref = createRef<FormInstance>();
    const seen = vi.fn();
    const tree = (policy?: readonly unknown[]) => (
      <Form ref={ref} model={{ schedule: 0 }} emptyValues={[false]}>
        <Form.Item field="schedule" label="Schedule" required emptyValues={["unset"]} rules={value => { seen(value); return true; }}>
          {policy && <Field value={0} emptyValues={policy} />}
        </Form.Item>
      </Form>
    );
    const view = render(tree([0]));
    await act(async () => {
      expect(await ref.current?.validate()).toMatchObject({ schedule: { value: 0, isRequiredError: true } });
    });
    expect(seen).toHaveBeenCalledWith(0);
    view.rerender(tree([false]));
    await act(async () => {
      expect(await ref.current?.validate()).toBeUndefined();
    });
    view.rerender(tree([0]));
    view.rerender(tree());
    await act(async () => {
      expect(await ref.current?.validate()).toBeUndefined();
    });
  },
);

it.each([false, true])("keeps the automatic time range group label during validation (custom action: %s)", async hasAction => {
  const ref = createRef<FormInstance>();
  render(
    <Form ref={ref} model={{ window: [] }}>
      <Form.Item field="window" label="Window" required>
        <TimeRange editMode="direct" value={[]} emptyValues={[null]} suffix={hasAction && <button type="button">Use default</button>} />
      </Form.Item>
    </Form>,
  );
  const group = screen.getByRole("group", { name: "Window" });
  expect(within(group).getAllByRole("combobox")).toHaveLength(2);
  await act(async () => {
    expect(await ref.current?.validate()).toMatchObject({ window: { value: [], isRequiredError: true } });
  });
  expect(screen.getByRole("group", { name: "Window" })).toBe(group);
  expect(within(group).getAllByRole("combobox").every(input => input.getAttribute("aria-invalid") === "true")).toBe(true);
});
