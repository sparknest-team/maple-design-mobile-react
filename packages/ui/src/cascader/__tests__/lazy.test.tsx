import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { buildOptionTree } from "../options";
import type { CascaderProps } from "../index";
import { useLazyOptions } from "../use-lazy-options";

type LoadMore = NonNullable<CascaderProps["loadMore"]>;

afterEach(cleanup);
const options = [{ value: 1 }];
const node = buildOptionTree(options, { lazy: true }).roots[0];

it("deduplicates by path and retries after done without children", async () => {
  const loader = vi.fn<LoadMore>();
  const { result } = renderHook(() => useLazyOptions(options, loader));
  let first!: Promise<void>;
  act(() => {
    first = result.current.load(node);
    expect(result.current.load(node)).toBe(first);
  });
  expect(result.current.isPending(node.key)).toBe(true);
  await act(async () => { loader.mock.calls[0][1](); await first; });
  act(() => { void result.current.load(node); });
  act(() => { loader.mock.calls[1][1]([]); });
  await result.current.load(node);
  expect(loader).toHaveBeenCalledTimes(2);
  expect(result.current.loaded.get(node.key)).toEqual([]);
});

it("settles invalidated requests and ignores stale callbacks with the same key", async () => {
  const loader = vi.fn<LoadMore>();
  const { result, rerender, unmount } = renderHook(
    ({ source, blocked }) => useLazyOptions(source, loader, undefined, blocked),
    { initialProps: { source: options, blocked: false } },
  );
  let task!: Promise<void>;
  act(() => { task = result.current.load(node); });
  rerender({ source: [...options], blocked: false });
  await task;
  act(() => { task = result.current.load(node); });
  loader.mock.calls[0][1]([]);
  expect(result.current.isPending(node.key)).toBe(true);
  rerender({ source: options, blocked: true });
  await task;
  await result.current.load(node);
  expect(loader).toHaveBeenCalledTimes(2);
  rerender({ source: options, blocked: false });
  act(() => { task = result.current.load(node); });
  unmount();
  await task;
  loader.mock.calls[2][1]([]);
  expect(result.current.loaded.size).toBe(0);
});

it("releases a branch request when a committed nested option is replaced in the same array", async () => {
  const branches = [{ value:"branch", label:"Previous branch" }];
  const source = [{ value:"root", children:branches }];
  const lookupBranch = () => buildOptionTree(source, { lazy:true }).roots[0].children![0];
  const loader = vi.fn<LoadMore>();
  const { result, rerender } = renderHook(() => useLazyOptions(source, loader));
  let previous!: Promise<void>;
  act(() => { previous = result.current.load(lookupBranch()); });
  branches[0] = { value:"branch", label:"Replacement branch" };
  rerender();
  const replacement = lookupBranch();
  expect(result.current.isPending(replacement.key)).toBe(false);
  await previous;

  act(() => { void result.current.load(replacement); });
  expect(loader).toHaveBeenCalledTimes(2);
  const [,finishPrevious] = loader.mock.calls[0];
  act(() => finishPrevious([{ value:"old" }]));
  expect(result.current.loaded.get(replacement.key)).toBeUndefined();
  expect(result.current.isPending(replacement.key)).toBe(true);
  const children = [{ value:"new" }];
  act(() => loader.mock.calls[1][1](children));
  expect(result.current.loaded.get(replacement.key)).toEqual(children);
});

it("starts a fresh load when the current option's request metadata changes in place", async () => {
  const request: { region: string; parent?: unknown } = { region: "previous" };
  request.parent = request;
  const source = [{ value: "branch", request }];
  const branch = buildOptionTree(source, { lazy: true }).roots[0];
  const requestedRegions: string[] = [];
  const loader = vi.fn<LoadMore>((option) => {
    requestedRegions.push((option.request as typeof request).region);
  });
  const { result, rerender } = renderHook(() => useLazyOptions(source, loader));

  let previous!: Promise<void>;
  act(() => { previous = result.current.load(branch); });
  rerender();
  expect(result.current.isPending(branch.key)).toBe(true);

  request.region = "current";
  rerender();
  expect(result.current.isPending(branch.key)).toBe(false);
  await previous;

  act(() => { void result.current.load(branch); });
  expect(requestedRegions).toEqual(["previous", "current"]);
  act(() => loader.mock.calls[0][1]([{ value: "stale child" }]));
  expect(result.current.loaded.get(branch.key)).toBeUndefined();
  expect(result.current.isPending(branch.key)).toBe(true);

  act(() => loader.mock.calls[1][1]([{ value: "current child" }]));
  expect(result.current.loaded.get(branch.key)).toEqual([{ value: "current child" }]);
  request.region = "next";
  rerender();
  expect(result.current.loaded.get(branch.key)).toBeUndefined();
});

it("recovers from loader exceptions and surfaces errors thrown after completion", async () => {
  const loader = vi.fn<LoadMore>()
    .mockImplementationOnce(() => { throw Error("retry"); })
    .mockImplementationOnce((_, done) => { done([]); throw Error("late"); });
  const { result } = renderHook(() => useLazyOptions(options, loader));
  await act(async () => { await expect(result.current.load(node)).rejects.toThrow("retry"); });
  expect(result.current.isPending(node.key)).toBe(false);
  await act(async () => { await expect(result.current.load(node)).rejects.toThrow("late"); });
  expect(result.current.loaded.get(node.key)).toEqual([]);
});
