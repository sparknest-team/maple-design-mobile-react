import { createRef, useState } from "react";
import { flushSync } from "react-dom";
import { Form } from "../../form";
import { FormFieldContext } from "../../form/context";
import { Select } from "../../select";
import type { PeopleSelectInstance } from "../props";
import { act, cleanup, fireEvent, render, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { PeopleSelect } from "../PeopleSelect";

afterEach(cleanup);
const ada = { value: "ada", label: "Ada Lovelace", mobile: "123" };
const lin = { value: "lin", label: "Lin Chen" };

it.each(["direct", "popup"] as const)("aborts a %s directory search while keeping label refresh available", async editMode => {
  vi.useFakeTimers();
  try {
    const ref = createRef<PeopleSelectInstance>();
    const requests: {query: string; signal: AbortSignal; complete(value: typeof ada[] | typeof lin[]): void}[] = [];
    const options = (query: string, {signal}: {signal: AbortSignal}) =>
      new Promise<typeof ada[] | typeof lin[]>(complete => requests.push({query, signal, complete}));
    const draw = (disabled: boolean) => <fieldset disabled={disabled}>
      <PeopleSelect ref={ref} editMode={editMode} open options={options} searchDelay={50}
        value="ada" aria-label="Assignee" />
    </fieldset>;
    const view = render(draw(false));
    await act(async () => { requests[0].complete([ada]); });
    fireEvent.change(view.getByRole("combobox"), {target: {value: "lin"}});
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    expect(requests.map(job => job.query)).toEqual(["", "lin"]);
    const discarded = requests.at(-1)!;

    view.rerender(draw(true));
    await act(async () => { discarded.complete([lin]); });
    expect(discarded.signal.aborted).toBe(true);
    expect(view.queryByRole("option", {name: lin.label})).toBeNull();

    await act(async () => {
      void ref.current?.refresh();
      requests.at(-1)?.complete([ada]);
    });
    expect(requests.map(job => job.query)).toEqual(["", "lin", ""]);
    view.rerender(draw(false));
    fireEvent.change(view.getByRole("combobox"), {target: {value: "new"}});
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    expect(requests.at(-1)?.query).toBe("new");
  } finally { vi.useRealTimers(); }
});

it("uses declarative person options for selection and current or retained names", () => {
  const change = vi.fn();
  const choices = (name: string) => <Select.OptGroup label="Engineering">
    <Select.Option value="grace" label={name} />
    <Select.Option value="retired" label="Retired engineer" disabled />
  </Select.OptGroup>;
  const view = render(<PeopleSelect editMode="direct" options={[ada]} defaultOpen value="ada"
    aria-label="Assignee" onChange={change}>{choices("Grace Hopper")}</PeopleSelect>);
  expect(view.getByRole("option", {name:"Ada Lovelace"})).toBeTruthy();
  const group = view.getByRole("group", {name:"Engineering"});
  const retired = within(group).getByRole("option", {name:"Retired engineer"});
  expect(retired.getAttribute("aria-disabled")).toBe("true");
  fireEvent.click(retired);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(within(group).getByRole("option", {name:"Grace Hopper"}));
  expect(change).toHaveBeenCalledExactlyOnceWith("grace");
  view.rerender(<PeopleSelect editMode="direct" options={[ada]} value="grace" aria-label="Assignee" readPretty>
    {choices("Rear Adm. Grace Hopper")}
  </PeopleSelect>);
  expect(within(view.getByRole("group",{name:"Assignee"})).getByText("Rear Adm. Grace Hopper")).toBeTruthy();
  view.rerender(<PeopleSelect options={[ada]} value="grace" aria-label="Assignee" readPretty/>);
  expect(within(view.getByRole("group",{name:"Assignee"})).getByText("Rear Adm. Grace Hopper")).toBeTruthy();
});
it("resolves ordered IDs from current candidates, retained selections and reactive fallbacks", () => {
  const view = render(<PeopleSelect isLabel multiple value={["lin", "ada", "x"]} options={[ada, lin]} />);
  const names = () => [...view.container.querySelectorAll(".mp-people-select-person__name")].map(node => node.textContent);
  expect(names()).toEqual(["Lin Chen", "Ada Lovelace", "x"]);
  view.rerender(<PeopleSelect isLabel multiple value={["lin", "ada", "x"]} options={[lin]} />);
  expect(names()).toEqual(["Lin Chen", "Ada Lovelace", "x"]);
  view.rerender(<PeopleSelect isLabel multiple value={["lin", "ada"]} options={[lin]} fallbackOption={id => ({ value: id, label: "Archived " + id })} />);
  expect(names()).toEqual(["Lin Chen", "Archived ada"]);
  view.rerender(<PeopleSelect isLabel multiple value={["lin", "ada"]} options={[lin]} fallbackOption={false} defaultText="Unknown" />);
  expect(names()).toEqual(["Lin Chen", "Unknown"]);
  view.rerender(<PeopleSelect isLabel value={null} emptyText="Nobody" />);
  expect(view.container.textContent).toBe("Nobody");
});
it("publishes IDs and keeps a controlled selection until it is accepted", () => {
  const update = vi.fn(), change = vi.fn();
  const view = render(<PeopleSelect editMode="direct" options={[ada, lin]} value="ada" defaultOpen onValueChange={update} onChange={change} />);
  fireEvent.click(view.getByRole("option", { name: "Lin Chen" }));
  expect(update).toHaveBeenCalledWith("lin");
  expect(change).toHaveBeenCalledWith("lin");
  expect(view.container.querySelector(".mp-select .mp-people-select-person__name")?.textContent).toBe("Ada Lovelace");
});
it("renders distinct decorative contact icons with accessible button names", () => {
  const view = render(<PeopleSelect isLabel value="ada" options={[ada]} showPhone showChat />);
  const buttons = view.getAllByRole("button");
  expect(buttons).toHaveLength(2);
  const names = buttons.map(button => button.getAttribute("aria-label"));
  expect(names.every(Boolean)).toBe(true);
  expect(new Set(names).size).toBe(2);
  const icons = buttons.map(button => button.querySelector('svg[aria-hidden="true"] path'));
  expect(icons.every(Boolean)).toBe(true);
  expect(icons[0]?.getAttribute("d")).not.toBe(icons[1]?.getAttribute("d"));
});

it("suppresses duplicate actions and reports a rejected call with its person action", async () => {
  let reject!: (error: Error) => void;
  const call = vi.fn(() => new Promise<void>((_, fail) => { reject = fail; }));
  const failure = vi.fn(), error = new Error("Offline");
  const view = render(<PeopleSelect isLabel value="ada" options={[ada]} showPhone call={call} onActionError={failure} />);
  const button = view.getByRole("button", { name: "拨打电话" });
  fireEvent.click(button); fireEvent.click(button);
  expect(call).toHaveBeenCalledTimes(1);
  expect(call).toHaveBeenCalledWith(ada);
  await act(async () => reject(error));
  expect(failure).toHaveBeenCalledWith(error, "call");
});
it.each(["throw", "reject"] as const)("reports a contact error through the current listener and releases the action after a callback can %s", async failure => {
  let reject!: (error: Error) => void;
  const call = vi.fn().mockImplementationOnce(() => new Promise<void>((_, fail) => { reject = fail; }))
    .mockResolvedValueOnce(undefined);
  const actionError = new Error("The contact service is offline");
  const observerError = new Error("The contact notification failed");
  const previous = vi.fn();
  const current = vi.fn(() => {
    if (failure === "throw") throw observerError;
    return Promise.reject(observerError);
  });
  const reportError = vi.fn();
  const draw = (onActionError: typeof previous | typeof current) =>
    <PeopleSelect isLabel value="ada" options={[ada]} showPhone call={call} onActionError={onActionError}/>;
  vi.stubGlobal("reportError",reportError);
  try {
    const view = render(draw(previous));
    const button = () => view.getByRole("button",{name:"拨打电话"});
    fireEvent.click(button());
    expect(call).toHaveBeenCalledExactlyOnceWith(ada);
    view.rerender(draw(current));
    await act(async()=>reject(actionError));
    expect(previous).not.toHaveBeenCalled();
    expect(current).toHaveBeenCalledExactlyOnceWith(actionError,"call");
    expect(reportError).toHaveBeenCalledExactlyOnceWith(observerError);
    await act(async()=>{fireEvent.click(button());});
    expect(call.mock.calls).toEqual([[ada],[ada]]);
    expect(current).toHaveBeenCalledTimes(1);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("does not notify a contact failure after that person is removed", async () => {
  let reject!: (error: Error) => void;
  const call = () => new Promise<void>((_, fail) => { reject = fail; });
  const onActionError = vi.fn();
  const draw = (value:string) => <PeopleSelect isLabel value={value} options={[ada,lin]}
    showPhone call={call} onActionError={onActionError}/>;
  const view = render(draw("ada"));
  fireEvent.click(view.getByRole("button",{name:"拨打电话"}));
  view.rerender(draw("lin"));
  await act(async()=>reject(new Error("Obsolete call")));
  expect(view.getByText(lin.label)).toBeTruthy();
  expect(onActionError).not.toHaveBeenCalled();
});

it("aborts the active loader on entering read mode and ignores its late result", async () => {
  let signal!: AbortSignal, finish!: (result: typeof ada[]) => void;
  const loader = vi.fn((_: string, context: { signal: AbortSignal }) => {
    signal = context.signal;
    return new Promise<typeof ada[]>(resolve => { finish = resolve; });
  });
  const view = render(<PeopleSelect value="ada" options={loader} label="Selected person" />);
  expect(loader).toHaveBeenCalledTimes(1);
  view.rerender(<PeopleSelect value="ada" options={loader} label="Selected person" readPretty />);
  expect(signal.aborted).toBe(true);
  await act(async () => finish([ada]));
  expect(view.getByText("Selected person")).toBeTruthy();
  expect(view.queryByText("Ada Lovelace")).toBeNull();
});

it("discards cancelled popup edits and publishes ordered IDs only on confirmation", async () => {
  const change = vi.fn();
  const view = render(<PeopleSelect multiple aria-label="Review owners" defaultValue={["ada"]} options={[ada, lin]} onChange={change} />);
  const field = view.getByRole("button", { name: "Review owners" });
  fireEvent.click(field);
  fireEvent.click(view.getByRole("option", { name: "Lin Chen" }));
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(view.getByRole("dialog"), { key: "Escape" });
  await waitFor(() => expect(view.queryByRole("dialog")).toBeNull());
  fireEvent.click(field);
  const option = view.getByRole("option", { name: "Lin Chen" });
  expect(option.getAttribute("aria-selected")).toBe("false");
  fireEvent.click(option);
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button", { name: /确定|确认|Confirm/i }));
  await waitFor(() => expect(view.queryByRole("dialog")).toBeNull());
  expect(change.mock.calls).toEqual([[["ada", "lin"]]]);
  expect(field.textContent).toContain("Lin Chen");
});

it("loads a new directory from the empty query and ignores late data from the old directory", async () => {
  const signals: AbortSignal[] = [];
  let finish!: (people: typeof lin[]) => void;
  const oldDirectory = vi.fn(async (query: string, context: { signal: AbortSignal }) => {
    signals.push(context.signal);
    return query ? new Promise<typeof lin[]>(resolve => { finish = resolve; }) : [lin];
  });
  const newDirectory = vi.fn(async () => [ada]);
  const field = { editMode: "direct", defaultOpen: true, searchDelay: 0 } as const;
  const view = render(<PeopleSelect {...field} options={oldDirectory} />);
  await view.findByRole("option", { name: "Lin Chen" });
  fireEvent.change(view.getByRole("combobox"), { target: { value: "li" } });
  await waitFor(() => expect(oldDirectory.mock.lastCall?.[0]).toBe("li"));
  view.rerender(<PeopleSelect {...field} options={newDirectory} />);
  await view.findByRole("option", { name: "Ada Lovelace" });
  expect(signals.at(-1)?.aborted).toBe(true);
  expect(newDirectory).toHaveBeenCalledWith("", expect.anything());
  await act(async () => finish([lin]));
  expect(view.queryByRole("option", { name: "Lin Chen" })).toBeNull();
});

it.each(["directory","readOnly"] as const)("keeps an old query from running after onSearch changes %s", async change => {
  const oldDirectory = vi.fn((_query: string) => [lin]);
  const newDirectory = vi.fn((_query: string) => [ada]);
  const searched = vi.fn();
  function Example() {
    const [updated,setUpdated] = useState(false);
    return <PeopleSelect editMode="direct" defaultOpen searchDelay={0}
      options={updated && change==="directory" ? newDirectory : oldDirectory}
      readOnly={updated && change==="readOnly"}
      value="lin" onSearch={query=>{
        searched(query);
        flushSync(()=>setUpdated(true));
      }}/>;
  }
  const view = render(<Example/>);
  await view.findByRole("option", {name:"Lin Chen"});
  fireEvent.change(view.getByRole("combobox"), {target:{value:"old query"}});
  await waitFor(()=>expect(searched).toHaveBeenCalledWith("old query"));
  expect(oldDirectory.mock.calls.map(([query])=>query)).toEqual([""]);
  expect(newDirectory.mock.calls.map(([query])=>query)).toEqual(change==="directory" ? [""] : []);
  const input = view.getByRole("combobox");
  fireEvent.keyDown(input, {key:"Escape"});
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(view.container.querySelector(".mp-select .mp-people-select-person__name")?.textContent).toBe("Lin Chen");
});

it("drops a pending debounced search when switching directories", async () => {
  vi.useFakeTimers();
  try {
    const oldDirectory = vi.fn(async () => [lin]), newDirectory = vi.fn(async () => [ada]);
    const field = { editMode: "direct", defaultOpen: true, searchDelay: 100 } as const;
    const view = render(<PeopleSelect {...field} options={oldDirectory} />);
    await act(async () => {});
    fireEvent.change(view.getByRole("combobox"), { target: { value: "lin" } });
    view.rerender(<PeopleSelect {...field} options={newDirectory} />);
    await act(async () => { await vi.advanceTimersByTimeAsync(150); });
    expect(oldDirectory).toHaveBeenCalledTimes(1);
    expect(newDirectory.mock.calls).toEqual([["", expect.anything()]]);
  } finally { vi.useRealTimers(); }
});

it.each(["direct", "popup"] as const)("refreshes the directory ahead of any pending search in %s", async editMode => {
  vi.useFakeTimers();
  try {
    const ref = createRef<PeopleSelectInstance>();
    const load = vi.fn((query: string) => query ? [lin] : [ada]);
    const onSearch = vi.fn();
    const view = render(<PeopleSelect ref={ref} editMode={editMode} defaultOpen searchDelay={100}
      options={load} onSearch={onSearch} />);
    await act(async () => {});
    const input = view.getByRole("combobox");
    fireEvent.change(input, { target: { value: "lin" } });

    await act(() => ref.current!.refresh());
    await act(async () => vi.advanceTimersByTime(100));
    expect(load.mock.calls.map(([query]) => query)).toEqual(["", ""]);
    expect(onSearch).not.toHaveBeenCalled();
    expect(view.getByRole("option", { name: "Ada Lovelace" })).toBeTruthy();

    fireEvent.change(input, { target: { value: "li" } });
    await act(async () => vi.advanceTimersByTime(100));
    expect(onSearch).toHaveBeenCalledExactlyOnceWith("li");
    expect(view.getByRole("option", { name: "Lin Chen" })).toBeTruthy();
  } finally { vi.useRealTimers(); }
});

it.each(["disabled", "readOnly"] as const)("refreshes labels in a %s form without opening an editor", async restriction => {
  const ref = createRef<PeopleSelectInstance>();
  const error = new Error("Directory unavailable");
  const load = vi.fn().mockRejectedValueOnce(error).mockResolvedValue([ada]);
  const onLoadError = vi.fn(), changed = vi.fn();
  const view = render(<FormFieldContext.Provider value={{ [restriction]: true }}>
    <PeopleSelect ref={ref} editMode="direct" options={load} value="ada" onLoadError={onLoadError} onChange={changed} />
  </FormFieldContext.Provider>);
  await waitFor(() => expect(onLoadError).toHaveBeenCalledWith(error, "options"));
  await act(() => ref.current!.refresh());
  expect(load.mock.calls.map(([query]) => query)).toEqual(["", ""]);
  expect(view.container.querySelector(".mp-select .mp-people-select-person__name")?.textContent).toBe("Ada Lovelace");
  fireEvent.click(view.getByRole("combobox"));
  expect(view.queryByRole("listbox")).toBeNull();
  expect(changed).not.toHaveBeenCalled();
});

it("honors field empty-value overrides and always treats empty multi-selection as empty", () => {
  const field = (value: string | string[] | null, multiple = false, emptyValues?: string[]) =>
    <FormFieldContext.Provider value={{ emptyValues: ["nobody"], emptyText: "No reviewer" }}>
      <PeopleSelect isLabel value={value} label="Unassigned" multiple={multiple} emptyValues={emptyValues} />
    </FormFieldContext.Provider>;
  const view = render(field("nobody"));
  expect(view.container.textContent).toBe("No reviewer");
  view.rerender(field(null));
  expect(view.container.textContent).toBe("Unassigned");
  view.rerender(field("nobody", false, []));
  expect(view.container.textContent).toBe("Unassigned");
  view.rerender(field([], true, []));
  expect(view.container.textContent).toBe("No reviewer");
});


it("applies component defaults across instances and forwards the native field name", () => {
  PeopleSelect.setPropsDefaults({ isLabel: true, multiple: true, defaultText: "Unassigned" });
  try {
    const view = render(<PeopleSelect renderRead={({ value }) => JSON.stringify(value)} />);
    expect(view.container.textContent).toBe("[]");
    view.unmount();
    const editable = render(<PeopleSelect isLabel={false} multiple={false} name="assignee"
      editMode="direct" options={[ada]} defaultValue="ada" />);
    expect(editable.getByRole("combobox").getAttribute("name")).toBe("assignee");
  } finally {
    PeopleSelect.setPropsDefaults({ isLabel: undefined, multiple: undefined, defaultText: undefined });
  }
});

it("checks the draft against form rules before the commit guard and allows retry", async () => {
  const guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const publish = vi.fn();
  const rule = (value: unknown) => Array.isArray(value) && value.includes("lin") || "Choose Lin";
  const view = render(<Form model={{ owners: [] }}>
    <Form.Item field="owners" rules={rule}>
      <PeopleSelect multiple needConfirm editMode="popup" aria-label="Owners"
        options={[ada, lin]} beforeCommit={guard} onChange={publish} />
    </Form.Item>
  </Form>);
  fireEvent.click(view.getByRole("button", { name: "Owners" }));
  const dialog = await view.findByRole("dialog");
  const confirm = within(dialog).getByRole("button", { name: /确定|确认|confirm/i });
  fireEvent.click(confirm);
  await waitFor(() => expect(view.getAllByText("Choose Lin").length).toBeGreaterThan(0));
  expect(guard).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("option", { name: "Lin Chen" }));
  await act(async () => fireEvent.click(confirm));
  expect(guard).toHaveBeenCalledTimes(1);
  expect(publish).not.toHaveBeenCalled();
  expect(dialog.isConnected).toBe(true);
  fireEvent.click(confirm);
  await waitFor(() => expect(view.queryByRole("dialog")).toBeNull());
  expect(publish.mock.calls).toEqual([[["lin"]]]);
});


it.each(["direct", "popup"] as const)("rejects old directory data during the next query's debounce in %s", async editMode => {
  vi.useFakeTimers();
  try {
    const jobs: {query:string; signal:AbortSignal; finish:(people:typeof lin[])=>void}[] = [];
    const load = vi.fn((query:string, {signal}:{signal:AbortSignal}) => query
      ? new Promise<typeof lin[]>(finish => jobs.push({query,signal,finish})) : [lin]);
    const changes = vi.fn(), search = vi.fn();
    const view = render(<PeopleSelect editMode={editMode} defaultOpen searchDelay={100} options={load}
      value="lin" onSearch={search} onChange={changes} />);
    await act(async () => {});
    const field = view.getByRole("combobox");
    fireEvent.change(field, {target:{value:"ada"}});
    await act(async () => vi.advanceTimersByTime(100));
    expect(jobs.map(job => job.query)).toEqual(["ada"]);

    fireEvent.change(field, {target:{value:"bob"}});
    expect(jobs[0].signal.aborted).toBe(true);
    await act(async () => jobs[0].finish([{value:"lin",label:"Stale Lin"},ada]));
    expect(view.queryByText("Stale Lin")).toBeNull();
    expect(view.queryByRole("option", {name:"Ada Lovelace"})).toBeNull();
    expect(search.mock.calls).toEqual([["ada"]]);
    expect(changes).not.toHaveBeenCalled();

    await act(async () => vi.advanceTimersByTime(100));
    expect(jobs.map(job => job.query)).toEqual(["ada","bob"]);
    await act(async () => jobs[1].finish([{value:"bob",label:"Bob Reed"}]));
    expect(view.getByRole("option", {name:"Bob Reed"})).toBeTruthy();
    expect(changes).not.toHaveBeenCalled();
  } finally { vi.useRealTimers(); }
});

it("shows unmatched people in the closed reference in model order", () => {
  const view = render(<PeopleSelect multiple editMode="popup" value={["lin", "missing", "ada"]}
    options={[ada, lin]} fallbackOption={false} defaultText="Unavailable" />);
  expect(view.container.querySelector('[role="button"][aria-haspopup="dialog"]')?.textContent).toContain("Lin Chen, Unavailable, Ada Lovelace");
  view.rerender(<PeopleSelect editMode="popup" value="missing" options={[ada, lin]}
    label="Old name" fallbackOption={false} defaultText="Unavailable" />);
  expect(view.container.querySelector('[role="button"][aria-haspopup="dialog"]')?.textContent).toContain("Unavailable");
  expect(view.container.querySelector('[role="button"][aria-haspopup="dialog"]')?.textContent).not.toContain("Old name");
  view.rerender(<PeopleSelect editMode="popup" value="missing" options={[{ value: "missing", label: "New name" }]}
    fallbackOption={false} defaultText="Unavailable" />);
  expect(view.container.querySelector('[role="button"][aria-haspopup="dialog"]')?.textContent).toContain("New name");
});

it("keeps draft names across remote results and carries the names to the confirmed field", async () => {
  const findPeople = async (query: string) => query ? [lin] : [ada];
  const changed = vi.fn();
  const view = render(<PeopleSelect multiple editMode="popup" defaultOpen options={findPeople}
    searchDelay={0} onChange={changed} />);
  const dialog = await view.findByRole("dialog");
  fireEvent.click(await within(dialog).findByRole("option", { name: "Ada Lovelace" }));
  fireEvent.change(within(dialog).getByRole("combobox"), { target: { value: "lin" } });
  fireEvent.click(await within(dialog).findByRole("option", { name: "Lin Chen" }));
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(within(dialog).getByRole("button", { name: /已选|selected/i }));
  const details = view.getAllByRole("dialog").at(-1)!;
  expect(within(details).getByText("Ada Lovelace")).toBeTruthy();
  fireEvent.click(within(details).getByRole("button", { name: /关闭|close/i }));
  await waitFor(() => expect(view.getAllByRole("dialog")).toHaveLength(1));
  fireEvent.click(within(dialog).getByRole("button", { name: /确定|确认|confirm/i }));
  await waitFor(() => expect(view.queryByRole("dialog")).toBeNull());
  expect(changed.mock.calls).toEqual([[["ada", "lin"]]]);
  expect(view.container.querySelector('[role="button"][aria-haspopup="dialog"]')?.textContent).toContain("Ada Lovelace");
  expect(view.container.querySelector('[role="button"][aria-haspopup="dialog"]')?.textContent).toContain("Lin Chen");
});

const grace = { value: "grace", label: "Grace Hopper" };

it.each([false, true])("uses the accepted IDs for consecutive direct choices, controlled=%s", controlled => {
  const events: Array<[string, unknown]> = [];
  const props = {
    multiple: true, editMode: "direct" as const, defaultOpen: true, options: [ada, lin, grace],
    ...(controlled ? { value: ["ada"] } : { defaultValue: ["ada"] }),
  };
  const view = render(<PeopleSelect {...props} aria-label="Assignees"
    onValueChange={next => events.push(["value", next])}
    onChange={next => events.push(["change", next])} />);
  const second = view.getByRole("option", { name: "Lin Chen" });
  const third = view.getByRole("option", { name: "Grace Hopper" });

  act(() => {
    fireEvent.click(second);
    fireEvent.click(third);
  });
  const last = controlled ? ["ada", "grace"] : ["ada", "lin", "grace"];
  expect(events).toEqual([["value", ["ada", "lin"]], ["change", ["ada", "lin"]], ["value", last], ["change", last]]);
  view.rerender(<PeopleSelect {...props} aria-label="Assignees" readPretty
    renderRead={({ value }) => JSON.stringify(value)} />);
  expect(view.getByRole("group", { name: "Assignees" }).textContent)
    .toBe(JSON.stringify(controlled ? ["ada"] : last));
});

it("commits the latest people draft after clearing and selecting with a limit", async () => {
  const change = vi.fn(), exceeded = vi.fn();
  const view = render(<PeopleSelect editMode="popup" multiple clearable limit={1}
    defaultOpen defaultValue={["ada"]} options={[ada, lin, grace]}
    aria-label="Assignees" onChange={change} onExceedLimit={exceeded} />);
  const panel = within(view.getByRole("dialog", { name: "Assignees" }));

  await act(async () => {
    fireEvent.click(panel.getByRole("button", { name: /清空|清除|clear/i }));
    fireEvent.click(panel.getByRole("option", { name: "Lin Chen" }));
    fireEvent.click(panel.getByRole("option", { name: "Grace Hopper" }));
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(panel.getByRole("button", { name: /确定|确认|confirm/i }));
  });
  expect(exceeded).toHaveBeenCalledExactlyOnceWith("grace", expect.any(Event));
  expect(change).toHaveBeenCalledExactlyOnceWith(["lin"]);
});

it("skips the directory request when the search callback closes the menu", async () => {
  const loader = vi.fn((_query: string) => [lin]);
  const searched = vi.fn();
  function Example() {
    const [open, setOpen] = useState(true);
    return <PeopleSelect editMode="direct" open={open} searchDelay={0} options={loader}
      onSearch={query => {
        searched(query);
        flushSync(() => setOpen(false));
      }}/>;
  }
  const view = render(<Example/>);
  await view.findByRole("option", {name:"Lin Chen"});
  fireEvent.change(view.getByRole("combobox"), {target:{value:"obsolete"}});
  await waitFor(() => expect(searched).toHaveBeenCalledExactlyOnceWith("obsolete"));
  expect(view.getByRole("combobox").getAttribute("aria-expanded")).toBe("false");
  expect(loader.mock.calls.map(([query]) => query)).toEqual([""]);
});
