import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useDateSelection, type DateSelection } from "../use-date-selection";
import { sameDateSelection } from "../date-value";
import { normalizeDateRange } from "../normalize-date-range";

function mount(options: Partial<Parameters<typeof useDateSelection>[0]> = {}) {
  const onSelect = vi.fn(),
    onCommit = vi.fn(),
    onConfirm = vi.fn();
  const initial: Parameters<typeof useDateSelection>[0] = {
    value: "2025-01-01",
    rules: {},
    canCommitImmediately: () => true,
    onSelect,
    onCommit,
    onConfirm,
    ...options,
  };
  const hook = renderHook(useDateSelection, { initialProps: initial });
  return { ...hook, initial, onSelect, onCommit, onConfirm };
}
it("stages edits and confirms once, including before a render or after the parent's echo", () => {
  const { result, rerender, initial, onSelect, onCommit, onConfirm } = mount();
  act(() => {
    expect(result.current.select("2025-01-02")).toBe(true);
    expect(result.current.commit()).toBe(true);
    expect(result.current.commit()).toBe(false);
  });
  expect(onSelect.mock.calls).toEqual([["2025-01-02"]]);
  expect(onCommit.mock.calls).toEqual([["2025-01-02"]]);
  rerender({ ...initial, value: "2025-01-02" });
  expect(result.current.commit()).toBe(false);
  expect(onConfirm).toHaveBeenCalledTimes(1);
});
it("starts a new range as a draft and preserves a locked endpoint", () => {
  const { result, rerender, initial, onCommit } = mount({
    range: true,
    value: ["2025-01-01", "2025-01-10"],
  });
  act(() => {
    result.current.select(["2025-01-07"], true);
  });
  expect(result.current.canConfirm).toBe(false);
  expect(onCommit).not.toHaveBeenCalled();
  rerender({ ...initial, disabledParts: [true, false] });
  expect(result.current.clear()).toBe(false);
  expect(result.current.select(["2025-01-07", "2025-01-12"], true)).toBe(false);
  act(() => {
    result.current.select(["2025-01-01", "2025-01-12"], true);
  });
  expect(onCommit).toHaveBeenCalledWith(["2025-01-01", "2025-01-12"]);
});
it("checks updated rules at commit and resets on external replacement", () => {
  const { result, rerender, initial, onCommit } = mount();
  const oldCommit = result.current.commit;
  act(() => {
    result.current.select("2025-02-20");
  });
  rerender({ ...initial, rules: { max: "2025-02-05" } });
  expect(result.current.canConfirm).toBe(false);
  expect(oldCommit()).toBe(false);
  rerender({ ...initial, value: "2025-02-03" });
  expect(result.current.draft).toBe("2025-02-03");
  expect(onCommit).not.toHaveBeenCalled();
});
it("keeps caller-owned Date and range values isolated from draft and callback mutation", () => {
  const start = new Date(2025, 0, 1),
    end = new Date(2025, 0, 4);
  const options = {
    value: [start, end] as DateSelection,
    range: true,
    rules: { valueFormat: "Date" },
  };
  const { result, onSelect } = mount(options);
  const candidate = [new Date(2025, 0, 2), end];
  act(() => {
    result.current.select(candidate);
  });
  candidate[0].setFullYear(2000);
  onSelect.mock.calls[0][0][1].setFullYear(1999);
  expect((result.current.draft as Date[]).map((d) => d.getFullYear())).toEqual([
    2025, 2025,
  ]);
  expect(end.getFullYear()).toBe(2025);
});
it("normalizes renderer ranges in a named zone without moving the wall-clock time between endpoints", () => {
  const options = {
    showTime: true,
    exchangeTime: false,
    timeZone: "America/New_York",
    valueFormat: "YYYY-MM-DD HH:mm:ss",
  };
  const value = ["2026-03-09 08:30:00", "2026-03-07 15:45:00"];
  expect(normalizeDateRange(value, options)).toEqual([
    "2026-03-07 08:30:00",
    "2026-03-09 15:45:00",
  ]);
  expect(value).toEqual(["2026-03-09 08:30:00", "2026-03-07 15:45:00"]);
});

it("keeps either nullable endpoint pending until the full range is confirmed", () => {
  for (const first of [0, 1] as const) {
    const start = "2026-12-02", end = "2026-12-03";
    const { result, onCommit, unmount } = mount({ range: true, value: [null, null] });
    const partial = first === 0 ? [start, null] : [null, end];
    act(() => { expect(result.current.select(partial, true)).toBe(true); });
    expect(result.current.draft).toEqual(partial);
    expect(result.current.canConfirm).toBe(false);
    expect(onCommit).not.toHaveBeenCalled();
    act(() => {
      expect(result.current.select([start, end])).toBe(true);
      expect(result.current.commit()).toBe(true);
    });
    expect(onCommit).toHaveBeenCalledExactlyOnceWith([start, end]);
    unmount();
  }
});

it("replaces an end-only sparse model when the parent fills its start", () => {
  const endOnly = new Array<string>(2);
  endOnly[1] = "2026-12-03";
  const { result, initial, rerender, onCommit } = mount({ range: true, value: endOnly });
  const complete = ["2026-12-02", endOnly[1]!];
  expect(sameDateSelection(endOnly, complete)).toBe(false);
  expect(sameDateSelection(complete, endOnly)).toBe(false);
  rerender({ ...initial, value: complete });
  expect(result.current.draft).toEqual(complete);
  expect(result.current.canConfirm).toBe(true);
  expect(onCommit).not.toHaveBeenCalled();
});
