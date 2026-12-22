import { StrictMode, useState } from "react";
import { flushSync } from "react-dom";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { WheelColumn } from "../WheelColumn";
import { DatePanel as DateWheelPanel } from "../DatePanel";
import { LocaleProvider } from "../../locale-provider";
import { enUS } from "../../locale";
afterEach(cleanup);
function wheel(props: Parameters<typeof DateWheelPanel>[0]) {
  return (
    <StrictMode>
      <LocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
        <DateWheelPanel interactiveMode="picker" {...props} />
      </LocaleProvider>
    </StrictMode>
  );
}

it("keeps a Date's hidden clock and milliseconds when changing the month on a wheel", () => {
  const onChange = vi.fn();
  render(wheel({ showTime: true, valueFormat: "Date", timeZone: "America/Los_Angeles",
    defaultValue: new Date("2024-01-31T23:45:12.345Z"), dateFields: ["month"], onChange }));
  fireEvent.keyDown(screen.getByRole("listbox", { name: "M" }), { key: "ArrowDown" });
  expect(onChange.mock.lastCall?.[0]).toEqual(new Date("2024-02-29T23:45:12.345Z"));
});

it("seeds an empty wheel from the minimum without publishing until confirmation", () => {
  const onChange = vi.fn(),
    onSelect = vi.fn(),
    onDraftInitialize = vi.fn();
  render(
    wheel({
      min: "2090-01-01",
      max: "2090-12-31",
      disableConfirm: false,
      onChange,
      onSelect,
      onDraftInitialize,
    }),
  );
  expect(onDraftInitialize.mock.calls).toEqual([["2090-01-01"]]);
  expect(onChange).not.toHaveBeenCalled();
  expect(onSelect).not.toHaveBeenCalled();
  fireEvent.click(
    screen.getByRole("button", { name: enUS.pickerConfirmButtonText }),
  );
  expect(onChange.mock.calls[0]?.[0]).toBe("2090-01-01");
});
it("reorders visible date columns, clamps leap days and preserves hidden time in the configured zone", () => {
  const onChange = vi.fn();
  render(
    wheel({
      defaultValue: "2024-01-31 15:45:12",
      timeZone: "America/Los_Angeles",
      showTime: true,
      dateFields: ["month", "year"],
      timeFields: ["second", "minute"],
      onChange,
    }),
  );
  expect(
    screen.getAllByRole("listbox").map((el) => el.getAttribute("aria-label")),
  ).toEqual(["M", "Y"]);
  fireEvent.keyDown(screen.getByRole("listbox", { name: "M" }), {
    key: "ArrowDown",
  });
  expect(onChange.mock.calls[0]?.[0]).toBe("2024-02-29 15:45:12");
  fireEvent.click(screen.getByRole("button", { name: enUS.timePickerHint }));
  expect(
    screen.getAllByRole("listbox").map((el) => el.getAttribute("aria-label")),
  ).toEqual(["S", "M"]);
  fireEvent.click(
    within(screen.getByRole("listbox", { name: "M" })).getByRole("option", {
      name: "46",
    }),
  );
  expect(onChange.mock.calls[1]?.[0]).toBe("2024-02-29 15:46:12");
});
it("keeps the original endpoint and skips disabled days when moving a locked range", () => {
  const onChange = vi.fn();
  render(
    wheel({
      range: true,
      rangePanel: true,
      rangeGrouping: "endpoint",
      defaultValue: ["2026-05-04", "2026-05-14"],
      disabled: [true, false],
      dateFields: ["day"],
      disabledDate: (v, side) => side === "end" && v.getDate() === 15,
      onChange,
    }),
  );
  const start = screen.getByRole("button", { name: enUS["fieldPresentation.rangeStart"] }) as HTMLButtonElement;
  expect(start.disabled).toBe(true);
  fireEvent.click(start);
  const end = screen.getByRole("listbox");
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.keyDown(end, { key: "ArrowDown" });
  expect(onChange.mock.calls[0]?.[0]).toEqual(["2026-05-04", "2026-05-16"]);
});
it("discards an unfinished scroll when its controlled value changes", () => {
  vi.useFakeTimers();
  try {
    const onChange = vi.fn();
    const props = {
      value: "2026-01-01",
      dateFields: ["month"] as const,
      onChange,
    };
    const { rerender } = render(wheel(props));
    const column = screen.getByRole("listbox");
    column.scrollTop = 44 * 4;
    fireEvent.scroll(column);
    rerender(wheel({ ...props, value: "2026-08-01" }));
    vi.advanceTimersByTime(150);
    expect(onChange).not.toHaveBeenCalled();
    expect(column.scrollTop).toBe(44 * 7);
    column.scrollTop = 44 * 9;
    fireEvent.scroll(column);
    vi.advanceTimersByTime(150);
    expect(onChange.mock.calls[0]?.[0]).toBe("2026-10-01");
    expect(column.scrollTop).toBe(44 * 7);
  } finally {
    vi.useRealTimers();
  }
});

it("keeps the wheel centered when the owner accepts a selected month synchronously", () => {
  function ControlledWheel() {
    const [value, setValue] = useState("2026-01-01");
    return wheel({
      value, dateFields:["month"],
      onChange: next => { if (typeof next === "string") flushSync(() => setValue(next)); },
    });
  }
  render(<ControlledWheel />);
  const column = screen.getByRole("listbox");
  const fifth = within(column).getAllByRole("option")[4]!;
  fireEvent.click(fifth);
  expect(fifth.getAttribute("aria-selected")).toBe("true");
  expect(column.scrollTop).toBe(44 * 4);
});

it("ignores a queued resize from the old row height and controlled value", () => {
  const callbacks: (() => void)[] = [];
  class Observer {
    constructor(callback: () => void) { callbacks.push(callback); }
    observe() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", Observer);
  try {
    const view = render(wheel({value:"2026-04-01", dateFields:["month"], pickerProps:{optionHeight:44}}));
    const column = screen.getByRole("listbox");
    const old = callbacks.at(-1)!;
    expect(column.scrollTop).toBe(44 * 3);

    view.rerender(wheel({value:"2026-08-01", dateFields:["month"], pickerProps:{optionHeight:32}}));
    expect(callbacks.at(-1)).not.toBe(old);
    expect(column.scrollTop).toBe(32 * 7);
    old();
    expect(column.scrollTop).toBe(32 * 7);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("moves across columns inside a shadow host without consuming boundary or IME keys", () => {
  const host = document.createElement("section");
  const shadow = host.attachShadow({ mode: "open" });
  const mount = document.createElement("div");
  shadow.append(mount);
  document.body.append(host);
  const change = vi.fn();
  const view = render(wheel({defaultValue:"2026-04-10", dateFields:["year","month"], onSelect:change}), { container: mount, baseElement: mount });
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

it("skips an empty wheel and leaves keys originating in that wheel available to its owner", () => {
  const choose = vi.fn(() => true);
  render(<div>
    <WheelColumn label="Hours" values={["12"]} value="12" onChoose={choose} />
    <WheelColumn label="Minutes" values={[]} value="" onChoose={choose} />
    <WheelColumn label="Seconds" values={["00"]} value="00" onChoose={choose} />
  </div>);
  const [hours, minutes, seconds] = screen.getAllByRole("listbox");
  hours!.focus();
  fireEvent.keyDown(hours!, { key: "ArrowRight" });
  expect(document.activeElement).toBe(seconds);
  expect(fireEvent.keyDown(minutes!, { key: "ArrowRight" })).toBe(true);
  expect(document.activeElement).toBe(seconds);
  expect(choose).not.toHaveBeenCalled();
});

it("renders only supported fields in caller order and keeps explicit empty columns empty", () => {
  const onChange = vi.fn();
  const config = { showTime: true, value: "2026-12-03 08:09:10", onChange };
  const view = render(wheel({ ...config, dateFields: [], timeFields: [] }));
  expect(screen.queryAllByRole("listbox")).toHaveLength(0);
  view.rerender(wheel({ ...config, dateFields: ["month", "day", "month"],
    // @ts-expect-error Exercise an untyped caller supplying an unknown field.
    timeFields: ["second", "unknown", "minute", "second"] }));
  expect(screen.getAllByRole("listbox").map(node => node.getAttribute("aria-label"))).toEqual(["M", "D"]);
  fireEvent.click(screen.getByRole("button", { name: enUS.timePickerHint }));
  expect(screen.getAllByRole("listbox").map(node => node.getAttribute("aria-label"))).toEqual(["S", "M"]);
  fireEvent.keyDown(screen.getAllByRole("listbox")[0]!, { key: "ArrowDown" });
  expect(onChange.mock.calls[0]?.[0]).toBe("2026-12-03 08:09:11");
});
