import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { usePagination } from "../use-pagination";
afterEach(cleanup);

it("retains the first visible record on resize and clamps after data shrinks", () => {
  const change = vi.fn();
  const size = vi.fn();
  const { result, rerender } = renderHook(
    ({ total }) =>
      usePagination({
        total,
        defaultValue: 6,
        onChange: change,
        onPageSizeChange: size,
      }),
    { initialProps: { total: 105 } },
  );
  act(() => result.current.changePageSize(20));
  expect(size.mock.calls).toEqual([[20]]);
  expect(result.current.current).toBe(3);
  rerender({ total: 15 });
  expect(change.mock.calls).toEqual([[3], [1]]);
  expect(result.current.current).toBe(1);
});

it("requests a controlled change once and honors an explicit simultaneous page update", () => {
  const change = vi.fn(), model = vi.fn();
  const { result, rerender } = renderHook(
    (props) => usePagination({ ...props, onModelValueChange: model, onChange: change }),
    { initialProps: { total: 100, modelValue: 8, pageSize: 10 } },
  );
  rerender({ total: 65, modelValue: 8, pageSize: 20 });
  expect(change.mock.calls).toEqual([[4]]);
  expect(model).toHaveBeenCalledExactlyOnceWith(4);
  expect(model.mock.invocationCallOrder[0]).toBeLessThan(change.mock.invocationCallOrder[0]);
  expect(result.current.current).toBe(8);
  rerender({ total: 30, modelValue: 2, pageSize: 30 });
  expect(change.mock.calls).toEqual([[4]]);
  expect(model).toHaveBeenCalledTimes(1);
});

it("bounds the numbered buttons and provides directional jump distances", () => {
  const { result } = renderHook(() =>
    usePagination({ total: Number.MAX_SAFE_INTEGER, defaultValue: 100 }),
  );
  expect(result.current.pageList.map((item) => item.key)).toEqual([
    1,
    "left",
    98,
    99,
    100,
    101,
    102,
    "right",
    result.current.pages,
  ]);
  expect(
    result.current.pageList
      .filter((item) => item.type === "more")
      .map((item) => item.step),
  ).toEqual([-5, 5]);
});

it("uses the accepted page size as the baseline for the next independent resize", () => {
  const change = vi.fn();
  const { result } = renderHook(() => usePagination({ total: 120, defaultValue: 4, onChange: change }));
  act(() => {
    result.current.changePageSize(20);
    result.current.changeCurrent(5);
  });
  expect(result.current.current).toBe(5);
  act(() => result.current.changePageSize(40));
  expect(result.current.current).toBe(3);
  expect(change.mock.calls).toEqual([[5], [3]]);
});
