import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useCascaderPanel } from "../use-panel";
import type { CascaderLoader } from "../use-lazy-options";

afterEach(cleanup);
const options = [{ value: "g", children: [{ value: 1 }, { value: 2 }, { value: 3, disabled: true }] }];

it("selects enabled descendants in path mode and preserves unresolved values", () => {
  const change = vi.fn();
  const { result } = renderHook(() => useCascaderPanel({
    options, multiple: true, pathMode: true, defaultValue: [["missing"], ["g", 2]], onChange: change,
  }));
  const group = result.current.columns[0][0];
  expect(result.current.status(group).indeterminate).toBe(true);
  act(() => result.current.select(group));
  expect(change).toHaveBeenLastCalledWith([["missing"], ["g", 2], ["g", 1]]);
  expect(result.current.status(group).checked).toBe(true);
  act(() => result.current.select(group));
  expect(change).toHaveBeenLastCalledWith([["missing"]]);
});

it("keeps controlled strict selection with the owner and emits value before change", () => {
  const events: unknown[] = [];
  const { result } = renderHook(() => useCascaderPanel({
    options, value: undefined, checkStrictly: true,
    onValueChange: value => events.push(["value", value]), onChange: value => events.push(["change", value]),
  }));
  const group = result.current.columns[0][0];
  act(() => result.current.select(group));
  expect(events).toEqual([["value", "g"], ["change", "g"]]);
  expect(result.current.status(group).checked).toBe(false);
});

it("keeps the most recently expanded branch visible when an older request finishes", async () => {
  const source = [{ value: "a" }, { value: "b" }];
  const loadMore = vi.fn<CascaderLoader>();
  const { result } = renderHook(() => useCascaderPanel({ options: source, loadMore }));
  act(() => { void result.current.expand(result.current.columns[0][0]); });
  act(() => { void result.current.expand(result.current.columns[0][1]); });
  act(() => loadMore.mock.calls[1][1]([{ value: "B", isLeaf: true }]));
  act(() => loadMore.mock.calls[0][1]([{ value: "A", isLeaf: true }]));
  expect(result.current.columns[1][0].value).toBe("B");
  await act(() => result.current.expand(result.current.columns[0][0]));
  expect(result.current.columns[1][0].value).toBe("A");
  expect(loadMore).toHaveBeenCalledTimes(2);
});
