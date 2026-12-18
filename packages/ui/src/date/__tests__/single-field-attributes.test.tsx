import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import DateField, { dateProps } from "../../date";
import DateRange from "../../date-range";
import TimeRange from "../../time-range";
import { FormItem } from "../../form";
import Time, { timeProps } from "../../time";

afterEach(cleanup);

it.each([
  { Field: DateField, value: "2026-12-03", format: "YYYY-MM-DD" },
  { Field: Time, value: "09:30", format: "HH:mm" },
])("associates native metadata and cancelable key events with the editable input", ({ Field, value, format }) => {
  const keyTarget = vi.fn(), focus = vi.fn(), blur = vi.fn(), composition = vi.fn();
  const renderField = (name: string) => <>
    <form id="booking-form" aria-label="Booking" />
    <Field editMode="direct" inputEditable defaultValue={value} format={format}
      name={name} required form="booking-form" data-booking="true" autoComplete="on"
      aria-label="Appointment" aria-describedby="instructions" inputMode="text"
      onFocus={focus} onBlur={blur} onCompositionStart={composition}
      onKeyDown={event => { keyTarget(event.currentTarget); event.preventDefault(); }} />
  </>;
  const view = render(renderField("appointment"));
  const input = view.getByRole("combobox", {name:"Appointment"}) as HTMLInputElement;
  const form = view.getByRole("form") as HTMLFormElement;
  expect(input.form).toBe(form);
  expect(new FormData(form).get("appointment")).toBe(value);
  expect([input.autocomplete,input.inputMode,input.dataset.booking,input.required]).toEqual(["off","text","true",true]);
  expect(input.getAttribute("aria-describedby")).toBe("instructions");
  expect(view.container.querySelectorAll("[data-booking]")).toHaveLength(1);
  fireEvent.focus(input);
  fireEvent.compositionStart(input);
  fireEvent.compositionEnd(input);
  fireEvent.keyDown(input, {key:"ArrowDown"});
  expect(keyTarget.mock.calls).toEqual([[input]]);
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.blur(input);
  expect([focus,blur,composition].map(listener=>listener.mock.calls.length)).toEqual([1,1,1]);
  view.rerender(renderField("rescheduled"));
  expect([...new FormData(form)]).toEqual([["rescheduled",value]]);
});

it("exports single-field property definitions without the old native attribute bag", () => {
  for (const props of [dateProps, timeProps]) expect(props).not.toHaveProperty("inputAttrs");
});

it.each([DateField, DateRange, Time, TimeRange])("keeps the field appearance and native validation state in sync", Field => {
  const tree = (invalid: boolean, status?: "danger" | "default") => (
    <FormItem validateStatus={invalid ? "danger" : "success"}>
      <Field editMode="direct" status={status} aria-invalid="spelling" />
    </FormItem>
  );
  const view = render(tree(true));
  const inputs = view.getAllByRole("combobox");
  const check = (invalid: boolean) => {
    for (const input of inputs) {
      expect(input.getAttribute("aria-invalid")).toBe(invalid ? "true" : "spelling");
      expect(input.closest(".mp-field-decorator--status-danger") !== null).toBe(invalid);
    }
  };
  check(true);
  view.rerender(tree(true, "default"));
  check(false);
  view.rerender(tree(false, "danger"));
  check(true);
  view.rerender(tree(false));
  check(false);
});
