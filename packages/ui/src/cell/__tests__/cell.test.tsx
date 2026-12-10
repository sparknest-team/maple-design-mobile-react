import { createRef } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cell } from "../index";
import { IconProvider } from "../../icon";
afterEach(cleanup);
it("keeps the action keyboard target separate from the extra control and preserves bubbled native clicks", () => {
  const click = vi.fn();
  render(
    <Cell
      title="Settings"
      ripple
      aria-label="Configure"
      actionAriaLabel="Edit"
      onClick={click}
      extra={<button>Pin</button>}
    />,
  );
  const action = screen.getByRole("button", { name: "Edit" }),
    extra = screen.getByRole("button", { name: "Pin" });
  expect(action.contains(extra)).toBe(false);
  expect(action.tabIndex).toBe(0);
  fireEvent.keyDown(action, { key: "Enter" });
  fireEvent.keyDown(action, { key: " " });
  expect(click).toHaveBeenCalledTimes(2);
  expect(fireEvent.keyDown(extra, { key: " " })).toBe(true);
  expect(click).toHaveBeenCalledTimes(2);
  fireEvent.click(extra);
  expect(click).toHaveBeenCalledTimes(3);
});
it("preserves root button ownership, passive rows, native attributes and explicit ripple overrides", () => {
  const click = vi.fn(),
    ref = createRef<HTMLDivElement>();
  const v = render(
    <Cell
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label="Open"
      clickable
      onClick={click}
    />,
  );
  expect(screen.getByRole("button", { name: "Open" })).toBe(ref.current);
  expect(ref.current?.querySelector("[role=button]")).toBeNull();
  fireEvent.keyDown(ref.current!, { key: " " });
  expect(click).toHaveBeenCalledOnce();
  v.rerender(<Cell ripple clickable={false} title="Plain" />);
  expect(screen.queryByRole("button")).toBeNull();
  v.rerender(<Cell ripple aria-label="Open" />);
  expect(screen.getByRole("button", { name: "Open" }).tabIndex).toBe(0);
});
it("lets the authored key handler veto activation before a click and leaves trailing links independent", () => {
  const order: string[] = [];
  const view = render(<Cell
    title="Address" clickable
    onKeyDown={event => {
      order.push(event.key);
      if (event.key === "Enter") event.preventDefault();
    }}
    onClick={() => order.push("click")}
    extra={<a href="#directions" onClick={event => event.stopPropagation()}>Directions</a>}
  />);
  const action = view.getByRole("button", { name: "Address" });
  expect(fireEvent.keyDown(action, { key: "Enter" })).toBe(false);
  expect(order).toEqual(["Enter"]);
  fireEvent.keyDown(action, { key: " " });
  expect(order).toEqual(["Enter", " ", "click"]);
  const link = view.getByRole("link", { name: "Directions" });
  fireEvent.keyDown(link, { key: "Enter" });
  fireEvent.click(link);
  expect(order).toEqual(["Enter", " ", "click", "Enter"]);
});
it("renders registered icons and slots with their proper class hooks and normalizes only valid offsets", () => {
  const icon = () => <svg data-testid="fire" />;
  const ui = (offset: string | number, custom = false) => (
    <IconProvider icons={{ IconFire: icon }}>
      <Cell
        title="Title"
        description="Summary"
        icon="fire"
        iconClass="icon-hook"
        border
        borderOffset={offset}
        iconContent={custom ? <b>Custom icon</b> : undefined}
        descriptionContent={custom ? <i>Custom details</i> : undefined}
      >
        {custom ? "Custom title" : undefined}
      </Cell>
    </IconProvider>
  );
  const v = render(ui("+12"));
  const root = v.container.firstElementChild as HTMLElement;
  expect(root.style.getPropertyValue("--mp-cell-border-left")).toBe("+12px");
  expect(screen.getByTestId("fire").closest(".icon-hook")).toBeTruthy();
  v.rerender(ui("1.5rem", true));
  expect(screen.queryByTestId("fire")).toBeNull();
  expect(screen.getByText("Custom details")).toBeTruthy();
  expect(screen.queryByText("Title")).toBeNull();
  expect(root.style.getPropertyValue("--mp-cell-border-right")).toBe("1.5rem");
  v.rerender(ui(Infinity));
  expect(root.style.getPropertyValue("--mp-cell-border-left")).toBe("");
});
