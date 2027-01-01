import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader, type CascaderProps } from "../index";

type LoadMore = NonNullable<CascaderProps["loadMore"]>;

afterEach(cleanup);
const options = [{value:"e", label:"East"}];
const site = {value:"p", label:"Port", isLeaf:true};

it.each(["direct", "popup"] as const)("retains resolved path labels and cached children across %s selection sessions", mode => {
  const load = vi.fn<LoadMore>((_, done) => done([site]));
  render(<Cascader editMode={mode} pathMode options={options} loadMore={load} defaultOpen />);
  fireEvent.click(screen.getByRole("menuitem", {name:"East"}));
  fireEvent.click(screen.getByRole("menuitemradio", {name:"Port"}));
  const field = screen.getByRole(mode === "direct" ? "combobox" : "button");
  expect(mode === "direct" ? field.parentElement?.querySelector(".mp-selection-field__label")?.textContent : field.textContent).toBe("East / Port");
  fireEvent.click(field);
  if (mode === "direct") fireEvent.click(screen.getByRole("menuitem", {name:"East"}));
  expect(screen.getByRole("menuitemradio", {name:"Port"}).getAttribute("aria-checked")).toBe("true");
  expect(load).toHaveBeenCalledTimes(1);
});

it("invalidates children and labels when the same path is supplied by a new source", () => {
  const load = vi.fn<LoadMore>();
  const props = {editMode:"direct" as const, multiple:true, defaultOpen:true, options, loadMore:load};
  const view = render(<Cascader {...props} />);
  fireEvent.click(screen.getByText("East"));
  act(() => load.mock.calls[0][1]([site]));
  fireEvent.click(screen.getByRole("checkbox", {name:"Port"}));
  expect(screen.getByRole("combobox").closest(".mp-field-decorator")?.textContent).toContain("East / Port");
  view.rerender(<Cascader {...props} options={[{...options[0],label:"New East"}]} />);
  expect(screen.getByRole("combobox").closest(".mp-field-decorator")?.textContent).toContain("p");
  fireEvent.click(screen.getByText("New East"));
  act(() => load.mock.calls[1][1]([{...site,label:"New Port"}]));
  expect(screen.getByRole("combobox").closest(".mp-field-decorator")?.textContent).toContain("New East / New Port");
});
