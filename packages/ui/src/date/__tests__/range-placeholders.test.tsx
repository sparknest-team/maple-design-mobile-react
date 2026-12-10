import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormItem } from "../../form";
import DateRange, { dateRangeProps } from "../../date-range";
import TimeRange, { timeRangeProps } from "../../time-range";

afterEach(cleanup);

it.each([DateRange, TimeRange])("updates both direct inputs when range placeholders change", Field => {
  const props = { editMode: "direct" as const, "aria-describedby": "delivery-help" };
  const view = render(<Field {...props} placeholder="Delivery" />);
  const inputs = view.getAllByRole("combobox");
  expect(inputs.map(input => input.getAttribute("placeholder"))).toEqual(["Delivery", "Delivery"]);
  view.rerender(<Field {...props} placeholder={["Departure", "Arrival"]} />);
  expect(inputs.map(input => input.getAttribute("placeholder"))).toEqual(["Departure", "Arrival"]);
  view.rerender(<Field {...props} placeholder={["Later"]} />);
  expect(inputs.map(input => input.getAttribute("placeholder"))).toEqual(["Later", ""]);
  view.rerender(<Field {...props} placeholder="" />);
  expect(inputs.map(input => input.getAttribute("placeholder"))).toEqual(["", ""]);
  expect(inputs.map(input => input.getAttribute("aria-describedby"))).toEqual(["delivery-help", "delivery-help"]);
});

it("publishes only the range placeholder contract for endpoint customization", () => {
  for (const props of [dateRangeProps, timeRangeProps]) {
    expect(props.placeholder).toEqual([String, Array]);
    expect(props).not.toHaveProperty("inputAttrs");
  }
});

it.each([
  { Field: DateRange, values: ["2026-12-02", "2026-12-03"], format: "YYYY-MM-DD" },
  { Field: TimeRange, values: ["09:00", "17:30"], format: "HH:mm" },
])("submits each endpoint to its current form in document order", ({ Field, values, format }) => {
  const renderField = (form: string, name: string, disabled = false) => <>
    <form id="original" aria-label="Original" /><form id="replacement" aria-label="Replacement" />
    <Field editMode="direct" inputEditable defaultValue={values} format={format}
      name={name} form={form} required pattern=".{2,12}" minLength={2} maxLength={12} list="schedule-options" disabled={disabled} />
  </>;
  const view = render(renderField("original", "delivery"));
  const [original, replacement] = view.getAllByRole("form") as HTMLFormElement[];
  const inputs = view.getAllByRole("combobox") as HTMLInputElement[];
  expect(inputs.map(input => input.form)).toEqual([original, original]);
  for (const input of inputs) {
    expect(input.required).toBe(true);
    expect([input.minLength, input.maxLength, input.pattern]).toEqual([2, 12, ".{2,12}"]);
    expect(input.getAttribute("list")).toBe("schedule-options");
  }
  expect(new FormData(original).getAll("delivery")).toEqual(values);
  view.rerender(renderField("replacement", "schedule"));
  expect([...new FormData(original)]).toEqual([]);
  expect(new FormData(replacement).getAll("schedule")).toEqual(values);
  view.rerender(renderField("replacement", "schedule", true));
  expect([...new FormData(replacement)]).toEqual([]);
});

it.each([DateRange, TimeRange])("associates the range label with either explicitly targeted endpoint", Field => {
  const tree = (target?: string, name?: string) => (
    <FormItem label="Delivery" htmlFor={target}>
      <Field id="dates" editMode="direct" aria-label={name} />
    </FormItem>
  );
  const view = render(tree());
  const group = view.getByRole("group", { name: "Delivery" });
  const fields = view.getAllByRole("combobox");
  expect(group.closest("[data-form-composite]")).toBeTruthy();
  expect(fields.map(field => field.getAttribute("aria-labelledby"))).toEqual([null, null]);
  for (const target of ["dates", "dates-1"]) {
    view.rerender(tree(target));
    expect(view.getByRole("group", { name: "Delivery" })).toBe(group);
    expect(view.container.querySelector("label")?.control?.id).toBe(target);
    expect(view.getByRole("combobox", { name: "Delivery 开始" })).toBe(fields[0]);
    expect(view.getByRole("combobox", { name: "Delivery 结束" })).toBe(fields[1]);
  }
  view.rerender(tree("dates-1", "Custom"));
  expect(view.getAllByRole("combobox", { name: "Custom" })).toEqual(fields);
  view.rerender(tree("other"));
  expect(group.getAttribute("aria-labelledby")).toBeNull();
  expect(fields.map(field => field.getAttribute("aria-labelledby"))).toEqual([null, null]);
});

it("shows one localized empty popup prompt or both explicitly positioned range placeholders", () => {
  const draw = (placeholder?: string | readonly string[], value?: string[]) =>
    <DateRange editMode="popup" value={value} placeholder={placeholder} separator=" → " />;
  const view = render(draw());
  const reference = view.getByRole("button", { name: "请选择日期范围" });
  view.rerender(draw("Delivery window"));
  expect(reference.textContent).toBe("Delivery window");
  view.rerender(draw(""));
  expect(reference.textContent).toBe("");
  view.rerender(draw(["From", "Until"]));
  expect(view.getByRole("button", {name:"From"})).toBe(reference);
  expect(view.getByRole("button", {name:"Until"})).toBeTruthy();
  view.rerender(draw(["From", "Until"], ["", "2026-12-03"]));
  expect(reference.textContent).toBe("From");
  expect(view.getByRole("button", {name:"2026-12-03"})).toBeTruthy();
});
