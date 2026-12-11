import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader } from "../index";

afterEach(() => { cleanup(); vi.useRealTimers(); });
const options = [{ value: "e", label: "East", children: [{ value: "p", label: "Port" }] }];

it("matches ancestors immediately and cancels pending search when choosing a path", () => {
  vi.useFakeTimers();
  const search = vi.fn(), change = vi.fn();
  render(<Cascader options={options} defaultOpen filterable pathMode searchDelay={100} onSearch={search} onChange={change} />);
  const input = screen.getByRole("searchbox");
  fireEvent.change(input, { target: { value: "E" } });
  fireEvent.change(input, { target: { value: "east" } });
  act(() => vi.advanceTimersByTime(100));
  expect(search).toHaveBeenCalledExactlyOnceWith("east");
  fireEvent.change(input, { target: { value: "por" } });
  fireEvent.click(screen.getByRole("menuitemradio", { name: "East / Port" }));
  expect(change).toHaveBeenCalledExactlyOnceWith(["e", "p"]);
  act(() => vi.runAllTimers());
  expect(search).toHaveBeenCalledTimes(1);
});

it("respects controlled search and strict value-only case-sensitive matches", () => {
  const change = vi.fn();
  const props = { options, defaultOpen: true, filterable: true, checkStrictly: true, caseSensitive: true,
    searchFields: ["value"] as const, onInputValueChange: change };
  const view = render(<Cascader {...props} inputValue="e" />);
  expect(screen.getByRole("menuitemradio", { name: "East" })).toBeTruthy();
  expect(screen.queryByRole("menuitemradio", { name: "East / Port" })).toBeNull();
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "P" } });
  expect(change).toHaveBeenCalledExactlyOnceWith("P");
  expect((screen.getByRole("searchbox") as HTMLInputElement).value).toBe("e");
  view.rerender(<Cascader {...props} inputValue="P" />);
  expect(screen.queryByRole("menuitemradio")).toBeNull();
});

it("searches children loaded in the hierarchy using the original option object", () => {
  const port = { value: "p", label: "Port", isLeaf: true };
  const custom = vi.fn((_query, raw) => raw === port);
  render(<Cascader defaultOpen multiple options={[{ value: "e", label: "East" }]}
    loadMore={(_, done) => done([port])} filterOption={custom} searchOptionOnlyLabel />);
  fireEvent.click(screen.getByText("East"));
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "harbor" } });
  const choice = screen.getByRole("checkbox", { name: "Port" });
  fireEvent.click(choice);
  expect((choice as HTMLInputElement).checked).toBe(true);
  expect(custom).toHaveBeenCalledWith("harbor", port);
});

it.each(["direct", "popup"] as const)("keeps custom actions independent of %s search result selection", editMode => {
  const action = vi.fn(), change = vi.fn();
  render(<Cascader editMode={editMode} filterable defaultOpen inputValue="port" options={options}
    searchOptionOnlyLabel renderOption={node => <><span>{node.label}</span><button onClick={action}>Details for {node.label}</button></>}
    onValueChange={change} />);
  const details = screen.getByRole("button", {name: "Details for Port"});
  fireEvent.click(details);
  expect(action).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  const row = details.closest<HTMLElement>("[data-result-key]")!;
  if (editMode === "popup") fireEvent.keyDown(row, {key: "Enter"});
  else fireEvent.click(row);
  expect(change).toHaveBeenCalledExactlyOnceWith("p");
});

it("gives custom search actions and native checkboxes independent activation", () => {
  const action = vi.fn();
  render(<Cascader defaultOpen multiple filterable inputValue="port" options={options} searchOptionOnlyLabel
    renderOption={node => <><span>{node.label}</span><span role="button" tabIndex={0} onClick={action}>Inspect {node.label}</span></>} />);
  const box = screen.getByRole("checkbox", {name: "Port Inspect Port"}) as HTMLInputElement;
  fireEvent.click(screen.getByRole("button", {name: "Inspect Port"}));
  expect(action).toHaveBeenCalledOnce();
  expect(box.checked).toBe(false);
  fireEvent.click(screen.getByText("Port", {selector: "span"}));
  expect(box.checked).toBe(true);
  fireEvent.click(box);
  expect(box.checked).toBe(false);
});
