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
  const toggle = button("Quick");
  const custom = button("Custom");
  act(() => {
    toggle.click();
    custom.click();
  });
  expect(toggle.getAttribute("aria-pressed")).toBe("false");
  expect(custom.getAttribute("aria-pressed")).toBe("true");
  expect(screen.queryByRole("group", {name: "Quick selection"})).toBeNull();
  expect(select).not.toHaveBeenCalled();
  expect(shortcut).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();

  fireEvent.click(toggle);
  expect(button("Delivery")).toBeTruthy();
  fireEvent.click(button("Delivery"));
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  expect(select.mock.calls[0]?.[0]).toEqual(next);
  expect(change).not.toHaveBeenCalled();
});

function endpoint(description: string, _name?: string) {
  const index = /end|结束/i.test(description) ? "1" : "0";
  const control = document.querySelector<HTMLButtonElement>(
    `button.mp-date-panel__endpoint-tab[data-range-endpoint="${index}"]`,
  );
  if (!control) throw new Error("Missing endpoint: " + description);
  return control;
}
it.each([true, false])("keeps the configured confirmation behavior after replacing a Now draft (immediate=%s)", immediate => {
  vi.useFakeTimers({toFake: ["Date"]});
  try {
    vi.setSystemTime(new Date(2026, 9, 22, 12, 0, 0));
    const change = vi.fn(), confirm = vi.fn();
    const picker = (value: string[]) => english(<DateRangePicker showTime rangeGrouping="endpoint" disableConfirm={immediate}
      value={value} pickerValue={["2026-10-01 00:00:00", "2026-11-01 00:00:00"]} onChange={change} onConfirm={confirm} />);
    const view = render(picker(["2026-10-20 09:00:00", "2026-10-25 18:00:00"]));

    fireEvent.click(screen.getByRole("button", {name: enUS.datePickerNowButtonText}));
    expect(screen.getByRole("button", {name: enUS.pickerConfirmButtonText})).toBeTruthy();
    expect(change).not.toHaveBeenCalled();

    view.rerender(picker(["2026-10-21 09:00:00", "2026-10-27 18:00:00"]));
    expect(change).not.toHaveBeenCalled();
    expect(confirm).not.toHaveBeenCalled();
    expect(Boolean(screen.queryByRole("button", {name: enUS.pickerConfirmButtonText}))).toBe(!immediate);
    fireEvent.click(screen.getByRole("button", {name: "2026-10-23"}));
    expect(change).toHaveBeenCalledTimes(immediate ? 1 : 0);
    if (!immediate) {
      fireEvent.click(screen.getByRole("button", {name: enUS.pickerConfirmButtonText}));
    }
    const expected = [["2026-10-23 09:00:00", "2026-10-27 18:00:00"]];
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
  render(english(<DatePicker showNowButton disableConfirm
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
    return <DatePicker readonly={updated && next === "readonly"}
      value="2026-04-10" defaultPickerValue="2026-04-10" shortcuts={[shortcut]} previewShortcut={false}
      pickerValue={updated && next === "controlled viewport" ? shortcut.value : undefined}
      onSelect={() => flushSync(() => setUpdated(true))}
      onPickerValueChange={updated ? updatedNavigation : previousNavigation}
      onSelectShortcut={updated ? updatedShortcut : previousShortcut} />;
  }
  render(english(<Picker />));
  fireEvent.click(button("Quick"));
  fireEvent.click(button(shortcut.label));
  fireEvent.click(button("Custom"));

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
    render(english(<DatePicker disableConfirm={false}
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
        interactiveMode="page"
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
  expect(button("2026-12")).toBeTruthy();
  rerender(calendar("2027-01-01"));
  expect(button("2027-01")).toBeTruthy();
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
it("chooses a year and month via the header picker popover without hiding the grid or publishing an intermediate selection", () => {
  const onChange = vi.fn();
  render(
    english(<DatePicker interactiveMode="page" defaultPickerValue="2026-12-02" onChange={onChange} />),
  );
  const headerBtn = button("2026-12");
  expect(headerBtn.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(headerBtn);
  expect(headerBtn.getAttribute("aria-expanded")).toBe("true");
  const popover = screen.getByRole("dialog", { name: "2026-12" });
  // Date grid remains visible while the header picker popover is open
  expect(button("2026-12-15")).toBeTruthy();
  const yearListbox = within(popover).getByRole("listbox", { name: enUS.datePickerColumnYear });
  fireEvent.click(within(yearListbox).getByRole("option", { name: "2028" }));
  const updatedPopover = screen.getByRole("dialog", { name: "2028-12" });
  const monthListbox = within(updatedPopover).getByRole("listbox", { name: enUS.datePickerColumnMonth });
  fireEvent.click(within(monthListbox).getByRole("option", { name: "FEB" }));
  expect(onChange).not.toHaveBeenCalled();
  expect(button("2028-02")).toBeTruthy();
  fireEvent.click(button("2028-02-29"));
  expect(screen.queryByRole("dialog")).toBeNull();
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
  const monthListbox = screen.getByRole("listbox", { name: enUS.datePickerColumnMonth });
  const aprOption = within(monthListbox).getByRole("option", { name: "APR" });
  expect(aprOption.classList.contains("mp-picker__option--selected")).toBe(true);
  fireEvent.click(aprOption);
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
  expect(screen.getAllByRole("listbox").length).toBeGreaterThan(0);
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(onChange).toHaveBeenCalledExactlyOnceWith("2026-12-03 11:30:45",
    new Date("2026-12-03T16:30:45.000Z"), expect.any(String));
});
it("filters disabled time options per endpoint on the floating time wheel", () => {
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
  const minuteWheel = screen.getByRole("listbox", { name: enUS.datePickerColumnMinute });
  expect(within(minuteWheel).queryByRole("option", { name: "30" })).toBeNull();
  expect(onChange).not.toHaveBeenCalled();
  const hourWheel = screen.getByRole("listbox", { name: enUS.datePickerColumnHour });
  fireEvent.click(within(hourWheel).getByRole("option", { name: "19" }));
  expect(onChange.mock.calls[0]?.[0]).toEqual([
    "2026-07-01 06:15:19",
    "2026-08-04 19:16:31",
  ]);
});

it("validates floating time wheel choices per endpoint against min and disabledTime", () => {
  const onChange = vi.fn();
  render(english(<DateRangePicker rangeGrouping="endpoint" showTime timeZone="UTC"
    defaultValue={["2026-08-04 17:45:00", "2026-08-04 18:45:00"]}
    min={new globalThis.Date("2026-08-04T17:30:00.500Z")}
    disabledTime={(date, side) => ({
      disabledHours: () => side === "end" && date.getUTCMinutes() === 0 ? [18] : [],
    })}
    onChange={onChange} />));
  const startMinutes = within(screen.getByRole("listbox", { name: enUS.datePickerColumnMinute }))
    .getAllByRole("option").map(option => option.textContent);
  expect(startMinutes.includes("29")).toBe(false);

  fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-08-04"));
  const endMinutes = screen.getByRole("listbox", { name: enUS.datePickerColumnMinute });
  fireEvent.click(within(endMinutes).getByRole("option", { name: "30" }));
  expect(onChange.mock.calls.map(([value]) => value)).toEqual([
    ["2026-08-04 17:45:00", "2026-08-04 18:30:00"],
  ]);
});

it("keeps local daylight-saving gaps out of the range floating time wheel", () => {
  vi.stubEnv("TZ", "America/New_York");
  try {
    const onChange = vi.fn();
    render(english(<DateRangePicker rangeGrouping="endpoint" showTime
      defaultValue={["2026-03-08 01:30:00", "2026-03-09 09:00:00"]} onChange={onChange} />));
    const hours = within(screen.getByRole("listbox", { name: enUS.datePickerColumnHour }));
    expect(hours.queryByRole("option", { name: "02" })).toBeNull();
    fireEvent.click(hours.getByRole("option", { name: "03" }));
    expect(onChange.mock.calls[0]?.[0]).toEqual(["2026-03-08 03:30:00", "2026-03-09 09:00:00"]);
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
  fireEvent.click(button("Quick"));
  expect((button("Old range") as HTMLButtonElement).disabled).toBe(true);
  end = "2026-12-03 11:30:00";
  fireEvent.click(button("Morning"));
  expect(navigate.mock.calls.map(([value]) => value)).toEqual([["2026-12-03 09:00:00", "2027-01-03 09:00:00"]]);
  expect(navigate).toHaveBeenCalledBefore(onSelectShortcut);
  expect(onSelectShortcut).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("group", {name: "Quick selection"})).toBeTruthy();
  fireEvent.click(button("Custom"));
  expect(screen.queryByRole("group", {name: "Quick selection"})).toBeNull();
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(onChange.mock.calls[0]?.[0]).toEqual(["2026-12-03 09:00:00", end]);
});
it("keeps the quick tab active after accepting a shortcut for an endpoint range until confirmed or switched", () => {
  const change = vi.fn();
  render(english(<DateRangePicker rangeGrouping="endpoint" showTime onChange={change}
    defaultValue={["2026-03-01 09:00:00", "2026-03-02 10:00:00"]}
    shortcuts={[{label: "Delivery", value: ["2026-08-04 11:00:00", "2026-08-05 12:00:00"]}]} />));
  fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-03-02"));
  fireEvent.click(button("Quick"));
  fireEvent.click(button(/Delivery/));
  expect(document.querySelector(".mp-date-quick-sheet")).toBeNull();
  expect(button("Quick").getAttribute("aria-pressed")).toBe("true");
  expect(endpoint(enUS.timeRangeEnd, "2026-08-05").getAttribute("aria-pressed")).toBe("false");
  fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-08-05"));
  expect(endpoint(enUS.timeRangeEnd, "2026-08-05").getAttribute("aria-pressed")).toBe("true");
  expect(button("2026-08-05").getAttribute("aria-pressed")).toBe("true");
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
  fireEvent.click(button("Quick"));
  view.rerender(panel(true));
  expect(button(/Delivery window/)).toBeTruthy();
  view.rerender(panel(false));
  expect(button(/Office/)).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
});

it("edits the selected endpoint with one date wheel, and holds a repaired reversed draft for confirmation", () => {
  const onChange = vi.fn(),
    onPickerValueChange = vi.fn();
  render(
    english(
      <DateRangePicker
        interactiveMode="picker"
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
    const value = ["2026-10-20 09:30:00", "2026-10-20 10:00:00"];
    const updated = "2026-10-20 10:45:12";
    const select = vi.fn(), change = vi.fn();
    const props = { value, showTime: true, rangeGrouping: "endpoint" as const, disableConfirm, onSelect: select, onChange: change };
    render(english(mode === "standalone" ? <DateRangePicker {...props} />
      : <DateRange {...props} editMode={mode} defaultOpen popupContainer={false} />));

    fireEvent.click(button("Now"));
    expect(select.mock.calls.map(([next]) => next)).toEqual([[updated, value[1]]]);
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toBe(enUS.dateTimeRangeOrderError);
    const confirm = button(enUS.pickerConfirmButtonText) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);
    expect(alert.closest(".mp-date-panel__layout")).toBeNull();
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-10-20"));
    fireEvent.click(button("Now"));
    expect(select.mock.calls.map(([next]) => next)).toEqual([[updated, value[1]], [updated, updated]]);
    expect(confirm.disabled).toBe(false);
    expect(change).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(confirm); });
    expect(change.mock.calls.map(([next]) => next)).toEqual([[updated, updated]]);
  } finally {
    vi.useRealTimers();
  }
});

it("hides Now on date-only and period ranges even with showNowButton, and shows Now by default only on showTime ranges", () => {
  const dateOnly = render(english(<div>
    <DatePicker range showNowButton value={["2026-10-20", "2026-10-21"]} />
    <DateRangePicker showNowButton value={["2026-10-20", "2026-10-21"]} />
    <DateRangePicker type="month" showNowButton value={["2026-09", "2026-10"]} />
    <DateRange showNowButton editMode="direct" defaultOpen popupContainer={false} value={["2026-10-20", "2026-10-21"]} />
    <DateRange showNowButton editMode="popup" defaultOpen popupContainer={false} value={["2026-10-20", "2026-10-21"]} />
  </div>));
  expect(within(dateOnly.container).queryByRole("button", { name: "Now" })).toBeNull();
  dateOnly.unmount();

  const hiddenDateTime = render(english(<div>
    <DateRangePicker showTime showNowButton={false} value={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} />
    <DateRange showTime showNowButton={false} editMode="popup" defaultOpen popupContainer={false}
      value={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} />
  </div>));
  expect(within(hiddenDateTime.container).queryByRole("button", { name: "Now" })).toBeNull();
  hiddenDateTime.unmount();

  const defaultDateTime = render(english(<div>
    <DateRangePicker showTime value={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} />
    <DateRange showTime editMode="popup" defaultOpen popupContainer={false}
      value={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} />
  </div>));
  const nowButtons = within(defaultDateTime.container).getAllByRole("button", { name: "Now" });
  expect(nowButtons).toHaveLength(2);
  for (const nowBtn of nowButtons) {
    expect(nowBtn.closest(".mp-temporal-wheel-now")).toBeTruthy();
    expect(nowBtn.closest(".mp-date-panel-actions")).toBeNull();
    expect(nowBtn.closest(".mp-field-presentation__footer")).toBeNull();
  }
});

it("validates a reversed Now time draft through the DatePicker range entry without changing the selected date", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 22, 10, 45, 12));
    const select = vi.fn(), change = vi.fn();
    render(english(<DatePicker range showTime
      value={["2026-10-20 09:30:00", "2026-10-20 10:00:00"]}
      onSelect={select} onChange={change} />));
    fireEvent.click(button("Now"));
    expect(select.mock.calls.map(([next]) => next)).toEqual([["2026-10-20 10:45:12", "2026-10-20 10:00:00"]]);
    expect(screen.getByRole("alert").textContent).toBe(enUS.dateTimeRangeOrderError);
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
    const value = ["2026-10-20 09:30:00", "2026-10-20 10:00:00"];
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
        interactiveMode="picker"
        showTime
        disableConfirm={false}
        dateFields={["day"]}
        timeFields={["minute"]}
        defaultValue={["2026-12-02 08:10:12", "2026-12-03 17:34:19"]}
        onChange={onChange}
      />,
    ),
  );
  expect(screen.getAllByRole("listbox")).toHaveLength(2);
  fireEvent.click(button("2026-12-07"));
  expect(
    (button(enUS.pickerConfirmButtonText) as HTMLButtonElement).disabled,
  ).toBe(true);
  fireEvent.click(button("2026-12-09"));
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
  ["month", ["2025-03", "2026-08"], enUS.datePickerColumnMonth, "MAR", "AUG"],
  ["quarter", ["2025-04", "2026-10"], enUS.datePickerColumnQuarter!, "Q2", "Q4"],
  ["year", ["2025", "2027"], enUS.datePickerColumnYear, "2025", "2027"],
] as const)("switches the active %s endpoint wheel without committing a new range", (type, values, colName, startText, endText) => {
  const navigate = vi.fn(), change = vi.fn();
  render(english(<DateRangePicker type={type} rangeGrouping="endpoint" defaultValue={[...values]}
    onPickerValueChange={navigate} onChange={change} />));
  expect(within(screen.getByRole("listbox", { name: colName })).getByRole("option", { name: startText }).getAttribute("aria-selected")).toBe("true");
  fireEvent.click(endpoint(type === "quarter" ? enUS.quarterRangeEnd! : enUS.dateRangeEnd, values[1]));
  expect(within(screen.getByRole("listbox", { name: colName })).getByRole("option", { name: endText }).getAttribute("aria-selected")).toBe("true");
  expect(navigate).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});

it("forwards fixed grouping from a range field to its open date-time editor", () => {
  const field = (grouping: "endpoint" | "part") => english(
    <DateRange open popupContainer={false} showTime rangeGrouping={grouping}
      defaultValue={["2026-12-02 08:10:11", "2026-12-03 18:20:22"]} />,
  );
  const view = render(field("endpoint"));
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

it("completes a quarter range across years via paired wheels only after explicit confirmation", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(english(<DateRangePicker type="quarter" interactiveMode="page"
    defaultPickerValue={["2026-01", "2027-01"]} disableConfirm={false} onChange={change} />));
  const startGroup = within(screen.getByRole("group", { name: enUS.quarterRangeStart! }));
  const endGroup = within(screen.getByRole("group", { name: enUS.quarterRangeEnd! }));
  await user.click(within(startGroup.getByRole("listbox", { name: enUS.datePickerColumnQuarter! })).getByRole("option", { name: "Q4" }));
  await user.click(within(endGroup.getByRole("listbox", { name: enUS.datePickerColumnYear })).getByRole("option", { name: "2027" }));
  await user.click(within(endGroup.getByRole("listbox", { name: enUS.datePickerColumnQuarter! })).getByRole("option", { name: "Q1" }));
  expect(change).not.toHaveBeenCalled();
  await user.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toEqual(["2026-10", "2027-01"]);
});
function chooseFourthQuarter(grouping: "endpoint" | "part") {
  const select = vi.fn();
  render(english(<DateRangePicker type="quarter" rangeGrouping={grouping}
    defaultValue={["2026-01", "2026-07"]} disableConfirm={false} onSelect={select} />));
  const scope = grouping === "part"
    ? within(screen.getByRole("group", { name: enUS.quarterRangeStart! }))
    : screen;
  fireEvent.click(within(scope.getByRole("listbox", { name: enUS.datePickerColumnQuarter! })).getByRole("option", { name: "Q4" }));
  return select;
}
it.each(["quarter", "week"] as const)("only presents endpoint controls for explicit endpoint grouping of %s ranges", type => {
  const onChange = vi.fn();
  const panel = (rangeGrouping?: "part" | "endpoint") => english(<DateRangePicker
    type={type} rangeGrouping={rangeGrouping} disableConfirm={false} onChange={onChange}/>);
  const view = render(panel());
  const switches = () => view.container.querySelectorAll(".mp-date-panel__endpoint-tab");
  expect(switches()).toHaveLength(0);
  view.rerender(panel("endpoint"));
  expect(switches()).toHaveLength(2);
  expect(switches()[0]!.textContent).toBe(enUS["fieldPresentation.rangeStart"]);
  expect(switches()[1]!.textContent).toBe(enUS["fieldPresentation.rangeEnd"]);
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
  fireEvent.click(endpoint(enUS.quarterRangeEnd!, "2027-Q3"));
  expect(endpoint(enUS.quarterRangeEnd!, "2027-Q3").getAttribute("aria-pressed")).toBe("true");
  const quarterListbox = screen.getByRole("listbox", { name: enUS.datePickerColumnQuarter! });
  expect(quarterListbox.getAttribute("aria-disabled")).toBe("true");
  expect(within(quarterListbox).getByRole("option", { name: "Q3" }).getAttribute("aria-selected")).toBe("true");
  fireEvent.click(within(quarterListbox).getByRole("option", { name: "Q2" }));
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
it("edits paired quarter wheels directly without swapping reversed endpoints and warns until repaired", () => {
  const select = chooseFourthQuarter("part");
  expect(select.mock.lastCall?.[0]).toEqual(["2026-10", "2026-07"]);
  expect(screen.getByRole("alert").textContent).toBe(enUS.dateRangeOrderError);
  expect((button(enUS.pickerConfirmButtonText) as HTMLButtonElement).disabled).toBe(true);
  const endGroup = within(screen.getByRole("group", { name: enUS.quarterRangeEnd! }));
  fireEvent.click(within(endGroup.getByRole("listbox", { name: enUS.datePickerColumnQuarter! })).getByRole("option", { name: "Q4" }));
  expect(select.mock.lastCall?.[0]).toEqual(["2026-10", "2026-10"]);
  expect((button(enUS.pickerConfirmButtonText) as HTMLButtonElement).disabled).toBe(false);
});

it("uses the latest draft and active endpoint for two paired quarter choices in one batch", () => {
  const select = vi.fn(), change = vi.fn();
  render(english(<DateRangePicker type="quarter" rangeGrouping="part"
    defaultValue={["2026-01", "2026-07"]} disableConfirm={false}
    onSelect={select} onChange={change} />));
  const startQ = within(screen.getByRole("group", { name: enUS.quarterRangeStart! }))
    .getByRole("listbox", { name: enUS.datePickerColumnQuarter! });
  const endQ = within(screen.getByRole("group", { name: enUS.quarterRangeEnd! }))
    .getByRole("listbox", { name: enUS.datePickerColumnQuarter! });
  const first = within(startQ).getByRole("option", { name: "Q2" });
  const second = within(endQ).getByRole("option", { name: "Q4" });
  act(() => {
    fireEvent.click(first);
    fireEvent.click(second);
  });
  expect(select.mock.calls.map(([value]) => value)).toEqual([
    ["2026-04", "2026-07"], ["2026-04", "2026-10"],
  ]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.calls.map(([value]) => value)).toEqual([["2026-04", "2026-10"]]);
});

it("completes a week range when both weeks are chosen in one batch", () => {
  const select = vi.fn();
  const { container } = render(english(<DateRangePicker type="week" rangeGrouping="part" dayStartOfWeek={1}
    defaultPickerValue={["2026-12-01", "2027-01-01"]} disableConfirm={false} onSelect={select} />));
  const decMonth = container.querySelector<HTMLElement>('[data-month="2026-12"]')!;
  const weekRows = decMonth.querySelectorAll<HTMLElement>(".mp-calendar-viewport__week-row");
  act(() => {
    fireEvent.click(weekRows[2]!.querySelector("button")!);
    fireEvent.click(weekRows[1]!.querySelector("button")!);
  });
  expect(select.mock.calls.map(([value]) => value)).toEqual([
    ["2026-12-14"], ["2026-12-07", "2026-12-14"],
  ]);
});

it("retains consecutive quarter toggles before the multiple picker renders", () => {
  const select = vi.fn();
  render(english(<DatePicker type="quarter" multiple defaultValue={["2026-01"]}
    disableConfirm={false} onSelect={select} />));
  const quarterListbox = screen.getByRole("listbox", { name: enUS.datePickerColumnQuarter! });
  const first = within(quarterListbox).getByRole("option", { name: "Q2" });
  const second = within(quarterListbox).getByRole("option", { name: "Q1" });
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
  const janMonth = container.querySelector<HTMLElement>('[data-month="2025-01"]')!;
  fireEvent.click(janMonth.querySelector(".mp-calendar-viewport__week-row button")!);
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

it("moves focus across month picker columns without committing and navigates month options by keyboard", () => {
  const select = vi.fn(), change = vi.fn();
  render(english(<DatePicker type="month" defaultValue="2026-01" disableConfirm={false}
    onSelect={select} onChange={change} />));
  const yearListbox = screen.getByRole("listbox", { name: enUS.datePickerColumnYear });
  const monthListbox = screen.getByRole("listbox", { name: enUS.datePickerColumnMonth });
  yearListbox.focus();
  fireEvent.keyDown(yearListbox, { key: "ArrowRight" });
  expect(document.activeElement).toBe(monthListbox);
  expect(select).not.toHaveBeenCalled();
  fireEvent.keyDown(monthListbox, { key: "ArrowDown" });
  expect(select.mock.lastCall?.[0]).toBe("2026-02");
  expect(change).not.toHaveBeenCalled();
});

it.each([DatePicker, DateRangePicker])("switches scoped month grid labels without changing the selection", Picker => {
  const change = vi.fn(), navigate = vi.fn();
  const grid = (abbreviation?: boolean) => english(<Picker type="month"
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
    fireEvent.click(button("Quick"));
    fireEvent.mouseEnter(button(/November/));
    fireEvent.click(button("Now"));
    expect(navigate.mock.lastCall?.[0]).toBe("2026-10-23");
    expect(select.mock.lastCall?.[0]).toBe("2026-10-23");
    expect(change).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "2026-09-19" })).toBeTruthy();
    view.rerender(panel("2026-10-23"));
    expect(button("2026-10-23").getAttribute("aria-current")).toBe("date");
  } finally { vi.useRealTimers(); }
});

it("uses the action time, preserves the active endpoint date, and retains the opposite draft endpoint when leaving quick selection", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 23, 8, 15, 0));
    const select = vi.fn(), navigate = vi.fn(), change = vi.fn();
    render(english(<DateRangePicker rangeGrouping="endpoint" showTime disableConfirm={false}
      defaultValue={["2026-09-20 10:00:00", "2026-11-25 17:00:00"]}
      onSelect={select} onChange={change} onPickerValueChange={navigate}/>));
    fireEvent.click(button("Quick"));
    const shortcut = button(/Last 24 hours/);
    expect(shortcut.classList.contains("mp-date-range-quick-panel__item")).toBe(true);
    expect(shortcut.closest(".mp-date-panel__quick-body")).toBeTruthy();
    expect(document.querySelector(".mp-date-quick-sheet")).toBeNull();
    vi.setSystemTime(new Date(2026, 9, 23, 12, 45, 12));
    fireEvent.click(endpoint(enUS.timeRangeStart));
    fireEvent.click(button("Now"));
    expect(screen.queryByRole("group", { name: "Quick selection" })).toBeNull();
    expect(select.mock.lastCall?.[0]).toEqual(["2026-09-20 12:45:12", "2026-11-25 17:00:00"]);
    expect(navigate.mock.lastCall?.[0]).toEqual(["2026-09-01 00:00:00", "2026-10-01 00:00:00"]);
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
  fireEvent.click(button("Quick"));
  fireEvent.focus(button(/Dispatch/));
  view.rerender(picker([]));
  expect(screen.queryByRole("group", {name:"Quick selection"})).toBeNull();
  expect(screen.queryByRole("button", {name:"Quick"})).toBeNull();
  expect(screen.queryByRole("button", {name:"Custom"})).toBeNull();
  view.rerender(picker(choices));
  expect(button("Quick").getAttribute("aria-pressed")).toBe("false");
  expect(button("Custom").getAttribute("aria-pressed")).toBe("true");
  expect(change).not.toHaveBeenCalled();
});

it("keeps a custom day summary on the selection while the month viewport moves", () => {
  const year = ({ year }: { year: string }) => "Year " + year;
  render(english(<DatePicker interactiveMode="page" defaultValue="2026-12-03" renderYear={year}
    renderDate={({ year, month, date, week }) => [year, month, date, week].join("/")} />));
  fireEvent.click(button(enUS.datePickerNextMonth));
  expect(button("2027-01")).toBeTruthy();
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
  rerender(<DatePicker key="range" interactiveMode="page" range defaultValue={["2026-03-06"]} renderRange={choices} />);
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

it("toggles the floating time wheel between 1-row collapsed height and full expanded height", () => {
  const select = vi.fn(), change = vi.fn();
  const { container } = render(english(<DatePicker showTime disableConfirm={false}
    defaultValue="2026-12-02 08:10:21" pickerProps={{ optionCount: 5, optionHeight: 24, className: "booking-clock", style: { color: "teal" } }}
    disabledTime={() => ({ disabledHours: () => [9] })} onSelect={select} onChange={change} />));
  const hourWheel = screen.getByRole("listbox", { name: enUS.datePickerColumnHour });
  expect(hourWheel.closest<HTMLElement>(".booking-clock")?.style.color).toBe("teal");
  expect(hourWheel.style.height).toBe("calc(24px)");
  expect(within(hourWheel).queryByRole("option", { name: "09" })).toBeNull();
  const toggle = container.querySelector<HTMLButtonElement>(".mp-date-panel__time-toggle")!;
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  expect(hourWheel.style.height).toBe("calc(120px)");
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(hourWheel.style.height).toBe("calc(24px)");
  fireEvent.click(within(hourWheel).getByRole("option", { name: "10" }));
  expect(select.mock.lastCall?.[0]).toBe("2026-12-02 10:10:21");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toBe("2026-12-02 10:10:21");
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

it.each(["date", "date-range"])("keeps an empty %s range unselected when picker mode uses a calendar", entry => {
  const select = vi.fn(), change = vi.fn();
  const props = { interactiveMode: "picker" as const, disableConfirm: false,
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

it.each([false, true])("localizes empty endpoint tabs without selecting a date (showTime=%s)", showTime => {
  const change = vi.fn();
  const panel = (locale: "en-US" | "zh-CN") => (
    <LocaleProvider locale={locale} messages={{ "en-US": enUS, "zh-CN": zhCN }}>
      <DateRangePicker value={[]} rangeGrouping="endpoint" showTime={showTime} onChange={change}/>
    </LocaleProvider>
  );
  const view = render(panel("en-US"));
  expect(view.container.querySelector(".mp-date-range-picker__summaries")).toBeNull();
  const start = endpoint(showTime ? enUS.timeRangeStart : enUS.dateRangeStart);
  const end = endpoint(showTime ? enUS.timeRangeEnd : enUS.dateRangeEnd);
  expect([start.textContent, end.textContent]).toEqual(["Start", "End"]);
  fireEvent.click(end);
  expect(start.getAttribute("aria-pressed")).toBe("false");
  view.rerender(panel("zh-CN"));
  expect(endpoint(showTime ? zhCN.timeRangeEnd : zhCN.dateRangeEnd).getAttribute("aria-pressed")).toBe("true");
  expect(endpoint(showTime ? zhCN.timeRangeStart : zhCN.dateRangeStart)).toBe(start);
  expect([start.textContent, end.textContent]).toEqual(["开始", "结束"]);
  expect(start.querySelector("small")).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it("renders requested timeFields on the floating wheel while preserving model seconds", () => {
  const change = vi.fn();
  const panel = (seconds: boolean) => english(<DateRangePicker rangeGrouping="endpoint" showTime
    timeFields={seconds ? ["second", "hour", "minute"] : ["hour", "minute"]}
    value={["2026-12-02 09:45:17", "2026-12-03 18:20:22"]} onChange={change}/>);
  const view = render(panel(false));
  expect(view.container.querySelector(".mp-date-range-picker__summaries")).toBeNull();
  expect(endpoint(enUS.timeRangeStart).textContent).toBe(enUS["fieldPresentation.rangeStart"]);
  expect(screen.getAllByRole("listbox").map(el => el.getAttribute("aria-label"))).toEqual([
    enUS.datePickerColumnHour, enUS.datePickerColumnMinute,
  ]);
  view.rerender(panel(true));
  expect(screen.getAllByRole("listbox").map(el => el.getAttribute("aria-label"))).toEqual([
    enUS.datePickerColumnSecond, enUS.datePickerColumnHour, enUS.datePickerColumnMinute,
  ]);
  expect(change).not.toHaveBeenCalled();
});

it.each(["direct", "popup"] as const)("keeps %s endpoint tabs synchronized without concrete date summary bars when controlled values arrive or clear", editMode => {
  const change = vi.fn();
  const panel = (value: (string | null)[]) => english(<DateRange editMode={editMode} open popupContainer={false}
    rangeGrouping="endpoint" showTime timeFields={["hour", "minute"]} value={value} onChange={change}/>);
  const view = render(panel(["2026-12-02 09:45:17", null]));
  expect(document.querySelector(".mp-date-range-picker__summaries")).toBeNull();
  const end = endpoint(enUS.timeRangeEnd);
  expect(end.textContent).toBe(enUS["fieldPresentation.rangeEnd"]);
  fireEvent.click(end);
  expect(end.getAttribute("aria-pressed")).toBe("true");
  expect(endpoint(enUS.timeRangeStart).getAttribute("aria-pressed")).toBe("false");
  view.rerender(panel([null, "2026-12-03 18:20:22"]));
  expect(endpoint(enUS.timeRangeStart).querySelector("small")).toBeNull();
  expect(endpoint(enUS.timeRangeEnd)).toBe(end);
  expect(end.getAttribute("aria-pressed")).toBe("true");
  view.rerender(panel([]));
  expect(endpoint(enUS.timeRangeEnd)).toBe(end);
  expect(end.textContent).toBe(enUS["fieldPresentation.rangeEnd"]);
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

it("navigates the page header year-month picker popover with keyboard and closes on Escape or outside mousedown", () => {
  const change = vi.fn(), navigate = vi.fn();
  render(english(<DatePicker interactiveMode="page" defaultPickerValue="2026-12-02"
    onPickerValueChange={navigate} onChange={change} />));
  const headerBtn = button("2026-12");
  fireEvent.click(headerBtn);
  const popover = screen.getByRole("dialog", { name: "2026-12" });
  const [yearCol, monthCol] = within(popover).getAllByRole("listbox");
  yearCol!.focus();
  fireEvent.keyDown(yearCol!, { key: "ArrowRight" });
  expect(document.activeElement).toBe(monthCol);
  fireEvent.keyDown(monthCol!, { key: "ArrowLeft" });
  expect(document.activeElement).toBe(yearCol);
  fireEvent.keyDown(yearCol!, { key: "ArrowDown" });
  expect(navigate.mock.lastCall?.[0]).toBe("2027-12-01");
  fireEvent.keyDown(yearCol!, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(button("2027-12"));
  // Reopen and close via outside mousedown
  fireEvent.click(button("2027-12"));
  expect(screen.getByRole("dialog", { name: "2027-12" })).toBeTruthy();
  fireEvent.mouseDown(document.body);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it("follows a shadow host direction after changing month without committing a day", () => {
  const host = document.createElement("section");
  const mount = document.createElement("div");
  const shadow = host.attachShadow({ mode: "open" });
  shadow.append(mount);
  document.body.append(host);
  const change = vi.fn();
  const ui = (month: string) => <DatePicker interactiveMode="page" pickerValue={month} onChange={change} />;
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
  const janMonth = document.querySelector<HTMLElement>('[data-month="2027-01"]')!;
  const janDay = (name: string) => within(janMonth).getByRole("button", { name });
  const second = janDay("2027-01-02");
  second.focus();
  fireEvent.keyDown(second, { key: "Home" });
  expect(document.activeElement).toBe(second);
  fireEvent.keyDown(second, { key: "ArrowDown" });
  expect(document.activeElement).toBe(janDay("2027-01-09"));
  fireEvent.keyDown(janDay("2027-01-09"), { key: "Home" });
  expect(document.activeElement).toBe(janDay("2027-01-03"));
  expect(fireEvent.keyDown(janDay("2027-01-03"), { key: "End", keyCode: 229 })).toBe(true);
  expect(document.activeElement).toBe(janDay("2027-01-03"));
  const last = janDay("2027-01-31");
  last.focus();
  fireEvent.keyDown(last, { key: "End" });
  expect(document.activeElement).toBe(last);
  expect(change).not.toHaveBeenCalled();
});

it("renders quick selection inline in the panel body and restores the endpoint calendar and time wheel when switching tabs", () => {
  const change = vi.fn(), select = vi.fn();
  render(english(<DateRangePicker rangeGrouping="endpoint" showTime
    value={["2026-10-20 10:00:00", "2026-10-25 17:00:00"]} onChange={change} onSelect={select} />));
  fireEvent.click(button("Quick"));
  expect(document.querySelector(".mp-date-quick-sheet")).toBeNull();
  expect(document.querySelector(".mp-date-panel__quick-body")).toBeTruthy();
  expect(screen.queryAllByRole("listbox")).toHaveLength(0);
  fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-10-25"));
  expect(document.querySelector(".mp-date-panel__quick-body")).toBeNull();
  expect(within(screen.getByRole("group", {name: enUS.timeRangeEnd})).getAllByRole("listbox")).toHaveLength(3);
  expect(endpoint(enUS.timeRangeEnd, "2026-10-25").getAttribute("aria-pressed")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
});

it("previews a reversed date range only while a mouse is over the pending calendar", () => {
  const start = "2026-12-05", middle = "2026-12-04", end = "2026-12-03";
  const change = vi.fn(), select = vi.fn();
  const panel = () => english(<DatePicker range interactiveMode="page" type="date" pickerValue={start} onSelect={select} onChange={change} />);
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

it.each([
  ["year", ["2025", "2027"], 2],
  ["month", ["2025-03", "2025-06"], 4],
  ["quarter", ["2025-01", "2025-07"], 4],
] as const)("renders paired period wheels for DatePicker range type=%s even when interactiveMode=page", (type, initial, expectedListboxes) => {
  const change = vi.fn();
  render(english(<DatePicker range interactiveMode="page" type={type} defaultValue={[...initial]} onChange={change} />));
  expect(screen.getAllByRole("listbox")).toHaveLength(expectedListboxes);
  expect(document.querySelector(".mp-calendar-grid")).toBeNull();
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
  const decMonth = container.querySelector<HTMLElement>('[data-month="2026-12"]')!;
  const weekRows = decMonth.querySelectorAll<HTMLElement>(".mp-calendar-viewport__week-row");
  fireEvent.click(weekRows[2]!.querySelector("button")!);
  expect(select.mock.lastCall?.[0]).toEqual(["2026-12-14"]);
  expect((button(enUS.pickerConfirmButtonText) as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(weekRows[1]!.querySelector("button")!);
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
  const switches = container.querySelectorAll<HTMLButtonElement>(".mp-date-panel__endpoint-tab");
  expect(switches[0]!.disabled).toBe(true);
  expect(switches[1]!.getAttribute("aria-pressed")).toBe("true");
  if (type === "week") {
    const decMonth = container.querySelector<HTMLElement>('[data-month="2026-12"]')!;
    fireEvent.click(decMonth.querySelectorAll<HTMLElement>(".mp-calendar-viewport__week-row")[2]!.querySelector("button")!);
  } else {
    const quarterListbox = screen.getByRole("listbox", { name: enUS.datePickerColumnQuarter! });
    fireEvent.click(within(quarterListbox).getByRole("option", { name: "Q3" }));
  }
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.lastCall?.[0]).toEqual([start, target]);
});

it("keeps the floating time wheel active endpoint on End and preserves End date when clicking Now", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new globalThis.Date(2026, 9, 22, 10, 45, 12));
    const change = vi.fn();
    const { container } = render(english(<DateRangePicker showTime disableConfirm={false}
      defaultValue={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} onChange={change} />));
    expect(container.querySelector(".mp-time-range-picker__captions")).toBeNull();
    const groups = () => container.querySelectorAll<HTMLElement>(".mp-date-range-picker__time-group");
    expect(groups()[0]!.hasAttribute("data-active-endpoint")).toBe(true);
    expect(groups()[1]!.hasAttribute("data-active-endpoint")).toBe(false);
    fireEvent.click(button(enUS.datePickerNowButtonText));
    const endMinutes = screen.getAllByRole("listbox")[4]!;
    fireEvent.focus(endMinutes);
    expect(groups()[1]!.hasAttribute("data-active-endpoint")).toBe(true);
    fireEvent.keyDown(endMinutes, { key: "ArrowDown" });
    expect(groups()[1]!.hasAttribute("data-active-endpoint")).toBe(true);
    expect(groups()[0]!.hasAttribute("data-active-endpoint")).toBe(false);
    fireEvent.click(button(enUS.datePickerNowButtonText));
    expect(groups()[1]!.hasAttribute("data-active-endpoint")).toBe(true);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(button(enUS.pickerConfirmButtonText));
    expect(change.mock.lastCall?.[0]).toEqual(["2026-10-20 10:45:12", "2026-10-25 10:45:12"]);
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
  const [, , startSeconds, endHours] = screen.getAllByRole("listbox");
  fireEvent.keyDown(startSeconds, {key: dir === "rtl" ? "ArrowLeft" : "ArrowRight"});
  expect(document.activeElement).toBe(endHours);
  expect(container.querySelectorAll(".mp-date-range-picker__time-group")[1]!.hasAttribute("data-active-endpoint")).toBe(true);
  fireEvent.keyDown(endHours, {key: dir === "rtl" ? "ArrowRight" : "ArrowLeft"});
  expect(document.activeElement).toBe(startSeconds);
  expect(container.querySelectorAll(".mp-date-range-picker__time-group")[0]!.hasAttribute("data-active-endpoint")).toBe(true);
  expect(select).not.toHaveBeenCalled();
});

it("shows only the selected positions on a locked endpoint in the paired time editor", () => {
  const select = vi.fn();
  render(english(<DateRangePicker showTime disabled={[true, false]} disableConfirm={false}
    timeFields={["minute", "hour"]}
    defaultValue={["2026-10-20 09:30:17", "2026-10-25 18:00:00"]} onSelect={select}/>));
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
  const endHours = screen.getAllByRole("listbox")[3];
  fireEvent.touchStart(endHours);
  expect(container.querySelectorAll(".mp-date-range-picker__time-group")[1]!.hasAttribute("data-active-endpoint")).toBe(true);
  expect(select).not.toHaveBeenCalled();
});

it("uses the unfinished end for Now after a partial calendar selection", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 22, 12, 34, 56));
    const change = vi.fn();
    const { container } = render(english(<DateRangePicker showTime showNowButton disableConfirm={false}
      defaultValue={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} onChange={change} />));
    fireEvent.click(button("2026-10-21"));
    const confirm = button(enUS.pickerConfirmButtonText) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);
    expect(container.querySelectorAll(".mp-date-range-picker__time-group")[1]!.hasAttribute("data-active-endpoint")).toBe(true);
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
    render(english(<DateRangePicker showTime showNowButton disableConfirm={false}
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
  expect(weekdays()).toEqual(["一", "二", "三", "四", "五", "六", "日"]);
  view.rerender(calendar("en-US"));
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

it("composes successive year selections in the quarter picker wheel", () => {
  const select = vi.fn();
  render(english(<DatePicker type="quarter" defaultValue="2026-01" disableConfirm={false} onSelect={select} />));
  const yearListbox = screen.getByRole("listbox", { name: enUS.datePickerColumnYear });
  fireEvent.keyDown(yearListbox, { key: "ArrowDown" });
  fireEvent.keyDown(yearListbox, { key: "ArrowDown" });
  expect(select.mock.calls.map(([value]) => value)).toEqual(["2027-01", "2028-01"]);
  expect(within(yearListbox).getByRole("option", { name: "2028" }).getAttribute("aria-selected")).toBe("true");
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
  fireEvent.click(button("Quick"));
  expect((button(/Move both dates/) as HTMLButtonElement).disabled).toBe(true);
  const extend = button(/Extend delivery/) as HTMLButtonElement;
  expect(extend.disabled).toBe(false);
  shortcutStart = "2026-09-12";
  fireEvent.click(extend);
  expect(screen.getByRole("group", {name:"Quick selection"})).toBeTruthy();
  expect(select).not.toHaveBeenCalled();
  expect(shortcut).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  shortcutStart = start;
  fireEvent.click(button(/Extend delivery/));
  expect(screen.getByRole("group", {name:"Quick selection"})).toBeTruthy();
  expect(button(/Extend delivery/).getAttribute("aria-pressed")).toBe("true");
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

  fireEvent.click(button("Quick"));
  const extend = button(/Extend delivery/);
  fireEvent.mouseEnter(extend);
  expect(extend.textContent).toContain(previewEnd.slice(0, 10));

  candidate = ["2026-09-12 09:00:00", previewEnd];
  fireEvent.click(extend);
  expect(screen.getByRole("group", {name:"Quick selection"})).toBeTruthy();
  expect(extend.getAttribute("aria-pressed")).toBe("false");
  expect(select).not.toHaveBeenCalled();
  expect(shortcut).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();

  candidate = [start, acceptedEnd];
  fireEvent.mouseLeave(extend);
  fireEvent.click(extend);
  expect(screen.getByRole("group", {name:"Quick selection"})).toBeTruthy();
  expect(extend.getAttribute("aria-pressed")).toBe("true");
  expect(select.mock.calls.map(([value]) => value)).toEqual([candidate]);
  expect(shortcut).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.calls.map(([value]) => value)).toEqual([candidate]);
});

it("shows reversed range feedback via Message and confirms a replacement shortcut separately", () => {
  const change = vi.fn();
  const delivery = ["2026-12-08 09:00:00", "2026-12-09 18:00:00"];
  render(english(
    <DateRangePicker showTime rangeGrouping="endpoint" disableConfirm={false}
      defaultValue={["2026-12-04 09:00:00", "2026-12-06 18:00:00"]}
      shortcuts={[{label: "Delivery window", value: delivery}]} onChange={change} />
  ));
  const quick = button("Quick");
  fireEvent.click(endpoint(enUS.timeRangeEnd, "2026-12-06"));
  fireEvent.click(button("2026-12-03"));
  expect(screen.getByRole("alert").textContent).toBe(enUS.dateTimeRangeOrderError);
  expect((button(enUS.pickerConfirmButtonText) as HTMLButtonElement).disabled).toBe(true);

  fireEvent.click(quick);
  fireEvent.click(button(/Delivery window/));
  expect(button("Quick")).toBe(quick);
  expect(quick.getAttribute("aria-pressed")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button(enUS.pickerConfirmButtonText));
  expect(change.mock.calls[0]?.[0]).toEqual(delivery);
});

it.each(["model", "confirmation"] as const)("honors a synchronous %s change from onSelect before committing", mode => {
  const update = vi.fn(), change = vi.fn(), confirm = vi.fn();
  const initial = "2026-04-10", proposed = "2026-04-11", replacement = "2026-04-12";
  function Owner() {
    const [updated, setUpdated] = useState(false);
    return <DatePicker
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

    fireEvent.click(button("Quick"));
    fireEvent.click(button(new RegExp(`^${label}`)));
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


it.each(["dismiss", "fieldset"] as const)("ignores stale date range endpoint actions after %s", async reason => {
  const onOpenChange = vi.fn(), onSelect = vi.fn(), onChange = vi.fn();
  const field = <fieldset><DateRange editMode="popup" open rangeGrouping="endpoint" showTime
    value={["2026-12-02 09:45:17", "2026-12-03 18:20:22"]} {...{onOpenChange, onSelect, onChange}} /></fieldset>;
  const view = render(english(field));
  const group = view.container.querySelector("fieldset")!;
  const dialog = within(screen.getByRole("dialog"));
  const end = endpoint(enUS.timeRangeEnd, "2026-12-03");
  expect(end.getAttribute("aria-pressed")).toBe("false");

  await act(async () => {
    if (reason === "dismiss") fireEvent.keyDown(end, {key:"Escape"});
    else group.disabled = true;
    fireEvent.click(end);
    if (reason === "fieldset") group.disabled = false;
  });
  expect(onOpenChange.mock.calls).toEqual(reason === "dismiss" ? [[false]] : []);
  expect(end.getAttribute("aria-pressed")).toBe("false");
  expect(onSelect).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();

  fireEvent.click(end);
  expect(end.getAttribute("aria-pressed")).toBe("true");
  expect(dialog.getAllByRole("listbox").length).toBeGreaterThan(0);
  expect(onSelect).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
});
