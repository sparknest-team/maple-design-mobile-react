import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { TimePicker } from "..";
import { LocaleProvider } from "../../locale-provider/LocaleProvider";

afterEach(() => { cleanup(); vi.useRealTimers(); });

it("waits for confirmation when the Now callback immediately edits a wheel", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 2, 9, 0));
  const selected = vi.fn(), changed = vi.fn();
  const view = render(<TimePicker format="HH:mm" step={{ minute: 15 }}
    defaultValue="09:00" disableConfirm onChange={changed}
    onSelect={value => {
      selected(value);
      if (value === "09:00") fireEvent.keyDown(view.getAllByRole("listbox")[1], { key: "ArrowDown" });
    }}
    renderActions={actions => <>
      <button onClick={actions.selectNow}>Use current time</button>
      <button onClick={actions.confirm}>Save time</button>
    </>} />);
  fireEvent.click(view.getByRole("button", { name: "Use current time" }));
  expect(selected.mock.calls).toEqual([["09:00"], ["09:15"]]);
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", { name: "Save time" }));
  expect(changed.mock.calls.map(([value]) => value)).toEqual(["09:15"]);
});

it("confirms the newly selected time when called synchronously from onSelect", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 2, 13, 30));
  const change = vi.fn(), confirmed = vi.fn(), accepted = vi.fn();
  let confirm: (() => boolean) | undefined;
  const view = render(<TimePicker defaultValue="09:00" format="HH:mm" step={{ minute: 15 }}
    onChange={change} onConfirm={confirmed}
    onSelect={() => accepted(confirm?.())}
    renderActions={actions => <button onClick={() => {
      confirm = actions.confirm;
      actions.selectNow();
    }}>Use and save current time</button>} />);
  fireEvent.click(view.getByRole("button", { name: "Use and save current time" }));
  expect(accepted.mock.calls).toEqual([[true]]);
  expect(change.mock.calls.map(([value]) => value)).toEqual(["13:30"]);
  expect(confirmed.mock.calls.map(([value]) => value)).toEqual(["13:30"]);
});

it("stages the first allowed time silently and commits the wheel value with its local date", () => {
  const select = vi.fn(), change = vi.fn(), confirm = vi.fn();
  const update = vi.fn();
  const view = render(<LocaleProvider messages={{"zh-CN": {datePickerColumnMinute: "Minute", pickerConfirmButtonText: "Save"}}}>
    <TimePicker format="HH:mm" min="09:15" max="09:45" step={{minute:15}}
      onSelect={select} onValueChange={update} onChange={change} onConfirm={confirm}/>
  </LocaleProvider>);
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(view.getByRole("listbox", {name:"Minute"}), {key:"ArrowDown"});
  expect(select).toHaveBeenCalledWith("09:30", expect.any(Date));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", {name:"Save"}));
  expect(change).toHaveBeenCalledWith("09:30", expect.any(Date));
  expect(change.mock.calls[0][1].getMinutes()).toBe(30);
  fireEvent.click(view.getByRole("button", {name:"Save"}));
  expect(update).toHaveBeenCalledExactlyOnceWith("09:30");
  expect(update).toHaveBeenCalledBefore(change);
  expect(change).toHaveBeenCalledTimes(1);
  expect(confirm).toHaveBeenCalledTimes(2);
});

it("requires confirmation after Now, including subsequent wheel changes in immediate mode", () => {
  vi.useFakeTimers({toFake:["Date"]});
  vi.setSystemTime(new Date(2026, 11, 2, 13, 20));
  const change = vi.fn(), select = vi.fn();
  const view = render(<TimePicker format="HH:mm" disableConfirm defaultValue="10:00" onChange={change} onSelect={select}/>);
  fireEvent.click(view.getByRole("button"));
  expect(select).toHaveBeenCalledWith("13:20", expect.any(Date));
  fireEvent.keyDown(view.getAllByRole("listbox")[1], {key:"ArrowDown"});
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.getAllByRole("button")[1]);
  expect(change).toHaveBeenCalledWith("13:21", expect.any(Date));
  fireEvent.keyDown(view.getAllByRole("listbox")[1], {key:"ArrowDown"});
  expect(change).toHaveBeenCalledWith("13:22", expect.any(Date));
});

it("blocks unavailable or read-only drafts and follows a controlled replacement", () => {
  const change = vi.fn(), confirm = vi.fn();
  const base = {format:"HH:mm", showNowButton:false, onChange:change, onConfirm:confirm};
  const view = render(<TimePicker {...base} disabledHours={() => Array.from({length:24}, (_,i)=>i)}/>);
  expect((view.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
  view.rerender(<TimePicker {...base} value="12:20" readOnly/>);
  fireEvent.keyDown(view.getAllByRole("listbox")[1], {key:"ArrowDown"});
  expect((view.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
  view.rerender(<TimePicker {...base} value="14:15"/>);
  fireEvent.click(view.getByRole("button"));
  expect(confirm).toHaveBeenCalledWith("14:15", expect.any(Date));
  expect(change).not.toHaveBeenCalled();
});

it("moves focus across visible RTL columns without changing the draft", () => {
  const select = vi.fn();
  const view = render(<TimePicker dir="rtl" onSelect={select} timeFields={["second","minute"]}/>);
  const [second, minute] = view.getAllByRole("listbox");
  second.focus();
  fireEvent.keyDown(second, {key:"ArrowLeft"});
  expect(document.activeElement).toBe(minute);
  fireEvent.keyDown(minute, {key:"ArrowRight"});
  expect(document.activeElement).toBe(second);
  expect(select).not.toHaveBeenCalled();
});

it("clears an external replacement without restoring the old uncontrolled default", () => {
  const change = vi.fn(), select = vi.fn(), confirm = vi.fn();
  const panel = (value?: string) => <TimePicker defaultValue={"08:00"} value={value}
    format="HH:mm" showNowButton={false} onChange={change} onSelect={select} onConfirm={confirm}/>;
  const view = render(panel());
  const save = view.getByRole("button") as HTMLButtonElement;
  expect(save.disabled).toBe(false);
  view.rerender(panel("14:30"));
  view.rerender(panel());
  expect(save.disabled).toBe(true);
  fireEvent.click(save);
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
  fireEvent.keyDown(view.getAllByRole("listbox")[0], {key: "ArrowDown"});
  expect(select).toHaveBeenCalledOnce();
  expect(save.disabled).toBe(false);
  fireEvent.click(save);
  expect(change.mock.lastCall?.[0]).toEqual(select.mock.lastCall?.[0]);
});

it("keeps a pending edit for an equivalent Date and follows a changed timestamp on the same object", () => {
  const confirm = vi.fn();
  const input = new Date(2026, 11, 2, 9, 10);
  const panel = (value: Date) => <TimePicker value={value} format="HH:mm" showNowButton={false} onConfirm={confirm}/>;
  const view = render(panel(input));
  fireEvent.keyDown(view.getAllByRole("listbox")[1], {key:"ArrowDown"});
  view.rerender(panel(new Date(input)));
  fireEvent.click(view.getByRole("button"));
  expect(confirm.mock.lastCall?.[0]).toBe("09:11");
  view.rerender(panel(input));
  input.setHours(15, 30);
  view.rerender(panel(input));
  fireEvent.click(view.getByRole("button"));
  expect(confirm.mock.lastCall?.[0]).toBe("15:30");
});

it("moves across columns inside a shadow host without consuming boundary or IME keys", () => {
  const host = document.createElement("section");
  const shadow = host.attachShadow({ mode: "open" });
  const mount = document.createElement("div");
  shadow.append(mount);
  document.body.append(host);
  const change = vi.fn();
  const view = render(<TimePicker timeFields={["hour","minute"]} onSelect={change}/>, { container: mount, baseElement: mount });
  try {
    const [first, second] = view.getAllByRole("listbox");
    const from = first!, to = second!;
    host.dir = "rtl";
    from.focus();
    expect(fireEvent.keyDown(from, { key: "ArrowRight" })).toBe(true);
    expect(fireEvent.keyDown(from, { key: "ArrowLeft", keyCode: 229 })).toBe(true);
    expect(shadow.activeElement).toBe(from);
    expect(fireEvent.keyDown(from, { key: "ArrowLeft" })).toBe(false);
    expect(shadow.activeElement).toBe(to);
    host.dir = "ltr";
    fireEvent.keyDown(to, { key: "ArrowLeft" });
    expect(shadow.activeElement).toBe(from);
    expect(change).not.toHaveBeenCalled();
  } finally {
    view.unmount();
    host.remove();
  }
});

it("keeps an animated wheel selection through the Now clock refresh", () => {
  vi.useFakeTimers();
  const change = vi.fn();
  const view = render(<TimePicker format="HH:mm" defaultValue="09:30" disableConfirm onChange={change} />);
  act(() => vi.advanceTimersByTime(900));
  fireEvent.click(within(view.getAllByRole("listbox")[1]).getByRole("option", { name: "31" }));
  act(() => vi.advanceTimersByTime(100));
  expect(change).not.toHaveBeenCalled();
  act(() => vi.advanceTimersByTime(200));
  expect(change).toHaveBeenCalledExactlyOnceWith("09:31", expect.any(Date));
});

it("cancels an animated selection when the target minute becomes disabled", () => {
  vi.useFakeTimers();
  const change = vi.fn();
  const panel = (blocked: number[]) => <TimePicker format="HH:mm" defaultValue="09:30"
    disabledMinutes={() => blocked} disableConfirm onChange={change}/>;
  const view = render(panel([]));
  const minutes = view.getAllByRole("listbox")[1];
  fireEvent.click(within(minutes).getByRole("option", {name: "31"}));
  view.rerender(panel([31]));
  act(() => vi.advanceTimersByTime(300));
  expect(change).not.toHaveBeenCalled();
  expect(within(minutes).getByRole("option", {name: "30"}).getAttribute("aria-selected")).toBe("true");
});

it("keeps surviving wheel options attached to their values when a disabled minute is hidden", () => {
  vi.useFakeTimers();
  const select = vi.fn(), change = vi.fn();
  const panel = (blocked: number[]) => <TimePicker format="HH:mm" defaultValue="09:45"
    step={{minute:15}} hideDisabledOptions disabledMinutes={() => blocked} disableConfirm
    onSelect={select} onChange={change}/>;
  const view = render(panel([]));
  const minutes = view.getAllByRole("listbox")[1];
  const option = (name: string) => within(minutes).getByRole("option", {name});
  const retired = option("15");
  const surviving = option("30");
  act(() => minutes.focus());

  view.rerender(panel([15]));
  fireEvent.click(retired);
  act(() => vi.advanceTimersByTime(300));
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(option("30")).toBe(surviving);
  expect(document.activeElement).toBe(minutes);
  expect(minutes.getAttribute("aria-activedescendant")).toBe(option("45").id);

  fireEvent.click(surviving);
  act(() => vi.advanceTimersByTime(300));
  expect(select).toHaveBeenCalledExactlyOnceWith("09:30", expect.any(Date));
  expect(change).toHaveBeenCalledExactlyOnceWith("09:30", expect.any(Date));
});

it("refreshes Now immediately when a read-only panel becomes editable in a different hour", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 4, 9, 55));
  const select = vi.fn();
  const panel = (readOnly: boolean) => <TimePicker format="HH:mm" defaultValue={"08:00"}
    disabledHours={() => [9, 11]} readOnly={readOnly} onSelect={select} />;
  const view = render(panel(true));
  vi.setSystemTime(new Date(2026, 11, 4, 10, 5));
  view.rerender(panel(false));
  const now = view.getByRole("button", { name: "此刻" }) as HTMLButtonElement;
  expect(now.disabled).toBe(false);
  fireEvent.click(now);
  expect(select.mock.calls[0][0]).toEqual("10:05");
  view.rerender(panel(true));
  vi.setSystemTime(new Date(2026, 11, 4, 11, 5));
  view.rerender(panel(false));
  expect(now.disabled).toBe(true);
  fireEvent.click(now);
  expect(select).toHaveBeenCalledTimes(1);
});

it("revalidates a pending time against changed step and disabled-hour rules", () => {
  const update = vi.fn(), confirm = vi.fn(), select = vi.fn();
  const picker = (coarse: boolean, blocked: boolean) => <TimePicker format="HH:mm" value="09:30"
    step={{ minute: coarse ? 30 : 15 }} disabledHours={() => blocked ? [9] : []}
    onValueChange={update} onSelect={select} onConfirm={confirm}
    renderActions={scope => <button disabled={!scope.canConfirm} onClick={scope.confirm}>Save</button>} />;
  const view = render(picker(false, false));
  fireEvent.keyDown(view.getAllByRole("listbox")[1], { key: "ArrowUp" });
  expect(select).toHaveBeenCalledExactlyOnceWith("09:15", expect.any(Date));
  expect(update).not.toHaveBeenCalled();

  for (const [coarse, blocked] of [[true, false], [false, true]] as const) {
    view.rerender(picker(coarse, blocked));
    const save = view.getByRole("button", { name: "Save" });
    expect(save.hasAttribute("disabled")).toBe(true);
    fireEvent.click(save);
    expect(update).not.toHaveBeenCalled();
    expect(confirm).not.toHaveBeenCalled();
  }
  view.rerender(picker(false, false));
  fireEvent.click(view.getByRole("button", { name: "Save" }));
  expect(update).toHaveBeenCalledExactlyOnceWith("09:15");
  expect(confirm).toHaveBeenCalledExactlyOnceWith("09:15", expect.any(Date));
});

it("treats an explicitly empty picker value as controlled", () => {
  const update = vi.fn();
  const panel = (value: string | undefined, readOnly = false) => (
    <TimePicker value={value} defaultValue={"12:30"} readOnly={readOnly}
      format="HH:mm" min="09:00" showNowButton={false} onValueChange={update}
      renderActions={({ value, confirm, canConfirm }) => <>
        <output data-testid="draft">{value === undefined ? "empty" : String(value)}</output>
        <button disabled={!canConfirm} onClick={confirm}>Save time</button>
      </>} />
  );
  const view = render(panel(undefined, true));
  const draft = () => view.getByTestId("draft").textContent;
  const save = () => fireEvent.click(view.getByRole("button", { name: "Save time" }));

  expect(draft()).toBe("empty");
  view.rerender(panel(undefined));
  const initialDraft = "09:00";
  expect(draft()).toBe(initialDraft);
  save();
  save();
  expect(update.mock.calls).toEqual([[initialDraft], [initialDraft]]);

  const accepted = "13:45";
  view.rerender(panel(accepted));
  expect(draft()).toBe(accepted);
  view.rerender(panel(undefined));
  expect(draft()).toBe("empty");
  expect(update).toHaveBeenCalledTimes(2);
});
