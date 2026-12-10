import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader } from "../index";

afterEach(cleanup);
const options = [
  {value: "a", label: "Region", children: [{value: 0, label: "Port"}]},
  {value: "b", label: "Region", children: [{value: 0, label: "Port"}]},
];

it("removes the correct same-label path and leaves a controlled tag visible until accepted", () => {
  const change = vi.fn();
  const props = {editMode:"direct" as const, multiple:true, pathMode:true, options, onChange:change};
  const view = render(<Cascader {...props} value={[["a",0],["b",0]]} />);
  fireEvent.keyDown(screen.getAllByRole("button", {name:/移除|Remove/})[1], {key:"Enter"});
  expect(change).toHaveBeenCalledExactlyOnceWith([["a",0]]);
  expect(screen.getAllByRole("button", {name:/移除|Remove/})).toHaveLength(2);
  view.rerender(<Cascader {...props} value={[["a",0]]} />);
  expect(screen.getAllByRole("button", {name:/移除|Remove/})).toHaveLength(1);
  expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe("false");
});

it("limits visible tags, preserves hidden values, and respects disabled and read-only selections", () => {
  const change = vi.fn();
  const props = {editMode:"direct" as const, multiple:true, defaultValue:[1,2,3], options:[
    {value:1,label:"Locked",disabled:true},{value:2,label:"Open"},{value:3,label:"Later"}], onChange:change};
  const view = render(<Cascader {...props} maxTagCount={2} />);
  expect(screen.getByText("+1")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", {name:/移除|Remove/}));
  expect(change).toHaveBeenCalledExactlyOnceWith([1,3]);
  view.rerender(<Cascader {...props} readOnly />);
  expect(screen.queryByRole("button", {name:/移除|Remove/})).toBeNull();
});

it("supports custom path labels and suppresses or formats unknown values in plain-text mode", () => {
  const props = {editMode:"direct" as const, multiple:true, pathMode:true, options, value:[["a",0],["c",0]],
    formatLabel: () => "Known", showTags:false, separator:" | "};
  const view = render(<Cascader {...props} fallbackOption={() => ({value:0,label:"Archived"})} />);
  expect(screen.getByRole("combobox").getAttribute("placeholder")).toBe("Known | Archived");
  view.rerender(<Cascader {...props} fallbackOption={false} />);
  expect(screen.getByRole("combobox").getAttribute("placeholder")).toBe("Known");
  expect(screen.queryByRole("button", {name:/移除|Remove/})).toBeNull();
});
