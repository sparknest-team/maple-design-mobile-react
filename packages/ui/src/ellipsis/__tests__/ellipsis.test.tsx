import { createPortal } from "react-dom";
import { createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Ellipsis, type EllipsisInstance } from "../index";
afterEach(cleanup);
it("leaves controlled expansion to the caller and forwards refs and events", () => {
  const change = vi.fn(), ref = createRef<EllipsisInstance>();
  const tree = (expand: boolean) => <Ellipsis ref={ref} expand={expand} expandTrigger="click" tooltip={false}
    lineClamp="2.8" onExpandChange={change}>Delivery</Ellipsis>;
  const view = render(tree(false)), button = screen.getByRole("button");
  expect(ref.current).toBe(button);
  expect(button.style.webkitLineClamp).toBe("2");
  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("false");
  view.rerender(tree(true));
  expect(button.style.webkitLineClamp).toBe("");
  fireEvent.keyDown(button,{key:"Enter"});
  expect(change.mock.calls).toEqual([[true],[false]]);
});
it("keeps local expansion isolated and ignores descendant key presses", () => {
  render(<><Ellipsis tooltip={false} expandTrigger="click" defaultExpand><em>First</em></Ellipsis>
    <Ellipsis tooltip={false} expandTrigger="click">Second</Ellipsis></>);
  const [first,second] = screen.getAllByRole("button");
  fireEvent.keyDown(screen.getByText("First"),{key:" "});
  expect(first.getAttribute("aria-expanded")).toBe("true");
  fireEvent.keyDown(first,{key:" "});
  expect(first.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(first);
  expect(second.getAttribute("aria-expanded")).toBe("false");
});
it("uses single-line mode for invalid clamps and keeps inert text out of the tab order", () => {
  const warning = vi.spyOn(console,"warn").mockImplementation(()=>{});
  try {
    const view=render(<Ellipsis lineClamp={0.5} tooltip={false}>Body</Ellipsis>);
    const root=screen.getByText("Body").parentElement!;
    expect(root.className).toContain("--line");
    expect(root.hasAttribute("role") || root.hasAttribute("tabindex")).toBe(false);
    expect(warning).toHaveBeenCalled();
    view.rerender(<Ellipsis>Body</Ellipsis>);
    expect(root.tabIndex).toBe(0);
  } finally { warning.mockRestore(); }
});
it("uses custom tooltip content before configured content, then falls back to the body", () => {
  const tree=(content?: string, tooltipContent?: string) => <Ellipsis tooltip={{open:true,content}} tooltipContent={tooltipContent}>Body</Ellipsis>;
  const view=render(tree("Detail","Custom"));
  expect(screen.getByRole("tooltip").textContent).toBe("Custom");
  view.rerender(tree("Detail"));
  expect(screen.getByRole("tooltip").textContent).toBe("Detail");
  view.rerender(tree());
  expect(screen.getByRole("tooltip").textContent).toBe("Body");
});

it("keeps portalled actions independent of the inline expandable text", () => {
  const change = vi.fn(), click = vi.fn(), key = vi.fn(), outside = vi.fn();
  render(<Ellipsis tooltip={false} expandTrigger="click" onClick={click} onKeyDown={key} onExpandChange={change}>
    <span>Delivery note</span>
    {createPortal(<button type="button" onClick={outside}>External action</button>, document.body)}
  </Ellipsis>);
  const external = screen.getByRole("button", { name: "External action" });
  const field = screen.getByRole("button", { name: "Delivery note" });
  fireEvent.keyDown(external, { key: "Enter" });
  fireEvent.click(external);
  expect(outside).toHaveBeenCalledOnce();
  expect(click).not.toHaveBeenCalled();
  expect(key).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(field.getAttribute("aria-expanded")).toBe("false");

  fireEvent.click(screen.getByText("Delivery note"));
  expect(click).toHaveBeenCalledOnce();
  expect(change).toHaveBeenCalledWith(true);
  expect(field.getAttribute("aria-expanded")).toBe("true");
});


it.each([undefined, false])("handles consecutive click and keyboard activation with expand=%s", expand => {
  const change = vi.fn();
  render(<Ellipsis tooltip={false} expand={expand} expandTrigger="click" lineClamp={2}
    onExpandChange={change}>Delivery</Ellipsis>);
  const root = screen.getByRole("button");
  act(() => {
    root.click();
    root.dispatchEvent(new KeyboardEvent("keydown", {key: " ", bubbles: true, cancelable: true}));
    root.click();
  });
  expect(change.mock.calls).toEqual(expand === undefined ? [[true], [false], [true]] : [[true], [true], [true]]);
  expect(root.getAttribute("aria-expanded")).toBe(String(expand === undefined));
  expect(root.style.webkitLineClamp).toBe(expand === undefined ? "" : "2");
});
