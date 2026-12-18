import { act, cleanup, createEvent, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useState } from "react";
import { flushSync } from "react-dom";
import { Select, type SelectOptionsLoader, type SelectProps } from "../index";
import { Form } from "../../form";

afterEach(cleanup);

it.each([true, false])("runs the guard for an immediate single clear on a required field (allowed=%s)", async allowed => {
  const guard = vi.fn(() => allowed), change = vi.fn();
  function Example() {
    const [model, setModel] = useState<{ port: SelectProps["value"] }>({ port: "North" });
    return <Form model={model}>
      <Form.Item field="port" label="Port" required>
        <Select editMode="popup" defaultOpen clearable value={model.port}
          options={["North", { value: "", label: "Any port" }]}
          beforeCommit={guard} onChange={change} onValueChange={port => setModel({ port })} />
      </Form.Item>
      <output>{String(model.port)}</output>
    </Form>;
  }
  render(<Example />);
  const clear = within(screen.getByRole("dialog")).getByRole("button", { name: "清空" });
  const clearEvent = createEvent.click(clear);
  await act(async () => { fireEvent(clear, clearEvent); });
  expect(guard).toHaveBeenCalledExactlyOnceWith({ value: undefined, previousValue: "North" }, expect.any(Function),
    expect.objectContaining({ event: clearEvent, signal: expect.any(AbortSignal) }));
  expect(screen.queryByRole("dialog") === null).toBe(allowed);
  expect(change.mock.calls.map(([value]) => value)).toEqual(allowed ? [undefined] : []);
  expect(change.mock.calls[0]?.[1]).toBe(allowed ? clearEvent : undefined);
  expect(screen.getByRole("status").textContent).toBe(allowed ? "undefined" : "North");
  expect(screen.getAllByText("Port不能为空").length).toBeGreaterThan(0);
});

it("passes the option event through the immediate popup guard and change callback", async () => {
  const guard = vi.fn(() => true), change = vi.fn();
  render(<Select editMode="popup" defaultOpen defaultValue="North" options={["North", "South"]}
    beforeCommit={guard} onChange={change} />);
  const option = await screen.findByRole("option", { name: "South" });
  const choose = createEvent.click(option);
  await act(async () => { fireEvent(option, choose); });
  expect(guard).toHaveBeenCalledExactlyOnceWith({ value: "South", previousValue: "North" }, expect.any(Function),
    expect.objectContaining({ event: choose, signal: expect.any(AbortSignal) }));
  expect(change).toHaveBeenCalledExactlyOnceWith("South", choose);
});

it("keeps an immediate multiple clear subject to draft validation", async () => {
  const guard = vi.fn(() => true), change = vi.fn();
  render(<Form model={{ port: ["North"] }}>
    <Form.Item field="port" label="Ports" required>
      <Select editMode="popup" defaultOpen multiple needConfirm={false} clearable value={["North"]}
        options={["North", "South"]} beforeCommit={guard} onChange={change} />
    </Form.Item>
  </Form>);
  await act(async () => { fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "清空" })); });
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(screen.getAllByText("Ports不能为空").length).toBeGreaterThan(0);
  expect(guard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});

it("clears only the popup search query and keeps the committed selection", async () => {
  const onChange = vi.fn(), onClear = vi.fn(), onInputValueChange = vi.fn();
  render(<Select editMode="popup" defaultOpen filterable clearable={false} value="North"
    options={["North", "South"]} onChange={onChange} onClear={onClear}
    onInputValueChange={onInputValueChange} aria-label="Routes"/>);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.change(input, {target: {value: "South"}});
  expect(screen.queryByRole("option", {name: "North"})).toBeNull();
  fireEvent.click(screen.getByRole("button", {name: "清空搜索"}));
  expect(input.value).toBe("");
  expect(document.activeElement).toBe(input);
  expect(screen.getByRole("option", {name: "North"}).getAttribute("aria-selected")).toBe("true");
  expect(onInputValueChange.mock.calls.map(([query]) => query)).toEqual(["South", ""]);
  expect(onChange).not.toHaveBeenCalled();
  expect(onClear).not.toHaveBeenCalled();
});

it("replaces a queued remote popup search with the empty query", async () => {
  vi.useFakeTimers();
  try {
    const options = vi.fn<SelectOptionsLoader>(async () => ["North", "South"]);
    const search = vi.fn();
    render(<Select editMode="popup" defaultOpen filterable options={options} searchDelay={50}
      onSearch={search} aria-label="Routes" />);
    await act(async () => {});
    fireEvent.change(screen.getByRole("combobox"), {target: {value: "South"}});
    fireEvent.click(screen.getByRole("button", {name: "清空搜索"}));
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    expect(options.mock.calls.map(([query]) => query)).toEqual(["", ""]);
    expect(search).toHaveBeenCalledExactlyOnceWith("");
  } finally { vi.useRealTimers(); }
});

it("drops queued popup searches when a controlled open fieldset is disabled", async () => {
  vi.useFakeTimers();
  try {
    const load = vi.fn<SelectOptionsLoader>(async () => ["North", "South"]);
    const search = vi.fn();
    const draw = (disabled: boolean) => <fieldset disabled={disabled}>
      <Select editMode="popup" open filterable options={load}
        searchDelay={50} onSearch={search} aria-label="Routes" />
    </fieldset>;
    const view = render(draw(false));
    await act(async () => {});
    const baseline = load.mock.calls.length;
    const input = screen.getByRole("combobox");
    fireEvent.change(input, {target: {value: "North"}});
    view.rerender(draw(true));
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    expect(search).not.toHaveBeenCalled();
    expect(load).toHaveBeenCalledTimes(baseline);

    view.rerender(draw(false));
    await act(async () => {});
    fireEvent.change(screen.getByRole("combobox"), {target: {value: "South"}});
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    expect(search).toHaveBeenCalledExactlyOnceWith("South");
    expect(load.mock.calls.filter(([query]) => query !== "").map(([query]) => query)).toEqual(["South"]);
  } finally {
    vi.useRealTimers();
  }
});

it("pauses a popup loader while its fieldset is disabled and aborts an in-flight request", async () => {
  const load = vi.fn<SelectOptionsLoader>(() => new Promise(() => {}));
  const draw = (disabled: boolean) => <fieldset disabled={disabled}>
    <Select editMode="popup" open options={load} aria-label="Routes" />
  </fieldset>;
  const view = render(draw(true));
  expect(load).not.toHaveBeenCalled();

  view.rerender(draw(false));
  await act(async () => {});
  expect(load).toHaveBeenCalledTimes(1);
  const {signal} = load.mock.calls[0]![1];
  expect(signal.aborted).toBe(false);
  view.rerender(draw(true));
  await act(async () => {});
  expect(signal.aborted).toBe(true);
  expect(load).toHaveBeenCalledTimes(1);
});

it("ignores Enter when a popup key callback removes the highlighted option", async () => {
  const change = vi.fn();
  function Owner() {
    const [removed, setRemoved] = useState(false);
    return <Select editMode="popup" defaultOpen filterable options={removed ? ["South"] : ["North", "South"]}
      onValueChange={change} onKeyDown={event => {
        if (!removed && event.key === "Enter") flushSync(() => setRemoved(true));
      }} />;
  }
  render(<Owner />);
  const search = screen.getByRole("combobox");
  await act(async () => { fireEvent.keyDown(search, { key: "Enter" }); });
  expect(change).not.toHaveBeenCalled();
  await act(async () => { fireEvent.keyDown(search, { key: "Enter" }); });
  expect(change).toHaveBeenCalledExactlyOnceWith("South");
});

it("uses the cleared draft for subsequent popup choices and enforces the limit", async () => {
  const change = vi.fn();
  const exceeded = vi.fn();
  const cleared = vi.fn();
  const options = [
    { value: "one", label: "First" },
    { value: "two", label: "Second" },
    { value: "three", label: "Third" },
    { value: "locked", label: "Locked", disabled: true },
  ];
  render(<Select editMode="popup" defaultOpen multiple clearable limit={2}
    defaultValue={["one", "locked"]} options={options} aria-label="Routes"
    onClear={cleared} onChange={change} onExceedLimit={exceeded} />);
  const panel = within(screen.getByRole("dialog", { name: "Routes" }));
  const clear = panel.getByRole("button", { name: /清空|清除|clear/i });
  const second = panel.getByRole("option", { name: "Second" });
  const third = panel.getByRole("option", { name: "Third" });
  const confirm = panel.getByRole("button", { name: /确定|确认|confirm/i });

  await act(async () => {
    fireEvent.click(clear);
    fireEvent.click(second);
    fireEvent.click(third);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(confirm);
  });

  expect(cleared).toHaveBeenCalledExactlyOnceWith(expect.any(Event));
  expect(exceeded).toHaveBeenCalledExactlyOnceWith("three", expect.any(Event));
  expect(change).toHaveBeenCalledExactlyOnceWith(["locked", "two"], expect.any(Event));
});

it("discards an immediate popup clear when its empty factory replaces the selected value", () => {
  const publish = vi.fn();
  const options = [{ value: "first", label: "First" }, { value: "second", label: "Second" }];
  function Owner() {
    const [value, setValue] = useState("first");
    return <Select editMode="popup" open value={value} options={options} clearable needConfirm={false}
      emptyValue={() => { flushSync(() => setValue("second")); return null; }} onValueChange={publish} />;
  }
  const view = render(<Owner />);
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button", { name: "清空" }));
  expect(publish).not.toHaveBeenCalled();
  expect(view.container.querySelector(".mp-field-presentation__reference")?.textContent).toBe("Second");
});

it.each([
  { surface: "footer", controlled: false, locked: true, result: ["reserved"] },
  { surface: "details", controlled: true, locked: false, result: null },
])("resets the query when the popup $surface clears selected values", async ({ surface, controlled, locked, result }) => {
  const search = vi.fn(), queryChange = vi.fn(), published = vi.fn(), clear = vi.fn();
  const options = [
    {value: "harbor", label: "Harbor"},
    {value: "reserved", label: "Reserved", disabled: locked},
    {value: "quay", label: "Quay"},
  ];
  function Owner() {
    const [query, setQuery] = useState("");
    return <Select editMode="popup" defaultOpen multiple clearable aria-label="Routes"
      defaultValue={["harbor", "reserved"]} emptyValue={null} options={options}
      filterable={{retainInputValue: true}} inputValue={controlled ? query : undefined}
      searchDelay={10} onSearch={search} onInputValueChange={next => { queryChange(next); setQuery(next); }}
      onClear={clear} onValueChange={published} />;
  }

  vi.useFakeTimers();
  try {
    render(<Owner />);
    const panel = within(screen.getByRole("dialog", {name: "Routes"}));
    const field = panel.getByRole<HTMLInputElement>("combobox");
    fireEvent.change(field, {target: {value: "Har"}});
    await act(async () => vi.advanceTimersByTimeAsync(10));
    expect(search).toHaveBeenCalledExactlyOnceWith("Har");
    expect(panel.queryByRole("option", {name: "Quay"})).toBeNull();

    let actions = panel;
    if (surface === "details") {
      fireEvent.click(panel.getByRole("button", {name: /2/}));
      actions = within(screen.getByRole("dialog", {name: /2/}));
    }
    fireEvent.click(actions.getByRole("button", {name: /^(清空|清除|clear)$/i}));
    expect(field.value).toBe("");
    expect(queryChange.mock.calls).toEqual([["Har"], [""]]);
    expect(panel.getByRole("option", {name: "Quay"})).toBeTruthy();
    expect(clear).toHaveBeenCalledExactlyOnceWith(expect.any(Event));
    expect(published).not.toHaveBeenCalled();
    await act(async () => vi.advanceTimersByTimeAsync(20));
    expect(search).toHaveBeenCalledExactlyOnceWith("Har");

    await act(async () => { fireEvent.click(actions.getByRole("button", {name: /确定|确认|confirm/i})); });
    expect(published).toHaveBeenCalledExactlyOnceWith(result);
  } finally {
    vi.useRealTimers();
  }
});

it.each([
  ["footer", "emptyValue"], ["details", "emptyValue"],
  ["footer", "onClear"], ["details", "onClear"],
] as const)("keeps the updated Select draft when %s clears through %s", async (surface, callback) => {
  const selected = vi.fn(), cleared = vi.fn(), queryChanged = vi.fn();
  function Owner() {
    const [value, setValue] = useState(["north"]);
    const [query, setQuery] = useState("Har");
    return <Select editMode="popup" open multiple clearable needConfirm aria-label="Routes"
      value={value} options={[{ value: "north", label: "Harbor North" }, { value: "south", label: "Harbor South" }]}
      filterable={{ retainInputValue: true }} inputValue={query}
      onInputValueChange={next => { queryChanged(next); setQuery(next); }}
      onValueChange={selected} onClear={event => {
        cleared(event);
        if (callback === "onClear") flushSync(() => setValue(["south"]));
      }}
      emptyValue={() => {
        if (callback === "emptyValue") flushSync(() => setValue(["south"]));
        return [];
      }} />;
  }
  render(<Owner />);
  const panel = within(screen.getByRole("dialog", { name: "Routes" }));
  let actions = panel;
  if (surface === "details") {
    fireEvent.click(panel.getByRole("button", { name: "已选 1 个" }));
    actions = within(screen.getByRole("dialog", { name: "已选 1 个" }));
  }
  await act(async () => { fireEvent.click(actions.getByRole("button", { name: "清空" })); });
  expect(cleared).toHaveBeenCalledTimes(callback === "onClear" ? 1 : 0);
  expect(queryChanged.mock.calls).toEqual(callback === "onClear" ? [[""]] : []);
  const dialog = within(screen.getByRole("dialog", { name: "Routes" }));
  expect(dialog.getByRole("option", { name: "Harbor South" }).getAttribute("aria-selected")).toBe("true");
  await act(async () => { fireEvent.click(dialog.getByRole("button", { name: /确认|确定|Confirm/i })); });
  expect(selected).not.toHaveBeenCalled();
});

it.each(["footer", "details"] as const)("keeps options disabled by the %s clear factory", async surface => {
  const updated = vi.fn(), clear = vi.fn();
  function Owner() {
    const [disabled, setDisabled] = useState(false);
    return <Select editMode="popup" open multiple needConfirm clearable aria-label="Routes"
      options={[{ value: "north", label: "North", disabled }, { value: "south", label: "South" }]}
      defaultValue={["north", "south"]} onValueChange={updated} onClear={clear}
      emptyValue={() => { flushSync(() => setDisabled(true)); return null; }} />;
  }
  const view = render(<Owner />);
  const panel = within(view.getByRole("dialog", { name: "Routes" }));
  let actions = panel;
  if (surface === "details") {
    fireEvent.click(panel.getByRole("button", { name: "已选 2 个" }));
    actions = within(view.getByRole("dialog", { name: "已选 2 个" }));
  }
  fireEvent.click(actions.getByRole("button", { name: "清空" }));
  expect(clear).toHaveBeenCalledOnce();
  expect(panel.getByRole("option", { name: "North" }).getAttribute("aria-selected")).toBe("true");
  expect(panel.getByRole("option", { name: "South" }).getAttribute("aria-selected")).toBe("false");
  if (surface === "details") actions = within(view.getByRole("dialog", { name: "已选 1 个" }));
  await act(async () => { fireEvent.click(actions.getByRole("button", { name: /确认|确定|Confirm/i })); });
  expect(updated).toHaveBeenCalledExactlyOnceWith(["north"]);
});
