import { useState } from "react";
import { flushSync } from "react-dom";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { AutoComplete } from "..";
import { FormFieldContext } from "../../form/context";
afterEach(cleanup);

it("closes portaled suggestions when its fieldset becomes disabled", async () => {
  const model = vi.fn(), select = vi.fn(), commit = vi.fn();
  const view = render(<fieldset>
    <legend><AutoComplete editMode="direct" aria-label="Legend destination" defaultValue="Sta" options={["Station"]}/></legend>
    <AutoComplete editMode="direct" aria-label="Destination" defaultValue="Har" options={["Harbor"]}
      popupContainer={document.body} onChange={model} onSelect={select} onCommit={commit}/>
  </fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const input = screen.getByRole<HTMLInputElement>("combobox", {name:"Destination"});
  act(() => input.focus());
  const staleOption = screen.getByRole("option", {name:"Harbor"});
  expect(group.contains(staleOption)).toBe(false);
  await act(async () => {
    group.disabled = true;
    fireEvent.click(staleOption);
  });
  expect(model).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();
  expect(input.value).toBe("Har");
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("option", {name:"Harbor"})).toBeNull();

  await act(async () => { group.disabled = false; });
  expect(input.getAttribute("aria-expanded")).toBe("false");
  fireEvent.keyDown(input, {key:"ArrowDown"});
  fireEvent.click(screen.getByRole("option", {name:"Harbor"}));
  expect(model.mock.calls.map(([value]) => value)).toEqual(["Harbor"]);
  expect(select.mock.calls.map(([value]) => value)).toEqual(["Harbor"]);
  expect(commit.mock.calls.map(([value]) => value)).toEqual(["Harbor"]);

  await act(async () => { group.disabled = true; });
  const legend = screen.getByRole<HTMLInputElement>("combobox", {name:"Legend destination"});
  expect(legend.matches(":disabled")).toBe(false);
  act(() => legend.focus());
  expect(screen.getByRole("option", {name:"Station"})).toBeTruthy();
});


it("keeps the query entered synchronously by the search observer", async () => {
  const load = vi.fn(async (query: string) => query ? [query] : []);
  const view = render(<AutoComplete editMode="direct" searchDelay={0} options={load} onSearch={query => {
    if (query === "earlier") fireEvent.change(view.getByRole("combobox"), { target: { value: "latest" } });
  }} />);
  fireEvent.change(view.getByRole("combobox"), { target: { value: "earlier" } });
  expect(await view.findByRole("option", { name: "latest" })).toBeTruthy();
  expect(load.mock.calls.map(([query]) => query).filter(Boolean)).toEqual(["latest"]);
});

it("shows remote suggestions after an asynchronous search observer rejects", async () => {
  const problem = new Error("Autocomplete observer failed");
  const reportError = vi.fn();
  vi.stubGlobal("reportError", reportError);
  try {
    const view = render(<AutoComplete editMode="direct" searchDelay={0}
      options={query => query ? ["Harbor"] : []} onSearch={() => Promise.reject(problem)} />);
    fireEvent.change(view.getByRole("combobox"), { target: { value: "port" } });
    expect(await view.findByRole("option", { name: "Harbor" })).toBeTruthy();
    expect(reportError).toHaveBeenCalledExactlyOnceWith(problem);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("discards an interrupted composition and resumes candidate navigation after reset", async () => {
  const search = vi.fn(), select = vi.fn();
  const view = render(<form aria-label="Destination">
    <AutoComplete editMode="direct" defaultValue="Har" options={["Harbor"]}
      onSearch={search} onSelect={select} />
  </form>);
  const input = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.compositionStart(input);
  fireEvent.change(input, { target: { value: "港" } });
  await act(async () => (view.getByRole("form") as HTMLFormElement).reset());
  fireEvent.compositionEnd(input, { data: "港" });
  expect(input.value).toBe("Har");
  expect(search).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(view.getByRole("option", { name: "Harbor" })).toBeTruthy();
  fireEvent.keyDown(input, { key: "Enter" });
  expect(select.mock.calls.map(([value]) => value)).toEqual(["Harbor"]);
});

it("resets the direct field silently and closes stale suggestions", async () => {
  const changed = vi.fn(), searched = vi.fn(), committed = vi.fn();
  const view = render(<form aria-label="Delivery">
    <AutoComplete editMode="direct" defaultValue="Harbor" options={["Harbor", "Station"]}
      name="destination" onChange={changed} onSearch={searched} onCommit={committed} />
    <AutoComplete editMode="direct" value="Accepted" aria-label="Controlled" />
  </form>);
  const [input, controlled] = view.getAllByRole("combobox") as HTMLInputElement[];
  const form = view.getByRole("form") as HTMLFormElement;
  fireEvent.change(input, { target: { value: "Sta" } });
  expect(view.getByRole("option", { name: "Station" })).toBeTruthy();
  form.addEventListener("reset", event => event.preventDefault(), { once: true });
  await act(async () => form.reset());
  expect(input.value).toBe("Sta");
  await act(async () => form.reset());
  expect(input.value).toBe("Harbor");
  expect(controlled.value).toBe("Accepted");
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(view.queryByRole("option", { name: "Station" })).toBeNull();
  expect(new FormData(form).get("destination")).toBe("Harbor");
  expect(changed).toHaveBeenCalledOnce();
  expect(searched).toHaveBeenCalledOnce();
  expect(committed).not.toHaveBeenCalled();
});

it("aborts a running candidate request and discards queued searches on native reset", async () => {
  vi.useFakeTimers();
  try {
    const jobs: { query: string; signal: AbortSignal; finish: (results: string[]) => void }[] = [];
    const options = (query: string, { signal }: { signal: AbortSignal }) =>
      new Promise<string[]>(finish => jobs.push({ query, signal, finish }));
    const search = vi.fn();
    const view = render(<>
      <form id="destination" aria-label="Delivery" />
      <AutoComplete form="destination" editMode="direct" defaultValue="Harbor"
        options={options} searchDelay={50} onSearch={search} />
    </>);
    const input = view.getByRole("combobox") as HTMLInputElement;
    const form = view.getByRole("form") as HTMLFormElement;
    fireEvent.change(input, { target: { value: "station" } });
    act(() => vi.advanceTimersByTime(50));
    expect(jobs[1].signal.aborted).toBe(false);
    await act(async () => form.reset());
    expect(jobs[1].signal.aborted).toBe(true);
    fireEvent.change(input, { target: { value: "airport" } });
    await act(async () => form.reset());
    expect(input.value).toBe("Harbor");
    expect(jobs[1].signal.aborted).toBe(true);
    expect(jobs.map(job => job.query)).toEqual(["", "station", "Harbor", "Harbor"]);
    await act(async () => {
      jobs[1].finish(["Obsolete"]);
      jobs[2].finish(["Another obsolete result"]);
      jobs[3].finish(["Harbor"]);
    });
    act(() => vi.advanceTimersByTime(100));
    expect(jobs).toHaveLength(4);
    expect(search.mock.calls.map(([query]) => query)).toEqual(["station", "airport"]);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(view.getByRole("option", { name: "Harbor" })).toBeTruthy();
    expect(view.queryByRole("option", { name: "Obsolete" })).toBeNull();
    expect(view.queryByRole("option", { name: "Another obsolete result" })).toBeNull();
  } finally {
    vi.useRealTimers();
  }
});

it.each([["ArrowDown","Harbor"],["ArrowUp","Hills"]])("reopens on %s without publishing until Enter", async (key,label) => {
  const select = vi.fn();
  render(<AutoComplete editMode="direct" options={["Harbor",{value:"Hidden",disabled:true},"Hills"]} onSelect={select}/>);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input,{target:{value:"h"}});
  await screen.findByRole("listbox");
  fireEvent.keyDown(input,{key:"Escape"});
  expect(input.getAttribute("aria-expanded")).toBe("false");
  fireEvent.keyDown(input,{key});
  await screen.findByRole("listbox");
  expect(document.getElementById(input.getAttribute("aria-activedescendant")!)?.textContent).toBe(label);
  expect(select).not.toHaveBeenCalled();
  fireEvent.keyDown(input,{key:"Enter"});
  expect(select.mock.calls[0][0]).toBe(label);
  expect(input.value).toBe(label);
  expect(input.getAttribute("aria-expanded")).toBe("false");
});

it("commits only the chosen option when Enter events arrive in the same batch", async () => {
  const select=vi.fn(), commit=vi.fn(), change=vi.fn(), notify=vi.fn();
  render(<FormFieldContext.Provider value={{notify}}>
    <AutoComplete editMode="direct" options={["Harbor"]} onSelect={select} onCommit={commit} onChange={change}/>
  </FormFieldContext.Provider>);
  const input=screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.focus(input);
  fireEvent.change(input,{target:{value:"ha"}});
  await screen.findByRole("option",{name:"Harbor"});
  change.mockClear();
  act(()=>{
    expect(fireEvent.keyDown(input,{key:"Enter"})).toBe(false);
    expect(fireEvent.keyDown(input,{key:"Enter"})).toBe(true);
  });
  expect(select.mock.calls.map(([value])=>value)).toEqual(["Harbor"]);
  expect(change.mock.calls.map(([value])=>value)).toEqual(["Harbor"]);
  expect(commit.mock.calls.map(([value])=>value)).toEqual(["Harbor"]);
  expect(notify.mock.calls.filter(([kind])=>kind==="change")).toHaveLength(1);
  expect(input.value).toBe("Harbor");
});

it.each(["Escape", "Tab", "blur"] as const)("ignores a stale candidate after %s in the current batch", async action => {
  const select = vi.fn();
  const changes = vi.fn();
  render(<AutoComplete editMode="direct" options={["Harbor"]} onSelect={select} onChange={changes}/>);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.focus(input);
  fireEvent.change(input, { target: { value: "ha" } });
  const option = await screen.findByRole("option", { name: "Harbor" });
  changes.mockClear();

  act(() => {
    if (action === "blur") fireEvent.blur(input);
    else fireEvent.keyDown(input, { key: action });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.click(option);
  });
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(input.value).toBe("ha");
  expect(select).not.toHaveBeenCalled();
  expect(changes).not.toHaveBeenCalled();

  fireEvent.keyDown(input, { key: "ArrowDown" });
  await screen.findByRole("option", { name: "Harbor" });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(input.value).toBe("Harbor");
  expect(select.mock.calls.map(([value]) => value)).toEqual(["Harbor"]);
});

it("keeps free input and candidate selection events distinct", async () => {
  const events:string[] = [];
  const raw = {value:107,label:"Harbor"};
  render(<AutoComplete editMode="direct" options={[raw]} maxLength={2} onInput={v=>events.push("input "+v)}
    onChange={v=>events.push("change "+v)} onSearch={v=>events.push("search "+v)}
    onSelect={(v,o)=>{expect(o.raw).toBe(raw); events.push("select "+v);}} onCommit={v=>events.push("commit "+v)}/>);
  const input = screen.getByRole("combobox");
  fireEvent.change(input,{target:{value:"ha"}});
  fireEvent.click(await screen.findByRole("option"));
  fireEvent.blur(input);
  expect(events).toEqual(["input ha","change ha","search ha","change 10","select 10","commit 10"]);
});

it("keeps a refused selection controlled and honors a canceled arrow", () => {
  const change = vi.fn();
  render(<AutoComplete editMode="direct" value="A" options={["Alpha"]} onChange={change}
    onKeyDown={e => {if(e.key === "ArrowUp") e.preventDefault();}}/>);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.keyDown(input,{key:"ArrowUp"});
  expect(input.getAttribute("aria-expanded")).toBe("false");
  fireEvent.focus(input);
  fireEvent.keyDown(input,{key:"Enter"});
  expect(change.mock.calls[0][0]).toBe("Alpha");
  expect(input.value).toBe("A");
});

it("clears a nullable field without searching or opening on the restored focus", () => {
  const events:string[] = [];
  render(<AutoComplete editMode="direct" defaultValue="A" clearable emptyValue={null} options={["Alpha"]} shouldOpen={() => true}
    onClear={()=>events.push("clear")} onInput={v=>events.push("input "+v)} onChange={v=>events.push("change "+v)}
    onSearch={()=>events.push("search")} onCommit={v=>events.push("commit "+v)}/>);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.focus(input);
  fireEvent.click(screen.getByRole("button"));
  expect(events).toEqual(["clear","input ","change null","commit null"]);
  expect(input.value).toBe("");
  expect(input.getAttribute("aria-expanded")).toBe("false");
});

it("shows remote suggestions even when their labels do not contain the query", async () => {
  const loader = vi.fn(async (query:string) => query ? [{value:"JP",label:"Japan"}] : []);
  render(<AutoComplete editMode="direct" options={loader} searchDelay={1}/>);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input,{target:{value:"asia"}});
  fireEvent.click(await screen.findByRole("option",{name:"Japan"}));
  expect(loader.mock.calls.map(([query])=>query)).toEqual(["","asia"]);
  expect(input.value).toBe("JP");
});

it("reports raw typing, then issues one trimmed search and one commit on blur", () => {
  const inputEvent=vi.fn(), search=vi.fn(), change=vi.fn(), commit=vi.fn();
  render(<AutoComplete editMode="direct" modelModifiers={{trim:true}} options={["Port"]} onInput={inputEvent}
    onChange={change} onSearch={search} onCommit={commit}/>);
  const input=screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.focus(input);
  fireEvent.change(input,{target:{value:" Port "}});
  expect(inputEvent.mock.calls.map(([v])=>v)).toEqual([" Port "]);
  expect(change.mock.calls.map(([v])=>v)).toEqual(["Port"]);
  expect(search.mock.calls.map(([v])=>v)).toEqual(["Port"]);
  expect(input.value).toBe("Port");
  fireEvent.blur(input);
  expect(commit.mock.calls.map(([v])=>v)).toEqual(["Port"]);
});

it.each(["replace", "remove", "compose"] as const)("uses current suggestions after an onKeyDown update in %s mode", mode => {
  const onSelect = vi.fn(), onChange = vi.fn();
  const initial = { value: "Harbor", label: "Harbor", version: 1 };
  const updated = { ...initial, version: 2 };
  const backup = { value: "Harbor East", label: "Harbor East" };
  function Owner() {
    const [revised, setRevised] = useState(false);
    const options = revised && mode !== "replace" ? [backup] : [revised ? updated : initial, backup];
    return <AutoComplete editMode="direct" defaultValue="Har" options={options}
      onChange={onChange} onSelect={onSelect} onKeyDown={(event) => {
        if (!revised && event.key === "Enter") flushSync(() => setRevised(true));
      }} />;
  }

  render(<Owner />);
  const input = screen.getByRole("combobox");
  act(() => input.focus());
  expect(screen.getByRole("option", { name: "Harbor" })).toBeTruthy();

  if (mode === "compose") fireEvent.compositionStart(input);
  const nativeEnter = fireEvent.keyDown(input, { key: "Enter" });
  expect(nativeEnter).toBe(mode === "compose");
  expect(screen.queryByRole("option", { name: "Harbor" })).toBeNull();
  if (mode === "compose") fireEvent.compositionEnd(input);
  expect(onSelect.mock.calls.map(([, option]) => option.raw)).toEqual(mode === "replace" ? [updated] : []);
  expect(onChange.mock.calls.map(([value]) => value)).toEqual(mode === "replace" ? ["Harbor"] : []);
  if (mode !== "replace") fireEvent.keyDown(input, { key: "Enter" });
  expect(onSelect.mock.calls.map(([, option]) => option.raw)).toEqual(mode === "replace" ? [updated] : [backup]);
  expect(onChange.mock.calls.map(([value]) => value)).toEqual(mode === "replace" ? ["Harbor"] : ["Harbor East"]);
});
