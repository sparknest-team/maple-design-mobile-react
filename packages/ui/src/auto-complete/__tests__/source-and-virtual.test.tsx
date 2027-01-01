import { Activity, createRef } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { AutoComplete, type AutoCompleteInstance } from "..";

afterEach(() => { cleanup(); vi.useRealTimers(); });

it.each(["direct", "popup"] as const)("pauses %s candidate requests under a disabled fieldset", async editMode => {
  vi.useFakeTimers();
  const jobs: {query: string; signal: AbortSignal; complete(items: string[]): void}[] = [];
  const options = (query: string, {signal}: {signal: AbortSignal}) =>
    new Promise<string[]>(complete => jobs.push({query, signal, complete}));
  const field = (disabled: boolean) => <fieldset disabled={disabled}>
    <AutoComplete aria-label="Destination" editMode={editMode}
      open={editMode === "direct" ? undefined : true} options={options} searchDelay={50} />
  </fieldset>;
  const view = render(field(true));
  expect(jobs).toHaveLength(0);
  view.rerender(field(false));
  await act(async () => { jobs[0]?.complete(["Ready"]); });
  expect(jobs.map(job => job.query)).toEqual([""]);

  const input = () => screen.getByRole("combobox", {name: "Destination"});
  fireEvent.change(input(), {target: {value: "Abandoned"}});
  view.rerender(field(true));
  await act(async () => { await vi.advanceTimersByTimeAsync(100); });
  expect(jobs.map(job => job.query)).toEqual([""]);

  view.rerender(field(false));
  await act(async () => { jobs.at(-1)?.complete(["Ready"]); });
  fireEvent.change(input(), {target: {value: "Current"}});
  await act(async () => { await vi.advanceTimersByTimeAsync(100); });
  expect(jobs.map(job => job.query)).toEqual(["", "", "Current"]);
  const running = jobs.at(-1)!;
  view.rerender(field(true));
  await act(async () => { running.complete(["Obsolete"]); });
  expect(running.signal.aborted).toBe(true);
  expect(screen.queryByRole("option", {name: "Obsolete"})).toBeNull();
});

it("releases a cancelled debounce when a hidden autocomplete resumes", async () => {
  vi.useFakeTimers();
  const requests: { query: string; signal: AbortSignal; resolve: (items: string[]) => void }[] = [];
  const options = (query: string, {signal}: {signal: AbortSignal}) =>
    new Promise<string[]>(resolve => { requests.push({query, signal, resolve}); });
  const draw = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <AutoComplete editMode="direct" options={options} searchDelay={200} />
  </Activity>;
  const view = render(draw("visible"));
  const input = screen.getByRole("combobox");
  fireEvent.change(input, { target: { value: "port" } });
  expect(requests[0].signal.aborted).toBe(true);
  view.rerender(draw("hidden"));
  act(() => vi.advanceTimersByTime(300));
  expect(requests.map(item => item.query)).toEqual([""]);
  view.rerender(draw("visible"));
  expect(requests.map(item => item.query)).toEqual(["", "port"]);
  await act(async () => { requests[0].resolve(["Obsolete"]); requests[1].resolve(["Harbor"]); });
  fireEvent.focus(input);
  expect(screen.getByRole("option", { name: "Harbor" })).toBeTruthy();
  expect(screen.queryByRole("option", { name: "Obsolete" })).toBeNull();
  act(() => vi.advanceTimersByTime(300));
  expect(requests).toHaveLength(2);
});

it("refreshes the latest typed query during debounce and ignores superseded results", async () => {
  vi.useFakeTimers();
  const jobs:{query:string;signal:AbortSignal;finish(items:string[]):void}[] = [];
  const loader = (query:string,{signal}:{signal:AbortSignal}) =>
    new Promise<string[]>(finish => jobs.push({query,signal,finish}));
  const ref = createRef<AutoCompleteInstance>();
  render(<AutoComplete editMode="direct" ref={ref} options={loader} searchDelay={200}/>);
  const input = screen.getByRole("combobox");
  fireEvent.change(input,{target:{value:"station"}});
  expect(jobs[0].signal.aborted).toBe(true);
  let first!:Promise<void>;
  act(()=>{first=ref.current!.refresh();});
  expect(jobs.map(job=>job.query)).toEqual(["","station"]);
  fireEvent.change(input,{target:{value:"port"}});
  expect(jobs[1].signal.aborted).toBe(true);
  await act(async()=>{jobs[1].finish(["obsolete"]); await first;});
  let second!:Promise<void>;
  act(()=>{second=ref.current!.refresh();});
  await act(async()=>{jobs[2].finish(["Harbor"]); await second;});
  act(()=>vi.advanceTimersByTime(500));
  expect(jobs.map(job=>job.query)).toEqual(["","station","port"]);
  expect(screen.getByRole("option",{name:"Harbor"})).toBeTruthy();
  expect(screen.queryByText("obsolete")).toBeNull();
});

it.each(["direct", "popup"] as const)("refreshes the current query when called from onSearch in %s mode", async editMode => {
  vi.useFakeTimers();
  const ref = createRef<AutoCompleteInstance>();
  const load = vi.fn(async (query: string) => query === "port" ? ["Harbor"] : ["Initial"]);
  const onSearch = vi.fn(() => { void ref.current!.refresh(); });
  render(<AutoComplete ref={ref} editMode={editMode} defaultOpen options={load} searchDelay={100} onSearch={onSearch} />);
  await act(async () => {});
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "port" } });
  await act(async () => {});

  expect(onSearch).toHaveBeenCalledExactlyOnceWith("port", expect.any(Event));
  expect(load.mock.calls.map(([query]) => query)).toEqual(["", "port"]);
  expect(screen.getByRole("option", { name: "Harbor" })).toBeTruthy();
  await act(async () => vi.advanceTimersByTime(100));
  expect(load).toHaveBeenCalledTimes(2);
});

it("uses a queued query when a new remote loader replaces the old one", async () => {
  vi.useFakeTimers();
  const first=vi.fn(async()=>["old"]), second=vi.fn(async(_query:string)=>["new"]);
  const view=render(<AutoComplete editMode="direct" options={first}/>);
  const input=screen.getByRole("combobox");
  fireEvent.change(input,{target:{value:"last query"}});
  await act(async()=>view.rerender(<AutoComplete editMode="direct" options={second}/>));
  act(()=>vi.advanceTimersByTime(500));
  expect(second.mock.calls).toEqual([["last query",{signal:expect.anything()}]]);
  expect(screen.getByRole("option",{name:"new"})).toBeTruthy();
});

it("mounts the last virtual candidate on ArrowUp and commits it with Enter", async () => {
  const options = Array.from({length:250},(_,i)=>({value:i,label:"Stop "+i}));
  const selected = vi.fn();
  render(<AutoComplete editMode="direct" options={options} shouldOpen={()=>true} onSelect={selected}
    virtualListProps={{height:60,estimatedSize:20,buffer:1}}/>);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.focus(input);
  await screen.findByRole("option",{name:"Stop 0"});
  expect(screen.queryByRole("option",{name:"Stop 249"})).toBeNull();
  fireEvent.keyDown(input,{key:"Escape"});
  fireEvent.keyDown(input,{key:"ArrowUp"});
  const last = await screen.findByRole("option",{name:"Stop 249"});
  await waitFor(()=>expect(input.getAttribute("aria-activedescendant")).toBe(last.id));
  expect(screen.getAllByRole("option").length).toBeLessThan(10);
  fireEvent.keyDown(input,{key:"Enter"});
  expect(input.value).toBe("249");
  expect(selected.mock.calls[0][1].raw).toBe(options[249]);
});

it("preserves listbox ownership through loading and restores the active option when ready", async () => {
  const settings={options:["North","South"],shouldOpen:()=>true};
  const view=render(<AutoComplete editMode="direct" {...settings}/>);
  const input=screen.getByRole("combobox");
  fireEvent.focus(input);
  const first=await screen.findByRole("option",{name:"North"});
  expect(input.getAttribute("autocomplete")).toBe("off");
  expect(first.getAttribute("aria-selected")).toBe("true");
  view.rerender(<AutoComplete editMode="direct" {...settings} loading/>);
  expect(input.getAttribute("aria-busy")).toBe("true");
  expect(input.hasAttribute("aria-activedescendant")).toBe(false);
  expect(screen.getByRole("listbox").id).toBe(input.getAttribute("aria-controls"));
  view.rerender(<AutoComplete editMode="direct" {...settings}/>);
  await screen.findByRole("option",{name:"North"});
  fireEvent.keyDown(input,{key:"ArrowDown"});
  const second=screen.getByRole("option",{name:"South"});
  expect(input.getAttribute("aria-activedescendant")).toBe(second.id);
  expect(second.getAttribute("aria-selected")).toBe("true");
});

it("shows the custom empty state for a free-text draft inside the editor", () => {
  render(<AutoComplete editMode="popup" defaultOpen renderEmpty={()=> "No destinations"} options={["Port"]}/>);
  const input=screen.getByRole("combobox");
  fireEvent.change(input,{target:{value:"airport"}});
  expect(screen.getByText("No destinations")).toBeTruthy();
  expect(input.getAttribute("aria-expanded")).toBe("false");
});

it.each([false,true])("forwards original scroll and bottom events with virtualization %s", async (virtual) => {
  const scroll=vi.fn(), bottom=vi.fn();
  render(<AutoComplete editMode="direct" options={["North","South"]} shouldOpen={()=>true}
    virtualListProps={virtual ? {height:60} : undefined} onDropdownScroll={scroll} onDropdownReachBottom={bottom}/>);
  fireEvent.focus(screen.getByRole("combobox"));
  const list=await screen.findByRole("listbox");
  const viewport=virtual ? list.querySelector<HTMLElement>(".mp-virtual-list")! : list.parentElement!;
  Object.defineProperties(viewport,{scrollHeight:{value:200,configurable:true},clientHeight:{value:100,configurable:true},
    offsetHeight:{value:110,configurable:true}});
  viewport.scrollTop=90;
  const near=new Event("scroll");
  fireEvent(viewport,near);
  expect(scroll.mock.calls).toEqual([[near]]);
  expect(bottom).not.toHaveBeenCalled();
  viewport.scrollTop=100;
  const end=new Event("scroll");
  fireEvent(viewport,end);
  expect(scroll.mock.calls).toEqual([[near],[end]]);
  expect(bottom.mock.calls).toEqual([[end]]);
});

it("retries a closed editor's failed source with the same public refresh method", async () => {
  const ref=createRef<AutoCompleteInstance>();
  const options=vi.fn().mockRejectedValueOnce(new Error("Offline")).mockResolvedValue(["Port"]);
  const error=vi.fn();
  render(<AutoComplete editMode="popup" ref={ref} options={options} onLoadError={error}/>);
  await waitFor(()=>expect(error).toHaveBeenCalledTimes(1));
  const refresh=ref.current!.refresh;
  await act(async()=>refresh());
  expect(options).toHaveBeenCalledTimes(2);
  expect(ref.current!.refresh).toBe(refresh);
  expect(screen.queryByRole("dialog")).toBeNull();
});

it.each(["queued", "running"] as const)("resets a discarded %s search when reopening the editor", async state => {
  vi.useFakeTimers();
  const jobs: { query: string; signal: AbortSignal; complete(items: string[]): void }[] = [];
  const options = (query: string, {signal}: {signal: AbortSignal}) =>
    new Promise<string[]>(complete => { jobs.push({query, signal, complete}); });
  const selected = vi.fn(), changed = vi.fn();
  const field = (open: boolean) => <AutoComplete aria-label="Destination" editMode="popup"
    open={open} defaultValue="Depot" needConfirm options={options} searchDelay={100}
    onSelect={selected} onChange={changed} />;
  const view = render(field(true));
  const input = () => screen.getByRole<HTMLInputElement>("combobox", {name:"Destination"});
  await act(async () => { jobs[0].complete(["Initial depot"]); });
  expect(jobs.map(job => job.query)).toEqual([""]);
  fireEvent.change(input(), {target:{value:"abandoned"}});
  if (state === "running") act(() => vi.advanceTimersByTime(100));
  const discarded = jobs.find(job => job.query === "abandoned");

  view.rerender(field(false));
  view.rerender(field(true));
  expect(input().value).toBe("Depot");
  expect(discarded?.signal.aborted ?? true).toBe(true);
  expect(jobs.map(job => job.query)).toEqual(state === "running" ? ["", "abandoned", ""] : ["", ""]);
  await act(async () => {
    discarded?.complete(["Abandoned stop"]);
    jobs.at(-1)!.complete(["Current depot"]);
    vi.advanceTimersByTime(250);
  });
  expect(jobs.map(job => job.query)).toEqual(state === "running" ? ["", "abandoned", ""] : ["", ""]);
  expect(screen.queryByRole("option", {name:"Abandoned stop"})).toBeNull();
  fireEvent.keyDown(input(), {key:"End"});
  fireEvent.keyDown(input(), {key:"Enter"});
  expect(selected.mock.calls[0]?.[0]).toBe("Current depot");
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name:/确认|确定|confirm/i}));
  expect(changed.mock.calls.map(([v]) => v)).toEqual(["Current depot"]);
});
