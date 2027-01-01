import { useState } from "react";
import { flushSync } from "react-dom";
import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader, type CascaderProps } from "../index";

type RemoteOptions = Extract<CascaderProps["options"], (...args: never[]) => unknown>;
import { useOptionSource } from "../use-option-source";

afterEach(() => { cleanup(); vi.useRealTimers(); });

it("ignores a search clear from a popup whose fieldset has just been disabled", async () => {
  const onInputValueChange = vi.fn();
  const view = render(<fieldset><Cascader editMode="popup" open filterable defaultInputValue="North"
    options={[{value: "north", label: "North"}]} onInputValueChange={onInputValueChange} /></fieldset>);
  const clear = screen.getByRole("button", {name: "清空搜索"});
  await act(async () => {
    view.container.querySelector("fieldset")!.disabled = true;
    fireEvent.click(clear);
  });
  expect(onInputValueChange).not.toHaveBeenCalled();
});

it("clears the popup query without removing the selected path", () => {
  const onChange = vi.fn(), onClear = vi.fn();
  render(<Cascader editMode="popup" open filterable clearable={false} value="north"
    options={[{value: "north", label: "North"}, {value: "south", label: "South"}]}
    onChange={onChange} onClear={onClear} />);
  const input = screen.getByRole<HTMLInputElement>("searchbox");
  fireEvent.change(input, {target: {value: "South"}});
  expect(screen.queryByRole("menuitemradio", {name: "North"})).toBeNull();
  fireEvent.click(screen.getByRole("button", {name: "清空搜索"}));

  expect(input.value).toBe("");
  expect(document.activeElement).toBe(input);
  expect(screen.getByRole("menuitemradio", {name: "North"}).getAttribute("aria-checked")).toBe("true");
  expect(onChange).not.toHaveBeenCalled();
  expect(onClear).not.toHaveBeenCalled();
});

it("replaces the queued popup search with the empty query", async () => {
  vi.useFakeTimers();
  const options = vi.fn<RemoteOptions>(async () => [{value: "north", label: "North"}]);
  const onSearch = vi.fn();
  render(<Cascader editMode="popup" open filterable options={options} searchDelay={50} onSearch={onSearch} />);
  await act(async () => {});
  fireEvent.change(screen.getByRole("searchbox"), {target: {value: "North"}});
  fireEvent.click(screen.getByRole("button", {name: "清空搜索"}));
  await act(async () => { await vi.advanceTimersByTimeAsync(100); });
  expect(options.mock.calls.map(([query]) => query)).toEqual(["", ""]);
  expect(onSearch).toHaveBeenCalledExactlyOnceWith("");
});

it.each(["direct", "popup"] as const)("pauses %s remote candidates under a disabled fieldset", async editMode => {
  vi.useFakeTimers();
  const jobs: {query: string; signal: AbortSignal; complete(items: {value: string; label: string}[]): void}[] = [];
  const options = (query: string, {signal}: {signal: AbortSignal}) =>
    new Promise<{value: string; label: string}[]>(complete => jobs.push({query, signal, complete}));
  const field = (disabled: boolean) => <fieldset disabled={disabled}>
    <Cascader aria-label="Routes" editMode={editMode} open filterable options={options} searchDelay={50} />
  </fieldset>;
  const view = render(field(true));
  expect(jobs).toHaveLength(0);
  const input = () => screen.getByRole(editMode === "direct" ? "combobox" : "searchbox");
  view.rerender(field(false));
  await act(async () => { jobs.at(-1)?.complete([{value: "start", label: "Start"}]); });
  expect(jobs.map(job => job.query)).toEqual([""]);

  fireEvent.change(input(), {target: {value: "abandoned"}});
  view.rerender(field(true));
  await act(async () => { await vi.advanceTimersByTimeAsync(100); });
  expect(jobs.map(job => job.query)).toEqual([""]);

  view.rerender(field(false));
  await act(async () => { jobs.at(-1)?.complete([{value: "start", label: "Start"}]); });
  fireEvent.change(input(), {target: {value: "current"}});
  await act(async () => { await vi.advanceTimersByTimeAsync(100); });
  expect(jobs.map(job => job.query)).toEqual(["", "", "current"]);
  const running = jobs.at(-1)!;
  view.rerender(field(true));
  await act(async () => { running.complete([{value: "obsolete", label: "Obsolete"}]); });
  expect(running.signal.aborted).toBe(true);
  expect(screen.queryByText("Obsolete")).toBeNull();
});

it.each([false, true])("preserves a reopened list and query after choosing a direct Cascader path (multiple=%s)", async multiple => {
  const visibility = vi.fn(), queryChanged = vi.fn(), selected = vi.fn();
  const options = [
    {value: "east", label: "East", children: [{value: "harbor", label: "Harbor"}]},
    {value: "west", label: "West", children: [{value: "pier", label: "Pier"}]},
  ];
  function Owner() {
    const [open, setOpen] = useState(true);
    const [query, setQuery] = useState("Har");
    return <Cascader editMode="direct" open={open} filterable pathMode multiple={multiple}
      inputValue={query} options={options}
      onOpenChange={next => { visibility(next); setOpen(next); }}
      onInputValueChange={next => { queryChanged(next); setQuery(next); }}
      onChange={next => {
        selected(next);
        if (selected.mock.calls.length > 1) return;
        flushSync(() => setOpen(false));
        flushSync(() => { setQuery("Pi"); setOpen(true); });
        queryChanged.mockClear();
      }} />;
  }
  render(<Owner />);
  const rowRole = multiple ? "checkbox" : "option";
  fireEvent.click(await screen.findByRole(rowRole, {name: /Harbor/}));
  expect(queryChanged).not.toHaveBeenCalled();
  expect(visibility).not.toHaveBeenCalled();
  expect(screen.getByRole<HTMLInputElement>("combobox").value).toBe("Pi");

  fireEvent.click(await screen.findByRole(rowRole, {name: /Pier/}));
  const first = ["east", "harbor"], second = ["west", "pier"];
  expect(selected.mock.calls.map(([value]) => value)).toEqual(multiple ? [[first], [first, second]] : [first, second]);
  expect(visibility.mock.calls).toEqual(multiple ? [] : [[false]]);
});

it.each([
  { editMode: "direct", role: "combobox", resultRole: "option" },
  { editMode: "popup", role: "searchbox", resultRole: "menuitemradio" },
] as const)("keeps the query entered synchronously by the search observer in $editMode mode", async ({ editMode, role, resultRole }) => {
  vi.useFakeTimers();
  const load = vi.fn(async (query: string) => query ? [{ value: query, label: query }] : []);
  render(<Cascader editMode={editMode} defaultOpen filterable searchDelay={25} options={load} onSearch={query => {
    if (query === "earlier") fireEvent.change(screen.getByRole(role), { target: { value: "latest" } });
  }} />);
  fireEvent.change(screen.getByRole(role), { target: { value: "earlier" } });
  await act(async () => { await vi.advanceTimersByTimeAsync(25); });
  expect(load.mock.calls.map(([query]) => query).filter(Boolean)).toEqual([]);
  await act(async () => { await vi.advanceTimersByTimeAsync(25); });
  expect(load.mock.calls.map(([query]) => query).filter(Boolean)).toEqual(["latest"]);
  expect(screen.getByRole(resultRole, { name: "latest" })).toBeTruthy();
});

it.each([
  { editMode: "direct", role: "combobox", resultRole: "option" },
  { editMode: "popup", role: "searchbox", resultRole: "menuitemradio" },
] as const)("keeps the newest $editMode query typed from a request's abort listener", async ({ editMode, role, resultRole }) => {
  vi.useFakeTimers();
  const field = () => screen.getByRole<HTMLInputElement>(role);
  const queryChanged = vi.fn(), searched = vi.fn();
  const loader = vi.fn((query: string, {signal}: {signal: AbortSignal}) => {
    if (query === "") {
      signal.addEventListener("abort", () => {
        fireEvent.change(field(), {target: {value: "Latest"}});
      }, {once: true});
      return new Promise<never[]>(() => {});
    }
    return [{value: query, label: query}];
  });
  render(<Cascader editMode={editMode} defaultOpen filterable searchDelay={25} options={loader}
    onInputValueChange={queryChanged} onSearch={searched} />);

  fireEvent.change(field(), {target: {value: "Previous"}});
  await act(async () => { await vi.advanceTimersByTimeAsync(25); });

  expect(loader.mock.calls.map(([query]) => query)).toEqual(["", "Latest"]);
  expect(searched.mock.calls).toEqual([["Latest"]]);
  expect(queryChanged.mock.calls).toEqual([["Previous"], ["Latest"]]);
  expect(field().value).toBe("Latest");
  expect(screen.getByRole(resultRole, {name: "Latest"})).toBeTruthy();
});

it("loads remote branches after a search observer throws", async () => {
  const problem = new Error("Cascader observer failed");
  const reportError = vi.fn();
  vi.stubGlobal("reportError", reportError);
  const loader = vi.fn(async (query: string) => query ? [{ value: "east", label: "East depot" }] : []);
  try {
    render(<Cascader editMode="direct" filterable options={loader} searchDelay={0}
      onSearch={() => { throw problem; }} />);
    await act(async () => { fireEvent.change(screen.getByRole("combobox"), { target: { value: "east" } }); });
    expect(await screen.findByRole("option", { name: "East depot" })).toBeTruthy();
    expect(reportError).toHaveBeenCalledExactlyOnceWith(problem);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("restores the blank-query candidates after closing a direct remote search", async () => {
  const loader = vi.fn(async (query: string) => query
    ? [{value: "east", label: "East depot"}]
    : [{value: "west", label: "West depot"}]);
  const search = vi.fn();
  render(<Cascader editMode="direct" filterable options={loader} searchDelay={0}
    popupContainer={false} onSearch={search}/>);
  const field = screen.getByRole("combobox");
  await act(async () => fireEvent.change(field, {target: {value: "east"}}));
  expect(await screen.findByRole("option", {name: "East depot"})).toBeTruthy();
  await act(async () => fireEvent.keyDown(field, {key: "Escape"}));
  expect(field.getAttribute("aria-expanded")).toBe("false");
  await act(async () => fireEvent.keyDown(field, {key: "ArrowDown"}));
  expect(await screen.findByText("West depot")).toBeTruthy();
  expect(screen.queryByText("East depot")).toBeNull();
  expect(search.mock.calls).toEqual([["east"]]);
  expect(loader.mock.calls.map(([query]) => query)).toEqual(["", "east", ""]);
});

it("keeps the newest request when aborting an earlier loader synchronously starts a search", async () => {
  let startRecovery!: () => void;
  const loader = vi.fn((query: string, {signal}: {signal: AbortSignal}) => {
    if (query === "") {
      signal.addEventListener("abort", () => startRecovery(), {once: true});
      return new Promise<string[]>(() => {});
    }
    return Promise.resolve([query]);
  });
  const {result} = renderHook(() => useOptionSource(loader, false));
  startRecovery = () => { void result.current.search("recovery"); };
  await act(async () => result.current.search("intermediate"));
  expect(loader.mock.calls.map(([query]) => query)).toEqual(["", "recovery"]);
  expect(result.current.options).toEqual(["recovery"]);
  expect(result.current.loading).toBe(false);
});

it("uses the current option provider when a previously saved search is invoked", async () => {
  const original = vi.fn(async (query: string) => ["original " + query]);
  const replacement = vi.fn(async (query: string) => ["replacement " + query]);
  const {result, rerender} = renderHook(({loader}) => useOptionSource(loader, false), {initialProps: {loader: original}});
  const search = result.current.search;
  await act(async () => rerender({loader: replacement}));
  await act(async () => search("reopen"));
  expect(original.mock.calls.map(([query]) => query)).toEqual([""]);
  expect(replacement.mock.calls.map(([query]) => query)).toEqual(["", "reopen"]);
  expect(result.current.options).toEqual(["replacement reopen"]);
});

const options = [{value:"east", label:"East", children:[
  {value:0,label:"Disabled", disabled:true}, {value:1,label:"Port"}, {value:2,label:"Airport"},
]}];
it("advances to the last eligible search result before Enter in the same batch", () => {
  const changed = vi.fn();
  render(<Cascader editMode="direct" defaultOpen defaultInputValue="East" filterable pathMode
    options={options} onChange={changed} />);
  const field = screen.getByRole("combobox");
  expect(screen.getByRole("option", { name: "East / Disabled" }).getAttribute("aria-disabled")).toBe("true");
  act(() => {
    fireEvent.keyDown(field, { key: "ArrowDown" });
    fireEvent.keyDown(field, { key: "ArrowDown" });
    fireEvent.keyDown(field, { key: "Enter" });
  });
  expect(changed).toHaveBeenCalledExactlyOnceWith(["east", 2]);
});

it("searches from a closed field and chooses an enabled path without moving DOM focus", () => {
  vi.useFakeTimers();
  const onChange = vi.fn(), search = vi.fn();
  render(<Cascader editMode="direct" filterable pathMode options={options} searchDelay={40} onSearch={search} onChange={onChange} />);
  const field = screen.getByRole("combobox");
  act(() => field.focus());
  fireEvent.change(field, {target:{value:"east"}});
  act(() => vi.advanceTimersByTime(40));
  expect(search).toHaveBeenCalledExactlyOnceWith("east");
  expect(field.getAttribute("aria-controls")).toBe(screen.getByRole("listbox").id);
  fireEvent.keyDown(field, {key:"ArrowDown"});
  expect(field.getAttribute("aria-activedescendant")).toBe(screen.getByRole("option", {name:"East / Port"}).id);
  expect(document.activeElement).toBe(field);
  fireEvent.keyDown(field, {key:"ArrowDown"});
  fireEvent.keyDown(field, {key:"Enter"});
  expect(onChange).toHaveBeenCalledExactlyOnceWith(["east",2]);
  expect((field as HTMLInputElement).value).toBe("");
  expect(field.getAttribute("aria-expanded")).toBe("false");
});

it("honors a controlled query and cancels delayed search on external closure", () => {
  vi.useFakeTimers();
  const changed = vi.fn(), search = vi.fn();
  const props = {editMode:"direct" as const, filterable:true, options, inputValue:"port", onSearch:search, onInputValueChange:changed};
  const view = render(<Cascader {...props} open />);
  const field = screen.getByRole("combobox");
  fireEvent.change(field, {target:{value:"xyz"}});
  expect(changed).toHaveBeenCalledWith("xyz");
  expect((field as HTMLInputElement).value).toBe("port");
  view.rerender(<Cascader {...props} open={false} />);
  act(() => vi.runAllTimers());
  expect(search).not.toHaveBeenCalled();
  expect(changed).toHaveBeenLastCalledWith("");
});

it("preserves the active option through reorder and replaces it when disabled or removed", () => {
  const config = { editMode:"direct" as const, filterable:true, defaultOpen:true, inputValue:"a", popupContainer:false as const };
  const a = {value:"a",label:"Alpha"}, b = {value:"b",label:"Beta"};
  const view = render(<Cascader {...config} options={[a,b]} />);
  const field = screen.getByRole("combobox");
  fireEvent.keyDown(field, {key:"ArrowDown"});
  const active = () => document.getElementById(field.getAttribute("aria-activedescendant") ?? "");
  expect(active()?.textContent).toBe("Alpha");
  view.rerender(<Cascader {...config} options={[b,a]} />);
  expect(active()?.textContent).toBe("Alpha");
  view.rerender(<Cascader {...config} options={[b,{...a,disabled:true}]} />);
  expect(active()?.textContent).toBe("Beta");
  view.rerender(<Cascader {...config} options={[]} />);
  expect(field.hasAttribute("aria-activedescendant")).toBe(false);
});

it("preserves explicit ownership and restores automatic references when overrides are removed", () => {
  const config = {editMode:"direct" as const, filterable:true, defaultOpen:true, inputValue:"port", options};
  const view = render(<Cascader {...config} aria-controls="external" aria-haspopup="tree" />);
  const field = screen.getByRole("combobox");
  fireEvent.keyDown(field, {key:"ArrowDown"});
  expect(field.getAttribute("aria-controls")).toBe("external");
  expect(field.getAttribute("aria-haspopup")).toBe("tree");
  expect(field.hasAttribute("aria-activedescendant")).toBe(false);
  view.rerender(<Cascader {...config} aria-activedescendant="external-option" />);
  expect(field.getAttribute("aria-activedescendant")).toBe("external-option");
  view.rerender(<Cascader {...config} />);
  expect(field.getAttribute("aria-controls")).toBe(screen.getByRole("listbox").id);
  expect(document.getElementById(field.getAttribute("aria-activedescendant")!)?.getAttribute("role")).toBe("option");
});

it("drops and restores ID references when a portal container moves across shadow roots", async () => {
  const host = document.body.appendChild(document.createElement("div"));
  const shadow = host.attachShadow({mode:"open"});
  const container = document.body.appendChild(document.createElement("div"));
  try {
    render(<Cascader editMode="direct" defaultOpen filterable options={options} inputValue="port" popupContainer={container} />);
    const field = screen.getByRole("combobox");
    fireEvent.keyDown(field, {key:"ArrowDown"});
    const id = field.getAttribute("aria-activedescendant");
    expect(id).toBeTruthy();
    await act(async () => { shadow.appendChild(container); });
    expect(field.hasAttribute("aria-controls")).toBe(false);
    expect(field.hasAttribute("aria-activedescendant")).toBe(false);
    await act(async () => { document.body.appendChild(container); });
    expect(field.getAttribute("aria-activedescendant")).toBe(id);
  } finally { cleanup(); container.remove(); host.remove(); }
});

it("uses custom option content for label-only search and the full path otherwise", () => {
  const field = (labelOnly: boolean) => <Cascader editMode="direct" filterable options={options}
    inputValue="port" open searchOptionOnlyLabel={labelOnly}
    renderOption={node => <strong>{"Site " + node.label}</strong>} />;
  const view = render(field(true));
  expect(screen.getByRole("option", {name:"Site Port"}).querySelector("strong")).toBeTruthy();
  view.rerender(field(false));
  expect(screen.getByRole("option", {name:"East / Port"}).querySelector("strong")).toBeNull();
});


it.each(["direct", "popup"] as const)("searches only after IME completion in %s", async editMode => {
  vi.useFakeTimers();
  const loader = vi.fn(async (query:string) => query ? [{value:"shanghai",label:"上海港"}] : []);
  const search = vi.fn(), inputChange = vi.fn(), selected = vi.fn();
  render(<Cascader editMode={editMode} filterable defaultOpen searchDelay={80} options={loader}
    onSearch={search} onInputValueChange={inputChange} onChange={selected} />);
  const field = screen.getByRole<HTMLInputElement>(editMode === "direct" ? "combobox" : "searchbox");
  await act(async () => {});
  fireEvent.compositionStart(field);
  fireEvent.change(field, {target:{value:"shang"}});
  expect(fireEvent.keyDown(field, {key:"Enter"})).toBe(true);
  await act(async () => vi.advanceTimersByTime(160));
  expect(field.value).toBe("shang");
  expect(inputChange).not.toHaveBeenCalled();
  expect(search).not.toHaveBeenCalled();
  expect(loader.mock.calls.map(([query]) => query)).toEqual([""]);
  expect(selected).not.toHaveBeenCalled();

  fireEvent.compositionEnd(field, {target:{value:"上海"}});
  fireEvent.input(field, {target:{value:"上海"}});
  await act(async () => vi.advanceTimersByTime(80));
  expect(inputChange.mock.calls).toEqual([["上海"]]);
  expect(search.mock.calls).toEqual([["上海"]]);
  expect(loader.mock.calls.map(([query]) => query)).toEqual(["","上海"]);
  expect(screen.getByText("上海港")).toBeTruthy();
});


it.each(["closed", "read only"] as const)("discards a late composition after the direct field becomes %s", async condition => {
  vi.useFakeTimers();
  const search = vi.fn(), changed = vi.fn();
  const loader = vi.fn(async (_query:string) => []);
  const draw = (interrupted: boolean) => <Cascader editMode="direct" filterable options={loader} searchDelay={40}
    open={!(interrupted && condition === "closed")} readOnly={interrupted && condition === "read only"}
    onSearch={search} onInputValueChange={changed} />;
  const view = render(draw(false));
  const field = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.compositionStart(field);
  fireEvent.change(field, {target:{value:"shang"}});
  view.rerender(draw(true));
  view.rerender(draw(false));
  fireEvent.compositionEnd(field, {target:{value:"上海"}});
  fireEvent.input(field, {target:{value:"上海"}, inputType:"insertCompositionText"});
  await act(async () => vi.advanceTimersByTime(40));
  expect(field.value).toBe("");
  expect(changed).not.toHaveBeenCalled();
  expect(search).not.toHaveBeenCalled();
  expect(loader.mock.calls.map(([query])=>query)).toEqual([""]);
});

it.each([false, true])("drops queued search activations after dismissal (controlled open: %s)", async controlled => {
  const changed = vi.fn(), requested = vi.fn();
  render(<Cascader editMode="direct" filterable pathMode defaultOpen
    open={controlled ? true : undefined} unmountOnClose={false} inputValue="East"
    options={[{ value: "east", label: "East", children: [{ value: "port", label: "Port" }] }]}
    onChange={changed} onOpenChange={requested}/>);
  const field = screen.getByRole("combobox");
  const row = screen.getByRole("option", { name: "East / Port" });
  act(() => {
    fireEvent.keyDown(field, { key: "Escape" });
    fireEvent.keyDown(field, { key: "Enter" });
    fireEvent.click(row);
  });
  expect(requested.mock.calls).toEqual([[false]]);
  expect(changed).not.toHaveBeenCalled();
  await act(async () => {});
  expect(field.getAttribute("aria-expanded")).toBe(String(controlled));
  if (!controlled) {
    fireEvent.click(row);
    fireEvent.keyDown(field, { key: "ArrowDown" });
  }
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(await screen.findByRole("option", { name: "East / Port" }));
  expect(changed).toHaveBeenCalledExactlyOnceWith(["east", "port"]);
});

it.each(["remove", "disable", "reopen"] as const)("only submits the current direct search result after a synchronous %s", mode => {
  const selected = vi.fn();
  const north = { value: "north", label: "North" };
  const south = { value: "south", label: "South" };
  function Owner() {
    const [revised, setRevised] = useState(false);
    const [open, setOpen] = useState(true);
    const children = !revised || mode === "reopen" ? [north, south]
      : mode === "disable" ? [{ ...north, disabled: true }, south] : [south];
    return <Cascader editMode="direct" open={open} onOpenChange={setOpen} inputValue="East"
      filterable pathMode options={[{ value: "east", label: "East", children }]} onChange={selected}
      onKeyDown={event => {
        if (event.key !== "Enter" || revised) return;
        if (mode === "reopen") flushSync(() => setOpen(false));
        flushSync(() => { setRevised(true); setOpen(true); });
      }} />;
  }

  render(<Owner />);
  const field = screen.getByRole("combobox");
  act(() => field.focus());
  fireEvent.keyDown(field, { key: "ArrowDown" });
  expect(field.getAttribute("aria-activedescendant")).toBe(screen.getByRole("option", { name: "East / North" }).id);
  fireEvent.keyDown(field, { key: "Enter" });
  expect(selected).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(field);
  expect(field.getAttribute("aria-expanded")).toBe("true");
  fireEvent.keyDown(field, { key: "Enter" });
  expect(selected).toHaveBeenCalledExactlyOnceWith(["east", mode === "reopen" ? "north" : "south"]);
});
