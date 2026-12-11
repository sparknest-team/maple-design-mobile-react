import { act, cleanup, renderHook } from "@testing-library/react";
import { Activity, type ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { useExpand } from "../features/expansion/state";
import {
  useCellLoad,
  useLazyData,
  type TableLoadMore,
} from "../features/expansion/use-lazy-data";
import type { TableData } from "../types";
afterEach(cleanup);

it("retires pending child loads during Activity suspension and permits a fresh load", () => {
  const row: TableData = {key:"parent"};
  const data = [row];
  const jobs: ((children?: TableData[]) => void)[] = [];
  const loader: TableLoadMore = (_record, done) => { jobs.push(done); };
  let mode: "visible" | "hidden" = "visible";
  const wrapper = ({children}: {children: ReactNode}) => <Activity mode={mode}>{children}</Activity>;
  const {result, rerender} = renderHook(() => {
    const owner = useLazyData(data, "key", loader);
    return {...owner, ...useCellLoad(row, "parent", false, owner.getLazyChildren(row), owner)};
  }, {wrapper});
  act(() => result.current.load());
  expect(result.current.isLoading).toBe(true);
  mode = "hidden";
  rerender();
  act(() => {
    result.current.load();
    jobs[0]([{key:"obsolete"}]);
  });
  expect(jobs).toHaveLength(1);
  mode = "visible";
  rerender();
  expect(result.current.isLoading).toBe(false);
  expect(result.current.getLazyChildren(row)).toBeUndefined();
  act(() => result.current.load());
  expect(jobs).toHaveLength(2);
  const children = [{key:"current"}];
  act(() => {
    jobs[1](children);
    jobs[0]([{key:"obsolete"}]);
  });
  expect(result.current.getLazyChildren(row)).toBe(children);
  expect(result.current.isLoading).toBe(false);
});
it("preserves controlled priority and reports the raw record only for row actions", () => {
  const events: string[] = [];
  const row = { key: "a" };
  const { result, rerender } = renderHook(
    ({ controlled }: { controlled: string[] | undefined }) =>
      useExpand({
        allRowKeys: ["a", "b"],
        expandedKeys: controlled,
        defaultExpandAllRows: true,
        onExpand: (key, r) => {
          events.push("expand");
          expect(r).toBe(row);
          expect(key).toBe("a");
        },
        onExpandedChange: () => events.push("change"),
        onExpandedKeysChange: () => events.push("model"),
      }),
    { initialProps: { controlled: [] as string[] | undefined } },
  );
  act(() => result.current.handleExpand("a", row));
  expect(events).toEqual(["expand", "change", "model"]);
  expect(result.current.expandedRowKeys).toEqual([]);
  rerender({ controlled: undefined });
  expect(result.current.expandedRowKeys).toEqual(["a"]);
  act(() => {
    result.current.expand("b");
    result.current.expand("a", false);
  });
  expect(result.current.expandedRowKeys).toEqual(["b"]);
  act(() => result.current.expandAll());
  expect(result.current.expandedRowKeys).toEqual(["a", "b"]);
});
function mountLoader(loader: TableLoadMore) {
  const row: TableData = { key: "same", id: "1" };
  const initialProps = { row, data: [row], field: "key", loader };
  return {
    ...renderHook(
      ({ row, data, field, loader }: typeof initialProps) => {
        const owner = useLazyData(data, field, loader);
        const children = row.children ?? owner.getLazyChildren(row);
        return {
          ...owner,
          ...useCellLoad(row, row[field], row.isLeaf, children, owner),
        };
      },
      { initialProps },
    ),
    row,
    initialProps,
  };
}
it("allows same-key replacements to start immediately and ignores stale and duplicate completions", () => {
  const jobs: ((rows?: TableData[]) => void)[] = [];
  const loader = vi.fn<TableLoadMore>((_, done) => {
    jobs.push(done);
  });
  const { result, rerender, initialProps } = mountLoader(loader);
  act(() => {
    result.current.load();
    result.current.load();
  });
  expect(loader).toHaveBeenCalledTimes(1);
  expect(result.current.isLoading).toBe(true);
  const next = { key: "same" };
  rerender({ ...initialProps, row: next, data: [next] });
  expect(result.current.isLoading).toBe(false);
  act(() => result.current.load());
  const children = [{ key: "new" }];
  act(() => {
    jobs[1](children);
    jobs[0]([{ key: "stale" }]);
    jobs[1]([]);
  });
  expect(result.current.getLazyChildren(next)).toBe(children);
  rerender({ ...initialProps, row: next, data: [next], loader: () => {} });
  expect(result.current.getLazyChildren(next)).toBeUndefined();
});
it("checks reachability through explicit and cached descendants and rejects work after unmount", () => {
  const loader = vi.fn<TableLoadMore>();
  const root: TableData = { key: "root" };
  root.children = [root];
  const { result, unmount } = renderHook(() =>
    useLazyData([root], "key", loader),
  );
  const branch = { key: "child" },
    other = { key: "other" };
  act(() => result.current.add(root, "root", [branch]));
  act(() => result.current.add(branch, "child", [other]));
  expect(result.current.getLazyChildren(branch)).toBeUndefined();
  delete root.children;
  act(() => result.current.add(branch, "child", [other]));
  expect(result.current.getLazyChildren(branch)).toEqual([other]);
  const { add, getLazyChildren } = result.current;
  unmount();
  add(other, "other", []);
  expect(getLazyChildren(other)).toBeUndefined();
});
it("releases failed jobs for retry and waits for done after a fulfilled promise", async () => {
  const cause = new Error("load");
  let finish!: (rows?: TableData[]) => void;
  const loader = vi
    .fn<TableLoadMore>()
    .mockImplementationOnce(() => {
      throw cause;
    })
    .mockImplementationOnce(() => Promise.reject(cause))
    .mockImplementation((_, done) => {
      finish = done;
      return Promise.resolve([]);
    });
  const { result, row } = mountLoader(loader);
  act(() => expect(() => result.current.load()).toThrow(cause));
  await act(async () => {
    await expect(result.current.load()).rejects.toBe(cause);
  });
  await act(async () => {
    await result.current.load();
  });
  expect(result.current.isLoading).toBe(true);
  act(() => finish());
  expect(result.current.isLoading).toBe(false);
  act(() => {
    result.current.load();
    finish([]);
  });
  expect(result.current.getLazyChildren(row)).toEqual([]);
});
