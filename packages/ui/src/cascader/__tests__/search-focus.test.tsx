import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { Cascader } from "../index";

afterEach(cleanup);
const options = [{ value:"A0", disabled:true }, { value:"A1" }, { value:"A2" }];

it("keeps one Tab entry for disabled single-select search results without selecting them", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  const props = { defaultOpen: true, filterable: true, defaultInputValue: "A", onChange: change };
  const unavailable = options.map(item => ({ ...item, disabled: true }));
  const view = render(<Cascader {...props} options={unavailable} />);
  const input = screen.getByRole("searchbox");
  const rows = () => screen.getAllByRole("menuitemradio");
  act(() => input.focus());

  expect(rows().map(row => row.tabIndex)).toEqual([0, -1, -1]);
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(document.activeElement).toBe(input);
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "清空搜索" }));
  await user.tab();
  expect(document.activeElement).toBe(rows()[0]);
  expect(rows()[0].getAttribute("aria-disabled")).toBe("true");
  await user.keyboard("{Enter} ");
  expect(document.activeElement).toBe(rows()[0]);
  expect(change).not.toHaveBeenCalled();

  act(() => input.focus());
  view.rerender(<Cascader {...props} options={options} />);
  expect(rows().map(row => row.tabIndex)).toEqual([-1, 0, -1]);
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "清空搜索" }));
  await user.tab();
  expect(document.activeElement).toBe(rows()[1]);
});

it("enters single search results and wraps between enabled options with a single tab stop", () => {
  render(<Cascader defaultOpen filterable defaultInputValue="A" options={options} />);
  const input = screen.getByRole("searchbox");
  const first = screen.getByRole("menuitemradio", {name:"A1"});
  const last = screen.getByRole("menuitemradio", {name:"A2"});
  act(() => input.focus());
  fireEvent.keyDown(input, {key:"ArrowDown", isComposing:true});
  expect(document.activeElement).toBe(input);
  fireEvent.keyDown(input, {key:"ArrowDown"});
  expect(document.activeElement).toBe(first);
  fireEvent.keyDown(first, {key:"ArrowUp"});
  expect(document.activeElement).toBe(last);
  expect(first.tabIndex).toBe(-1);
  expect(last.tabIndex).toBe(0);
  fireEvent.keyDown(last, {key:"ArrowDown"});
  expect(document.activeElement).toBe(first);
});

it("recovers focus after replacement or disabling and returns to search when results disappear", () => {
  const props = {multiple:true, defaultOpen:true, defaultInputValue:"A"};
  const view = render(<Cascader {...props} options={options} />);
  const input = screen.getByRole("searchbox");
  fireEvent.keyDown(input, {key:"ArrowDown"});
  expect(document.activeElement).toBe(screen.getByRole("checkbox", {name:"A1"}));
  view.rerender(<Cascader {...props} options={[{value:"A1",disabled:true},{value:"A3"}]} />);
  expect(document.activeElement).toBe(screen.getByRole("checkbox", {name:"A3"}));
  view.rerender(<Cascader {...props} options={[]} />);
  expect(document.activeElement).toBe(input);
});

it("leaves focus outside the editor when options change after the user leaves", () => {
  const onChange = vi.fn();
  const content = (items: typeof options) => <><Cascader multiple defaultOpen defaultInputValue="A" options={items} onChange={onChange} />
    <button>Outside</button></>;
  const view = render(content(options));
  fireEvent.keyDown(screen.getByRole("searchbox"), {key:"ArrowDown"});
  const outside = screen.getByText("Outside");
  act(() => outside.focus());
  view.rerender(content([]));
  expect(document.activeElement).toBe(outside);
  expect(onChange).not.toHaveBeenCalled();
});
