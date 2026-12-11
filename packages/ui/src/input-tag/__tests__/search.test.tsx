import { Activity, useState } from "react";
import { flushSync } from "react-dom";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { InputTag } from "..";
import { TagField } from "../TagField";
import type { InputTagOption } from "../SelectedTags";

afterEach(() => {cleanup();vi.useRealTimers();});
it("retains a resolved remote label without selecting its candidate", async () => {
  const loader = vi.fn(async (query:string):Promise<InputTagOption[]> => query === "Alice"
    ? [{isGroup:true,label:"Team",options:[{code:0,name:"Alice",team:"Design"}]}]
    : [{code:1,name:"Bob",team:"Engineering"}]);
  const change = vi.fn(), select = vi.fn();
  const field = (readPretty:boolean) => <InputTag editMode="direct" aria-label="Members" readPretty={readPretty}
    value={[0]} options={loader} searchDelay={0} onValueChange={change} onSelect={select}
    fieldNames={{value:"code",label:"name"}} formatLabel={item => item.team ? item.name + " (" + item.team + ")" : String(item.label)}/>;
  const view = render(field(false));
  expect(screen.getByText("0")).toBeTruthy();
  const input = screen.getByRole("combobox",{name:"Members"});
  fireEvent.focus(input);
  fireEvent.change(input,{target:{value:"Alice"}});
  expect(await screen.findByText("Alice (Design)")).toBeTruthy();
  fireEvent.change(input,{target:{value:"Bob"}});
  expect(screen.getByText("Alice (Design)")).toBeTruthy();
  expect(await screen.findByRole("option",{name:"Bob"})).toBeTruthy();
  expect(screen.getByText("Alice (Design)")).toBeTruthy();
  view.rerender(field(true));
  expect(screen.getByText("Alice (Design)")).toBeTruthy();
  expect(screen.queryByRole("combobox")).toBeNull();
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
});

it("moves keyboard focus among enabled candidates and preserves the selected name", () => {
  const selected = vi.fn();
  const v = render(<TagField options={[{value:"a",label:"Alpha"},{value:"x",label:"Delta",disabled:true},{value:"b",label:"Beta"}]} onSelect={selected}/>);
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.change(input,{target:{value:"a"}});
  expect(screen.getAllByRole("option")).toHaveLength(3);
  fireEvent.keyDown(input,{key:"ArrowDown"});
  expect(document.getElementById(input.getAttribute("aria-activedescendant")!)?.textContent).toBe("Beta");
  fireEvent.keyDown(input,{key:"Enter"});
  expect(selected.mock.calls[0]?.[0]).toBe("b");
  v.rerender(<TagField options={[]}/>);
  expect(screen.getByText("Beta")).toBeDefined();
  expect(input.getAttribute("aria-expanded")).toBe("false");
});

it("keeps the highlighted candidate by value when the visible options reorder", () => {
  const change = vi.fn();
  const atlas = {value: "a", label: "Atlas"};
  const baltic = {value: "b", label: "Baltic"};
  const canal = {value: "c", label: "Canal"};
  const field = (options: InputTagOption[]) => <TagField options={options} onChange={change}/>;
  const view = render(field([atlas, baltic, canal]));
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.change(input, {target: {value: "a"}});
  fireEvent.keyDown(input, {key: "ArrowDown"});
  view.rerender(field([canal, atlas, baltic]));
  expect(document.getElementById(input.getAttribute("aria-activedescendant")!)?.textContent).toBe("Baltic");
  fireEvent.keyDown(input, {key: "Enter"});
  expect(change.mock.calls.map(([model]) => model)).toEqual([["b"]]);
});

it.each([false, true])("honors preventDefault from onPressEnter (candidate: %s)", withCandidate => {
  const change = vi.fn(), select = vi.fn();
  const onPressEnter = vi.fn((_value: string, event: KeyboardEvent) => event.preventDefault());
  render(<TagField options={withCandidate ? ["Atlas"] : []}
    onChange={change} onSelect={select} onPressEnter={onPressEnter}/>);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.focus(input);
  fireEvent.change(input, {target: {value: "At"}});
  fireEvent.keyDown(input, {key: "Enter"});
  expect(onPressEnter).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
  expect(input.value).toBe("At");
});
it("aborts obsolete requests and automatically commits only a live enabled candidate", async () => {
  const requests: {signal:AbortSignal;resolve:(opts:InputTagOption[])=>void}[] = [];
  const loader = vi.fn((_query:string,{signal}:{signal:AbortSignal}) => new Promise<InputTagOption[]>(resolve=>requests.push({signal,resolve})));
  const change = vi.fn();
  render(<TagField options={loader} searchDelay={0} minSearchLength={2} autoCommitSingle onChange={change}/>);
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.change(input,{target:{value:"a"}});
  expect(loader).not.toHaveBeenCalled();
  fireEvent.change(input,{target:{value:"ab"}});
  fireEvent.change(input,{target:{value:"abc"}});
  expect(requests[0]!.signal.aborted).toBe(true);
  await act(async()=>requests[0]!.resolve(["stale"]));
  expect(change).not.toHaveBeenCalled();
  await act(async()=>requests[1]!.resolve([{value:0,label:"Current"},{value:"x",disabled:true}]));
  expect(change.mock.calls.map(c=>c[0])).toEqual([[0]]);
  expect(screen.getByText("Current")).toBeTruthy();
});
it.each(["throw", "reject"] as const)("reports an onLoadError %s and accepts a new query", async failure => {
  const unavailable = new Error("Candidate source unavailable");
  const observerError = new Error("Load-error callback failed");
  const reportError = vi.fn();
  const load = vi.fn().mockRejectedValueOnce(unavailable).mockResolvedValue(["Recovered"]);
  const onLoadError = vi.fn(() => {
    if (failure === "throw") throw observerError;
    return Promise.reject(observerError);
  });
  const onValueChange = vi.fn();
  vi.stubGlobal("reportError", reportError);
  try {
    render(<InputTag options={load} editMode="direct" searchDelay={0}
      onLoadError={onLoadError} onValueChange={onValueChange}/>);
    const input = screen.getByRole("combobox");
    fireEvent.focus(input);
    fireEvent.change(input,{target:{value:"first"}});
    await waitFor(()=>expect(reportError).toHaveBeenCalledExactlyOnceWith(observerError));
    expect(onLoadError).toHaveBeenCalledExactlyOnceWith(unavailable);
    expect(input.getAttribute("aria-busy")).toBeNull();
    fireEvent.change(input,{target:{value:"second"}});
    await screen.findByRole("option",{name:"Recovered"});
    fireEvent.keyDown(input,{key:"Enter"});
    expect(onValueChange.mock.calls).toEqual([[["Recovered"]]]);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("keeps failed queries editable and permits free text after a successful empty search", async () => {
  const fail = vi.fn(), change = vi.fn();
  const loader = vi.fn(async(q:string)=>{if (q==="fail") throw new Error(q); return [];});
  render(<TagField options={loader} searchDelay={0} onLoadError={fail} onChange={change}/>);
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.change(input,{target:{value:"fail"}});
  await waitFor(()=>expect(fail).toHaveBeenCalledTimes(1));
  fireEvent.keyDown(input,{key:"Enter"});
  expect(change).not.toHaveBeenCalled();
  fireEvent.change(input,{target:{value:"new"}});
  await waitFor(()=>expect(input.getAttribute("aria-busy")).toBeNull());
  fireEvent.keyDown(input,{key:"Enter"});
  expect(change.mock.calls[0]?.[0]).toEqual(["new"]);
});
it("debounces composition input and cancels on blur and unmount", async () => {
  vi.useFakeTimers();
  const signals:AbortSignal[] = [];
  const loader = vi.fn((_q:string,ctx:{signal:AbortSignal})=>{ signals.push(ctx.signal); return new Promise<InputTagOption[]>(()=>{}); });
  const v = render(<TagField options={loader} searchDelay={50} retainInputValue/>);
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.compositionStart(input);
  fireEvent.change(input,{target:{value:"姓名"}});
  act(()=>vi.advanceTimersByTime(60));
  expect(loader).not.toHaveBeenCalled();
  fireEvent.compositionEnd(input);
  act(()=>vi.advanceTimersByTime(49));
  expect(loader).not.toHaveBeenCalled();
  act(()=>vi.advanceTimersByTime(1));
  fireEvent.blur(input);
  expect(signals[0]?.aborted).toBe(true);
  fireEvent.focus(input);
  act(()=>vi.advanceTimersByTime(50));
  v.unmount();
  expect(signals[1]?.aborted).toBe(true);
});

it("refreshes the focused remote search when its minimum length changes", async () => {
  const requests: {query:string;signal:AbortSignal;resolve:(options:InputTagOption[])=>void}[] = [];
  const options = (query:string,{signal}:{signal:AbortSignal}) =>
    new Promise<InputTagOption[]>(resolve => requests.push({query,signal,resolve}));
  const onSearch = vi.fn();
  const draw = (minSearchLength:number) => <InputTag editMode="direct" aria-label="Members"
    minSearchLength={minSearchLength} searchDelay={0} options={options} onSearch={onSearch}/>;
  const view = render(draw(4));
  const input = screen.getByRole("combobox",{name:"Members"});
  fireEvent.focus(input);
  fireEvent.change(input,{target:{value:"Ada"}});
  expect(requests).toHaveLength(0);
  expect(onSearch).not.toHaveBeenCalled();

  view.rerender(draw(2));
  expect(requests.map(request=>request.query)).toEqual(["Ada"]);
  expect(onSearch).not.toHaveBeenCalled();
  view.rerender(draw(3));
  expect(requests[0].signal.aborted).toBe(true);
  expect(requests.map(request=>request.query)).toEqual(["Ada","Ada"]);
  view.rerender(draw(4));
  expect(requests[1].signal.aborted).toBe(true);
  expect(input.getAttribute("aria-expanded")).toBe("false");
  await act(async()=>{
    requests[0].resolve(["Obsolete first result"]);
    requests[1].resolve(["Obsolete second result"]);
  });
  expect(screen.queryByRole("option")).toBeNull();

  fireEvent.change(input,{target:{value:"Adam"}});
  expect(onSearch).toHaveBeenCalledExactlyOnceWith("Adam");
  view.rerender(draw(0));
  expect(requests[2].signal.aborted).toBe(true);
  view.rerender(draw(1));
  expect(requests.map(request=>request.query)).toEqual(["Ada","Ada","Adam","Adam"]);
  await act(async()=>requests[3].resolve(["Current result"]));
  expect(await screen.findByRole("option",{name:"Current result"})).toBeTruthy();
  expect(onSearch).toHaveBeenCalledExactlyOnceWith("Adam");
});

it("uses a changed search delay for the next query and keeps the current request alive", async () => {
  vi.useFakeTimers();
  const loader = vi.fn((_query: string, _context: { signal: AbortSignal }) => ["Result"]);
  const view = render(<TagField options={loader} searchDelay={40}/>);
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.change(input, { target: { value: "first" } });
  view.rerender(<TagField options={loader} searchDelay={100}/>);
  await act(async () => { vi.advanceTimersByTime(40); });
  expect(loader.mock.calls.map(([query]) => query)).toEqual(["first"]);
  const signal = loader.mock.calls[0]![1].signal;
  view.rerender(<TagField options={loader} searchDelay={70}/>);
  expect(signal.aborted).toBe(false);
  fireEvent.change(input, { target: { value: "second" } });
  await act(async () => { vi.advanceTimersByTime(69); });
  expect(loader).toHaveBeenCalledTimes(1);
  await act(async () => { vi.advanceTimersByTime(1); });
  expect(loader.mock.calls.map(([query]) => query)).toEqual(["first", "second"]);
});

it("keeps matching nested groups and filters by label without matching unrelated identifiers", () => {
  const selected = vi.fn();
  render(<TagField onSelect={selected} options={[
    {isGroup:true,label:"Europe",options:[{isGroup:true,label:"Cities",options:[{value:"fr",label:"Paris"}]}]},
    {isGroup:true,label:"Asia",options:[{value:"par",label:"Tokyo"}]},
  ]}/>);
  const field = screen.getByRole("combobox");
  fireEvent.focus(field);
  fireEvent.change(field,{target:{value:"PAR"}});
  const outer = screen.getByRole("group",{name:"Europe"});
  const inner = screen.getByRole("group",{name:"Cities"});
  expect(outer.contains(inner)).toBe(true);
  expect(inner.contains(screen.getByRole("option",{name:"Paris"}))).toBe(true);
  expect(screen.queryByRole("group",{name:"Asia"})).toBeNull();
  expect(document.getElementById(field.getAttribute("aria-activedescendant")!)).toBe(screen.getByText("Paris").closest('[role="option"]'));
  fireEvent.click(screen.getByText("Paris"));
  expect(selected.mock.calls[0]?.[0]).toBe("fr");
});
it("shows loading and empty feedback without pointing to a hidden option", () => {
  const opts = ["Paris"];
  const view = render(<TagField options={opts}/>);
  const field = screen.getByRole("combobox");
  fireEvent.focus(field);
  fireEvent.change(field,{target:{value:"Pa"}});
  expect(screen.getByRole("option")).toBeTruthy();
  view.rerender(<TagField options={opts} loading/>);
  expect(screen.getByRole("status")).toBeTruthy();
  expect(screen.queryByRole("option")).toBeNull();
  expect(field.getAttribute("aria-activedescendant")).toBeNull();
  expect(document.getElementById(field.getAttribute("aria-controls")!)).toBeTruthy();
  view.rerender(<TagField options={[]}/>);
  expect(screen.queryByRole("status")).toBeNull();
  expect(document.querySelector(".mp-select-dropdown-empty .mp-empty")).toBeTruthy();
  expect(field.getAttribute("aria-activedescendant")).toBeNull();
});

it("can navigate to the second candidate with the same value", () => {
  const select = vi.fn();
  render(<TagField options={[{value:"city",label:"Paris A"},{value:"city",label:"Paris B"}]} onSelect={select}/>);
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.change(input,{target:{value:"Paris"}});
  fireEvent.keyDown(input,{key:"ArrowDown"});
  expect(document.getElementById(input.getAttribute("aria-activedescendant")!)).toBe(screen.getByRole("option",{name:"Paris B"}));
  fireEvent.keyDown(input,{key:"Enter"});
  expect(select.mock.calls[0]?.[1].label).toBe("Paris B");
});

it("reveals the keyboard candidate inside the scaled menu without scrolling on hover", () => {
  const choose = vi.fn();
  render(<TagField options={[{isGroup:true, label:"Cities", options:["Paris", "Parma", "Paros"]}]} onSelect={choose} />);
  const input = screen.getByRole("combobox");
  act(() => input.focus());
  fireEvent.change(input, {target: {value:"Par"}});
  const viewport = screen.getByRole("listbox").parentElement!;
  const rows = screen.getAllByRole("option");
  Object.defineProperties(viewport, {
    clientHeight: {value: 50}, offsetHeight: {value: 54}, clientTop: {value: 2},
    scrollTo: {value: vi.fn()}, scrollLeft: {value: 7},
  });
  vi.spyOn(viewport, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 20, 100, 108));
  vi.spyOn(rows[1], "getBoundingClientRect").mockReturnValue(new DOMRect(0, 130, 100, 34));
  fireEvent.keyDown(input, {key:"ArrowDown"});
  expect(viewport.scrollTo).toHaveBeenCalledExactlyOnceWith(7, 20);
  fireEvent.mouseEnter(rows[2]);
  expect(viewport.scrollTo).toHaveBeenCalledTimes(1);
  expect(document.activeElement).toBe(input);
  expect(input.getAttribute("aria-activedescendant")).toBe(rows[2].id);
  fireEvent.keyDown(input, {key:"Enter"});
  expect(choose.mock.calls[0][0]).toBe("Paros");
});

it("keeps a dismissed controlled query closed until its accepted value changes", async () => {
  const update = vi.fn(), change = vi.fn();
  const loader = vi.fn(async (query: string) => [query + " result"]);
  const draw = (query: string) => <TagField inputValue={query} onInputValueChange={update}
    options={loader} searchDelay={0} onChange={change}/>;
  const view = render(draw("old"));
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  expect(await screen.findByRole("option",{name:"old result"})).toBeTruthy();
  fireEvent.keyDown(input,{key:"Escape"});
  expect(input.getAttribute("aria-expanded")).toBe("false");
  fireEvent.change(input,{target:{value:"rejected"}});
  expect(update.mock.calls[0]?.[0]).toBe("rejected");
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(loader.mock.calls.map(([query]) => query)).toEqual(["old"]);
  view.rerender(draw("new"));
  expect(screen.queryByRole("option",{name:"old result"})).toBeNull();
  expect(await screen.findByRole("option",{name:"new result"})).toBeTruthy();
  fireEvent.keyDown(input,{key:"Enter"});
  expect(change.mock.calls[0]?.[0]).toEqual(["new result"]);
});

it("moves the open candidate list when the field's scroll container moves", () => {
  render(<div data-testid="scroll" style={{overflow:"auto"}}>
    <TagField options={["Paris","Perth"]} defaultInputValue="Pa"/>
  </div>);
  const scroll = screen.getByTestId("scroll");
  const input = screen.getByRole("combobox");
  const anchor = input.closest("[data-form-editor-id]")!;
  let top = 160;
  const measure = vi.spyOn(anchor,"getBoundingClientRect").mockImplementation(() => new DOMRect(30,top,180,28));
  fireEvent.focus(input);
  const list = screen.getByRole("listbox");
  const popup = list.closest<HTMLElement>("[data-placement]")!;
  const initial = parseFloat(popup.style.top);
  top -= 30;
  scroll.scrollTop = 30;
  fireEvent.scroll(scroll);
  expect(parseFloat(popup.style.top)).toBeCloseTo(initial - 30);
  expect(screen.getByRole("option",{name:"Paris"})).toBeTruthy();
  fireEvent.keyDown(input,{key:"Escape"});
  measure.mockClear();
  fireEvent.scroll(scroll);
  expect(measure).not.toHaveBeenCalled();
});


it("aborts a hidden field's pending search and waits for renewed focus", async () => {
  const requests: {query:string;signal:AbortSignal;resolve:(items:InputTagOption[])=>void}[] = [];
  const options = (query: string, {signal}: {signal:AbortSignal}) =>
    new Promise<InputTagOption[]>(resolve => requests.push({query,signal,resolve}));
  const change = vi.fn();
  const draw = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <InputTag editMode="direct" options={options} searchDelay={0} autoCommitSingle retainInputValue onValueChange={change} />
  </Activity>;
  const view = render(draw("visible"));
  const field = screen.getByRole("combobox");
  fireEvent.focus(field);
  fireEvent.change(field, {target:{value:"new"}});
  expect(requests.map(request => request.query)).toEqual(["new"]);
  view.rerender(draw("hidden"));
  expect(requests[0].signal.aborted).toBe(true);
  await act(async () => requests[0].resolve(["Obsolete"]));
  view.rerender(draw("visible"));
  expect(field.getAttribute("aria-expanded")).toBe("false");
  expect(requests).toHaveLength(1);
  expect(change).not.toHaveBeenCalled();

  fireEvent.focus(field);
  expect(requests.map(request => request.query)).toEqual(["new","new"]);
  await act(async () => requests[1].resolve([{value:0,label:"Current"}]));
  expect(change.mock.calls.map(([value]) => value)).toEqual([[0]]);
  expect(requests[1].signal.aborted).toBe(false);
});

it("uses the latest navigation step and ignores candidates dismissed in the same batch", () => {
  const selected = vi.fn();
  render(<InputTag editMode="direct" options={["Alpha", {value:"closed", label:"Delta", disabled:true}, "Beta", "Gamma"]} onSelect={selected}/>);
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.change(input, {target:{value:"a"}});
  const alpha = screen.getByRole("option", {name:"Alpha"});
  act(() => {
    fireEvent.keyDown(input, {key:"Escape"});
    fireEvent.keyDown(input, {key:"Enter"});
    fireEvent.click(alpha);
  });
  expect(selected).not.toHaveBeenCalled();
  expect(input.getAttribute("aria-expanded")).toBe("false");

  fireEvent.change(input, {target:{value:"A"}});
  act(() => {
    fireEvent.keyDown(input, {key:"ArrowDown"});
    fireEvent.keyDown(input, {key:"ArrowDown"});
    fireEvent.keyDown(input, {key:"Enter"});
  });
  expect(selected.mock.calls.map(([value]) => value)).toEqual(["Gamma"]);
});

it.each([
  ["onKeyDown", "replace"], ["onKeyDown", "remove"],
  ["onPressEnter", "replace"], ["onPressEnter", "remove"],
] as const)("uses current InputTag candidates after %s requests %s", (callback, mode) => {
  const selected = vi.fn(), changed = vi.fn();
  const initial = { value: "harbor", label: "Harbor", revision: 1 };
  const updated = { value: "harbor", label: "Harbor Terminal", revision: 2 };
  const backup = { value: "harbor-east", label: "Harbor East", revision: 1 };
  function Owner() {
    const [revised, setRevised] = useState(false);
    const options = revised && mode === "remove" ? [backup] : [revised ? updated : initial, backup];
    const revise = () => {
      if (!revised) flushSync(() => setRevised(true));
    };
    return <InputTag editMode="direct" multiple={false} options={options} onSelect={selected} onValueChange={changed}
      onKeyDown={event => { if (callback === "onKeyDown" && event.key === "Enter") revise(); }}
      onPressEnter={() => { if (callback === "onPressEnter") revise(); }} />;
  }

  render(<Owner />);
  const field = screen.getByRole("combobox");
  act(() => field.focus());
  fireEvent.change(field, { target: { value: "Har" } });
  expect(document.getElementById(field.getAttribute("aria-activedescendant") ?? "")?.textContent).toBe("Harbor");
  fireEvent.keyDown(field, { key: "Enter" });
  expect(selected.mock.calls.map(([, candidate]) => candidate.raw)).toEqual(mode === "replace" ? [updated] : []);
  expect(changed.mock.calls).toEqual(mode === "replace" ? [["harbor"]] : []);
  if (mode === "remove") fireEvent.keyDown(field, { key: "Enter" });
  expect(selected.mock.calls.map(([, candidate]) => candidate.raw)).toEqual([mode === "replace" ? updated : backup]);
  expect(changed).toHaveBeenCalledExactlyOnceWith(mode === "replace" ? "harbor" : "harbor-east");
});


it.each(["direct", "popup"] as const)("cancels %s InputTag searches when the native fieldset is disabled", async editMode => {
  vi.useFakeTimers();
  const requests: {query:string; signal:AbortSignal; complete: (items:InputTagOption[]) => void}[] = [];
  const options = (query:string, {signal}:{signal:AbortSignal}) =>
    new Promise<InputTagOption[]>(complete => requests.push({query, signal, complete}));
  const selected = vi.fn();
  const view = render(<fieldset><InputTag editMode={editMode} open={editMode === "direct" ? undefined : true}
    options={options} searchDelay={40} aria-label="Tags" onSelect={selected} /></fieldset>);
  const owner = view.container.querySelector("fieldset")!;
  function search(query:string, focus = true) {
    const input = screen.getByRole("combobox");
    if (focus) fireEvent.focus(input);
    fireEvent.change(input, {target:{value:query}});
  }

  search("Abandoned");
  await act(async () => {
    owner.disabled = true;
    await vi.advanceTimersByTimeAsync(100);
  });
  expect(requests).toHaveLength(0);

  await act(async () => { owner.disabled = false; });
  search("Current", editMode !== "direct");
  await act(async () => { await vi.advanceTimersByTimeAsync(100); });
  expect(requests.map(job => job.query)).toEqual(["Current"]);
  await act(async () => { owner.disabled = true; });
  expect(requests[0].signal.aborted).toBe(true);
  await act(async () => { requests[0].complete(["Current obsolete"]); });
  expect(screen.queryByRole("option", {name:"Current obsolete"})).toBeNull();

  await act(async () => { owner.disabled = false; });
  search("Ready");
  await act(async () => { await vi.advanceTimersByTimeAsync(100); });
  expect(requests.map(job => job.query)).toEqual(["Current", "Ready"]);
  await act(async () => { requests[1].complete(["Ready to ship"]); });
  fireEvent.click(screen.getByRole("option", {name:"Ready to ship"}));
  expect(selected.mock.calls.map(([value]) => value)).toEqual(["Ready to ship"]);
});

it.each(["direct", "popup"] as const)("rejects stale %s InputTag candidates before observing fieldset changes", editMode => {
  const selected = vi.fn(), changed = vi.fn();
  const view = render(<fieldset><InputTag editMode={editMode} open={editMode === "direct" ? undefined : true}
    options={["North depot"]} onSelect={selected} onValueChange={changed} /></fieldset>);
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.change(input, {target:{value:"North"}});
  const option = screen.getByRole("option", {name:"North depot"});
  const owner = view.container.querySelector("fieldset")!;
  act(() => {
    owner.disabled = true;
    fireEvent.click(option);
    owner.disabled = false;
  });
  expect(selected).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(option);
  expect(selected.mock.calls.map(([value]) => value)).toEqual(["North depot"]);
});
