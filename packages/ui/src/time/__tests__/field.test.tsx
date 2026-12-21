import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useState } from "react";
import { flushSync } from "react-dom";
import { Time } from "../Time";
import { TimeRange } from "../../time-range";
import { Date as DateField } from "../../date";
import { DateRange } from "../../date-range";
afterEach(() => { cleanup(); vi.useRealTimers(); });

it.each([Time, TimeRange])("keeps its own trigger while forwarding popup presentation and notifications", Field => {
  const renderReference = vi.fn(() => <button>Replacement</button>);
  const onOpenChange = vi.fn(), onOpen = vi.fn(), onClose = vi.fn();
  const legacy = { renderReference, onOpen, onClose, popupClass: ["delivery-popup", { compact: true }] };
  const popupProps = legacy as Omit<typeof legacy, "renderReference">;
  const view = render(<Field editMode="direct" popupContainer={false} popupProps={popupProps} onOpenChange={onOpenChange} />);
  expect(renderReference).not.toHaveBeenCalled();
  const field = view.getAllByRole("combobox")[0]!;
  fireEvent.keyDown(field, { key: "ArrowDown" });
  const panel = view.getByRole("dialog");
  expect(panel.closest(".mp-time-field-popover.delivery-popup.compact")).toBeTruthy();
  fireEvent.keyDown(field, { key: "Escape" });
  expect(view.queryByRole("dialog")).toBeNull();
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  expect(onOpen).toHaveBeenCalledTimes(1);
  expect(onClose).toHaveBeenCalledTimes(1);
});

it.each([
  { name: "Date", renderField: () => <DateField editMode="direct" defaultValue="2026-12-07" /> },
  { name: "DateRange", renderField: () => <DateRange editMode="direct" defaultValue={["2026-12-07", "2026-12-09"]} /> },
  { name: "Time", renderField: () => <Time editMode="direct" inputEditable defaultValue="09:15" /> },
  { name: "TimeRange", renderField: () => <TimeRange editMode="direct" inputEditable defaultValue={["09:15", "10:15"]} /> },
])("handles Escape one step at a time for a nested $name field", ({ renderField }) => {
  const view = render(<Time renderExtra={renderField} />);
  const reference = view.getByRole("button");
  fireEvent.click(reference);
  const editor = view.getByRole("dialog");
  const input = within(editor).getAllByRole<HTMLInputElement>("combobox")[0];
  act(() => input.focus());

  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(view.getAllByRole("dialog")).toHaveLength(2);
  expect(input.getAttribute("aria-expanded")).toBe("true");
  fireEvent.keyDown(input, { key: "Escape" });
  expect(view.getByRole("dialog")).toBe(editor);
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(input);

  const value = input.value;
  fireEvent.change(input, { target: { value: "1" } });
  expect(input.value).toBe("1");
  fireEvent.keyDown(input, { key: "Escape" });
  expect(view.getByRole("dialog")).toBe(editor);
  expect(input.value).toBe(value);

  fireEvent.keyDown(input, { key: "Escape" });
  expect(view.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(reference);
});

it("commits the typed time before opening from the field or clock button", () => {
  const events: string[] = [];
  const view = render(<Time editMode="direct" inputEditable clearable format="HH:mm" defaultValue="09:00" popupContainer={false}
    onChange={value => events.push("change " + value)} onOpenChange={open => events.push("open " + open)} />);
  const input = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input, { target: { value: "10:15" } });
  input.setSelectionRange(input.value.length, input.value.length);
  fireEvent.click(input);
  expect(events).toEqual(["change 10:15", "open true"]);
  fireEvent.keyDown(input, { key: "Escape" });
  fireEvent.change(input, { target: { value: "11:30" } });
  fireEvent.click(view.container.querySelector("[data-field-open-trigger]")!);
  expect(events).toEqual(["change 10:15", "open true", "open false", "change 11:30", "open true"]);
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(input.value).toBe("11:30");
  fireEvent.click(view.container.querySelector(".mp-field-decorator__clear-btn")!);
  expect(view.queryByRole("dialog")).toBeNull();
  expect(input.value).toBe("");
  expect(events.slice(-2)).toEqual(["change undefined", "open false"]);
});

it("drops a wheel draft on Escape and confirms a fresh selection only once", () => {
  const change = vi.fn();
  const view = render(<Time editMode="direct" format="HH:mm" defaultValue="08:00" showNowButton={false} onChange={change}/>);
  const input = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.click(input);
  fireEvent.keyDown(view.getAllByRole("listbox")[1], {key:"ArrowDown"});
  fireEvent.keyDown(view.getAllByRole("listbox")[1], {key:"Escape"});
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(input);
  fireEvent.click(view.getByRole("dialog").querySelector("button")!);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(input);
  fireEvent.keyDown(view.getAllByRole("listbox")[1], {key:"ArrowDown"});
  fireEvent.click(view.getByRole("dialog").querySelector("button")!);
  expect(change.mock.calls).toEqual([["08:01",expect.any(Date)]]);
  expect(input.value).toBe("08:01");
});

it("rejects typed values outside the limits and preserves a controlled value after a proposal", () => {
  const change = vi.fn();
  const view = render(<Time editMode="direct" format="HH:mm" inputEditable value="10:00" min="09:00" onChange={change}/>);
  const input = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input,{target:{value:"08:59"}});
  fireEvent.keyDown(input,{key:"Enter"});
  expect(change).not.toHaveBeenCalled();
  fireEvent.change(input,{target:{value:"09:15"}});
  fireEvent.keyDown(input,{key:"Enter"});
  expect(change.mock.calls).toEqual([["09:15",expect.any(Date)]]);
  expect(input.value).toBe("10:00");
});

it("opens the default popup with the first allowed candidate and commits it without an edit", () => {
  const change = vi.fn(), select = vi.fn();
  const view = render(<Time min="09:30" max="11:00" format="HH:mm" showNowButton={false} onSelect={select} onChange={change}/>);
  const reference = view.getByRole("button");
  fireEvent.click(reference);
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button",{name:"确认"}));
  expect(change.mock.calls).toEqual([["09:30", expect.any(Date)]]);
  expect(reference.textContent).toBe("09:30");
  expect(view.queryByRole("dialog")).toBeNull();
});

it("stages Now from the same popup footer as the guarded confirmation", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 2, 13, 45));
  const guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const change = vi.fn(), select = vi.fn();
  const view = render(<Time defaultValue="09:00" format="HH:mm" beforeCommit={guard} onChange={change} onSelect={select} />);
  const reference = view.getByRole("button", { name: "选择时间" });
  fireEvent.click(reference);
  const dialog = within(view.getByRole("dialog"));
  const now = dialog.getByRole("button", { name: "此刻" });
  const confirm = dialog.getByRole("button", { name: "确认" });
  const footer = confirm.closest("footer");
  expect(footer).not.toBeNull();
  expect(now.closest(".mp-field-presentation__body")).toBeNull();
  expect(now.closest("footer")).toBe(footer);

  fireEvent.click(now);
  expect(select.mock.calls).toEqual([["13:45", expect.any(Date)]]);
  expect(guard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  await act(async () => { fireEvent.click(confirm); });
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(guard.mock.calls[0][0]).toEqual({ previousValue: "09:00", value: "13:45" });
  expect(change).not.toHaveBeenCalled();
  await act(async () => { fireEvent.click(confirm); });
  expect(change.mock.calls).toEqual([["13:45", expect.any(Date)]]);
  expect(reference.textContent).toBe("13:45");
  expect(view.queryByRole("dialog")).toBeNull();
});

it("keeps the selected draft after an async guard rejects and publishes only after retry", async () => {
  const guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const change = vi.fn();
  const view = render(<Time defaultValue="10:00" format="HH:mm" showNowButton={false} beforeCommit={guard} onChange={change}/>);
  const reference = view.getByRole("button");
  fireEvent.click(reference);
  fireEvent.keyDown(view.getAllByRole("listbox")[1],{key:"ArrowDown"});
  const confirm = view.getByRole("button",{name:"确认"});
  await act(async () => { fireEvent.click(confirm); });
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  expect(guard.mock.calls[0][0]).toEqual({previousValue:"10:00",value:"10:01"});
  await act(async () => { fireEvent.click(confirm); });
  expect(change.mock.calls).toEqual([["10:01", expect.any(Date)]]);
  expect(document.activeElement).toBe(reference);
});

it("cancels clear without publishing and preserves a null sentinel when clear is confirmed", () => {
  const change = vi.fn();
  const update = vi.fn();
  const view = render(<Time defaultValue="07:30" format="HH:mm" clearable emptyValue={null} onValueChange={update} onChange={change}/>);
  const reference = view.getByRole("button");
  fireEvent.click(reference);
  fireEvent.click(view.getByRole("button",{name:"清空"}));
  fireEvent.keyDown(view.getByRole("dialog"),{key:"Escape"});
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(reference.textContent).toBe("07:30");
  fireEvent.click(reference);
  fireEvent.click(view.getByRole("button",{name:"清空"}));
  fireEvent.click(view.getByRole("button",{name:"确认"}));
  expect(change.mock.calls).toEqual([[null, undefined]]);
  expect(update.mock.calls).toEqual([[null]]);
});

it("places the direct field name and description on the submitted input", () => {
  const view = render(<form aria-label="Schedule"><Time editMode="direct" name="pickup" aria-label="Pickup time"
    aria-describedby="cutoff" format="HH:mm" defaultValue="09:15"/><span id="cutoff">Closes at noon</span></form>);
  const input = view.getByRole("combobox",{name:"Pickup time"});
  expect(input.getAttribute("aria-describedby")).toBe("cutoff");
  expect(new FormData(view.getByRole("form") as HTMLFormElement).get("pickup")).toBe("09:15");
  fireEvent.click(input);
  expect(view.getByRole("dialog").getAttribute("aria-label")).not.toBe("Pickup time");
  expect(view.container.querySelectorAll('[aria-label="Pickup time"]')).toHaveLength(1);
});

it("aborts pending submission when the controlled value changes", async () => {
  let release: (value: boolean) => void = () => {};
  const guard = vi.fn(() => new Promise<boolean>(resolve => {release = resolve;}));
  const change = vi.fn();
  const base = {beforeCommit:guard, onChange:change, format:"HH:mm", showNowButton:false};
  const view = render(<Time {...base} value="10:00"/>);
  fireEvent.click(view.getByRole("button"));
  fireEvent.keyDown(view.getAllByRole("listbox")[1],{key:"ArrowDown"});
  fireEvent.click(view.getByRole("button",{name:"确认"}));
  expect(guard).toHaveBeenCalledTimes(1);
  view.rerender(<Time {...base} value="12:30"/>);
  await act(async () => {release(true);});
  expect(change).not.toHaveBeenCalled();
  expect(view.queryByRole("dialog")).toBeNull();
  expect(view.getByRole("button").textContent).toBe("12:30");
});

it.each(["direct", "popup"] as const)("resolves the configured time only on clear in %s mode", async mode => {
  const factory = vi.fn(() => "06:45");
  const changed = vi.fn();
  const view = render(<Time editMode={mode} format="HH:mm" defaultValue="08:30"
    emptyValue={factory} clearable onValueChange={changed} />);
  if (mode === "popup") fireEvent.click(view.getByRole("button"));
  expect(factory).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", {name: "清空"}));
  expect(factory).toHaveBeenCalledOnce();
  if (mode === "popup") {
    await act(async () => { fireEvent.click(view.getByRole("button", {name: "确认"})); });
  }
  expect(changed.mock.calls).toEqual([["06:45"]]);
});

it.each(["time", "range"] as const)("keeps the replacement %s value when the popup clear factory changes it synchronously", async kind => {
  const publish = vi.fn();
  function Owner() {
    const [replaced, setReplaced] = useState(false);
    const common = { open: true, clearable: true, format: "HH:mm", onValueChange: publish };
    return kind === "time" ? <Time {...common} value={replaced ? "12:00" : "09:00"}
      emptyValue={() => { flushSync(() => setReplaced(true)); return "06:45"; }} />
      : <TimeRange {...common} value={replaced ? ["12:00", "13:00"] : ["09:00", "10:00"]}
        emptyValue={() => { flushSync(() => setReplaced(true)); return ["06:45", "07:00"]; }} />;
  }
  const view = render(<Owner />);
  const popup = () => within(view.getByRole("dialog"));
  fireEvent.click(popup().getByRole("button", { name: "清空" }));
  await act(async () => { fireEvent.click(popup().getByRole("button", { name: "确认" })); });
  expect(publish).not.toHaveBeenCalled();
  expect(view.container.querySelector(".mp-field-presentation__reference")?.textContent).toBe(kind === "time" ? "12:00" : "12:00 ~ 13:00");
});

it.each([
  [false, false, false], [false, true, false], [true, false, false], [true, true, false],
  [false, true, true], [true, true, true],
])("ignores a queued minute selection after cancellation (range %s, controlled %s, motion already started %s)", async (range, controlled, started) => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const onSelect = vi.fn();
  const onChange = vi.fn();
  const onOpenChange = vi.fn();
  const props = {
    "aria-label": "Delivery time",
    editMode: "popup" as const,
    format: "HH:mm",
    defaultOpen: true,
    open: controlled ? true : undefined,
    onSelect,
    onChange,
    onOpenChange,
  };
  const view = render(range
    ? <TimeRange {...props} defaultValue={["09:00", "18:00"]}/>
    : <Time {...props} defaultValue="09:00"/>);
  function minutes() {
    return within(within(view.getByRole("dialog")).getAllByRole("listbox")[1]);
  }
  const cancel = within(view.getByRole("dialog")).getByRole("button", { name: "关闭" });
  const staleOption = minutes().getByRole("option", { name: "31" });
  if (started) fireEvent.click(staleOption);
  await act(async () => {
    fireEvent.click(cancel);
    if (!started) fireEvent.click(staleOption);
  });
  await act(async () => { await vi.advanceTimersByTimeAsync(300); });
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(onSelect).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();

  if (!controlled) fireEvent.click(view.getByRole("button", { name: "Delivery time" }));
  expect(minutes().getByRole("option", { name: "00", selected: true })).toBeTruthy();
  fireEvent.click(minutes().getByRole("option", { name: "32" }));
  await act(async () => { await vi.advanceTimersByTimeAsync(300); });
  const expected = range ? ["09:32", "18:00"] : "09:32";
  expect(onSelect.mock.calls.map(([value]) => value)).toEqual([expected]);
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button", { name: "确认" }));
  expect(onChange.mock.calls.map(([value]) => value)).toEqual([expected]);
});
