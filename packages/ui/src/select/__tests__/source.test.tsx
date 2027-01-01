import { act, cleanup, fireEvent, render, renderHook } from "@testing-library/react";
import { createRef, type ComponentRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { useSelectSource, type SelectOptionsLoader } from "../useSelectSource";

import { Select } from "../index";

afterEach(() => { cleanup(); vi.useRealTimers(); });

it.each(["throw", "reject"] as const)("observes a %s from the load-error callback and keeps refresh available", async failure => {
  const unavailable = new Error("Candidate source unavailable");
  const observerError = new Error("Load-error observer failed");
  const reportError = vi.fn();
  vi.stubGlobal("reportError", reportError);
  const loader = vi.fn<SelectOptionsLoader>().mockRejectedValueOnce(unavailable).mockResolvedValue(["Recovered"]);
  const onLoadError = vi.fn(() => {
    if (failure === "throw") throw observerError;
    return Promise.reject(observerError);
  });
  const instance = createRef<ComponentRef<typeof Select>>();
  try {
    const view = render(<Select ref={instance} defaultOpen options={loader} onLoadError={onLoadError} />);
    await act(async () => {});
    expect(onLoadError).toHaveBeenCalledExactlyOnceWith(unavailable);
    expect(reportError).toHaveBeenCalledExactlyOnceWith(observerError);

    await act(async () => { await instance.current?.refresh(); });
    expect(view.getByText("Recovered")).toBeTruthy();
    expect(loader).toHaveBeenCalledTimes(2);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("cancels the newest pending query when an abort handler replaces it and the menu closes", () => {
  vi.useFakeTimers();
  const loader = vi.fn<SelectOptionsLoader>(() => new Promise(() => {}));
  const onSearch = vi.fn();
  const view = renderHook(({open}) => useSelectSource({ options: loader, open, onSearch }), {
    initialProps: { open: true },
  });
  loader.mock.calls[0]![1].signal.addEventListener("abort", () => view.result.current.schedule("newest"));
  act(() => view.result.current.schedule("superseded"));
  expect(vi.getTimerCount()).toBe(1);
  view.rerender({ open: false });
  expect(vi.getTimerCount()).toBe(0);
  expect(view.result.current.loading).toBe(false);
  expect(onSearch).not.toHaveBeenCalled();
  expect(loader).toHaveBeenCalledTimes(1);
});

it("aborts immediately on new input and keeps loading through the debounce and replacement request", async () => {
  vi.useFakeTimers();
  const jobs: { query: string; signal: AbortSignal; resolve(items:string[]):void }[] = [];
  const loader: SelectOptionsLoader = (query, {signal}) => new Promise(resolve => jobs.push({query, signal, resolve}));
  const search = vi.fn();
  const view = renderHook(() => useSelectSource({options:loader, open:true, onSearch:search}));
  expect(jobs[0].query).toBe("");
  act(() => view.result.current.schedule("old"));
  expect(jobs[0].signal.aborted).toBe(true);
  await act(async () => jobs[0].resolve(["stale initial"]));
  expect(view.result.current.loading).toBe(true);
  act(() => vi.advanceTimersByTime(500));
  expect(jobs[1].query).toBe("old");
  act(() => view.result.current.schedule("new"));
  expect(jobs[1].signal.aborted).toBe(true);
  await act(async () => jobs[1].resolve(["stale"]));
  expect(view.result.current.options).toEqual([]);
  act(() => vi.advanceTimersByTime(499));
  expect(jobs.length).toBe(2);
  act(() => vi.advanceTimersByTime(1));
  await act(async () => jobs[2].resolve(["server synonym"]));
  expect(view.result.current.options).toEqual(["server synonym"]);
  expect(view.result.current.loading).toBe(false);
  expect(search.mock.calls).toEqual([["old"],["new"]]);
});

it("loads readonly labels and retries errors, but blocks initial requests in disabled and reading mode", async () => {
  const loader = vi.fn<SelectOptionsLoader>().mockRejectedValueOnce(Error("offline")).mockResolvedValue(["Alpha"]);
  const error = vi.fn();
  const view = renderHook(({disabled,readPretty}) => useSelectSource({options:loader,open:false,readOnly:true,disabled,readPretty,onLoadError:error}),
    {initialProps:{disabled:true,readPretty:false}});
  view.rerender({disabled:false,readPretty:true});
  expect(loader).not.toHaveBeenCalled();
  await act(async () => view.rerender({disabled:false,readPretty:false}));
  expect(error).toHaveBeenCalledOnce();
  await act(async () => view.result.current.refresh());
  expect(view.result.current.options).toEqual(["Alpha"]);
});

it("replaces a pending loader with an explicit empty array and retires a queued search on close", async () => {
  vi.useFakeTimers();
  let finish!: (items:string[]) => void;
  const loader = vi.fn<SelectOptionsLoader>(() => new Promise(resolve => { finish = resolve; }));
  const search = vi.fn();
  type Props = { options:SelectOptionsLoader | readonly string[]; open:boolean };
  const view = renderHook((props:Props) => useSelectSource({...props, onSearch:search}), {initialProps:{options:loader,open:true} as Props});
  const signal = loader.mock.calls[0][1].signal;
  view.rerender({options:[],open:true});
  expect(signal.aborted).toBe(true);
  await act(async () => finish(["stale"]));
  expect(view.result.current.options).toEqual([]);
  act(() => view.result.current.schedule("closed"));
  view.rerender({options:[],open:false});
  act(() => vi.runAllTimers());
  expect(search).not.toHaveBeenCalled();
});

it("lets a search handler replace its own query without launching the obsolete request", async () => {
  vi.useFakeTimers();
  const loader = vi.fn<SelectOptionsLoader>(() => []);
  const search = (query:string) => { if (query === "old") view.result.current.schedule("new"); };
  const view = renderHook(() => useSelectSource({options:loader,open:true,onSearch:search}));
  await act(async () => {});
  act(() => view.result.current.schedule("old"));
  act(() => vi.advanceTimersByTime(500));
  expect(view.result.current.loading).toBe(true);
  await act(async () => vi.advanceTimersByTime(500));
  expect(loader.mock.calls.map(([query]) => query)).toEqual(["","new"]);
});

it.each(["throw", "reject"] as const)("still loads the current query when onSearch handlers %s", async failure => {
  vi.useFakeTimers();
  const cause = new Error("Search observer failed");
  const reportError = vi.fn();
  vi.stubGlobal("reportError", reportError);
  const loader = vi.fn<SelectOptionsLoader>(query => query ? ["Remote match"] : []);
  const onSearch = vi.fn(() => {
    if (failure === "throw") throw cause;
    return Promise.reject(cause);
  });
  try {
    const view = render(<Select options={loader} filterable defaultOpen searchDelay={25} onSearch={onSearch} />);
    const input = view.getByRole("combobox");
    await act(async () => {});
    fireEvent.change(input, { target: { value: "latest query" } });
    await act(async () => { vi.advanceTimersByTime(25); });

    expect(onSearch).toHaveBeenCalledExactlyOnceWith("latest query");
    expect(loader.mock.calls.map(([query]) => query)).toEqual(["", "latest query"]);
    expect(reportError).toHaveBeenCalledExactlyOnceWith(cause);
    expect(view.getByText("Remote match")).toBeTruthy();
  } finally {
    vi.unstubAllGlobals();
  }
});

it("reports an invalid loader result and ignores retained callbacks after unmount", async () => {
  vi.useFakeTimers();
  const error = vi.fn(), search = vi.fn();
  const loader = vi.fn(() => ({records:[]})) as unknown as SelectOptionsLoader;
  const view = renderHook(() => useSelectSource({options:loader,open:true,onSearch:search,onLoadError:error}));
  await act(async () => {});
  expect(error.mock.calls[0][0]).toBeInstanceOf(TypeError);
  expect(view.result.current.options).toEqual([]);
  const retained = view.result.current;
  act(() => retained.schedule("queued"));
  view.unmount();
  act(() => { retained.schedule("detached"); vi.runAllTimers(); });
  await retained.refresh();
  expect(search).not.toHaveBeenCalled();
  expect(loader).toHaveBeenCalledTimes(1);
});

it("refreshes the last dispatched query after cancelling a queued search when the menu closes", async () => {
  vi.useFakeTimers();
  const loader = vi.fn<SelectOptionsLoader>(query => [query]);
  const onSearch = vi.fn();
  const view = renderHook(({open}) => useSelectSource({options:loader, open, onSearch}), {initialProps:{open:true}});
  await act(async () => { view.result.current.schedule("sent"); vi.advanceTimersByTime(500); });
  expect(view.result.current.options).toEqual(["sent"]);
  act(() => view.result.current.schedule("discarded"));
  expect(view.result.current.loading).toBe(true);
  view.rerender({open:false});
  expect(view.result.current.loading).toBe(false);
  await act(async () => { await view.result.current.refresh(); vi.runAllTimers(); });
  expect(loader.mock.calls.map(([query]) => query)).toEqual(["","sent","sent"]);
  expect(onSearch.mock.calls).toEqual([["sent"]]);
});

it("refreshes without consuming an open menu's pending user search", async () => {
  vi.useFakeTimers();
  const jobs: { query:string; signal:AbortSignal; resolve(items:string[]):void }[] = [];
  const loader: SelectOptionsLoader = (query,{signal}) => new Promise(resolve => jobs.push({query,signal,resolve}));
  const onSearch = vi.fn();
  const {result} = renderHook(() => useSelectSource({options:loader, open:true, onSearch}));
  await act(async () => jobs[0].resolve(["Initial"]));
  act(() => result.current.schedule("new"));
  await act(async () => { void result.current.refresh(); });
  expect(jobs.map(job => job.query)).toEqual(["",""]);
  expect(onSearch).not.toHaveBeenCalled();
  await act(async () => vi.advanceTimersByTime(500));
  expect(jobs[1].signal.aborted).toBe(true);
  expect(jobs.map(job => job.query)).toEqual(["","","new"]);
  await act(async () => jobs[1].resolve(["Stale refresh"]));
  expect(result.current.loading).toBe(true);
  await act(async () => jobs[2].resolve(["Result"]));
  expect(result.current.options).toEqual(["Result"]);
  expect(onSearch.mock.calls).toEqual([["new"]]);
});

it.each(["direct", "popup"] as const)("keeps keyboard navigation and searches deferred until composition ends in %s mode", async editMode => {
  const jobs = vi.fn((query: string) => query === "上海"
    ? [{value: "harbor", label: "Dispatch terminal"}] : [{value: "old", label: "Previous result"}]);
  const search = vi.fn(), queryChange = vi.fn(), selection = vi.fn();
  const view = render(<Select editMode={editMode} defaultOpen filterable options={jobs} searchDelay={0}
    aria-label="Terminal" onSearch={search} onInputValueChange={queryChange} onChange={selection}/>);
  const field = await view.findByRole("combobox") as HTMLInputElement;
  await view.findByRole("option", {name: "Previous result"});

  fireEvent.compositionStart(field);
  fireEvent.change(field, {target: {value: "上"}});
  expect(field.value).toBe("上");
  fireEvent.keyDown(field, {key: "ArrowDown"});
  fireEvent.keyDown(field, {key: "Enter"});
  fireEvent.keyDown(field, {key: "Escape"});
  expect(field.isConnected && field.getAttribute("aria-expanded")).toBe("true");
  expect(selection).not.toHaveBeenCalled();
  expect(queryChange).not.toHaveBeenCalled();
  expect(search).not.toHaveBeenCalled();
  expect(jobs).toHaveBeenCalledTimes(1);

  fireEvent.compositionEnd(field, {data: "上海", target: {value: "上海"}});
  fireEvent.input(field, {target: {value: "上海"}});
  await view.findByRole("option", {name: "Dispatch terminal"});
  expect(queryChange.mock.calls).toEqual([["上海"]]);
  expect(search.mock.calls).toEqual([["上海"]]);
  expect(jobs.mock.calls.map(([query]) => query)).toEqual(["", "上海"]);
  fireEvent.compositionStart(field);
  fireEvent.compositionEnd(field, {data: "上海", target: {value: "上海"}});
  expect(queryChange.mock.calls).toEqual([["上海"]]);
  fireEvent.keyDown(field, {key: "ArrowDown"});
  fireEvent.keyDown(field, {key: "Enter"});
  expect(selection.mock.calls.map(([v]) => v)).toEqual(["harbor"]);
});

it.each(["closed", "read only", "controlled query replaced"] as const)("discards an unfinished direct composition when %s", condition => {
  const openChange = vi.fn(), queryChange = vi.fn();
  const draw = (interrupted: boolean) => <Select editMode="direct" filterable options={[]}
    open={!interrupted || condition !== "closed"} readOnly={interrupted && condition === "read only"}
    inputValue={interrupted && condition === "controlled query replaced" ? "saved" : ""}
    onOpenChange={openChange} onInputValueChange={queryChange}/>;
  const view = render(draw(false));
  const field = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.compositionStart(field);
  fireEvent.change(field, {target: {value: "上"}});
  view.rerender(draw(true));
  expect(field.value).toBe(condition === "controlled query replaced" ? "saved" : "");
  fireEvent.compositionEnd(field, {data: "上海", target: {value: "上海"}});
  fireEvent.input(field, {target: {value: "上海"}});
  expect(field.value).toBe(condition === "controlled query replaced" ? "saved" : "");
  expect(queryChange).not.toHaveBeenCalled();
  expect(openChange.mock.calls).toEqual(condition === "read only" ? [[false]] : []);
});
