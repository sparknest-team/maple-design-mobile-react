import { flushSync } from "react-dom";
import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { TimeRangePicker } from "..";

afterEach(() => {cleanup(); vi.useRealTimers();});

it.each(["readonly", "model", "confirmation"] as const)("uses the current %s after a synchronous selection callback", changed => {
  const initial = ["09:00", "18:00"];
  const replacement = ["07:00", "17:00"];
  const update = vi.fn(), change = vi.fn(), confirm = vi.fn();
  const select = vi.fn(() => flushSync(() => view.rerender(panel(true))));
  function panel(afterSelection = false) {
    return <TimeRangePicker format="HH:mm" step={{ minute: 15 }} showNowButton={false}
      value={afterSelection && changed === "model" ? replacement : initial}
      readOnly={afterSelection && changed === "readonly"}
      disableConfirm={!(afterSelection && changed === "confirmation")}
      onSelect={select} onValueChange={update} onChange={change} onConfirm={confirm} />;
  }
  const view = render(panel());
  const option = view.getAllByRole("listbox")[3];
  fireEvent.keyDown(option, { key: "ArrowDown" });
  expect(select.mock.calls).toHaveLength(1);
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
});

it("waits for confirmation when the Now callback immediately edits a wheel", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 2, 9, 0));
  const selected = vi.fn(), changed = vi.fn();
  const view = render(<TimeRangePicker format="HH:mm" step={{ minute: 15 }}
    defaultValue={["09:00", "18:00"]} disableConfirm onChange={changed}
    onSelect={value => {
      selected(value);
      if (value[0] === "09:00" && value[1] === "18:00") fireEvent.keyDown(view.getAllByRole("listbox")[1], { key: "ArrowDown" });
    }}
    renderActions={actions => <>
      <button onClick={actions.selectNow}>Use current time</button>
      <button onClick={actions.confirm}>Save time</button>
    </>} />);
  fireEvent.click(view.getByRole("button", { name: "Use current time" }));
  expect(selected.mock.calls).toEqual([[["09:00", "18:00"]], [["09:15", "18:00"]]]);
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", { name: "Save time" }));
  expect(changed.mock.calls.map(([value]) => value)).toEqual([["09:15", "18:00"]]);
});

it.each([
  [false, [["09:00", "18:15"]], ["09:00", "13:30"]],
  [true, [["09:00", "18:15"], ["09:15", "18:15"]], ["13:30", "18:15"]],
] as const)("uses the latest endpoint for Now after editing the end (also edits the start: %s)", (editStart, drafts, expected) => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 2, 13, 30));
  const selected = vi.fn(), changed = vi.fn();
  let selectNow: (() => boolean) | undefined;
  const view = render(<TimeRangePicker format="HH:mm" step={{ minute: 15 }}
    defaultValue={["09:00", "18:00"]} onChange={changed}
    onSelect={value => {
      selected(value);
      if (selected.mock.calls.length === 1 && editStart) {
        fireEvent.keyDown(view.getAllByRole("listbox")[1], { key: "ArrowDown" });
      } else if (selected.mock.calls.length === drafts.length) {
        selectNow?.();
      }
    }}
    renderActions={actions => {
      selectNow = actions.selectNow;
      return <button onClick={actions.confirm}>Save time</button>;
    }} />);
  fireEvent.keyDown(view.getAllByRole("listbox")[3], { key: "ArrowDown" });
  expect(selected.mock.calls.map(([value]) => value)).toEqual([...drafts, expected]);
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", { name: "Save time" }));
  expect(changed.mock.calls.map(([value]) => value)).toEqual([expected]);
});

it("confirms the newly selected time when called synchronously from onSelect", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 2, 13, 30));
  const change = vi.fn(), confirmed = vi.fn(), accepted = vi.fn();
  let confirm: (() => boolean) | undefined;
  const view = render(<TimeRangePicker defaultValue={["09:00", "18:00"]} format="HH:mm" step={{ minute: 15 }}
    onChange={change} onConfirm={confirmed}
    onSelect={() => accepted(confirm?.())}
    renderActions={actions => <button onClick={() => {
      confirm = actions.confirm;
      actions.selectNow();
    }}>Use and save current time</button>} />);
  fireEvent.click(view.getByRole("button", { name: "Use and save current time" }));
  expect(accepted.mock.calls).toEqual([[true]]);
  expect(change.mock.calls.map(([value]) => value)).toEqual([["13:30", "18:00"]]);
  expect(confirmed.mock.calls.map(([value]) => value)).toEqual([["13:30", "18:00"]]);
});

it("commits only the newer selection when the callback selects another time", () => {
  const update = vi.fn(), change = vi.fn();
  const selections: Array<(string | undefined)[]> = [];
  const view = render(<TimeRangePicker value={["09:00", "18:00"]} format="HH:mm"
    step={{ minute: 15 }} disableConfirm showNowButton={false}
    onSelect={next => {
      selections.push(next);
      if (next[1] === "18:15") pickMinute("45");
    }}
    onValueChange={update} onChange={change} />);
  function pickMinute(minute: string) {
    const list = view.getAllByRole("listbox")[3];
    fireEvent.keyDown(list, { key: minute === "45" ? "End" : "ArrowDown" });
  }
  pickMinute("15");
  expect(selections).toEqual([["09:00", "18:15"], ["09:00", "18:45"]]);
  expect(update).toHaveBeenCalledExactlyOnceWith(["09:00", "18:45"]);
  expect(change).toHaveBeenCalledTimes(1);
});

it("initializes a missing endpoint from its partner and commits the visible pair", () => {
  const change = vi.fn(), select = vi.fn();
  const update = vi.fn((pair: string[]) => { pair.reverse(); });
  const view = render(<TimeRangePicker format="HH:mm" onValueChange={update} defaultValue={[undefined,"13:45"]} step={{minute:15}}
    showNowButton={false} onSelect={select} onChange={change}/>);
  expect(view.getAllByRole("listbox")).toHaveLength(4);
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", {name: "确认"}));
  expect(update).toHaveBeenCalledOnce();
  expect(update).toHaveBeenCalledBefore(change);
  expect(change.mock.calls).toEqual([[["13:45","13:45"],[expect.any(Date),expect.any(Date)]]]);
});

it("keeps an invalid draft editable and changes its feedback and commit eligibility when overnight is allowed", () => {
  const select = vi.fn(), confirm = vi.fn();
  const props = {defaultValue:["18:00","18:00"], format:"HH:mm", showNowButton:false, onSelect:select, onConfirm:confirm};
  const view = render(<TimeRangePicker {...props}/>);
  fireEvent.keyDown(view.getAllByRole("listbox")[0],{key:"ArrowDown"});
  expect(select.mock.calls[0][0]).toEqual(["19:00","18:00"]);
  expect(view.getByRole("alert").textContent).toBeTruthy();
  expect((view.getByRole("button", {name: "确认"}) as HTMLButtonElement).disabled).toBe(true);
  view.rerender(<TimeRangePicker {...props} showNextDay/>);
  expect(view.queryByRole("alert")).toBeNull();
  expect(view.getByRole("status").textContent).toBeTruthy();
  fireEvent.click(view.getByRole("button", {name: "确认"}));
  expect(confirm.mock.calls[0][0]).toEqual(["19:00","18:00"]);
});

it("targets Now to the focused endpoint and waits for explicit confirmation in immediate mode", () => {
  vi.useFakeTimers({toFake:["Date"]}); vi.setSystemTime(new Date(2026,11,2,17,22));
  const change = vi.fn(), select=vi.fn();
  const view = render(<TimeRangePicker defaultValue={["09:00","10:00"]} format="HH:mm" disableConfirm
    onChange={change} onSelect={select}/>);
  fireEvent.focusIn(view.getAllByRole("listbox")[3]);
  fireEvent.click(view.getByRole("button", {name: "结束时间此刻"}));
  expect(select.mock.calls[0][0]).toEqual(["09:00","17:22"]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(view.getAllByRole("listbox")[3],{key:"ArrowDown"});
  fireEvent.click(view.getByRole("button", {name: "确认"}));
  expect(change.mock.calls[0][0]).toEqual(["09:00","17:23"]);
});

it("preserves uncommitted wheel edits through equivalent controlled rerenders and rejects disabled pairs", () => {
  const confirm=vi.fn();
  const props={format:"HH:mm",showNowButton:false,onConfirm:confirm};
  const view=render(<TimeRangePicker {...props} value={["09:00","10:00"]}/>);
  fireEvent.keyDown(view.getAllByRole("listbox")[3],{key:"ArrowDown"});
  view.rerender(<TimeRangePicker {...props} value={["09:00","10:00"]}/>);
  fireEvent.click(view.getByRole("button", {name: "确认"}));
  expect(confirm.mock.calls[0][0]).toEqual(["09:00","10:01"]);
  view.rerender(<TimeRangePicker {...props} value={["14:00","16:00"]} disabledHours={()=>[14]}/>);
  expect((view.getByRole("button", {name: "确认"}) as HTMLButtonElement).disabled).toBe(true);
});

it("preserves the inactive endpoint and draft when grouping changes before confirmation", () => {
  const change=vi.fn(), select=vi.fn();
  const props={defaultValue:["09:10:20","18:30:40"],showNowButton:false,onChange:change,onSelect:select};
  const view=render(<TimeRangePicker {...props} rangeGrouping="endpoint"/>);
  const endpoints=view.container.querySelectorAll(".mp-time-range-picker__endpoint");
  expect(view.getAllByRole("listbox")).toHaveLength(3);
  fireEvent.click(endpoints[1]);
  expect(endpoints[1].getAttribute("aria-pressed")).toBe("true");
  expect(select).not.toHaveBeenCalled();
  fireEvent.keyDown(view.getAllByRole("listbox")[1],{key:"ArrowDown"});
  expect(select.mock.calls.at(-1)?.[0]).toEqual(["09:10:20","18:31:40"]);
  view.rerender(<TimeRangePicker {...props} rangeGrouping="part"/>);
  expect(view.getAllByRole("listbox")).toHaveLength(6);
  const captions = view.container.querySelector(".mp-time-range-picker__captions")!;
  expect(Array.from(captions.querySelectorAll("dd"), el => el.textContent)).toEqual(["09:10:20", "18:31:40"]);
  expect(captions.querySelector("button, [tabindex]")).toBeNull();
  fireEvent.click(captions.querySelector("dt")!);
  expect(captions.querySelector("[aria-current=true] dd")?.textContent).toBe("18:31:40");
  fireEvent.focus(view.getAllByRole("listbox")[0]);
  expect(captions.querySelector("[aria-current=true] dd")?.textContent).toBe("09:10:20");
  expect(select).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", {name: "确认"}));
  expect(change.mock.calls[0][0]).toEqual(["09:10:20","18:31:40"]);
});

it("stages Now on the active side after a controlled reset without filling the other endpoint", () => {
  vi.useFakeTimers({toFake: ["Date"]});
  vi.setSystemTime(new Date(2026, 11, 2, 17, 22));
  const select = vi.fn(), change = vi.fn(), confirm = vi.fn();
  const panel = (value: string[]) => <TimeRangePicker rangeGrouping="endpoint" disableConfirm
    value={value} format="HH:mm" onSelect={select} onChange={change} onConfirm={confirm}/>;
  const view = render(panel(["09:00", "18:00"]));
  view.rerender(panel([]));
  fireEvent.click(view.container.querySelector('button[aria-description="结束时间"]')!);
  fireEvent.click(view.getByRole("button", {name: "结束时间此刻"}));
  expect(select.mock.lastCall).toEqual([[undefined, "17:22"], [undefined, expect.any(Date)]]);
  const save = view.getByRole("button", {name: "确认"}) as HTMLButtonElement;
  expect(save.disabled).toBe(true);
  fireEvent.click(view.container.querySelector('button[aria-description="开始时间"]')!);
  fireEvent.click(view.getByRole("button", {name: "开始时间此刻"}));
  expect(save.disabled).toBe(false);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(save);
  expect(change.mock.lastCall?.[0]).toEqual(["17:22", "17:22"]);
  expect(confirm).toHaveBeenCalledOnce();
});

it("moves focus from a nested end-wheel option into the start wheels in RTL without selecting", () => {
  const select = vi.fn(), change = vi.fn();
  const view = render(<TimeRangePicker dir="rtl" defaultValue={["09:00", "18:00"]}
    format="HH:mm" onSelect={select} onChange={change}/>);
  const [, startMinutes, endHours] = view.getAllByRole("listbox");
  const text = endHours.querySelector('[aria-selected="true"] .mp-picker__text')!;
  fireEvent.keyDown(text, {key: "ArrowRight"});
  expect(document.activeElement).toBe(startMinutes);
  expect(view.getByRole("button", {name: "开始时间此刻"})).toBeTruthy();
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});

it("clears an external replacement without restoring the old uncontrolled default", () => {
  const change = vi.fn(), select = vi.fn(), confirm = vi.fn();
  const panel = (value?: string[]) => <TimeRangePicker defaultValue={["08:00", "09:00"]} value={value}
    format="HH:mm" showNowButton={false} onChange={change} onSelect={select} onConfirm={confirm}/>;
  const view = render(panel());
  const save = view.getByRole("button", {name: "确认"}) as HTMLButtonElement;
  expect(save.disabled).toBe(false);
  view.rerender(panel(["14:30", "15:30"]));
  view.rerender(panel());
  expect(save.disabled).toBe(true);
  fireEvent.click(save);
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
  fireEvent.keyDown(view.getAllByRole("listbox")[2], {key: "ArrowDown"});
  expect(select).toHaveBeenCalledOnce();
  expect(save.disabled).toBe(false);
  fireEvent.click(save);
  expect(change.mock.lastCall?.[0]).toEqual(select.mock.lastCall?.[0]);
});

it("replaces a pending edit when a controlled range changes in place", () => {
  const confirm = vi.fn(), change = vi.fn();
  const times = [new Date(2026, 11, 2, 9, 10), new Date(2026, 11, 2, 18, 30)];
  const panel = () => <TimeRangePicker value={times} format="HH:mm" showNowButton={false}
    onConfirm={confirm} onChange={change}/>;
  const view = render(panel());
  fireEvent.keyDown(view.getAllByRole("listbox")[1], {key:"ArrowDown"});
  times[1].setHours(19, 45);
  view.rerender(panel());
  fireEvent.click(view.getByRole("button", {name: "确认"}));
  expect(confirm.mock.lastCall?.[0]).toEqual(["09:10", "19:45"]);
  expect(change).not.toHaveBeenCalled();
});

it("finishes an end-wheel click across a clock tick while preserving the start", () => {
  vi.useFakeTimers();
  const select = vi.fn(), change = vi.fn();
  const view = render(<TimeRangePicker format="HH:mm" defaultValue={["09:00", "18:30"]}
    onSelect={select} onChange={change} />);
  act(() => vi.advanceTimersByTime(900));
  fireEvent.click(within(view.getAllByRole("listbox")[3]).getByRole("option", {name: "31"}));
  act(() => vi.advanceTimersByTime(100));
  act(() => vi.advanceTimersByTime(200));
  expect(select.mock.lastCall?.[0]).toEqual(["09:00", "18:31"]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", {name: "确认"}));
  expect(change.mock.lastCall?.[0]).toEqual(["09:00", "18:31"]);
});

it("refreshes Now immediately when a read-only panel becomes editable in a different hour", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 4, 9, 55));
  const select = vi.fn();
  const panel = (readOnly: boolean) => <TimeRangePicker format="HH:mm" defaultValue={["08:00", "12:00"]}
    disabledHours={() => [9, 11]} readOnly={readOnly} onSelect={select} />;
  const view = render(panel(true));
  vi.setSystemTime(new Date(2026, 11, 4, 10, 5));
  view.rerender(panel(false));
  const now = view.getByRole("button", { name: "开始时间此刻" }) as HTMLButtonElement;
  expect(now.disabled).toBe(false);
  fireEvent.click(now);
  expect(select.mock.calls[0][0]).toEqual(["10:05", "12:00"]);
  view.rerender(panel(true));
  vi.setSystemTime(new Date(2026, 11, 4, 11, 5));
  view.rerender(panel(false));
  expect(now.disabled).toBe(true);
  fireEvent.click(now);
  expect(select).toHaveBeenCalledTimes(1);
});

it("treats an explicitly empty picker value as controlled", () => {
  const update = vi.fn();
  const panel = (value: string[] | undefined, readOnly = false) => (
    <TimeRangePicker value={value} defaultValue={["12:30", "17:15"]} readOnly={readOnly}
      format="HH:mm" min="09:00" showNowButton={false} onValueChange={update}
      renderActions={({ value, confirm, canConfirm }) => <>
        <output data-testid="draft">{value?.join("–") ?? "empty"}</output>
        <button disabled={!canConfirm} onClick={confirm}>Save time</button>
      </>} />
  );
  const view = render(panel(undefined, true));
  const draft = () => view.getByTestId("draft").textContent;
  const save = () => fireEvent.click(view.getByRole("button", { name: "Save time" }));

  expect(draft()).toBe("empty");
  view.rerender(panel(undefined));
  const initialDraft = ["09:00", "09:00"];
  expect(draft()).toBe(initialDraft.join("–"));
  save();
  save();
  expect(update.mock.calls).toEqual([[initialDraft], [initialDraft]]);

  const accepted = ["13:45", "18:00"];
  view.rerender(panel(accepted));
  expect(draft()).toBe(accepted.join("–"));
  view.rerender(panel(undefined));
  expect(draft()).toBe("empty");
  expect(update).toHaveBeenCalledTimes(2);
});
