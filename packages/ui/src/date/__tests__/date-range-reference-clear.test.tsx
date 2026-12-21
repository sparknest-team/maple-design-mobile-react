import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DateRange, type DateRangeProps } from "../../date-range";

const initial = ["2026-10-19", "2026-10-22"];

afterEach(cleanup);

it.each([false, true])("keeps a staged date locked when the endpoint changes before approval (pending=%s)", async pending => {
  const original = ["2026-10-19", "2026-10-22"];
  const next = ["2026-10-20", original[1]];
  let approve: (allowed: boolean) => void = () => {};
  const guard = vi.fn(() => new Promise<boolean>(resolve => { approve = resolve; }));
  const change = vi.fn(), select = vi.fn();
  const field = (locked: boolean) => <DateRange defaultOpen editMode="popup" popupContainer={false}
    defaultValue={original} rangeGrouping="endpoint" disabled={[locked, false]}
    beforeCommit={guard} onChange={change} onSelect={select} />;
  const view = render(field(false));
  const dialog = within(screen.getByRole("dialog"));
  fireEvent.click(dialog.getByRole("button", { name: next[0] }));
  expect(select.mock.lastCall?.[0]).toEqual(next);
  const confirm = dialog.getByRole("button", { name: "确认" }) as HTMLButtonElement;
  if (pending) fireEvent.click(confirm);
  expect(guard).toHaveBeenCalledTimes(pending ? 1 : 0);
  view.rerender(field(true));
  if (pending) await act(async () => approve(true));
  expect(confirm.disabled).toBe(true);
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter", ctrlKey: true });
  expect(guard).toHaveBeenCalledTimes(pending ? 1 : 0);
  expect(change).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog")).toBeTruthy();

  view.rerender(field(false));
  expect(confirm.disabled).toBe(false);
  fireEvent.click(confirm);
  await act(async () => approve(true));
  expect(change.mock.calls.map(([value]) => value)).toEqual([next]);
  expect(screen.queryByRole("dialog")).toBeNull();
});

function field(props: Partial<DateRangeProps> = {}) {
  return <DateRange editMode="popup" clearable defaultValue={initial}
    valueFormat="YYYY-MM-DD" popupContainer={false} {...props} />;
}

function clearReference() {
  fireEvent.click(screen.getByRole("button", { name: "清空" }));
}

function editorButton(name: string) {
  return within(screen.getByRole("dialog")).getByRole("button", { name });
}

it.each([
  ["null", null, null],
  ["array", [] as string[], []],
  ["null factory", (): null => null, null],
  ["undefined factory", (): undefined => undefined, undefined],
] as const)("publishes the %s clear value only after confirmation and guard approval", async (_, emptyValue, expected) => {
  let approve: (allowed: boolean) => void = () => {};
  const beforeCommit = vi.fn<NonNullable<DateRangeProps["beforeCommit"]>>(
    () => new Promise<boolean>(resolve => { approve = resolve; }),
  );
  const onValueChange = vi.fn(), onChange = vi.fn(), onClear = vi.fn();
  render(field({ emptyValue, beforeCommit, onValueChange, onChange, onClear }));

  clearReference();
  expect(onClear).toHaveBeenCalledOnce();
  expect(screen.getByText("2026-10-19")).toBeTruthy();
  expect(onValueChange).not.toHaveBeenCalled();
  expect(beforeCommit).not.toHaveBeenCalled();
  fireEvent.click(editorButton("确认"));
  expect(beforeCommit.mock.calls[0]?.[0]).toEqual({ value: expected, previousValue: initial });
  expect(onChange).not.toHaveBeenCalled();
  await act(async () => approve(true));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(expected);
  expect(onChange).toHaveBeenCalledOnce();
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("preserves the range on cancel or guard rejection", async () => {
  const beforeCommit = vi.fn(() => false), onValueChange = vi.fn();
  render(field({ emptyValue: null, beforeCommit, onValueChange }));
  clearReference();
  fireEvent.click(editorButton("关闭"));
  expect(beforeCommit).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByText("2026-10-19")).toBeTruthy();

  clearReference();
  await act(async () => fireEvent.click(editorButton("确认")));
  expect(beforeCommit).toHaveBeenCalledOnce();
  expect(onValueChange).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog")).toBeTruthy();
});

it("discards the pending clear when controlled opening is rejected", async () => {
  const onOpenChange = vi.fn(), beforeCommit = vi.fn(), onValueChange = vi.fn();
  const options = { emptyValue: null, onOpenChange, beforeCommit, onValueChange };
  const view = render(field({ ...options, open: false }));
  clearReference();
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(screen.queryByRole("dialog")).toBeNull();

  view.rerender(field({ ...options, open: true }));
  await act(async () => fireEvent.click(editorButton("确认")));
  expect(beforeCommit).not.toHaveBeenCalled();
  expect(onValueChange).not.toHaveBeenCalled();
});

it.each([
  { disabled: true },
  { readonly: true },
  { disabled: [true, false] },
  { disabled: [false, true] },
  { clearable: false },
] satisfies Partial<DateRangeProps>[])("omits the reference clear action when configured with %j", props => {
  render(field(props));
  expect(screen.queryByRole("button", { name: "清空" })).toBeNull();
});
