import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader } from "../index";

afterEach(cleanup);
const options = [{ value:"port", label:"Port" }];

it("keeps icon-only search editable while closed and opens the filtered list on icon click", () => {
  const open = vi.fn(), search = vi.fn();
  render(<Cascader editMode="direct" filterable openTriggerTarget="icon" placeholder="Pick a site"
    options={options} onOpenChange={open} onSearch={search} triggerProps={{trigger:"hover"}} />);
  const input = screen.getByRole("combobox"), icon = screen.getByRole("button", {name:"Pick a site"});
  fireEvent.click(input);
  fireEvent.change(input, {target:{value:"por"}});
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(icon.tabIndex).toBe(-1);
  expect(open).not.toHaveBeenCalled();
  fireEvent.click(icon);
  expect(open).toHaveBeenCalledExactlyOnceWith(true);
  expect(screen.getByRole("option", {name:"Port"})).toBeTruthy();
  fireEvent.change(input, {target:{value:""}});
  expect(icon.tabIndex).toBe(0);
});

it("keeps keyboard opening independent of the pointer target and suppresses it while loading", () => {
  const props = {editMode:"direct" as const, multiple:true, options, openTriggerTarget:"icon" as const, inputValue:"por"};
  const view = render(<Cascader {...props} loading />);
  const input = screen.getByRole("combobox");
  fireEvent.keyDown(input, {key:"ArrowDown"});
  expect(input.getAttribute("aria-expanded")).toBe("false");
  view.rerender(<Cascader {...props} />);
  expect(screen.getByRole("button").tabIndex).toBe(0);
  fireEvent.keyDown(input, {key:"ArrowDown"});
  expect(input.getAttribute("aria-expanded")).toBe("true");
});

it("opens popup editing only from the labelled icon and leaves the displayed path selectable", () => {
  render(<Cascader openTriggerTarget="icon" aria-label="Delivery site" options={options} value="port" />);
  fireEvent.click(screen.getByText("Port"));
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(screen.getByRole("button", {name:"Delivery site"}));
  expect(screen.getByRole("dialog", {name:"Delivery site"})).toBeTruthy();
});
