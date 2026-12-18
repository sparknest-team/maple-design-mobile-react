import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { PageOptions } from "../PageOptions";
import { Pagination } from "../index";
afterEach(cleanup);

it("wraps arrow navigation through both ends of the page-size list before confirming", () => {
  const change = vi.fn();
  render(<Pagination total={100} pageSize={10} showPageSize responsive={false}
    pageSizeOptions={[10,20,50]} onPageSizeChange={change}/>);
  const trigger = screen.getByRole("combobox");
  fireEvent.keyDown(trigger, {key:"ArrowDown"});
  const [first, , last] = screen.getAllByRole("option");
  fireEvent.keyDown(trigger, {key:"ArrowUp"});
  expect(trigger.getAttribute("aria-activedescendant")).toBe(last.id);
  fireEvent.keyDown(trigger, {key:"ArrowDown"});
  expect(trigger.getAttribute("aria-activedescendant")).toBe(first.id);
  fireEvent.keyDown(trigger, {key:"ArrowUp"});
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(trigger, {key:"Enter"});
  expect(change).toHaveBeenCalledExactlyOnceWith(50);
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
});

it.each([{isComposing:true},{keyCode:229},{defaultPrevented:true}])(
  "ignores keys reserved for composition or canceled before dispatch (%j)", flags => {
    const change = vi.fn();
    render(<Pagination total={100} pageSize={10} showPageSize responsive={false}
      pageSizeOptions={[10,20,50]} onPageSizeChange={change}/>);
    const trigger = screen.getByRole("combobox");
    const reserved = (key:string) => {
      const event = new KeyboardEvent("keydown", {key,bubbles:true,cancelable:true,...flags});
      if (flags.defaultPrevented) event.preventDefault();
      fireEvent(trigger,event);
      return event.defaultPrevented;
    };
    expect(reserved("ArrowDown")).toBe(Boolean(flags.defaultPrevented));
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.keyDown(trigger, {key:"ArrowDown"});
    const active = trigger.getAttribute("aria-activedescendant");
    expect(reserved("ArrowDown")).toBe(Boolean(flags.defaultPrevented));
    expect(trigger.getAttribute("aria-activedescendant")).toBe(active);
    expect(reserved("Enter")).toBe(Boolean(flags.defaultPrevented));
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(change).not.toHaveBeenCalled();
  },
);
it("filters invalid sizes, places the popup in the chosen container and selects by keyboard", () => {
  const change = vi.fn();
  const host = document.createElement("div");
  document.body.appendChild(host);
  try {
    render(
      <PageOptions
        pageSize={20}
        sizeOptions={[10, -1, 20, 1.5, 50]}
        selectProps={{ popupContainer: host }}
        onChange={change}
      />,
    );
    const trigger = screen.getByRole("combobox", { name: "条 / 页" });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(host.contains(screen.getByRole("listbox"))).toBe(true);
    expect(
      screen.getAllByRole("option").map((item) => item.textContent),
    ).toEqual(["10 条 / 页", "20 条 / 页", "50 条 / 页"]);
    fireEvent.keyDown(trigger, { key: "End" });
    expect(
      document.getElementById(trigger.getAttribute("aria-activedescendant")!)
        ?.textContent,
    ).toBe("50 条 / 页");
    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(change.mock.calls).toEqual([[50]]);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.closest(".mp-pagination__options")?.textContent).toBe("20 条 / 页");
  } finally {
    host.remove();
  }
});
it("closes on disable and remains closed when enabled again", () => {
  const change = vi.fn();
  const view = render(<PageOptions pageSize={10} onChange={change} />);
  const trigger = screen.getByRole("combobox");
  fireEvent.click(trigger);
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  view.rerender(
    <PageOptions
      pageSize={10}
      selectProps={{ disabled: true }}
      onChange={change}
    />,
  );
  expect(trigger.hasAttribute("disabled")).toBe(true);
  view.rerender(<PageOptions pageSize={10} onChange={change} />);
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
});

it("scrolls a long compact list to the highlighted row without moving focus from the trigger", () => {
  render(
    <PageOptions
      pageSize={1}
      sizeOptions={Array.from({ length: 20 }, (_, i) => i + 1)}
      compact
      onChange={() => {}}
    />,
  );
  const trigger = screen.getByRole("combobox");
  trigger.focus();
  fireEvent.keyDown(trigger, { key: "ArrowDown" });
  const list = screen.getByRole("listbox");
  const options = screen.getAllByRole("option");
  const box = (top: number, height: number) => new DOMRect(0, top, 100, height);
  vi.spyOn(list, "getBoundingClientRect").mockReturnValue(box(50, 200));
  vi.spyOn(options[19], "getBoundingClientRect").mockReturnValue(box(886, 44));
  fireEvent.keyDown(trigger, { key: "End" });
  expect(list.scrollTop).toBe(680);
  vi.spyOn(options[0], "getBoundingClientRect").mockReturnValue(box(-630, 44));
  fireEvent.keyDown(trigger, { key: "Home" });
  expect(list.scrollTop).toBe(0);
  expect(document.activeElement).toBe(trigger);
});

it("navigates past repeated sizes and retains the highlighted size after reordering", () => {
  const change = vi.fn();
  const options = (sizeOptions: number[]) => <PageOptions pageSize={10} sizeOptions={sizeOptions} onChange={change} />;
  const view = render(options([10, 20, 20, 50]));
  const trigger = screen.getByRole("combobox");
  const down = () => fireEvent.keyDown(trigger, { key: "ArrowDown" });
  down();
  down();
  down();
  expect(trigger.getAttribute("aria-activedescendant")).toBe(screen.getAllByRole("option")[2].id);
  expect(screen.getByRole("listbox").querySelectorAll("[data-active]")).toHaveLength(1);
  down();
  view.rerender(options([10, 50, 20]));
  expect(trigger.getAttribute("aria-activedescendant")).toBe(screen.getAllByRole("option")[1].id);
  fireEvent.keyDown(trigger, { key: "Enter" });
  expect(change.mock.calls).toEqual([[50]]);
});
