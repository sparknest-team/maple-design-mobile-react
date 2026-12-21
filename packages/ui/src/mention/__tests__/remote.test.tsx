import { act, cleanup, fireEvent, render, renderHook, screen, waitFor, within } from "@testing-library/react";
import { createRef, useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import Mention, { type MentionInstance } from "..";
import { MentionControl } from "../MentionControl";
import { useMentionSource } from "../useMentionSource";
import type { SelectOption } from "../../select/options";

afterEach(()=>{cleanup();vi.useRealTimers();});
function pending() {
  const jobs:{query:string;signal:AbortSignal;finish:(options:SelectOption[])=>void}[]=[];
  const loader=(query:string,{signal}:{signal:AbortSignal})=>new Promise<SelectOption[]>(finish=>jobs.push({query,signal,finish}));
  return {jobs,loader};
}

it("aborts an active direct mention request when its native fieldset is disabled", async () => {
  const {jobs, loader} = pending();
  const selected = vi.fn();
  const view = render(<fieldset>
    <Mention editMode="direct" options={loader} minSearchLength={2} autoCommitSingle onSelect={selected}/>
  </fieldset>);
  const fieldset = view.container.querySelector("fieldset")!;
  const input = screen.getByRole<HTMLInputElement>("combobox");
  act(() => input.focus());
  fireEvent.change(input, {target:{value:"@al"}});
  expect(jobs.map(({query})=>query)).toEqual(["al"]);

  await act(async () => { fieldset.disabled = true; });
  expect(jobs[0].signal.aborted).toBe(true);
  await act(async () => jobs[0].finish(["alice"]));
  expect(selected).not.toHaveBeenCalled();
  expect(input.value).toBe("@al");
  expect(view.queryByRole("listbox")).toBeNull();

  await act(async () => { fieldset.disabled = false; });
  expect(jobs.map(({query})=>query)).toEqual(["al"]);
  expect(view.queryByRole("listbox")).toBeNull();
});

it("skips initial requests in a disabled fieldset except within its first legend", async () => {
  const loadField = vi.fn(async () => ["alice"]);
  const loadLegend = vi.fn(async () => ["bob"]);
  await act(async () => {
    render(<fieldset disabled>
      <legend><Mention editMode="direct" aria-label="Legend" options={loadLegend}/></legend>
      <Mention editMode="direct" aria-label="Member" options={loadField}/>
    </fieldset>);
  });
  expect(loadField).not.toHaveBeenCalled();
  expect(loadLegend).toHaveBeenCalledOnce();
  expect(screen.getByRole("combobox", {name:"Legend"}).matches(":disabled")).toBe(false);
});

it("keeps the newest refresh when an abort listener synchronously refreshes again", async () => {
  const {jobs, loader} = pending();
  let refresh!: () => Promise<void>;
  const source = (query: string, context: {signal: AbortSignal}) => {
    if (!jobs.length) context.signal.addEventListener("abort", () => { void refresh(); }, {once: true});
    return loader(query, context);
  };
  const {result} = renderHook(() => useMentionSource(source, "al", 0, 1, false));
  refresh = result.current.refresh;
  let earlier!: Promise<void>;
  await act(async () => { earlier = refresh(); });
  expect(jobs).toHaveLength(2);
  expect(jobs[0].signal.aborted).toBe(true);
  await act(async () => {
    jobs[1].finish(["Alice"]);
    jobs[0].finish(["Obsolete"]);
    await earlier;
  });
  expect(result.current.items).toEqual(["Alice"]);
  expect(result.current.loading).toBe(false);
});

it("cancels superseded requests and prevents a late response after the query falls below threshold",async()=>{
  const {jobs,loader}=pending();
  function Example() {
    const [value,setValue]=useState<string|null>("");
    return <MentionControl value={value} options={loader} minSearchLength={2} onChange={setValue}/>;
  }
  render(<Example/>);
  const field=screen.getByRole("combobox");
  field.focus();
  fireEvent.change(field,{target:{value:"@a"}});
  expect(jobs).toHaveLength(0);
  fireEvent.change(field,{target:{value:"@ab"}});
  fireEvent.change(field,{target:{value:"@abc"}});
  expect(jobs.map(job=>job.query)).toEqual(["ab","abc"]);
  expect(jobs[0].signal.aborted).toBe(true);
  fireEvent.change(field,{target:{value:"@a"}});
  expect(jobs[1].signal.aborted).toBe(true);
  await act(async()=>jobs.forEach(job=>job.finish(["obsolete"])));
  expect(field.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("option")).toBeNull();
});
it.each(["accept","escape","move","blur","raise threshold","multiple"] as const)("handles a sole remote match after %s",async action=>{
  const {jobs,loader}=pending(),select=vi.fn();
  function Example({min}:{min:number}) {
    const [value,setValue]=useState<string|null>("");
    return <MentionControl value={value} options={loader} minSearchLength={min} autoCommitSingle onChange={setValue} onSelect={select}/>;
  }
  const view=render(<Example min={2}/>);
  const field=screen.getByRole("combobox") as HTMLInputElement;
  field.focus();
  fireEvent.change(field,{target:{value:"@al"}});
  if(action==="escape") fireEvent.keyDown(field,{key:"Escape"});
  if(action==="move") field.setSelectionRange(0,0);
  if(action==="blur") fireEvent.blur(field);
  if(action==="raise threshold") view.rerender(<Example min={3}/>);
  await act(async()=>jobs[0].finish(action==="multiple" ? ["Alice","Alan"] : [{value:"id",label:"Unrelated synonym"},{value:"skip",disabled:true}]));
  const expected=action==="accept" ? "@id " : "@al";
  await waitFor(()=>expect(field.value).toBe(expected));
  expect(select.mock.calls).toEqual(action==="accept" ? [["id"]] : []);
});
it("debounces typed queries and reports an active loader failure",async()=>{
  vi.useFakeTimers();
  const error=vi.fn(),failure=new Error("offline"),loader=vi.fn(async(_q:string)=>{throw failure;});
  function Example() {
    const [value,setValue]=useState<string|null>("");
    return <MentionControl value={value} options={loader} minSearchLength={1} searchDelay={100}
      onChange={setValue} onLoadError={error}/>;
  }
  render(<Example/>);
  const field=screen.getByRole("combobox");
  fireEvent.change(field,{target:{value:"@a"}});
  act(()=>vi.advanceTimersByTime(75));
  fireEvent.change(field,{target:{value:"@alice"}});
  act(()=>vi.advanceTimersByTime(99));
  expect(loader).not.toHaveBeenCalled();
  await act(async()=>vi.advanceTimersByTime(1));
  expect(loader.mock.calls.map(([q])=>q)).toEqual(["alice"]);
  expect(error.mock.calls).toEqual([[failure]]);
});

it.each(["throw", "reject"] as const)("reports a load-error callback %s and keeps refresh usable", async failure => {
  vi.useFakeTimers();
  const unavailable = new Error("Mention directory is offline");
  const observerError = new Error("Load-error callback failed");
  const reportError = vi.fn();
  vi.stubGlobal("reportError", reportError);
  try {
    const ref = createRef<MentionInstance>();
    const options = vi.fn().mockRejectedValueOnce(unavailable).mockResolvedValue(["Alice"]);
    const onLoadError = vi.fn(() => {
      if (failure === "throw") throw observerError;
      return Promise.reject(observerError);
    });
    render(<Mention ref={ref} editMode="direct" options={options} minSearchLength={1}
      searchDelay={100} onLoadError={onLoadError} />);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "@al" } });

    await act(async () => { await expect(ref.current!.refresh()).resolves.toBeUndefined(); });
    expect(onLoadError).toHaveBeenCalledExactlyOnceWith(unavailable);
    expect(reportError).toHaveBeenCalledExactlyOnceWith(observerError);

    await act(async () => { await ref.current!.refresh(); });
    expect(options.mock.calls.map(([query]) => query)).toEqual(["al", "al"]);
    expect(screen.getByRole("option", { name: "Alice" })).toBeTruthy();
  } finally {
    vi.unstubAllGlobals();
  }
});

it("aborts the active public request when made read-only and ignores its late match", async () => {
  const {jobs,loader} = pending();
  const ref = createRef<MentionInstance>();
  const select = vi.fn();
  const draw = (readOnly: boolean) => <Mention ref={ref} readOnly={readOnly} minSearchLength={1}
    autoCommitSingle options={loader} onSelect={select}/>;
  const view = render(draw(false));
  const field = screen.getByRole("combobox") as HTMLInputElement;
  field.focus();
  fireEvent.change(field,{target:{value:"@al"}});
  expect(jobs.map(job=>job.query)).toEqual(["al"]);
  view.rerender(draw(true));
  expect(jobs[0].signal.aborted).toBe(true);
  await act(async () => {
    jobs[0].finish(["Obsolete"]);
    await ref.current?.refresh();
  });
  expect(jobs.map(job=>job.query)).toEqual(["al"]);
  expect(select).not.toHaveBeenCalled();
  expect(field.value).toBe("@al");
  expect(screen.queryByRole("option")).toBeNull();
  view.rerender(draw(false));
  expect(jobs.map(job=>job.query)).toEqual(["al","al"]);
  await act(async () => jobs[1].finish(["Alice"]));
  expect(select.mock.calls).toEqual([["Alice"]]);
  expect(field.value).toBe("@Alice ");
});


it.each(["direct", "popup"] as const)("refreshes the last typed query after closing a %s field", async editMode => {
  const {jobs,loader} = pending();
  const ref = createRef<MentionInstance>();
  const options = (query: string, context: {signal: AbortSignal}) => query ? loader(query, context) : [];
  const select = vi.fn();
  render(<Mention ref={ref} editMode={editMode} aria-label="Reviewer" options={options}
    autoCommitSingle onSelect={select}/>);
  if (editMode === "popup") fireEvent.click(screen.getByRole("button", {name:"Reviewer"}));
  const field = await screen.findByRole("combobox");
  act(() => field.focus());
  fireEvent.change(field, {target:{value:"@al"}});
  expect(jobs.map(job=>job.query)).toEqual(["al"]);
  if (editMode === "popup") {
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", {name:/^(关闭|close)$/i}));
  } else {
    act(() => ref.current!.blur());
  }
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(jobs[0].signal.aborted).toBe(true);

  let refreshed: Promise<void> | undefined;
  act(() => {refreshed = ref.current!.refresh();});
  expect(jobs.map(job=>job.query)).toEqual(["al","al"]);
  await act(async () => {
    jobs[0].finish(["Obsolete"]);
    jobs[1].finish(["Alice"]);
    await refreshed;
  });
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(select).not.toHaveBeenCalled();
});


it.each(["direct", "popup"] as const)("blocks a retained %s refresh as soon as its native fieldset is disabled", async editMode => {
  vi.useFakeTimers();
  const options = vi.fn(async (_query:string) => ["Alice"]);
  const ref = createRef<MentionInstance>();
  const view = render(<fieldset><Mention ref={ref} editMode={editMode} open={editMode === "direct" ? undefined : true}
    options={options} minSearchLength={2} searchDelay={50} /></fieldset>);
  const owner = view.container.querySelector("fieldset")!;
  const refresh = ref.current!.refresh;
  const input = screen.getByRole("combobox");
  fireEvent.change(input, {target:{value:"@al"}});
  await act(async () => {
    owner.disabled = true;
    await refresh();
    await vi.advanceTimersByTimeAsync(100);
  });
  expect(options).not.toHaveBeenCalled();
  await act(async () => { await refresh(); });
  expect(options).not.toHaveBeenCalled();

  await act(async () => { owner.disabled = false; });
  fireEvent.change(screen.getByRole("combobox"), {target:{value:"@bo"}});
  await act(async () => { await refresh(); });
  expect(options.mock.calls.map(([query]) => query)).toEqual(["bo"]);
});

it("waits for an enabled deferred field and aborts its request when it becomes disabled", async () => {
  const {jobs, loader} = pending();
  const ref = createRef<MentionInstance>();
  const selected = vi.fn();
  const view = render(<fieldset disabled>
    <Mention ref={ref} editMode="popup" open options={loader} onSelect={selected} />
  </fieldset>);
  const owner = view.container.querySelector("fieldset")!;
  expect(jobs).toHaveLength(0);

  await act(async () => { owner.disabled = false; });
  fireEvent.change(screen.getByRole("combobox"), {target:{value:"@al"}});
  const search = jobs.find(job => job.query === "al");
  expect(search).toBeDefined();
  await act(async () => { owner.disabled = true; });
  expect(search?.signal.aborted).toBe(true);
  await act(async () => search?.finish(["Obsolete"]));
  expect(screen.queryByRole("option", {name:"Obsolete"})).toBeNull();
  expect(selected).not.toHaveBeenCalled();
});
