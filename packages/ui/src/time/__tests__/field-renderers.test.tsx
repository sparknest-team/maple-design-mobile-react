import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Time, type TimeSuffixIconSlotProps } from "../index";
import { TimeRange } from "../../time-range";

afterEach(cleanup);
const icon = ({focus, popupOpen}: TimeSuffixIconSlotProps) => <span>{[focus, popupOpen].join("/")}</span>;

it.each([Time, TimeRange])("keeps focus on the input when opening from a custom suffix icon", Field => {
  const view = render(<Field editMode="direct" renderSuffixIcon={icon}/>);
  const input = view.getAllByRole("combobox").at(-1)!;
  const trigger = view.getByRole("button");
  expect(trigger.textContent).toBe("false/false");
  act(() => input.focus());
  expect(trigger.textContent).toBe("true/false");
  expect(fireEvent.mouseDown(trigger)).toBe(false);
  fireEvent.click(trigger);
  expect(trigger.textContent).toBe("true/true");
  expect(trigger.getAttribute("aria-controls")).toBe(view.getByRole("dialog").id);
  expect(document.activeElement).toBe(input);
  fireEvent.click(trigger);
  expect(trigger.textContent).toBe("true/false");
  expect(trigger.hasAttribute("aria-controls")).toBe(false);
});

it("renders the range separator and lets a selected renderer replace both endpoint inputs", () => {
  const change = vi.fn();
  const separator = () => <span>through</span>;
  const props = {editMode: "direct" as const, defaultValue: ["08:00","17:00"], format: "HH:mm", onChange: change};
  const view = render(<TimeRange {...props} renderSeparator={separator}/>);
  expect(view.getAllByRole("combobox")).toHaveLength(2);
  expect(view.getByText("through")).toBeTruthy();
  view.rerender(<TimeRange {...props} renderSelected={() => <strong>Office hours</strong>} renderSeparator={separator}/>);
  expect(view.queryByRole("combobox")).toBeNull();
  expect(view.queryByText("through")).toBeNull();
  expect(view.getByText("Office hours")).toBeTruthy();
  fireEvent.click(view.getByRole("button"));
  expect(within(view.getByRole("dialog")).getAllByRole("listbox")).toHaveLength(4);
  expect(change).not.toHaveBeenCalled();
});

it("uses the single selected renderer only in direct mode and keeps its trigger disabled when read-only", () => {
  const selected = () => <strong>Morning shift</strong>;
  const view = render(<Time editMode="direct" readOnly renderSelected={selected} renderSuffixIcon={icon}/>);
  expect(view.getByText("Morning shift")).toBeTruthy();
  expect((view.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
  view.rerender(<Time editMode="popup" renderSelected={selected} renderSuffixIcon={icon}/>);
  expect(view.queryByText("Morning shift")).toBeNull();
  expect(view.queryByText("false/false")).toBeNull();
});
