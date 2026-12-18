import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { Date as DateField, DatePicker } from "../index";
import { DateRange, DateRangePicker } from "../../date-range";
import { LocaleProvider } from "../../locale-provider";
import { enUS, zhCN } from "../../locale";
import { createRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

afterEach(cleanup);

it("drops the pending commit if the owner removes the picker during onSelect", () => {
  const model = vi.fn(), change = vi.fn(), confirm = vi.fn();
  const select = vi.fn();
  function Owner() {
    const [visible, setVisible] = useState(true);
    return visible ? <DatePicker defaultValue="2026-04-10" defaultPickerValue="2026-04-10"
      disableConfirm onValueChange={model} onChange={change} onConfirm={confirm}
      onSelect={value => { select(value); flushSync(() => setVisible(false)); }} /> : <p>Picker removed</p>;
  }
  render(<Owner />);
  fireEvent.click(screen.getByRole("button", { name:"2026-04-11" }));
  expect(select).toHaveBeenCalledExactlyOnceWith("2026-04-11");
  expect(screen.getByText("Picker removed")).toBeTruthy();
  expect(model).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
});
function english(content: ReactNode) {
  return (
    <LocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      {content}
    </LocaleProvider>
  );
}
const button = (name: string | RegExp) => screen.getByRole("button", { name });
it.each([
  { name: "date", Picker: DatePicker, initial: "2026-09-10", next: "2026-09-14" },
  { name: "range", Picker: DateRangePicker, initial: ["2026-09-10", "2026-09-12"], next: ["2026-09-14", "2026-09-16"] },
])("toggles the $name quick panel for each activation within the same batch", ({ Picker, initial, next }) => {
  const select = vi.fn(), shortcut = vi.fn(), change = vi.fn(), navigate = vi.fn();
  render(english(<Picker defaultValue={initial} shortcuts={[{label: "Delivery", value: next}]}
    onSelect={select} onSelectShortcut={shortcut} onChange={change} onPickerValueChange={navigate} />));
  const toggle = button("Quick selection");
  act(() => {
    toggle.click();
    toggle.click();
  });
  expect(toggle.getAttribute("aria-pressed")).toBe("false");
  expect(screen.queryByRole("group", {name: "Quick selection"})).toBeNull();
  expect(select).not.toHaveBeenCalled();
  expect(shortcut).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();

  fireEvent.click(toggle);
  expect(button("Delivery")).toBeTruthy();
  fireEvent.click(button("Delivery"));
  expect(select.mock.calls[0]?.[0]).toEqual(next);
  expect(change).not.toHaveBeenCalled();
});

function endpoint(description: string, name: string) {
  const control = screen.getAllByRole("button", { name }).find(button => button.getAttribute("aria-description") === description);
  if (!control) throw new Error("Missing endpoint: " + description + " " + name);
  return control;
}
it.each([true, false])("keeps the configured confirmation behavior after replacing a Now draft (immediate=%s)", immediate => {
  vi.useFakeTimers({toFake: ["Date"]});
  try {
    vi.setSystemTime(new Date(2026, 9, 22, 12, 0, 0));
    const change = vi.fn(), confirm = vi.fn();
    const picker = (value: string[]) => english(<DateRangePicker rangeGrouping="endpoint" disableConfirm={immediate}
      value={value} pickerValue={["2026-10-01", "2026-11-01"]} onChange={change} onConfirm={confirm} />);
    const view = render(picker(["2026-10-20", "2026-10-25"]));

    fireEvent.click(screen.getByRole("button", {name: enUS.datePickerNowButtonText}));
    expect(screen.getByRole("button", {name: enUS.pickerConfirmButtonText})).toBeTruthy();
    expect(change).not.toHaveBeenCalled();

    view.rerender(picker(["2026-10-21", "2026-10-27"]));
    expect(change).not.toHaveBeenCalled();
    expect(confirm).not.toHaveBeenCalled();
    expect(Boolean(screen.queryByRole("button", {name: enUS.pickerConfirmButtonText}))).toBe(!immediate);
    fireEvent.click(screen.getByRole("button", {name: "2026-10-23"}));
    expect(change).toHaveBeenCalledTimes(immediate ? 1 : 0);
    if (!immediate) {
      fireEvent.click(screen.getByRole("button", {name: enUS.pickerConfirmButtonText}));
    }
    const expected = [["2026-10-23", "2026-10-27"]];
    expect(change.mock.calls.map(([value]) => value)).toEqual(expected);
    expect(confirm.mock.calls.map(([value]) => value)).toEqual(expected);
  } finally { vi.useRealTimers(); }
});

it("requires confirmation before notifying selection listeners for Now", () => {
  const change = vi.fn(), confirm = vi.fn();
  const followUp = "2026-12-15";
  let choosingNow = true;
  const select = vi.fn(() => {
    if (choosingNow) {
      choosingNow = false;
      fireEvent.click(button(followUp));
    }
  });
  render(english(<DatePicker presentation="calendar" showNowButton disableConfirm
    pickerValue="2026-12-01" onSelect={select} onChange={change} onConfirm={confirm} />));

  fireEvent.click(button(enUS.datePickerNowButtonText));

  expect(select).toHaveBeenCalledTimes(2);
  expect(change).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
  expect(button(followUp).getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.calls.map(([value]) => value)).toEqual([followUp]);
  expect(confirm.mock.calls.map(([value]) => value)).toEqual([followUp]);
});

it.each(["readonly", "controlled viewport"] as const)("reads the current %s after a shortcut's select callback", next => {
  const previousNavigation = vi.fn(), updatedNavigation = vi.fn();
  const previousShortcut = vi.fn(), updatedShortcut = vi.fn();
  const shortcut = { label: "Later date", value: "2026-08-14" };
  function Picker() {
    const [updated, setUpdated] = useState(false);
    return <DatePicker readonly={updated && next === "readonly"} presentation="calendar"
      value="2026-04-10" defaultPickerValue="2026-04-10" shortcuts={[shortcut]} previewShortcut={false}
      pickerValue={updated && next === "controlled viewport" ? shortcut.value : undefined}
      onSelect={() => flushSync(() => setUpdated(true))}
      onPickerValueChange={updated ? updatedNavigation : previousNavigation}
      onSelectShortcut={updated ? updatedShortcut : previousShortcut} />;
  }
  render(english(<Picker />));
  fireEvent.click(button("Quick selection"));
  fireEvent.click(button(shortcut.label));

  expect(button(next === "readonly" ? "2026-04-10" : shortcut.value)).toBeTruthy();
  expect(previousNavigation).not.toHaveBeenCalled();
  expect(updatedNavigation).not.toHaveBeenCalled();
  expect(previousShortcut).not.toHaveBeenCalled();
  expect(updatedShortcut).toHaveBeenCalledExactlyOnceWith(shortcut);
});

it("keeps the viewport after a select callback confirms Now synchronously", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 7, 14, 12));
  try {
    const navigate = vi.fn(), change = vi.fn();
    render(english(<DatePicker presentation="calendar" disableConfirm={false}
      defaultValue="2026-04-10" defaultPickerValue="2026-04-10"
      onSelect={() => fireEvent.click(button(enUS.pickerConfirmButtonText))}
      onChange={change} onPickerValueChange={navigate} />));
    fireEvent.click(button(enUS.datePickerNowButtonText));
    expect(change.mock.calls.map(([value]) => value)).toEqual(["2026-08-14"]);
    expect(button("2026-04-10")).toBeTruthy();
    expect(navigate).not.toHaveBeenCalled();
  } finally {
    vi.useRealTimers();
  }
});

it("waits for controlled navigation and publishes a manually confirmed day in order", () => {
  const events: string[] = [];
  const onPickerValueUpdate = vi.fn(), onPickerValueChange = vi.fn();
  const calendar = (month: string) =>
    english(
      <DatePicker
        pickerValue={month}
        onPickerValueUpdate={onPickerValueUpdate}
        onPickerValueChange={onPickerValueChange}
        disableConfirm={false}
        onSelect={(v) => events.push("select " + v)}
        onChange={(v) => events.push("change " + v)}
        onConfirm={(v) => events.push("confirm " + v)}
      />,
    );
  const { rerender } = render(calendar("2026-12-01"));
  fireEvent.click(button(enUS.datePickerNextMonth));
  expect(onPickerValueUpdate).toHaveBeenCalledExactlyOnceWith("2027-01-01");
  expect(onPickerValueChange.mock.calls[0]?.[0]).toBe("2027-01-01");
  expect(onPickerValueUpdate).toHaveBeenCalledBefore(onPickerValueChange);
  expect(button("December 2026")).toBeTruthy();
  rerender(calendar("2027-01-01"));
  expect(events).toEqual([]);
  fireEvent.click(button("2027-01-12"));
  expect(events).toEqual(["select 2027-01-12"]);
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(events).toEqual([
    "select 2027-01-12",
    "change 2027-01-12",
    "confirm 2027-01-12",
  ]);
});
it("chooses a year and month without publishing an intermediate selection", () => {
  const onChange = vi.fn();
  render(
    english(<DatePicker defaultPickerValue="2026-12-02" onChange={onChange} />),
  );
  fireEvent.click(button("December 2026"));
  fireEvent.click(button("2026"));
  fireEvent.click(button("2028"));
  fireEvent.click(button("2028-02"));
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(button("2028-02-29"));
  expect(onChange.mock.calls[0]?.[0]).toBe("2028-02-29");
});
it("keeps the locked end and its clock when changing the start on the same date", () => {
  const onChange = vi.fn();
  render(
    english(
      <DateRangePicker
        defaultValue={["2026-12-01 08:10:11", "2026-12-05 18:15:19"]}
        disabled={[false, true]}
        timeZone="America/Los_Angeles"
        showTime
        onChange={onChange}
      />,
    ),
  );
  fireEvent.click(button("2026-12-05"));
  expect(onChange.mock.calls[0]?.[0]).toEqual([
    "2026-12-05 08:10:11",
    "2026-12-05 18:15:19",
  ]);
});
it("removes the selected month even if the external model contains a midmonth day", () => {
  const onChange = vi.fn();
  render(
    english(
      <DatePicker
        multiple
        type="month"
        valueFormat="YYYY-MM-DD"
        defaultValue={["2026-04-19", "2026-05-21"]}
        onChange={onChange}
      />,
    ),
  );
  expect(button("2026-04").getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(button("2026-04"));
  expect(onChange.mock.calls[0]?.[0]).toEqual(["2026-05-21"]);
});
it.each(["line", "scroll"] as const)("uses %s navigation for a date-time picker and retains its clock", interactiveMode => {
  const onChange = vi.fn();
  const { container } = render(
    english(
      <DatePicker interactiveMode={interactiveMode} showTime disableConfirm={false}
        timeZone="America/New_York" defaultValue="2026-12-02 11:30:45" onChange={onChange} />,
    ),
  );
  expect(container.querySelector(`[data-mode="${interactiveMode}"]`)).toBeTruthy();
  fireEvent.click(button("2026-12-03"));
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(button(/^SELECT TIME(?: |$)/));
  expect(screen.getAllByRole("listbox").length).toBeGreaterThan(0);
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(onChange).toHaveBeenCalledExactlyOnceWith("2026-12-03 11:30:45",
    new Date("2026-12-03T16:30:45.000Z"), expect.any(String));
});
it("filters half-hour shortcuts per endpoint and only rounds the clock on explicit selection", () => {
  const onChange = vi.fn();
  render(
    english(
      <DateRangePicker
        rangeGrouping="endpoint"
        defaultValue={["2026-07-01 06:15:19", "2026-08-04 18:16:31"]}
        showTime
        timeFields={["hour", "minute"]}
        disabledTime={(_, side) => ({
          disabledMinutes: (h) => (side === "end" && h === 18 ? [30] : []),
        })}
        timeZone="America/Los_Angeles"
        onChange={onChange}
      />,
    ),
  );
  fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-08-04"));
  const wheel = screen.getByRole("listbox", { name: enUS.timePickerHint });
  expect(within(wheel).queryByRole("option", { name: "18:30" })).toBeNull();
  expect(button("August 2026")).toBeTruthy();
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(within(wheel).getByRole("option", { name: "19:00" }));
  expect(onChange.mock.calls[0]?.[0]).toEqual([
    "2026-07-01 06:15:19",
    "2026-08-04 19:00:00",
  ]);
});

it("validates each half-hour choice as the exact candidate instant for its endpoint", () => {
  const onChange = vi.fn();
  render(english(<DateRangePicker rangeGrouping="endpoint" showTime timeZone="UTC"
    defaultValue={["2026-08-04 17:45:00", "2026-08-04 18:45:00"]}
    min={new globalThis.Date("2026-08-04T17:30:00.500Z")}
    disabledTime={(date, side) => ({
      disabledHours: () => side === "end" && date.getUTCMinutes() === 0 ? [18] : [],
    })}
    onChange={onChange} />));
  const wheel = () => within(screen.getByRole("listbox", { name: enUS.timePickerHint }));
  const startChoices = wheel().getAllByRole("option").map(option => option.textContent);

  fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-08-04"));
  const endChoices = wheel().getAllByRole("option").map(option => option.textContent);
  expect({
    startAtBoundary: startChoices.includes("17:30"),
    endAtHour: endChoices.includes("18:00"),
    endAtHalfHour: endChoices.includes("18:30"),
  }).toEqual({ startAtBoundary: false, endAtHour: false, endAtHalfHour: true });

  fireEvent.click(wheel().getByRole("option", { name: "18:30" }));
  expect(onChange.mock.calls.map(([value]) => value)).toEqual([
    ["2026-08-04 17:45:00", "2026-08-04 18:30:00"],
  ]);
});

it("keeps local daylight-saving gaps out of the range quick-time wheel", () => {
  vi.stubEnv("TZ", "America/New_York");
  try {
    const onChange = vi.fn();
    render(english(<DateRangePicker rangeGrouping="endpoint" showTime
      defaultValue={["2026-03-08 01:30:00", "2026-03-09 09:00:00"]} onChange={onChange} />));
    const wheel = within(screen.getByRole("listbox", { name: enUS.timePickerHint }));
    expect(wheel.queryByRole("option", { name: "02:00" })).toBeNull();
    expect(wheel.queryByRole("option", { name: "02:30" })).toBeNull();
    fireEvent.click(wheel.getByRole("option", { name: "03:00" }));
    expect(onChange.mock.calls[0]?.[0]).toEqual(["2026-03-08 03:00:00", "2026-03-09 09:00:00"]);
  } finally {
    cleanup();
    vi.unstubAllEnvs();
  }
});

it("edits the end clock independently with date/time grouping and respects a locked start", () => {
  const onChange = vi.fn();
  render(
    english(
      <DateRangePicker
        defaultValue={["2026-12-02 07:11:09", "2026-12-03 08:12:10"]}
        showTime
        timeFields={["minute"]}
        disabled={[true, false]}
        disableConfirm={false}
        onChange={onChange}
      />,
    ),
  );
  expect(screen.queryByRole("button", { name: enUS.dateRangeByPart })).toBeNull();
  fireEvent.click(button(/^SELECT TIME(?: |$)/));
  const start = within(
    screen.getByRole("group", { name: enUS.timeRangeStart }),
  );
  expect(start.getByRole("listbox").getAttribute("aria-disabled")).toBe("true");
  const end = within(screen.getByRole("group", { name: enUS.timeRangeEnd }));
  fireEvent.keyDown(end.getByRole("listbox"), { key: "ArrowDown" });
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(onChange.mock.calls[0]?.[0]).toEqual([
    "2026-12-02 07:11:09",
    "2026-12-03 08:13:10",
  ]);
});
it("restores the previous end clock when selecting a new range by date", () => {
  const onChange = vi.fn();
  render(
    english(
      <DateRangePicker
        defaultValue={["2026-12-02 08:10:12", "2026-12-03 17:34:19"]}
        showTime
        onChange={onChange}
      />,
    ),
  );
  expect(screen.queryByRole("button", { name: enUS.dateRangeByPart })).toBeNull();
  fireEvent.click(button("2026-12-07"));
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(button("2026-12-09"));
  expect(onChange.mock.calls[0]?.[0]).toEqual([
    "2026-12-07 08:10:12",
    "2026-12-09 17:34:19",
  ]);
});
it("evaluates a shortcut at selection time and keeps it pending after leaving the quick panel", () => {
  let end = "2026-12-03 10:30:00";
  const onChange = vi.fn(),
    onSelectShortcut = vi.fn(), navigate = vi.fn();
  render(
    english(
      <DateRangePicker
        showTime
        min="2026-12-01 00:00:00"
        onPickerValueChange={navigate}
        onChange={onChange}
        onSelectShortcut={onSelectShortcut}
        shortcuts={[
          {
            label: "Old range",
            value: ["2026-10-01 00:00:00", "2026-10-02 00:00:00"],
          },
          { label: "Morning", value: () => ["2026-12-03 09:00:00", end] },
        ]}
      />,
    ),
  );
  fireEvent.click(button("Quick selection"));
  expect((button("Old range") as HTMLButtonElement).disabled).toBe(true);
  end = "2026-12-03 11:30:00";
  fireEvent.click(button("Morning"));
  expect(navigate.mock.calls.map(([value]) => value)).toEqual([["2026-12-03 09:00:00", "2027-01-03 09:00:00"]]);
  expect(navigate).toHaveBeenCalledBefore(onSelectShortcut);
  expect(onSelectShortcut).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("group", {name: "Quick selection"})).toBeNull();
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(onChange.mock.calls[0]?.[0]).toEqual(["2026-12-03 09:00:00", end]);
});
it("returns to the date editor after accepting a shortcut from the end time editor", () => {
  const change = vi.fn();
  render(english(<DateRangePicker rangeGrouping="endpoint" showTime onChange={change}
    defaultValue={["2026-03-01 09:00:00", "2026-03-02 10:00:00"]}
    shortcuts={[{label: "Delivery", value: ["2026-08-04 11:00:00", "2026-08-05 12:00:00"]}]} />));
  fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-03-02"));
  fireEvent.click(button(/^SELECT TIME(?: |$)/));
  fireEvent.click(button("Quick selection"));
  fireEvent.click(button("Delivery"));
  expect(screen.queryByRole("group", {name: "Quick selection"})).toBeNull();
  expect(button(/^SELECT TIME(?: |$)/).getAttribute("aria-pressed")).toBe("false");
  expect(endpoint(enUS.timeRangeEnd, "2026-08-05").getAttribute("aria-pressed")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button("Confirm"));
  expect(change.mock.lastCall?.[0]).toEqual(["2026-08-04 11:00:00", "2026-08-05 12:00:00"]);
});

it("renders hook-based shortcut labels while the set of shortcuts changes", () => {
  function DeliveryLabel() {
    const [label] = useState("Delivery window");
    return <span>{label}</span>;
  }
  const range = ["2026-08-04 11:00:00", "2026-08-05 12:00:00"];
  const change = vi.fn();
  const panel = (withLabel: boolean) => english(<DateRangePicker showTime defaultValue={range}
    onChange={change} shortcuts={withLabel ? [{label: DeliveryLabel, value: range}] : [{label: "Office", value: range}]}/>);
  const view = render(panel(false));
  fireEvent.click(button("Quick selection"));
  view.rerender(panel(true));
  expect(button("Delivery window")).toBeTruthy();
  view.rerender(panel(false));
  expect(button("Office")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
});

it("edits the selected endpoint with one date wheel, and holds a repaired reversed draft for confirmation", () => {
  const onChange = vi.fn(),
    onPickerValueChange = vi.fn();
  render(
    english(
      <DateRangePicker
        presentation="picker"
        rangeGrouping="endpoint"
        defaultValue={["2026-12-04", "2026-12-05"]}
        dateFields={["day"]}
        onChange={onChange}
        onPickerValueChange={onPickerValueChange}
      />,
    ),
  );
  fireEvent.click(endpoint(enUS.dateRangeEnd, "2026-12-05"));
  const wheel = screen.getByRole("listbox", { name: enUS.datePickerColumnDay });
  fireEvent.click(within(wheel).getByRole("option", { name: "03" }));
  expect(screen.getByRole("alert").textContent).toBe(enUS.dateRangeOrderError);
  expect(
    (button(enUS.pickerConfirmButtonText) as HTMLButtonElement).disabled,
  ).toBe(true);
  fireEvent.click(within(wheel).getByRole("option", { name: "06" }));
  expect(screen.queryByRole("alert")).toBeNull();
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(onChange.mock.calls[0]?.[0]).toEqual(["2026-12-04", "2026-12-06"]);
  expect(onPickerValueChange).not.toHaveBeenCalled();
});
it.each([
  ["standalone", false], ["direct", false], ["popup", false],
  ["standalone", true], ["direct", true], ["popup", true],
] as const)("places reversed time-range feedback next to the %s controls with disableConfirm=%s", async (mode, disableConfirm) => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 9, 22, 10, 45, 12));
  try {
    const value = ["2026-10-20 09:30:00", "2026-10-21 18:00:00"];
    const current = "2026-10-22 10:45:12";
    const select = vi.fn(), change = vi.fn();
    const props = { value, showTime: true, rangeGrouping: "endpoint" as const, disableConfirm, onSelect: select, onChange: change };
    render(english(mode === "standalone" ? <DateRangePicker {...props} />
      : <DateRange {...props} editMode={mode} defaultOpen popupContainer={false} />));

    fireEvent.click(button("Now"));
    expect(select.mock.calls.map(([next]) => next)).toEqual([[current, value[1]]]);
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toBe(enUS.dateTimeRangeOrderError);
    expect(screen.getAllByRole("alert")).toHaveLength(1);
    const confirm = button(enUS.pickerConfirmButtonText) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);
    const feedback = alert.closest(".mp-field-presentation__error");
    expect(Boolean(feedback)).toBe(mode === "popup");
    expect(feedback?.nextElementSibling ?? null).toBe(confirm.closest("footer"));
    expect(alert.closest(".mp-field-presentation__body")).toBeNull();
    expect(Boolean(alert.closest(".mp-temporal-current--toggle-only")?.querySelector("button"))).toBe(mode !== "popup");
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-10-21"));
    fireEvent.click(button("Now"));
    expect(select.mock.calls.map(([next]) => next)).toEqual([[current, value[1]], [current, current]]);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(confirm.disabled).toBe(false);
    expect(change).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(confirm); });
    expect(change.mock.calls.map(([next]) => next)).toEqual([[current, current]]);
  } finally {
    vi.useRealTimers();
  }
});

it("validates a reversed Now draft through the DatePicker range entry", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 22, 10, 45, 12));
    const select = vi.fn(), change = vi.fn();
    render(english(<DatePicker range presentation="calendar" value={["2026-10-20", "2026-10-21"]}
      onSelect={select} onChange={change} />));
    fireEvent.click(button("Now"));
    expect(select.mock.calls.map(([next]) => next)).toEqual([["2026-10-22", "2026-10-21"]]);
    expect(screen.getByRole("alert").textContent).toBe(enUS.dateRangeOrderError);
    expect(button(enUS.pickerConfirmButtonText)).toHaveProperty("disabled", true);
    fireEvent.click(button(enUS.pickerConfirmButtonText));
    expect(change).not.toHaveBeenCalled();
  } finally {
    vi.useRealTimers();
  }
});

it("discards reversed Now feedback when a popup is closed and reopened", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 22, 10, 45, 12));
    const value = ["2026-10-20 09:30:00", "2026-10-21 18:00:00"];
    const change = vi.fn();
    render(english(<DateRange editMode="popup" aria-label="Delivery range" value={value}
      showTime rangeGrouping="endpoint" disableConfirm={false} onChange={change} />));
    const trigger = button("Delivery range");
    await act(async () => { fireEvent.click(trigger); });
    fireEvent.click(button("Now"));
    expect(screen.getByRole("alert").textContent).toBe(enUS.dateTimeRangeOrderError);
    await act(async () => { fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" }); });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(change).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(trigger); });
    expect(screen.queryByRole("alert")).toBeNull();
    expect(button(/^SELECT TIME 09:30:00$/)).toBeTruthy();
    expect(button(enUS.pickerConfirmButtonText)).toHaveProperty("disabled", false);
  } finally {
    vi.useRealTimers();
  }
});

it("preserves a partial wheel range while selecting dates by part, then edits the clocks independently", () => {
  const onChange = vi.fn();
  render(
    english(
      <DateRangePicker
        presentation="picker"
        showTime
        disableConfirm={false}
        dateFields={["day"]}
        timeFields={["minute"]}
        defaultValue={["2026-12-02 08:10:12", "2026-12-03 17:34:19"]}
        onChange={onChange}
      />,
    ),
  );
  expect(screen.queryAllByRole("listbox")).toHaveLength(0);
  fireEvent.click(button("2026-12-07"));
  expect(
    (button(enUS.pickerConfirmButtonText) as HTMLButtonElement).disabled,
  ).toBe(true);
  fireEvent.click(button("2026-12-09"));
  fireEvent.click(button(/^SELECT TIME(?: |$)/));
  const group = within(screen.getByRole("group", { name: enUS.timeRangeEnd }));
  fireEvent.keyDown(group.getByRole("listbox"), { key: "ArrowDown" });
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(onChange.mock.calls[0]?.[0]).toEqual([
    "2026-12-07 08:10:12",
    "2026-12-09 17:35:19",
  ]);
});

it("changes between fixed endpoint and chronological date selection without committing the draft", () => {
  const select = vi.fn();
  const change = vi.fn();
  const panel = (grouping: "endpoint" | "part") => english(
    <DateRangePicker rangeGrouping={grouping} defaultValue={["2026-12-02", "2026-12-20"]}
      disableConfirm={false} onSelect={select} onChange={change} />,
  );
  const view = render(panel("endpoint"));
  fireEvent.click(button("2026-12-12"));
  expect(select.mock.lastCall?.[0]).toEqual(["2026-12-12", "2026-12-20"]);
  view.rerender(panel("part"));
  fireEvent.click(button("2026-12-16"));
  expect(select.mock.lastCall?.[0]).toEqual(["2026-12-16"]);
  fireEvent.click(button("2026-12-04"));
  expect(select.mock.lastCall?.[0]).toEqual(["2026-12-04", "2026-12-16"]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toEqual(["2026-12-04", "2026-12-16"]);
});

it.each(["direct", "popup"] as const)("defaults the %s range field to chronological date selection", editMode => {
  const change = vi.fn();
  render(english(<DateRange editMode={editMode} defaultOpen popupContainer={false}
    defaultValue={["2026-12-02", "2026-12-20"]} onChange={change} />));
  fireEvent.click(button("2026-12-16"));
  fireEvent.click(button("2026-12-04"));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toEqual(["2026-12-04", "2026-12-16"]);
});

it.each([
  ["month", ["2025-03", "2026-08"], ["2026-01", "2027-01"]],
  ["year", ["2025", "2027"], ["2027", "2028"]],
] as const)("navigates to the end year without selecting a new %s range", (type, values, expected) => {
  const navigate = vi.fn(), change = vi.fn();
  render(english(<DateRangePicker type={type} rangeGrouping="endpoint" defaultValue={[...values]}
    onPickerValueChange={navigate} onChange={change} />));
  fireEvent.click(endpoint(enUS.dateRangeEnd, values[1]));
  expect(navigate.mock.lastCall?.[0]).toEqual(expected);
  expect(change).not.toHaveBeenCalled();
});

it("forwards fixed grouping from a range field to its open date-time editor", () => {
  const field = (grouping: "endpoint" | "part") => english(
    <DateRange open popupContainer={false} showTime rangeGrouping={grouping}
      defaultValue={["2026-12-02 08:10:11", "2026-12-03 18:20:22"]} />,
  );
  const view = render(field("endpoint"));
  fireEvent.click(button(/^SELECT TIME(?: |$)/));
  expect(screen.getByRole("group", { name: enUS.timeRangeStart })).toBeTruthy();
  expect(screen.queryByRole("group", { name: enUS.timeRangeEnd })).toBeNull();
  view.rerender(field("part"));
  expect(screen.getByRole("group", { name: enUS.timeRangeEnd })).toBeTruthy();
  expect(screen.queryByRole("button", { name: enUS.dateRangeByEndpoint })).toBeNull();
  expect(view.container.querySelector("[rangegrouping]")).toBeNull();
});

it.each([
  [undefined, "08:10:12", "17:34:19"],
  [false, "08:10:12", "17:34:19"],
  [true, "17:34:19", "08:10:12"],
] as const)("orders reversed calendar dates with exchangeTime=%s", (exchangeTime, start, end) => {
  const onChange = vi.fn();
  render(english(
    <DateRangePicker defaultValue={["2026-12-02 08:10:12", "2026-12-03 17:34:19"]}
      rangeGrouping="part" exchangeTime={exchangeTime} showTime timeZone="America/Los_Angeles" onChange={onChange} />,
  ));
  fireEvent.click(button("2026-12-09"));
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(button("2026-12-05"));
  expect(onChange.mock.calls.map(([value]) => value)).toEqual([[
    "2026-12-05 " + start, "2026-12-09 " + end,
  ]]);
});

it("keeps a locked end in its original position when the start is edited beyond it", () => {
  const onChange = vi.fn();
  const onSelect = vi.fn();
  render(english(
    <DateRangePicker defaultValue={["2026-12-02 08:10:12", "2026-12-03 17:34:19"]}
      disabled={[false, true]} rangeGrouping="endpoint" exchangeTime showTime onChange={onChange} onSelect={onSelect} />,
  ));
  fireEvent.click(button("2026-12-09"));
  expect(onSelect.mock.lastCall?.[0]).toEqual(["2026-12-09 08:10:12", "2026-12-03 17:34:19"]);
  expect(onChange).not.toHaveBeenCalled();
});

it("completes a quarter range across year navigation only after explicit confirmation", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(english(<DateRangePicker type="quarter" presentation="picker"
    defaultPickerValue={["2026-01", "2027-01"]} disableConfirm={false} onChange={change} />));
  await user.click(button("2026-Q4"));
  expect(screen.queryByRole("button", { name: enUS.quarterRangeEnd! })).toBeNull();
  expect(button("2026-Q4").getAttribute("aria-pressed")).toBe("true");
  await user.click(button(enUS.datePickerNextPeriod));
  await user.click(button("2027-Q1"));
  expect(change).not.toHaveBeenCalled();
  await user.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toEqual(["2026-10", "2027-01"]);
});
function chooseFourthQuarter(grouping: "endpoint" | "part") {
  const select = vi.fn();
  render(english(<DateRangePicker type="quarter" rangeGrouping={grouping}
    defaultValue={["2026-01", "2026-07"]} disableConfirm={false} onSelect={select} />));
  fireEvent.click(button("2026-Q4"));
  return select;
}
it.each(["quarter", "week"] as const)("only presents endpoint controls for explicit endpoint grouping of %s ranges", type => {
  const onChange = vi.fn();
  const panel = (rangeGrouping?: "part" | "endpoint") => english(<DateRangePicker
    type={type} rangeGrouping={rangeGrouping} disableConfirm={false} onChange={onChange}/>);
  const view = render(panel());
  const switches = () => view.container.querySelectorAll(".mp-date-period-picker__endpoints button");
  expect(switches()).toHaveLength(0);
  view.rerender(panel("endpoint"));
  expect(switches()).toHaveLength(2);
  expect(switches()[0]!.getAttribute("aria-description")).toBe(
    type === "quarter" ? enUS.quarterRangeStart : enUS.dateRangeStart,
  );
  expect(switches()[0]!.textContent).toBe("—");
  expect(switches()[0]!.querySelector("small")).toBeNull();
  fireEvent.click(switches()[1]!);
  expect(switches()[1]!.getAttribute("aria-pressed")).toBe("true");
  view.rerender(panel("part"));
  expect(switches()).toHaveLength(0);
  expect(onChange).not.toHaveBeenCalled();
});
it("lets a read-only quarter range inspect the other endpoint without changing the selection", () => {
  const change = vi.fn();
  render(english(<DateRangePicker type="quarter" rangeGrouping="endpoint" readonly
    defaultValue={["2026-01", "2027-07"]} onChange={change} />));
  fireEvent.click(endpoint(enUS.quarterRangeEnd, "2027-Q3"));
  expect(endpoint(enUS.quarterRangeEnd, "2027-Q3").getAttribute("aria-pressed")).toBe("true");
  expect(button("2026-Q3").hasAttribute("disabled")).toBe(true);
  expect(document.querySelector(".mp-date-range-picker__current")).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it.each([false, true])("lets a read-only range inspect the other endpoint without editing (showTime=%s)", showTime => {
  const suffix = showTime ? " 09:30:00" : "";
  const startValue = "2026-12-04" + suffix;
  const endValue = "2026-12-08" + suffix;
  const select = vi.fn(), change = vi.fn(), navigate = vi.fn();
  const labels = showTime ? [enUS.timeRangeStart, enUS.timeRangeEnd] : [enUS.dateRangeStart, enUS.dateRangeEnd];
  const panel = (disabled?: boolean | boolean[]) => english(
    <DateRangePicker readonly={!disabled} rangeGrouping="endpoint" showTime={showTime} disabled={disabled}
      value={[startValue, endValue]} onSelect={select} onChange={change} onPickerValueChange={navigate} />,
  );
  const view = render(panel());
  const end = endpoint(labels[1], endValue.slice(0, 10)) as HTMLButtonElement;
  expect(end.disabled).toBe(false);
  expect(end.getAttribute("aria-pressed")).toBe("false");
  fireEvent.click(end);
  expect(end.getAttribute("aria-pressed")).toBe("true");
  expect(screen.queryByRole("button", { name: enUS.timePickerHint + " 09:30:00" })?.textContent)
    .toBe(showTime ? "09:30:00" : undefined);
  const cell = within(view.container.querySelector<HTMLElement>(".mp-calendar-viewport")!)
    .getByRole("button", { name: "2026-12-08" }) as HTMLButtonElement;
  expect(cell.getAttribute("aria-pressed")).toBe("true");
  expect(cell.disabled).toBe(true);
  fireEvent.click(cell);

  view.rerender(panel(true));
  const start = endpoint(labels[0], startValue.slice(0, 10)) as HTMLButtonElement;
  expect(start.disabled).toBe(false);
  fireEvent.click(start);
  expect(start.getAttribute("aria-pressed")).toBe("true");
  view.rerender(panel([false, true]));
  expect(end.disabled).toBe(true);
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();
});

it("changes one quarter while retaining the opposite endpoint", () => {
  const select = chooseFourthQuarter("endpoint");
  expect(select.mock.lastCall?.[0]).toEqual(["2026-10", "2026-07"]);
  expect(endpoint(enUS.quarterRangeStart, "2026-Q4").getAttribute("aria-pressed")).toBe("true");
});
it("orders reversed quarters and marks the intervening quarter", () => {
  const select = chooseFourthQuarter("part");
  expect(select.mock.lastCall?.[0]).toEqual(["2026-10", undefined]);
  fireEvent.click(button("2026-Q2"));
  expect(select.mock.lastCall?.[0]).toEqual(["2026-04", "2026-10"]);
  expect(button("2026-Q3").hasAttribute("data-in-range")).toBe(true);
});

it("uses the latest draft and active endpoint for two quarter choices in one batch", () => {
  const select = vi.fn(), change = vi.fn();
  render(english(<DateRangePicker type="quarter" rangeGrouping="part"
    defaultValue={["2026-01", "2026-07"]} disableConfirm={false}
    onSelect={select} onChange={change} />));
  const first = button("2026-Q4");
  const second = button("2026-Q2");
  act(() => {
    fireEvent.click(first);
    fireEvent.click(second);
  });
  expect(select.mock.calls.map(([value]) => value)).toEqual([
    ["2026-10", undefined], ["2026-04", "2026-10"],
  ]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.calls.map(([value]) => value)).toEqual([["2026-04", "2026-10"]]);
});

it("completes a week range when both weeks are chosen in one batch", () => {
  const select = vi.fn();
  const { container } = render(english(<DateRangePicker type="week" rangeGrouping="part" dayStartOfWeek={1}
    defaultPickerValue={["2026-12-01", "2027-01-01"]} disableConfirm={false} onSelect={select} />));
  const weeks = container.querySelectorAll<HTMLButtonElement>(".mp-date-period-picker__choices button");
  act(() => {
    fireEvent.click(weeks[2]);
    fireEvent.click(weeks[1]);
  });
  expect(select.mock.calls.map(([value]) => value)).toEqual([
    ["2026-12-14", undefined], ["2026-12-07", "2026-12-14"],
  ]);
});

it("retains consecutive quarter toggles before the multiple picker renders", () => {
  const select = vi.fn();
  render(english(<DatePicker type="quarter" multiple defaultValue={["2026-01"]}
    disableConfirm={false} onSelect={select} />));
  const first = button("2026-Q2");
  const second = button("2026-Q1");
  act(() => {
    fireEvent.click(first);
    fireEvent.click(second);
  });
  expect(select.mock.calls.map(([value]) => value)).toEqual([
    ["2026-01", "2026-04"], ["2026-04"],
  ]);
});

it("uses the configured first weekday when January starts in the preceding week", () => {
  const change = vi.fn();
  const {container} = render(english(<DatePicker type="week" dayStartOfWeek={1} defaultPickerValue="2025-01-03" onChange={change} />));
  fireEvent.click(container.querySelector(".mp-date-period-picker__choices button")!);
  expect(change.mock.lastCall?.[0]).toBe("2024-12-30");
});

it.each([DatePicker, DateRangePicker])("forwards the panel instance to its root and clears it on unmount", Picker => {
  const ref = createRef<HTMLDivElement>();
  const { container, unmount } = render(<Picker ref={ref} aria-label="Booking calendar" />);
  expect(ref.current).toBe(container.firstElementChild);
  expect(ref.current?.getAttribute("aria-label")).toBe("Booking calendar");
  unmount();
  expect(ref.current).toBeNull();
});

it("moves focus within the themed month grid without changing the selection", () => {
  const change = vi.fn();
  render(english(<DatePicker type="month" presentation="calendar" pickerValue="2026-01" onChange={change} />));
  const january = button("2026-01");
  // jsdom has no layout engine. Supply the resolved tracks of a four-column grid.
  january.parentElement!.style.gridTemplateColumns = "60px 60px 60px 60px";
  january.focus();
  fireEvent.keyDown(january, {key: "ArrowDown"});
  expect(document.activeElement).toBe(button("2026-05"));
  fireEvent.keyDown(button("2026-05"), {key: "End"});
  expect(document.activeElement).toBe(button("2026-08"));
  expect(change).not.toHaveBeenCalled();
});

it.each([DatePicker, DateRangePicker])("switches scoped month grid labels without changing the selection", Picker => {
  const change = vi.fn(), navigate = vi.fn();
  const grid = (abbreviation?: boolean) => english(<Picker type="month" presentation="calendar"
    pickerValue="2025-01" abbreviation={abbreviation} onChange={change} onPickerValueChange={navigate}/>);
  const view = render(grid());
  expect(screen.getAllByText("JAN").length).toBeGreaterThan(0);
  view.rerender(grid(false));
  expect(screen.queryByText("JAN")).toBeNull();
  expect(screen.getAllByText("January").length).toBeGreaterThan(0);
  view.rerender(grid(true));
  expect(screen.queryByText("January")).toBeNull();
  expect(change).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();
});

it("reveals Now after a shortcut preview and waits for the parent to accept controlled navigation", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 23, 12, 45, 12));
    const navigate = vi.fn(), select = vi.fn(), change = vi.fn();
    const panel = (month: string) => english(<DatePicker value="2026-09-19" pickerValue={month}
      shortcuts={[{ label: "November", value: "2026-11-03" }]} disableConfirm={false}
      onPickerValueChange={navigate} onSelect={select} onChange={change}/>);
    const view = render(panel("2026-09-01"));
    fireEvent.click(button("Quick selection"));
    fireEvent.mouseEnter(button("November"));
    fireEvent.click(button("Now"));
    expect(navigate.mock.lastCall?.[0]).toBe("2026-10-23");
    expect(select.mock.lastCall?.[0]).toBe("2026-10-23");
    expect(change).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "2026-09-19" })).toBeTruthy();
    view.rerender(panel("2026-10-23"));
    expect(button("2026-10-23").getAttribute("aria-current")).toBe("date");
  } finally { vi.useRealTimers(); }
});

it("uses the action time and retains the opposite draft endpoint when leaving quick selection", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 23, 8, 15, 0));
    const select = vi.fn(), navigate = vi.fn(), change = vi.fn();
    render(english(<DateRangePicker rangeGrouping="endpoint" showTime disableConfirm={false}
      defaultValue={["2026-09-20 10:00:00", "2026-11-25 17:00:00"]}
      onSelect={select} onChange={change} onPickerValueChange={navigate}/>));
    fireEvent.click(button("Quick selection"));
    const shortcut = button("Last 24 hours");
    for (const modifier of ["variant-tonal", "size-xs", "status-default"]) {
      expect(shortcut.classList.contains("mp-button--" + modifier)).toBe(true);
    }
    vi.setSystemTime(new Date(2026, 9, 23, 12, 45, 12));
    fireEvent.click(button("Now"));
    expect(screen.queryByRole("group", { name: "Quick selection" })).toBeNull();
    expect(select.mock.lastCall?.[0]).toEqual(["2026-10-23 12:45:12", "2026-11-25 17:00:00"]);
    expect(navigate.mock.lastCall?.[0]).toEqual(["2026-10-01 00:00:00", "2026-11-01 00:00:00"]);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(button("Confirm"));
    expect(change.mock.lastCall?.[0]).toEqual(select.mock.lastCall?.[0]);
  } finally { vi.useRealTimers(); }
});

it("closes quick selection when the last preset is removed and restores a closed toggle on reconfiguration", () => {
  const change = vi.fn();
  const choices = [{label: "Dispatch", value: "2026-11-04"}];
  const picker = (shortcuts: typeof choices) => english(<DatePicker shortcuts={shortcuts} onChange={change}/>);
  const view = render(picker(choices));
  fireEvent.click(button("Quick selection"));
  fireEvent.focus(button("Dispatch"));
  view.rerender(picker([]));
  expect(screen.queryByRole("group", {name:"Quick selection"})).toBeNull();
  expect(screen.queryByRole("button", {name:"Quick selection"})).toBeNull();
  view.rerender(picker(choices));
  expect(button("Quick selection").getAttribute("aria-pressed")).toBe("false");
  expect(change).not.toHaveBeenCalled();
});

it("keeps a custom day summary on the selection while the month viewport moves", () => {
  const year = ({ year }: { year: string }) => "Year " + year;
  render(english(<DatePicker defaultValue="2026-12-03" renderYear={year}
    renderDate={({ year, month, date, week }) => [year, month, date, week].join("/")} />));
  fireEvent.click(button(enUS.datePickerNextMonth));
  expect(button("January 2027")).toBeTruthy();
  const summary = button("2026/12/03/4");
  const yearButton = button("Year 2026");
  expect(summary.classList.contains("mp-date-picker__title-date--active")).toBe(true);
  fireEvent.click(yearButton);
  expect(yearButton.classList.contains("mp-date-picker__title-year--active")).toBe(true);
  expect(summary.classList.contains("mp-date-picker__title-date--active")).toBe(false);
  fireEvent.click(summary);
  expect(summary.classList.contains("mp-date-picker__title-date--active")).toBe(true);
  fireEvent.click(button("2027-01-02"));
  expect(button("2027/01/02/6")).toBeTruthy();
});

it("supplies precision-specific choices and keeps summary hooks out of dedicated range pickers", () => {
  const choices = ({ choose }: { choose: string[] }) => choose.join(" | ");
  const { rerender } = render(<DatePicker type="month" multiple defaultValue={["2026-03", "2026-05"]} renderMultiple={choices} />);
  expect(button("2026-03 | 2026-05")).toBeTruthy();
  rerender(<DatePicker key="range" range defaultValue={["2026-03-06"]} renderRange={choices} />);
  expect(document.querySelector(".mp-date-picker__title-date--range")?.textContent).toBe("2026-03-06");
  const renderRange = vi.fn(() => "Custom");
  rerender(<DateRangePicker defaultValue={["2026-03-06"]} {...{ renderRange }} />);
  expect(renderRange).not.toHaveBeenCalled();
});

it("forwards the single field summary and passes the selected month and year at their precision", () => {
  const { rerender } = render(<DateField open popupContainer={false} type="month" defaultValue="2026-03"
    renderMonth={({ year, month }) => "Month " + month + " of " + year} />);
  expect(button("Month 03 of 2026")).toBeTruthy();
  rerender(<DatePicker type="year" defaultValue="2026" renderYear={({ year }) => "Selected year " + year} />);
  expect(button("Selected year 2026")).toBeTruthy();
});

it("returns to date editing when time support is removed and later restored", () => {
  const change = vi.fn(), select = vi.fn();
  const panel = (showTime: boolean) => english(<DateRangePicker rangeGrouping="endpoint" showTime={showTime}
    pickerValue={showTime ? ["2026-10-01 00:00:00", "2026-11-01 00:00:00"] : ["2026-10-01", "2026-11-01"]}
    value={showTime ? ["2026-10-20 10:00:00", "2026-10-25 17:00:00"] : ["2026-10-20", "2026-10-25"]}
    onSelect={select} onChange={change} />);
  const view = render(panel(true));
  fireEvent.click(button(/^SELECT TIME(?: |$)/));
  expect(button(enUS.datePickerHint + " 2026-10-20").getAttribute("aria-pressed")).toBe("true");
  const labels = Array.from(view.container.querySelectorAll(".mp-date-wheel__labels > span"), label => label.textContent);
  expect(labels).toEqual([enUS.datePickerColumnHour, enUS.datePickerColumnMinute, enUS.datePickerColumnSecond]);
  expect(screen.getAllByRole("listbox").map(list => list.getAttribute("aria-label"))).toEqual(labels);
  view.rerender(panel(false));
  expect(view.container.querySelector('button[aria-label="2026-10-20"]')).toBeTruthy();
  expect(screen.queryByRole("button", { name: /^SELECT TIME(?: |$)/ })).toBeNull();
  view.rerender(panel(true));
  expect(button(/^SELECT TIME(?: |$)/).getAttribute("aria-pressed")).toBe("false");
  expect(view.container.querySelector('button[aria-label="2026-10-20"]')).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
});

it.each(["click", "Enter", " "] as const)("applies the centered half-hour only on explicit %j activation", action => {
  const select = vi.fn(), change = vi.fn();
  render(english(<DateRangePicker rangeGrouping="endpoint" showTime disableConfirm={false}
    defaultValue={["2026-12-02 23:03:00", "2026-12-03 09:00:00"]} onSelect={select} onChange={change} />));
  const wheel = screen.getByRole("listbox", { name: enUS.timePickerHint });
  const option = within(wheel).getByRole("option", { name: "23:00", selected: true });
  const activate = () => action === "click" ? fireEvent.click(option) : fireEvent.keyDown(wheel, { key: action });
  expect(select).not.toHaveBeenCalled();
  activate();
  expect(select.mock.calls.map(call => call[0])).toEqual([["2026-12-02 23:00:00", "2026-12-03 09:00:00"]]);
  activate();
  expect(select).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();
});

it.each(["calendar", "picker"] as const)("offers scalar quick times alongside the single %s date editor", presentation => {
  const select = vi.fn(), change = vi.fn();
  render(english(<DatePicker presentation={presentation} showTime disableConfirm={false}
    defaultValue="2026-12-02 08:10:21" pickerProps={{ optionCount: 3, optionHeight: 24, className: "booking-clock", style: { color: "teal" } }}
    disabledTime={() => ({ disabledHours: () => [9] })} onSelect={select} onChange={change} />));
  const quick = screen.getByRole("listbox", { name: enUS.timePickerHint });
  expect(quick.closest<HTMLElement>(".booking-clock")?.style.color).toBe("teal");
  expect(quick.style.height).toBe("calc(72px)");
  expect(within(quick).queryByRole("option", { name: "09:00" })).toBeNull();
  expect(select).not.toHaveBeenCalled();
  fireEvent.click(within(quick).getByRole("option", { name: "08:00", selected: true }));
  expect(select.mock.lastCall?.[0]).toBe("2026-12-02 08:00:00");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toBe("2026-12-02 08:00:00");
});

it("shows only the requested single-date time fields beside the calendar", () => {
  const change = vi.fn();
  render(english(<DatePicker showTime timeFields={["minute"]} defaultValue="2026-12-02 08:10:21"
    disableConfirm={false} onChange={change} />));
  const minute = screen.getByRole("listbox", { name: enUS.datePickerColumnMinute });
  expect(screen.getAllByRole("listbox")).toEqual([minute]);
  fireEvent.keyDown(minute, { key: "ArrowDown" });
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toBe("2026-12-02 08:11:21");
});

it.each(["date", "date-range"])("keeps an empty %s range unselected when picker presentation uses a calendar", entry => {
  const select = vi.fn(), change = vi.fn();
  const props = { presentation: "picker" as const, disableConfirm: false,
    pickerValue: ["2026-12-01", "2027-01-01"], onSelect: select, onChange: change };
  render(english(entry === "date" ? <DatePicker range {...props} /> : <DateRangePicker {...props} />));
  expect(screen.queryByRole("listbox")).toBeNull();
  const confirm = button(enUS.pickerConfirmButtonText) as HTMLButtonElement;
  expect(confirm.disabled).toBe(true);
  expect(select).not.toHaveBeenCalled();
  fireEvent.click(button("2026-12-04"));
  expect(confirm.disabled).toBe(true);
  fireEvent.click(button("2026-12-09"));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(confirm);
  expect(change.mock.lastCall?.[0]).toEqual(["2026-12-04", "2026-12-09"]);
});

it.each([false, true])("localizes empty endpoint summaries without selecting a date (showTime=%s)", showTime => {
  const change = vi.fn();
  const panel = (locale: "en-US" | "zh-CN") => (
    <LocaleProvider locale={locale} messages={{ "en-US": enUS, "zh-CN": zhCN }}>
      <DateRangePicker value={[]} rangeGrouping="endpoint" showTime={showTime} onChange={change}/>
    </LocaleProvider>
  );
  const view = render(panel("en-US"));
  const start = endpoint(showTime ? enUS.timeRangeStart : enUS.dateRangeStart, "Select start");
  fireEvent.click(endpoint(showTime ? enUS.timeRangeEnd : enUS.dateRangeEnd, "Select end"));
  expect(start.getAttribute("aria-pressed")).toBe("false");
  view.rerender(panel("zh-CN"));
  expect(endpoint(showTime ? zhCN.timeRangeEnd : zhCN.dateRangeEnd, "选择结束").getAttribute("aria-pressed")).toBe("true");
  expect(endpoint(showTime ? zhCN.timeRangeStart : zhCN.dateRangeStart, "选择开始")).toBe(start);
  expect(start.querySelector("small")).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it("formats the active endpoint button from timeFields while preserving model seconds", () => {
  const change = vi.fn();
  const panel = (seconds: boolean) => english(<DateRangePicker rangeGrouping="endpoint" showTime
    timeFields={seconds ? ["second", "hour", "minute"] : ["hour", "minute"]}
    value={["2026-12-02 09:45:17", "2026-12-03 18:20:22"]} onChange={change}/>);
  const view = render(panel(false));
  expect(endpoint(enUS.timeRangeStart, "2026-12-02").textContent).toBe("2026-12-02");
  expect(button(enUS.timePickerHint + " 09:45").textContent).toBe("09:45");
  view.rerender(panel(true));
  expect(button(enUS.timePickerHint + " 09:45:17").textContent).toBe("09:45:17");
  expect(change).not.toHaveBeenCalled();
});

it("shows both available clocks in part mode and a localized action for an empty range", () => {
  const draw = (value: (string | null)[]) => english(<DateRangePicker showTime rangeGrouping="part"
    timeFields={["hour", "minute"]} value={value} />);
  const view = render(draw(["2026-10-20 09:30:17", "2026-10-25 18:45:11"]));
  expect(button(enUS.timePickerHint + " 09:30 – 18:45").textContent).toBe("09:30 – 18:45");
  view.rerender(draw(["2026-10-20 09:30:17", null]));
  const toggle = button(enUS.timePickerHint + " 09:30 – —");
  expect(toggle.textContent).toBe("09:30 – —");
  fireEvent.click(toggle);
  expect(button(enUS.datePickerHint + " 2026-10-20 – —").textContent).toBe("2026-10-20 – —");
  view.rerender(draw([]));
  expect(button(enUS.datePickerHint)).toBe(toggle);
  fireEvent.click(toggle);
  view.rerender(draw([]));
  expect(button(enUS.timePickerHint).textContent).toBe(enUS.timePickerHint);
});

it.each(["direct", "popup"] as const)("updates empty %s endpoint prompts when controlled values arrive or clear", editMode => {
  const change = vi.fn();
  const panel = (value: (string | null)[]) => english(<DateRange editMode={editMode} open popupContainer={false}
    rangeGrouping="endpoint" showTime timeFields={["hour", "minute"]} value={value} onChange={change}/>);
  const view = render(panel(["2026-12-02 09:45:17", null]));
  const end = endpoint(enUS.timeRangeEnd, "Select end");
  const label = within(end).getByText("Select end");
  expect(label.hidden).toBe(false);
  expect(label.closest("[hidden]")).toBeNull();
  fireEvent.click(end);
  expect(end.getAttribute("aria-pressed")).toBe("true");
  expect(endpoint(enUS.timeRangeStart, "2026-12-02").getAttribute("aria-pressed")).toBe("false");
  view.rerender(panel([null, "2026-12-03 18:20:22"]));
  expect(endpoint(enUS.timeRangeStart, "Select start").querySelector("small")).toBeNull();
  expect(endpoint(enUS.timeRangeEnd, "2026-12-03")).toBe(end);
  expect(end.getAttribute("aria-pressed")).toBe("true");
  view.rerender(panel([]));
  expect(endpoint(enUS.timeRangeEnd, "Select end")).toBe(end);
  expect(end.querySelector("small")).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it("removes date range popup references from the tab order while their fieldset is disabled", async () => {
  const open = vi.fn();
  const view = render(english(<fieldset disabled>
    <DateRange editMode="popup" aria-label="Travel dates" rangeGrouping="endpoint"
      defaultValue={["2026-12-02", "2026-12-03"]} onOpenChange={open} />
  </fieldset>));
  const fieldset = view.container.querySelector("fieldset")!;
  const references = () => within(screen.getByRole("group", { name: "Travel dates" }))
    .getAllByRole("button").filter(button => button.hasAttribute("data-range-endpoint"));
  const [start, end] = references();

  for (const reference of [start, end]) {
    expect(reference.getAttribute("aria-disabled")).toBe("true");
    expect(reference.hasAttribute("tabindex")).toBe(false);
    fireEvent.click(reference);
    fireEvent.keyDown(reference, { key: "Enter" });
  }
  expect(open).not.toHaveBeenCalled();

  await act(async () => { fieldset.disabled = false; });
  expect(references()).toEqual([start, end]);
  expect(end.hasAttribute("aria-disabled")).toBe(false);
  expect(end.tabIndex).toBe(0);
  fireEvent.keyDown(end, { key: "Enter" });
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(open).toHaveBeenCalledExactlyOnceWith(true);

  await act(async () => { fieldset.disabled = true; });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(end.getAttribute("aria-disabled")).toBe("true");
  expect(end.hasAttribute("tabindex")).toBe(false);
  expect(open.mock.calls).toEqual([[true], [false]]);
});

it("uses three columns for year navigation and bounds Home and End to the displayed row", () => {
  const change = vi.fn();
  render(english(<DatePicker defaultPickerValue="2026-12-02" onChange={change} />));
  fireEvent.click(button("December 2026"));
  fireEvent.click(button("2026"));
  const year = button("2026");
  year.focus();
  fireEvent.keyDown(year, { key: "ArrowDown" });
  expect(document.activeElement).toBe(button("2029"));
  fireEvent.keyDown(button("2029"), { key: "Home" });
  expect(document.activeElement).toBe(button("2027"));
  fireEvent.keyDown(button("2027"), { key: "End" });
  expect(document.activeElement).toBe(button("2029"));
  button("2099").focus();
  fireEvent.keyDown(button("2099"), { key: "End" });
  expect(document.activeElement).toBe(button("2099"));
  expect(change).not.toHaveBeenCalled();
});

it("follows a shadow host direction after changing month without committing a day", () => {
  const host = document.createElement("section");
  const mount = document.createElement("div");
  const shadow = host.attachShadow({ mode: "open" });
  shadow.append(mount);
  document.body.append(host);
  const change = vi.fn();
  const ui = (month: string) => <DatePicker pickerValue={month} onChange={change} />;
  const view = render(ui("2026-12-01"), { container: mount, baseElement: mount });
  try {
    view.rerender(ui("2027-01-01"));
    const day = (n: number) => view.getByRole("button", { name: "2027-01-" + n });
    day(12).focus();
    host.dir = "rtl";
    fireEvent.keyDown(day(12), { key: "ArrowRight" });
    expect(shadow.activeElement).toBe(day(11));
    host.dir = "ltr";
    fireEvent.keyDown(day(11), { key: "ArrowRight" });
    expect(shadow.activeElement).toBe(day(12));
    expect(change).not.toHaveBeenCalled();
  } finally {
    view.unmount();
    host.remove();
  }
});

it("keeps row navigation inside January's partial weeks and skips unavailable dates", () => {
  const change = vi.fn();
  render(english(<DatePicker defaultPickerValue="2027-01-01" dayStartOfWeek={0}
    disabledDate={date => date.getDate() === 1} onChange={change} />));
  const second = button("2027-01-02");
  second.focus();
  fireEvent.keyDown(second, { key: "Home" });
  expect(document.activeElement).toBe(second);
  fireEvent.keyDown(second, { key: "ArrowDown" });
  expect(document.activeElement).toBe(button("2027-01-09"));
  fireEvent.keyDown(button("2027-01-09"), { key: "Home" });
  expect(document.activeElement).toBe(button("2027-01-03"));
  expect(fireEvent.keyDown(button("2027-01-03"), { key: "End", keyCode: 229 })).toBe(true);
  expect(document.activeElement).toBe(button("2027-01-03"));
  const last = button("2027-01-31");
  last.focus();
  fireEvent.keyDown(last, { key: "End" });
  expect(document.activeElement).toBe(last);
  expect(change).not.toHaveBeenCalled();
});

it("preserves the time view across quick selection and keeps both endpoint switches available", () => {
  const change = vi.fn(), select = vi.fn();
  const {container} = render(english(<DateRangePicker rangeGrouping="endpoint" showTime
    value={["2026-10-20 10:00:00", "2026-10-25 17:00:00"]} onChange={change} onSelect={select} />));
  const footer = container.querySelector<HTMLElement>(".mp-date-range-picker__current")!;
  const toggle = within(footer).getByRole("button", {name: /^SELECT TIME(?: |$)/});
  expect(footer.querySelector(".mp-temporal-current__date")).toBeNull();
  const clockIcon = toggle.querySelector("svg")!.innerHTML;
  fireEvent.click(toggle);
  fireEvent.click(within(footer).getByRole("button", {name: "Quick selection"}));
  expect(screen.getByRole("group", {name: "Quick selection"})).toBeTruthy();
  expect(screen.queryByRole("listbox")).toBeNull();
  fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-10-25"));
  expect(screen.queryByRole("group", {name: "Quick selection"})).toBeNull();
  expect(within(screen.getByRole("group", {name: enUS.timeRangeEnd})).getAllByRole("listbox")).toHaveLength(3);
  expect(toggle.querySelector("svg")!.innerHTML).not.toBe(clockIcon);
  expect(endpoint(enUS.timeRangeEnd, "2026-10-25").getAttribute("aria-pressed")).toBe("true");
  expect(within(footer).getByRole("button", {name: enUS.datePickerHint + " 2026-10-25", pressed: true})).toBe(toggle);
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-pressed")).toBe("false");
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
});

it.each([
  ["date", "2026-12-05", "2026-12-04", "2026-12-03"],
  ["month", "2026-05", "2026-04", "2026-03"],
  ["year", "2026", "2025", "2024"],
] as const)("previews a reversed %s range only while a mouse is over the pending calendar", (type, start, middle, end) => {
  const change = vi.fn(), select = vi.fn();
  const panel = () => english(<DatePicker range type={type} pickerValue={start} onSelect={select} onChange={change} />);
  render(panel());
  fireEvent.click(button(start));
  const count = select.mock.calls.length;
  const cell = button(end);
  function point(pointerType: "mouse" | "touch") {
    const event = new MouseEvent("pointerover", { bubbles: true });
    fireEvent(cell, Object.assign(event, { pointerType }));
  }
  point("touch");
  expect(cell.hasAttribute("data-range-preview")).toBe(false);
  point("mouse");
  expect(cell.hasAttribute("data-range-start")).toBe(true);
  expect(button(start).hasAttribute("data-range-end")).toBe(true);
  expect(button(middle).hasAttribute("data-range-preview")).toBe(true);
  expect(cell.getAttribute("aria-pressed")).toBe("false");
  fireEvent(cell, new MouseEvent("pointerout", { bubbles: true, relatedTarget: document.body }));
  expect(button(middle).hasAttribute("data-range-preview")).toBe(false);
  expect(select.mock.calls).toHaveLength(count);
  expect(change).not.toHaveBeenCalled();
  point("mouse");
  fireEvent.click(cell);
  expect(button(middle).hasAttribute("data-in-range")).toBe(true);
  expect(button(middle).hasAttribute("data-range-preview")).toBe(false);
});

it.each(["page", "scroll", "line"] as const)("highlights only the endpoint being edited in the %s calendar", interactiveMode => {
  const select = vi.fn(), change = vi.fn();
  const { container } = render(english(<DateRangePicker rangeGrouping="endpoint" interactiveMode={interactiveMode}
    value={["2026-12-01", "2026-12-03"]} pickerValue={["2026-12-01", "2027-01-01"]}
    min="2026-12-01" max="2026-12-31" disableConfirm={false} onSelect={select} onChange={change} />));
  const day = (n: string) => container.querySelector<HTMLButtonElement>('button[aria-label="2026-12-' + n + '"]')!;
  const assertHighlight = (start: boolean) => {
    expect(day("01").getAttribute("aria-pressed")).toBe(String(start));
    expect(day("03").getAttribute("aria-pressed")).toBe(String(!start));
    expect(day("02").hasAttribute("data-in-range")).toBe(false);
  };
  assertHighlight(true);
  fireEvent.click(endpoint(enUS.dateRangeEnd, "2026-12-03"));
  assertHighlight(false);
  expect(select).not.toHaveBeenCalled();
  fireEvent.click(day("02"));
  expect(select.mock.lastCall?.[0]).toEqual(["2026-12-01", "2026-12-02"]);
  expect(day("01").getAttribute("aria-pressed")).toBe("false");
  expect(day("02").getAttribute("aria-pressed")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toEqual(["2026-12-01", "2026-12-02"]);
});

it("starts a fresh week range from the public DatePicker without committing the previous end", () => {
  const select = vi.fn(), change = vi.fn();
  const {container} = render(english(<DatePicker range type="week" dayStartOfWeek={1}
    defaultPickerValue={["2026-12-01", "2027-01-01"]} value={["2026-12-07", "2026-12-21"]}
    disableConfirm={false} onSelect={select} onChange={change}/>));
  expect(container.querySelector(".mp-date-period-picker__endpoints")).toBeNull();
  const weeks = container.querySelectorAll<HTMLButtonElement>(".mp-date-period-picker__choices button");
  fireEvent.click(weeks[2]);
  expect(select.mock.lastCall?.[0]).toEqual(["2026-12-14", undefined]);
  expect(select.mock.lastCall?.[1]).toEqual([expect.any(Date), undefined]);
  expect(select.mock.lastCall?.[2]).toEqual([weeks[2].getAttribute("aria-label"), ""]);
  expect((button(enUS.pickerConfirmButtonText) as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(weeks[1]);
  expect(select.mock.lastCall?.[0]).toEqual(["2026-12-07", "2026-12-14"]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toEqual(["2026-12-07", "2026-12-14"]);
});

it.each([
  {type: "week", start: "2026-12-07", end: "2026-12-21", target: "2026-12-14"},
  {type: "quarter", start: "2026-01", end: "2026-10", target: "2026-07"},
] as const)("keeps the locked start when replacing a $type range end", ({type, start, end, target}) => {
  const change = vi.fn();
  const { container } = render(english(<DateRangePicker type={type} rangeGrouping="endpoint" dayStartOfWeek={1}
    value={[start, end]} disabled={[true, false]} disableConfirm={false} onChange={change} />));
  const switches = container.querySelectorAll<HTMLButtonElement>(".mp-date-period-picker__endpoints button");
  expect(switches[0].disabled).toBe(true);
  expect(switches[1].getAttribute("aria-pressed")).toBe("true");
  const choices = container.querySelectorAll<HTMLButtonElement>(".mp-date-period-picker__choices button");
  fireEvent.click(choices[2]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toEqual([start, target]);
});

it.each(["calendar", "calendarPicker", "picker"] as const)("shows the selected time precision and current draft in the single %s footer", presentation => {
  const change = vi.fn();
  const panel = (value: string, seconds: boolean) => english(<DatePicker presentation={presentation}
    showTime value={value} min={value ? undefined : "2090-01-01 11:20:00"} timeFields={seconds ? ["hour", "minute", "second"] : ["hour", "minute"]} onChange={change}/>);
  const view = render(panel("2026-12-02 09:45:17", false));
  const summary = () => view.container.querySelector(".mp-date-picker__current")!;
  const clock = () => summary().querySelector(".mp-date-picker__current-time-value")!.textContent;
  expect(clock()).toBe("09:45");
  const toggle = button(/^SELECT TIME(?: |$)/);
  expect(within(toggle).getByText(enUS.timePickerHint)).toBeTruthy();
  fireEvent.click(toggle.querySelector("svg")!);
  expect(button(enUS.datePickerHint)).toBe(toggle);
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(within(toggle).getByText(enUS.datePickerHint));
  view.rerender(panel("2026-12-02 09:45:17", true));
  expect(clock()).toBe("09:45:17");
  view.rerender(panel("", false));
  expect(clock()).toBe(presentation === "picker" ? "11:20" : "");
  expect(summary().querySelector(".mp-date-picker__current-value")?.textContent).toBe(
    presentation === "picker" ? "2090-01-01" : enUS.datePickerHint,
  );
  expect(change).not.toHaveBeenCalled();
});

it.each([
  ["picker", "en-US", enUS],
  ["calendarPicker", "zh-CN", zhCN],
  ["calendar", "zh-CN", zhCN],
] as const)("switches %s range endpoints separately from the %s view toggle", (presentation, locale, messages) => {
  const change = vi.fn(), select = vi.fn();
  render(<LocaleProvider locale={locale} messages={{ [locale]: messages }}>
    <DateRangePicker showTime rangeGrouping="endpoint" presentation={presentation}
      value={["2026-12-02 09:45:17", "2026-12-03 18:20:22"]} onSelect={select} onChange={change} />
  </LocaleProvider>);
  const start = endpoint(messages.timeRangeStart, "2026-12-02");
  const end = endpoint(messages.timeRangeEnd, "2026-12-03");
  fireEvent.click(end);
  expect(end.getAttribute("aria-pressed")).toBe("true");
  const toggle = button(messages.timePickerHint + " 18:20:22");
  expect(toggle.matches(".mp-button--variant-tonal.mp-button--status-primary")).toBe(true);
  fireEvent.click(toggle.querySelector("svg")!);
  expect(button(messages.datePickerHint + " 2026-12-03")).toBe(toggle);
  expect(toggle.textContent).toBe("2026-12-03");
  fireEvent.click(start);
  expect(start.getAttribute("aria-pressed")).toBe("true");
  expect(end.getAttribute("aria-pressed")).toBe("false");
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  expect(button(messages.datePickerHint + " 2026-12-02")).toBe(toggle);
  fireEvent.click(within(toggle).getByText("2026-12-02"));
  expect(toggle.textContent).toBe("09:45:17");
  expect(button(messages.timePickerHint + " 09:45:17")).toBe(toggle);
  expect(toggle.getAttribute("aria-pressed")).toBe("false");
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});

it("applies the single-date Now action with the default confirmation policy", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 23, 12));
    const change = vi.fn();
    const select = vi.fn();
    render(english(<DatePicker defaultValue="2026-10-11" onSelect={select} onChange={change}/>));
    fireEvent.click(screen.getByRole("button", { name: "Now" }));
    expect(select.mock.lastCall?.[0]).toBe("2026-10-23");
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(button("Confirm"));
    expect(change.mock.calls.map(([value]) => value)).toEqual(["2026-10-23"]);
  } finally {
    vi.useRealTimers();
  }
});

it("keeps paired wheel captions passive and applies Now only to the focused endpoint", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new globalThis.Date(2026, 9, 22, 12, 34, 56));
    const change = vi.fn();
    const { container } = render(english(<DateRangePicker showTime disableConfirm={false}
      defaultValue={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} onChange={change} />));
    fireEvent.click(button(/^SELECT TIME(?: |$)/));
    const captions = container.querySelector(".mp-time-range-picker__captions")!;
    const times = () => Array.from(captions.querySelectorAll("dd"), el => el.textContent);
    expect(times()).toEqual(["09:30:00", "18:00:00"]);
    expect(captions.querySelector("button, [tabindex]")).toBeNull();
    fireEvent.focus(screen.getAllByRole("listbox")[3]);
    expect(captions.querySelector("[aria-current=true] dd")?.textContent).toBe("18:00:00");
    fireEvent.click(button(enUS.datePickerNowButtonText));
    expect(times()).toEqual(["09:30:00", "12:34:56"]);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(button(enUS.pickerConfirmButtonText));
    expect(change.mock.lastCall?.[0]).toEqual(["2026-10-20 09:30:00", "2026-10-22 12:34:56"]);
  } finally { vi.useRealTimers(); }
});

it.each([false, true])("completes consecutive calendar selections in one batch (showTime=%s)", showTime => {
  const select = vi.fn(), change = vi.fn();
  const first = "2026-10-20";
  const second = "2026-10-25";
  const model = (day: string, end = false) => showTime ? day + (end ? " 18:45:00" : " 09:30:00") : day;
  render(english(<DateRangePicker showTime={showTime} rangeGrouping="part" disableConfirm={false}
    pickerValue={[model(first), model("2026-11-01")]} value={[model("2026-10-18"), model("2026-10-28", true)]}
    onSelect={select} onChange={change} />));
  act(() => {
    fireEvent.click(screen.getByRole("button", {name: first}));
    fireEvent.click(screen.getByRole("button", {name: second}));
    fireEvent.click(screen.getByRole("button", {name: enUS.pickerConfirmButtonText}));
  });
  const complete = [model(first), model(second, true)];
  expect(select.mock.calls.map(([value]) => value)).toEqual([[model(first)], complete]);
  expect(change.mock.calls.map(([value]) => value)).toEqual([complete]);
});

it("preserves changes to both time endpoints before confirming in the same batch", () => {
  const select = vi.fn(), change = vi.fn();
  render(english(<DateRangePicker showTime disableConfirm={false}
    value={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} onSelect={select} onChange={change} />));
  fireEvent.click(button(/^SELECT TIME(?: |$)/));
  const [startHours, , , endHours] = screen.getAllByRole("listbox");
  act(() => {
    fireEvent.keyDown(startHours, {key: "ArrowDown"});
    fireEvent.keyDown(endHours, {key: "ArrowDown"});
    fireEvent.click(button(enUS.pickerConfirmButtonText));
  });
  expect(select.mock.calls.map(([value]) => value)).toEqual([
    ["2026-10-20 10:30:00", "2026-10-25 18:00:00"],
    ["2026-10-20 10:30:00", "2026-10-25 19:00:00"],
  ]);
  expect(change.mock.calls.map(([value]) => value)).toEqual([["2026-10-20 10:30:00", "2026-10-25 19:00:00"]]);
});

it.each(["ltr", "rtl"] as const)("crosses the paired date-time wheels by keyboard in %s", dir => {
  const select = vi.fn();
  const {container} = render(english(<DateRangePicker dir={dir} showTime disableConfirm={false}
    defaultValue={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} onSelect={select}/>));
  fireEvent.click(button(/^SELECT TIME(?: |$)/));
  const [, , startSeconds, endHours] = screen.getAllByRole("listbox");
  fireEvent.keyDown(startSeconds, {key: dir === "rtl" ? "ArrowLeft" : "ArrowRight"});
  expect(document.activeElement).toBe(endHours);
  expect(container.querySelector(".mp-time-range-picker__captions [aria-current=true] dt")?.textContent).toBe(enUS.timeRangeEnd);
  fireEvent.keyDown(endHours, {key: dir === "rtl" ? "ArrowRight" : "ArrowLeft"});
  expect(document.activeElement).toBe(startSeconds);
  expect(select).not.toHaveBeenCalled();
});

it("shows only the selected positions on a locked endpoint in the paired time editor", () => {
  const select = vi.fn();
  render(english(<DateRangePicker showTime disabled={[true, false]} disableConfirm={false}
    timeFields={["minute", "hour"]}
    defaultValue={["2026-10-20 09:30:17", "2026-10-25 18:00:00"]} onSelect={select}/>));
  fireEvent.click(button(/^SELECT TIME(?: |$)/));
  const [startMinute, startHour, endMinute] = screen.getAllByRole("listbox");
  expect(within(startMinute).getAllByRole("option").map(item => item.textContent)).toEqual(["30"]);
  expect(within(startHour).getAllByRole("option").map(item => item.textContent)).toEqual(["09"]);
  expect(startHour.getAttribute("aria-disabled")).toBe("true");
  fireEvent.keyDown(startHour, {key:"ArrowDown"});
  expect(select).not.toHaveBeenCalled();
  fireEvent.keyDown(endMinute, {key:"ArrowDown"});
  expect(select.mock.lastCall?.[0]).toEqual(["2026-10-20 09:30:17", "2026-10-25 18:01:00"]);
});

it("activates a paired endpoint when touch starts on its time wheel", () => {
  const select = vi.fn();
  const {container} = render(english(<DateRangePicker showTime disableConfirm={false}
    defaultValue={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} onSelect={select}/>));
  fireEvent.click(button(/^SELECT TIME(?: |$)/));
  const endHours = screen.getAllByRole("listbox")[3];
  fireEvent.touchStart(endHours);
  expect(container.querySelector(".mp-time-range-picker__captions [aria-current=true] dt")?.textContent).toBe(enUS.timeRangeEnd);
  expect(select).not.toHaveBeenCalled();
});

it.each([false, true])("uses the unfinished end for Now after a calendar selection (time view: %s)", (timeView) => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 22, 12, 34, 56));
    const change = vi.fn();
    const { container } = render(english(<DateRangePicker showTime disableConfirm={false}
      defaultValue={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} onChange={change} />));
    fireEvent.click(button("2026-10-21"));
    const confirm = button(enUS.pickerConfirmButtonText) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);
    if (timeView) fireEvent.click(button(/^SELECT TIME(?: |$)/));
    const activeCaption = container.querySelector(".mp-time-range-picker__captions [aria-current=true] dt");
    expect(activeCaption?.textContent).toBe(timeView ? enUS.timeRangeEnd : undefined);
    fireEvent.click(button(enUS.datePickerNowButtonText));
    expect(change).not.toHaveBeenCalled();
    expect(confirm.disabled).toBe(false);
    fireEvent.click(confirm);
    expect(change.mock.calls.map(([value]) => value)).toEqual([["2026-10-21 09:30:00", "2026-10-22 12:34:56"]]);
  } finally { vi.useRealTimers(); }
});

it("uses Now to fill the missing start without replacing an existing end", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 22, 12, 34, 56));
    const change = vi.fn();
    render(english(<DateRangePicker showTime disableConfirm={false}
      defaultValue={[undefined, "2026-10-25 18:00:00"]} onChange={change} />));
    fireEvent.click(button(enUS.datePickerNowButtonText));
    fireEvent.click(button(enUS.pickerConfirmButtonText));
    expect(change.mock.calls.map(([value]) => value)).toEqual([["2026-10-22 12:34:56", "2026-10-25 18:00:00"]]);
  } finally { vi.useRealTimers(); }
});

it("updates the visible month and weekday labels when the provider changes language", () => {
  const change = vi.fn(), navigate = vi.fn();
  const calendar = (locale: string) => (
    <LocaleProvider locale={locale} messages={{ "zh-CN": zhCN, "en-US": enUS }}>
      <DatePicker dayStartOfWeek={1} defaultValue="2026-12-03" onChange={change} onPickerValueChange={navigate} />
    </LocaleProvider>
  );
  const view = render(calendar("zh-CN"));
  const weekdays = () => Array.from(view.container.querySelectorAll(".mp-calendar-viewport__weekday"), day => day.textContent);
  expect(button("2026 十二月")).toBeTruthy();
  expect(weekdays()).toEqual(["一", "二", "三", "四", "五", "六", "日"]);
  view.rerender(calendar("en-US"));
  expect(button("December 2026")).toBeTruthy();
  expect(weekdays()).toEqual(["M", "T", "W", "T", "F", "S", "S"]);
  expect(button("2026-12-03").getAttribute("aria-pressed")).toBe("true");
  expect(navigate).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});

it("localizes linear week headings while respecting the configured first day", () => {
  const navigate = vi.fn(), change = vi.fn();
  const picker = (locale: "zh-CN" | "en-US", dayStartOfWeek: number) => (
    <LocaleProvider locale={locale} messages={{ "zh-CN": zhCN, "en-US": enUS }}>
      <DateRangePicker interactiveMode="line" dayStartOfWeek={dayStartOfWeek}
        pickerValue={["2026-12-09", "2027-01-09"]} onPickerValueChange={navigate} onChange={change} />
    </LocaleProvider>
  );
  const view = render(picker("zh-CN", 1));
  const weekdays = () => Array.from(view.container.querySelectorAll(".mp-calendar-viewport__weekday"), day => day.textContent);
  expect(weekdays()).toEqual(["一", "二", "三", "四", "五", "六", "日"]);
  view.rerender(picker("en-US", 6));
  expect(weekdays()).toEqual(["Sa", "Su", "Mo", "Tu", "We", "Th", "Fr"]);
  expect(navigate).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});

it.each([
  { mode: "page", label: enUS.datePickerNextMonth, expected: ["2027-01-01", "2027-02-01"] },
  { mode: "line", label: enUS.datePickerNextWeek, expected: ["2026-12-16", "2026-12-23"] },
] as const)("advances the $mode viewport for each arrow click in one batch", ({ mode, label, expected }) => {
  const update = vi.fn(), change = vi.fn();
  render(english(<DatePicker interactiveMode={mode} dayStartOfWeek={1}
    defaultPickerValue="2026-12-09" onPickerValueUpdate={update} onChange={change} />));
  const next = button(label);
  act(() => {
    fireEvent.click(next);
    fireEvent.click(next);
  });
  expect(update.mock.calls.map(([value]) => value)).toEqual(expected);
  expect(change).not.toHaveBeenCalled();
});

it("composes successive year arrows in the quarter picker", () => {
  const update = vi.fn();
  render(english(<DatePicker type="quarter" defaultPickerValue="2026-01" onPickerValueUpdate={update} />));
  const next = button(enUS.datePickerNextPeriod);
  act(() => {
    fireEvent.click(next);
    fireEvent.click(next);
  });
  expect(update.mock.calls.map(([value]) => value)).toEqual(["2027-01", "2028-01"]);
  expect(button("2028-Q1")).toBeTruthy();
});

it("keeps a controlled week until acknowledged and suppresses user navigation while readonly", () => {
  const navigate = vi.fn(), change = vi.fn(), select = vi.fn();
  const panel = (viewport: string, readonly = false) => english(
    <DatePicker interactiveMode="line" dayStartOfWeek={1} min="2026-12-27" max="2027-01-05"
      pickerValue={viewport} defaultValue="2026-12-31" readonly={readonly}
      onPickerValueChange={navigate} onChange={change} onSelect={select} />
  );
  const view = render(panel("2026-12-31"));
  expect(screen.getByText("2026.12.28 – 2027.01.03")).toBeTruthy();
  fireEvent.click(button(enUS.datePickerNextWeek));
  expect(navigate.mock.calls.map(([value]) => value)).toEqual(["2027-01-05"]);
  expect(button("2026-12-31").getAttribute("aria-pressed")).toBe("true");
  view.rerender(panel("2027-01-05", true));
  expect(screen.getByText("2027.01.04 – 10")).toBeTruthy();
  fireEvent.click(button(enUS.datePickerPreviousWeek));
  fireEvent.click(button("2027-01-05"));
  expect(navigate).toHaveBeenCalledTimes(1);
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  view.rerender(panel("2027-01-05"));
  expect((button(enUS.datePickerNextWeek) as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(button("2027-01-05"));
  expect(change.mock.lastCall?.[0]).toBe("2027-01-05");
});

it("restores a rejected month scroll, follows changed bounds, and suppresses readonly navigation", () => {
  const navigate = vi.fn(), change = vi.fn();
  const calendar = (min: string, max: string, readonly = false) =>
    <DatePicker pickerValue="2026-06-15" defaultValue="2026-06-03" interactiveMode="scroll"
      min={min} max={max} readonly={readonly} onPickerValueChange={navigate} onChange={change} />;
  const view = render(calendar("2026-01-01", "2026-12-31"));
  const scroll = view.container.querySelector<HTMLElement>(".mp-calendar-viewport__scroll")!;
  scroll.scrollTop = 9 * 320 + 12;
  fireEvent.scroll(scroll);
  expect(navigate.mock.calls.map(([value]) => value)).toEqual(["2026-10-01"]);
  expect(scroll.scrollTop).toBe(5 * 320);
  expect(button("2026-06-03").getAttribute("aria-pressed")).toBe("true");
  view.rerender(calendar("2026-04-08", "2026-05-31", true));
  expect(scroll.scrollTop).toBe(320);
  scroll.scrollTop = 0;
  fireEvent.scroll(scroll);
  expect(scroll.scrollTop).toBe(320);
  expect(navigate).toHaveBeenCalledTimes(1);
  view.rerender(calendar("2026-07-08", "2026-08-31"));
  expect(scroll.scrollTop).toBe(0);
  expect((button("2026-07-07") as HTMLButtonElement).disabled).toBe(true);
  expect(change).not.toHaveBeenCalled();
});

it("rechecks shortcuts against locked endpoints before staging or changing confirmation", () => {
  const start = "2026-09-10";
  let shortcutStart = start;
  const select = vi.fn(), shortcut = vi.fn(), change = vi.fn();
  render(english(<DateRangePicker rangeGrouping="endpoint" disabled={[true,false]}
    defaultValue={[start,"2026-09-15"]} onSelect={select} onSelectShortcut={shortcut} onChange={change}
    shortcuts={[
      {label:"Move both dates", value:["2026-09-12","2026-09-19"]},
      {label:"Extend delivery", value:() => [shortcutStart,"2026-09-19"]},
    ]}/>));
  fireEvent.click(button("Quick selection"));
  expect((button("Move both dates") as HTMLButtonElement).disabled).toBe(true);
  const extend = button("Extend delivery") as HTMLButtonElement;
  expect(extend.disabled).toBe(false);
  shortcutStart = "2026-09-12";
  fireEvent.click(extend);
  expect(screen.getByRole("group", {name:"Quick selection"})).toBeTruthy();
  expect(select).not.toHaveBeenCalled();
  expect(shortcut).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  shortcutStart = start;
  fireEvent.click(button("Extend delivery"));
  expect(screen.queryByRole("group", {name:"Quick selection"})).toBeNull();
  expect(select.mock.calls.map(([value]) => value)).toEqual([[start,"2026-09-19"]]);
  expect(shortcut).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.calls.map(([value]) => value)).toEqual([[start,"2026-09-19"]]);
});

it("keeps a range shortcut preview when a fresh candidate is rejected on click", () => {
  const start = "2026-09-10 09:00:00", end = "2026-09-15 18:00:00";
  const previewEnd = "2026-09-19 18:00:00", acceptedEnd = "2026-09-22 18:00:00";
  let candidate = [start, previewEnd];
  const select = vi.fn(), shortcut = vi.fn(), navigate = vi.fn(), change = vi.fn();
  render(english(<DateRangePicker showTime rangeGrouping="endpoint" disabled={[true, false]}
    defaultValue={[start, end]} onSelect={select} onSelectShortcut={shortcut}
    onPickerValueChange={navigate} onChange={change}
    shortcuts={[{label:"Extend delivery", value:() => candidate}]} />));

  fireEvent.click(button("Quick selection"));
  const extend = button("Extend delivery");
  fireEvent.mouseEnter(extend);
  expect(endpoint(enUS.timeRangeEnd, previewEnd.slice(0, 10))).toBeTruthy();

  candidate = ["2026-09-12 09:00:00", previewEnd];
  fireEvent.click(extend);
  expect(screen.getByRole("group", {name:"Quick selection"})).toBeTruthy();
  expect(endpoint(enUS.timeRangeEnd, previewEnd.slice(0, 10))).toBeTruthy();
  expect(select).not.toHaveBeenCalled();
  expect(shortcut).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();

  candidate = [start, acceptedEnd];
  fireEvent.mouseLeave(extend);
  expect(endpoint(enUS.timeRangeEnd, end.slice(0, 10))).toBeTruthy();
  fireEvent.click(extend);
  expect(screen.queryByRole("group", {name:"Quick selection"})).toBeNull();
  expect(select.mock.calls.map(([value]) => value)).toEqual([candidate]);
  expect(shortcut).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.calls.map(([value]) => value)).toEqual([candidate]);
});

it("keeps range feedback with the footer controls and confirms a replacement shortcut separately", () => {
  const change = vi.fn();
  const delivery = ["2026-12-08 09:00:00", "2026-12-09 18:00:00"];
  const {container} = render(english(
    <DateRangePicker showTime rangeGrouping="endpoint" disableConfirm={false}
      defaultValue={["2026-12-04 09:00:00", "2026-12-06 18:00:00"]}
      shortcuts={[{label: "Delivery window", value: delivery}]} onChange={change} />
  ));
  const footer = container.querySelector<HTMLElement>(".mp-date-range-picker__current")!;
  const quick = within(footer).getByRole("button", {name: "Quick selection"});
  fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-12-06"));
  fireEvent.click(button("2026-12-03"));
  expect(within(footer).getByRole("alert").textContent).toBe(enUS.dateTimeRangeOrderError);
  expect((button(enUS.pickerConfirmButtonText) as HTMLButtonElement).disabled).toBe(true);

  fireEvent.click(quick);
  fireEvent.click(button("Delivery window"));
  expect(screen.queryByRole("alert")).toBeNull();
  expect(within(footer).getByRole("button", {name: "Quick selection"})).toBe(quick);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.calls[0]?.[0]).toEqual(delivery);
});

it.each(["model", "confirmation"] as const)("honors a synchronous %s change from onSelect before committing", mode => {
  const update = vi.fn(), change = vi.fn(), confirm = vi.fn();
  const initial = "2026-04-10", proposed = "2026-04-11", replacement = "2026-04-12";
  function Owner() {
    const [updated, setUpdated] = useState(false);
    return <DatePicker presentation="calendar"
      value={updated && mode === "model" ? replacement : initial}
      pickerValue={initial} disableConfirm={!(updated && mode === "confirmation")}
      onValueChange={update} onChange={change} onConfirm={confirm}
      onSelect={() => flushSync(() => setUpdated(true))} />;
  }
  render(<Owner />);
  const date = (name: string) => screen.getByRole("button", { name });
  fireEvent.click(date(proposed));
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
  const active = mode === "model" ? replacement : proposed;
  expect(date(active).getAttribute("aria-pressed")).toBe("true");
  const save = screen.queryByRole("button", { name: "确认" });
  expect(Boolean(save)).toBe(mode === "confirmation");
  if (save) fireEvent.click(save);
  const expected = mode === "confirmation" ? [proposed] : [];
  expect(update.mock.calls.map(([value]) => value)).toEqual(expected);
  expect(change.mock.calls.map(([value]) => value)).toEqual(expected);
  expect(confirm.mock.calls.map(([value]) => value)).toEqual(expected);
});

it.each([
  { label: "Today", now: "2026-12-07T02:30:00Z", start: "2026-12-06 00:00:00", end: "2026-12-06 18:30:00" },
  { label: "This week", now: "2026-12-07T02:30:00Z", start: "2026-11-30 00:00:00", end: "2026-12-06 18:30:00" },
  { label: "Today", now: "2026-03-08T16:15:00Z", start: "2026-03-08 00:00:00", end: "2026-03-08 09:15:00" },
])("starts the $label shortcut in the configured time zone at $now", ({ label, now, start, end }) => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(now));
  try {
    const select = vi.fn(), change = vi.fn();
    render(english(<DateRangePicker showTime timeZone="America/Los_Angeles" dayStartOfWeek={1}
      onSelect={select} onChange={change} />));

    fireEvent.click(button("Quick selection"));
    fireEvent.click(button(label));
    expect(select.mock.lastCall?.[0]).toEqual([start, end]);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(button("Confirm"));
    expect(change.mock.lastCall?.[0]).toEqual([start, end]);
  } finally {
    vi.useRealTimers();
  }
});

it.each(["page", "scroll", "line"] as const)("refreshes the %s calendar's current-day marker at midnight in its time zone", interactiveMode => {
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
  vi.setSystemTime(new Date("2026-03-09T06:59:59Z"));
  const onChange = vi.fn(), onPickerValueChange = vi.fn();
  const panel = (showCurrent = true) => english(<DateRangePicker interactiveMode={interactiveMode}
    pickerValue={["2026-03-08", "2026-04-08"]} timeZone="America/Los_Angeles" showCurrent={showCurrent}
    onChange={onChange} onPickerValueChange={onPickerValueChange} />);
  const day = (date: string) => screen.getByRole("button", { name: date });
  try {
    const view = render(panel());
    expect(day("2026-03-08").getAttribute("aria-current")).toBe("date");
    expect(day("2026-03-09").hasAttribute("aria-current")).toBe(false);

    act(() => vi.advanceTimersByTime(1000));
    expect(day("2026-03-08").hasAttribute("aria-current")).toBe(false);
    expect(day("2026-03-09").getAttribute("aria-current")).toBe("date");
    view.rerender(panel(false));
    expect(day("2026-03-09").hasAttribute("aria-current")).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
    expect(onPickerValueChange).not.toHaveBeenCalled();
  } finally {
    vi.useRealTimers();
  }
});

it.each(["page", "scroll", "line"] as const)("navigates the %s calendar grid without changing the range", interactiveMode => {
  const select = vi.fn(), navigate = vi.fn();
  let canceled = false;
  const {container} = render(english(<div dir="rtl" onKeyDownCapture={event => {
    if (canceled && event.key === "ArrowLeft") event.preventDefault();
  }}>
    <DateRangePicker interactiveMode={interactiveMode} rangeGrouping="endpoint" dayStartOfWeek={1}
      value={["2026-12-09", "2026-12-15"]} pickerValue={["2026-12-09", "2027-01-09"]}
      min="2026-12-01" max="2026-12-31" disabledDate={date => date.getDate() === 10}
      onSelect={select} onPickerValueChange={navigate} />
  </div>));
  const day = (n: string) => within(container.querySelector('[data-mode="' + interactiveMode + '"]')!)
    .getByRole("button", {name:"2026-12-" + n});
  const current = day("09");
  current.focus();
  fireEvent.keyDown(current, {key:"ArrowLeft", isComposing:true});
  expect(document.activeElement).toBe(current);
  canceled = true;
  fireEvent.keyDown(current, {key:"ArrowLeft"});
  expect(document.activeElement).toBe(current);
  canceled = false;
  fireEvent.keyDown(current, {key:"ArrowLeft"});
  expect(document.activeElement).toBe(day("11"));
  fireEvent.keyDown(day("11"), {key:"Home"});
  expect(document.activeElement).toBe(day("07"));
  fireEvent.keyDown(day("07"), {key:"End"});
  expect(document.activeElement).toBe(day("13"));
  expect(current.getAttribute("aria-pressed")).toBe("true");
  expect(select).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();
});


it.each(["dismiss", "fieldset"] as const)("ignores stale date range footer and endpoint actions after %s", async reason => {
  const onOpenChange = vi.fn(), onSelect = vi.fn(), onChange = vi.fn();
  const field = <fieldset><DateRange editMode="popup" open rangeGrouping="endpoint" showTime
    value={["2026-12-02 09:45:17", "2026-12-03 18:20:22"]} {...{onOpenChange, onSelect, onChange}} /></fieldset>;
  const view = render(english(field));
  const group = view.container.querySelector("fieldset")!;
  const dialog = within(screen.getByRole("dialog"));
  const initial = enUS.timePickerHint + " 09:45:17";
  const toggle = dialog.getByRole("button", {name:initial});
  const end = endpoint(enUS.timeRangeEnd, "2026-12-03");
  expect(end.getAttribute("aria-pressed")).toBe("false");
  expect(group.contains(toggle)).toBe(false);

  await act(async () => {
    if (reason === "dismiss") fireEvent.keyDown(toggle, {key:"Escape"});
    else group.disabled = true;
    fireEvent.click(end);
    fireEvent.click(toggle);
    if (reason === "fieldset") group.disabled = false;
  });
  expect(onOpenChange.mock.calls).toEqual(reason === "dismiss" ? [[false]] : []);
  expect(dialog.getByRole("button", {name:initial})).toBe(toggle);
  expect(end.getAttribute("aria-pressed")).toBe("false");
  expect(onSelect).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();

  fireEvent.click(end);
  expect(end.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(toggle);
  expect(dialog.getAllByRole("listbox").length).toBeGreaterThan(0);
  expect(onSelect).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
});
