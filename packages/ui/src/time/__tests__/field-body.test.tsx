import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Date as DateField } from "../../date";
import { DateRange } from "../../date-range";
import { Time } from "../../time";
import { TimeRange } from "../../time-range";

afterEach(cleanup);

it.each([DateField, DateRange, Time, TimeRange])("keeps native text selection and nested actions independent of panel opening", Field => {
  const onOpenChange = vi.fn();
  const view = render(<Field editMode="direct" inputEditable onOpenChange={onOpenChange}
    prefix={<span><span role="button">Details</span><span>Schedule</span></span>} />);
  const input = view.getAllByRole("combobox")[0] as HTMLInputElement;
  input.value = "10:30";
  input.setSelectionRange(0, 2);
  fireEvent.click(input);
  expect(onOpenChange).not.toHaveBeenCalled();
  fireEvent.click(view.getByText("Details"));
  expect(onOpenChange).not.toHaveBeenCalled();
  const text = view.getByText("Schedule");
  const selection = text.ownerDocument.getSelection()!;
  const range = text.ownerDocument.createRange();
  range.selectNodeContents(text);
  selection.removeAllRanges();
  selection.addRange(range);
  try {
    fireEvent.click(text);
    expect(onOpenChange).not.toHaveBeenCalled();
  } finally {
    selection.removeAllRanges();
  }
  input.setSelectionRange(2, 2);
  fireEvent.click(input);
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
});

it.each([DateField, DateRange, Time, TimeRange])("keeps ArrowDown available when only the icon opens on click", Field => {
  const onOpenChange = vi.fn();
  const view = render(<Field editMode="direct" openTriggerTarget="icon" onOpenChange={onOpenChange} />);
  const input = view.getAllByRole("combobox")[0]!;
  fireEvent.click(input);
  expect(onOpenChange).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
});

it.each([Time, TimeRange])("opens a panel on Space release and closes on Tab without taking focus navigation", Field => {
  const openChange = vi.fn();
  const view = render(<Field editMode="direct" openTriggerTarget="icon" onOpenChange={openChange} />);
  const input = view.getAllByRole("combobox").at(-1)!;
  for (const modifiers of [{ctrlKey: true}, {metaKey: true}, {altKey: true}, {keyCode: 229}, {repeat: true}]) {
    expect(fireEvent.keyDown(input, {key: "ArrowDown", ...modifiers})).toBe(true);
  }
  expect(fireEvent.keyDown(input, {key: " "})).toBe(false);
  expect(openChange).not.toHaveBeenCalled();
  expect(fireEvent.keyUp(input, {key: " "})).toBe(false);
  expect(openChange.mock.calls).toEqual([[true]]);
  expect(fireEvent.keyDown(input, {key: "Tab", shiftKey: true})).toBe(true);
  expect(openChange.mock.calls).toEqual([[true], [false]]);
  expect(view.queryByRole("dialog")).toBeNull();
});

it.each([Time, TimeRange])("leaves text keys with an editable input when there is no draft to submit", Field => {
  const openChange = vi.fn();
  const view = render(<Field editMode="direct" inputEditable onOpenChange={openChange} />);
  const input = view.getAllByRole("combobox")[0]!;
  expect(fireEvent.keyDown(input, {key: "Enter"})).toBe(true);
  expect(fireEvent.keyDown(input, {key: " "})).toBe(true);
  expect(fireEvent.keyUp(input, {key: " "})).toBe(true);
  expect(openChange).not.toHaveBeenCalled();
});

it.each([Time, TimeRange])("honors consumer key handlers before opening the panel", Field => {
  const openChange = vi.fn();
  const view = render(<Field editMode="direct" onOpenChange={openChange}
    onKeyDown={event => event.preventDefault()} onKeyUp={event => event.preventDefault()} />);
  const input = view.getAllByRole("combobox").at(-1)!;
  fireEvent.keyDown(input, {key: "ArrowDown"});
  fireEvent.keyUp(input, {key: " "});
  expect(openChange).not.toHaveBeenCalled();
});
