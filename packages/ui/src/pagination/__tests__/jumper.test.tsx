import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Pagination } from "../index";
afterEach(cleanup);

it.each([false, true])("bounds a page request by the accepted size in the same batch (controlled=%s)", controlled => {
  const events: string[] = [];
  render(<Pagination total={80} responsive={false} autoAdjust={false} showPageSize
    pageSize={controlled ? 10 : undefined} pageSizeOptions={[10, 50]}
    onPageSizeChange={size => events.push("size-" + size)} onChange={page => events.push("page-" + page)} />);
  const last = screen.getByRole("button", { name: /8/ });
  fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
  const size = screen.getByRole("option", { name: /50/ });
  act(() => {
    size.click();
    if (!controlled) size.click();
    last.click();
  });
  expect(events).toEqual(["size-50", controlled ? "page-8" : "page-2"]);
  expect(screen.getByRole("button", { current: "page" }).textContent).toBe(controlled ? "8" : "2");
});

it.each([false, true])("handles repeated step requests according to page ownership (controlled=%s)", controlled => {
  const change = vi.fn();
  render(<Pagination modelValue={controlled ? 1 : undefined} total={80}
    responsive={false} onChange={change} />);
  const next = screen.getByRole("button", { name: "下一页" });
  act(() => {
    next.click();
    next.click();
  });
  expect(change.mock.calls).toEqual(controlled ? [[2], [2]] : [[2]]);
  expect(screen.getByRole("button", { current: "page" }).textContent).toBe(controlled ? "1" : "2");
  fireEvent.click(next);
  expect(change.mock.lastCall).toEqual([controlled ? 2 : 3]);
});

it.each([false, true])("commits a jump once when Enter and blur happen in one batch (simple=%s)", simple => {
  const change = vi.fn();
  render(<Pagination modelValue={4} total={80} showJumper responsive={false}
    simple={simple} onChange={change} />);
  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "前往" });
  fireEvent.change(input, { target: { value: "8" } });
  act(() => {
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.blur(input);
  });
  expect(change.mock.calls).toEqual([[8]]);
  expect(input.value).toBe("4");
});

it.each([false, true])(
  "clamps on Enter, respects the parent page and emits once across blur (simple=%s)",
  (simple) => {
    const change = vi.fn();
    const { rerender } = render(
      <Pagination modelValue={4} total={80} showJumper responsive={false} simple={simple} onChange={change} />,
    );
    const input = screen.getByRole<HTMLInputElement>("textbox", {
      name: "前往",
    });
    fireEvent.change(input, { target: { value: "0999" } });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.blur(input);
    expect(change.mock.calls).toEqual([[8]]);
    expect(input.value).toBe("4");
    fireEvent.change(input, { target: { value: "2" } });
    rerender(
      <Pagination modelValue={3} total={80} showJumper responsive={false} simple={simple} onChange={change} />,
    );
    expect(input.value).toBe("3");
  },
);
it("discards invalid drafts, preserves IME editing and commits the completed value", () => {
  const change = vi.fn();
  render(<Pagination modelValue={4} total={80} showJumper responsive={false} onChange={change} />);
  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "前往" });
  for (const value of ["", "2.5", "-1", "1e2", "9".repeat(350)]) {
    fireEvent.change(input, { target: { value } });
    fireEvent.blur(input);
    expect(input.value).toBe("4");
  }
  fireEvent.compositionStart(input);
  fireEvent.change(input, { target: { value: "3" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(change).not.toHaveBeenCalled();
  fireEvent.compositionEnd(input);
  fireEvent.blur(input);
  expect(change.mock.calls).toEqual([[3]]);
});

it.each([false, true])("auto adjusts from the page size in effect when a numbered page is chosen (size first=%s)", sizeFirst => {
  const events: string[] = [];
  render(<Pagination total={105} defaultValue={4} responsive={false} showPageSize
    pageSizeOptions={[10, 20]}
    onPageSizeChange={size => events.push("size-" + size)}
    onChange={page => events.push("page-" + page)} />);
  const last = screen.getByRole("button", { name: /11/ });
  fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
  const size = screen.getByRole("option", { name: /20/ });
  act(() => {
    if (sizeFirst) size.click();
    last.click();
    if (!sizeFirst) size.click();
  });
  expect(events).toEqual(sizeFirst ? ["size-20", "page-6"] : ["page-11", "size-20", "page-6"]);
  expect(screen.getByRole("button", { current: "page" }).textContent).toBe("6");
});

it("clamps a simultaneous jump using the newly accepted page size", () => {
  const events: string[] = [];
  render(<Pagination total={105} defaultValue={2} defaultPageSize={50}
    responsive={false} showPageSize showJumper pageSizeOptions={[10, 50]}
    onPageSizeChange={size => events.push("size-" + size)}
    onChange={page => events.push("page-" + page)} />);
  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "前往" });
  fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
  const size = screen.getByRole("option", { name: /10/ });
  fireEvent.change(input, { target: { value: "9" } });
  act(() => {
    size.click();
    fireEvent.keyDown(input, { key: "Enter" });
  });
  expect(events).toEqual(["size-10", "page-9"]);
  expect(input.value).toBe("9");
  expect(screen.getByRole("button", { current: "page" }).textContent).toBe("9");
});
