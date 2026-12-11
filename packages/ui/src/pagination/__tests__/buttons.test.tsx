import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { usePagination } from "../use-pagination";
import { PageButtons } from "../PageButtons";
import { Pagination } from "../index";
afterEach(cleanup);
function Example({
  total = 100,
  page = 1,
  disabled = false,
  onChange,
}: {
  total?: number;
  page?: number;
  disabled?: boolean;
  onChange?: (page: number) => void;
}) {
  const state = usePagination({ total, defaultValue: page, onChange });
  return (
    <PageButtons
      state={state}
      disabled={disabled}
      renderPageItem={({ page }) => "P" + page}
    />
  );
}
it("sets native disabled boundaries and announces the selected page independently of custom content", () => {
  const view = render(<Example total={20} />);
  expect(
    screen.getByRole("button", { name: "上一页" }).hasAttribute("disabled"),
  ).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "下一页" }));
  expect(screen.getByRole("button", { current: "page" }).textContent).toBe(
    "P2",
  );
  expect(
    screen.getByRole("button", { name: "下一页" }).hasAttribute("disabled"),
  ).toBe(true);
  view.rerender(<Example total={20} disabled />);
  expect(
    screen
      .getAllByRole("button")
      .every((button) => button.hasAttribute("disabled")),
  ).toBe(true);
});
it("moves focus to the selected page when the activated ellipsis disappears", async () => {
  render(<Example total={200} page={6} />);
  const jump = screen.getByRole("list");
  const ellipsis = jump.querySelector<HTMLButtonElement>(
    ".mp-pagination__item-ellipsis",
  );
  ellipsis!.focus();
  fireEvent.click(ellipsis!);
  await Promise.resolve();
  expect(document.activeElement).toBe(
    screen.getByRole("button", { current: "page" }),
  );
});

it.each([false, true])("focuses the accepted page after a deferred ellipsis update (shadow: %s)", async shadow => {
  const host = document.createElement("div");
  document.body.append(host);
  const scope = shadow ? host.attachShadow({mode:"open"}) : document;
  const container = document.createElement("div");
  (shadow ? scope : host).appendChild(container);
  const change = vi.fn();
  const tree = (page: number) => <Pagination total={1000} modelValue={page} onChange={change} responsive={false} />;
  const view = render(tree(95), {container});
  try {
    const lastJump = Array.from(container.querySelectorAll<HTMLButtonElement>(".mp-pagination__item-ellipsis")).at(-1)!;
    lastJump.focus();
    fireEvent.click(lastJump);
    await Promise.resolve();
    expect(change).toHaveBeenCalledExactlyOnceWith(100);
    expect(scope.activeElement).toBe(lastJump);
    view.rerender(tree(99));
    expect(lastJump.isConnected).toBe(false);
    expect(scope.activeElement).toBe(within(container).getByRole("button", {current:"page"}));
  } finally {
    view.unmount();
    host.remove();
  }
});

it("keeps focus outside the paginator after a delayed ellipsis update", async () => {
  const change = vi.fn();
  const tree = (page: number) => <>
    <button>Outside</button>
    <Pagination total={1000} modelValue={page} onChange={change} responsive={false} />
  </>;
  const view = render(tree(95));
  const ellipsis = Array.from(view.container.querySelectorAll<HTMLButtonElement>(".mp-pagination__item-ellipsis")).at(-1)!;
  ellipsis.focus();
  fireEvent.click(ellipsis);
  await Promise.resolve();
  const outside = screen.getByRole("button", {name:"Outside"});
  outside.focus();
  view.rerender(tree(100));
  expect(ellipsis.isConnected).toBe(false);
  expect(document.activeElement).toBe(outside);
});
