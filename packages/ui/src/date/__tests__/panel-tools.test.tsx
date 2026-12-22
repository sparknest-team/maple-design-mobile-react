import {
  act,
  cleanup,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DateShortcuts } from "../DateShortcuts";
import { formatShortcutSummary, isShortcutSelected } from "../range-shortcuts";
import { useDatePanelTools, type DateShortcut } from "../use-date-panel-tools";
afterEach(cleanup);
function options() {
  return {
    range: true,
    value: ["2025-01-10", "2025-01-31"],
    valid: () => true,
    select: vi.fn(() => true),
    onShortcut: vi.fn(),
    onNavigate: vi.fn(),
  };
}
it("previews converted endpoints and keeps adjacent range panels apart without publishing a selection", async () => {
  const o = options(),
    { result } = renderHook(() => useDatePanelTools(o));
  const shortcut = {
    label: "May",
    value: () => ["01/05/2026", "31/05/2026"],
    format: "DD/MM/YYYY",
  };
  act(() => result.current.preview(shortcut));
  expect(result.current.displayValue).toEqual(["2026-05-01", "2026-05-31"]);
  expect(result.current.pickerValue).toEqual(["2026-05-01", "2026-06-01"]);
  expect(o.select).not.toHaveBeenCalled();
  await act(async () => {
    result.current.endPreview();
    expect(result.current.navigate(["2026-05-01", "2026-06-01"])).toBe(false);
  });
  expect(result.current.displayValue).toEqual(o.value);
  expect(o.onNavigate).not.toHaveBeenCalled();
  act(() => {
    expect(result.current.choose(shortcut)).toBe(true);
  });
  expect(o.select).toHaveBeenCalledWith(["2026-05-01", "2026-05-31"]);
  expect(o.onShortcut).toHaveBeenCalledWith(shortcut);
});
it("keeps controlled navigation separate from selection and ignores invalid shortcuts", () => {
  const o = { ...options(), pickerValue: ["2025-01-01", "2025-02-01"] };
  const { result } = renderHook(() => useDatePanelTools(o));
  act(() => {
    expect(result.current.navigate(["2025-02-01", "2025-03-01"])).toBe(true);
  });
  expect(result.current.pickerValue).toEqual(o.pickerValue);
  expect(o.onNavigate).toHaveBeenCalledTimes(1);
  act(() => {
    expect(
      result.current.choose({
        label: "Invalid",
        value: () => {
          throw Error("unavailable");
        },
      }),
    ).toBe(false);
  });
  expect(o.onShortcut).not.toHaveBeenCalled();
  expect(o.select).not.toHaveBeenCalled();
});

it("deduplicates a repeated local navigation request in the same batch", () => {
  const o = options();
  const { result } = renderHook(() => useDatePanelTools(o));
  const next = ["2026-04-01", "2026-05-01"];
  act(() => {
    expect(result.current.navigate(next)).toBe(true);
    expect(result.current.navigate(next)).toBe(false);
  });
  expect(result.current.pickerValue).toEqual(next);
  expect(o.onNavigate).toHaveBeenCalledExactlyOnceWith(next);
});
it("previews keyboard focus, clears preview on blur and disables unavailable shortcuts", () => {
  const choose = vi.fn(),
    preview = vi.fn(),
    items: DateShortcut[] = [
      { label: () => <strong>Next week</strong>, value: "2026-04-20" },
      { label: "Unavailable", value: "", disabled: true },
    ];
  render(
    <DateShortcuts
      disabled={item => !!item.disabled}
      shortcuts={items}
      onChoose={choose}
      onPreview={preview}
    />,
  );
  const button = screen.getByRole("button", { name: "Next week" });
  fireEvent.focus(button);
  expect(preview).toHaveBeenCalledWith(items[0]);
  fireEvent.blur(button);
  expect(preview).toHaveBeenLastCalledWith();
  fireEvent.click(button);
  expect(choose).toHaveBeenCalledWith(0);
  fireEvent.click(screen.getByRole("button", { name: "Unavailable" }));
  expect(choose).toHaveBeenCalledTimes(1);
});

it("renders menu-style selected state and date summary without polluting button accessible name", () => {
  const choose = vi.fn(),
    preview = vi.fn(),
    items: DateShortcut[] = [
      { label: "最近三天", value: ["2026-12-19 00:00:00", "2026-12-21 18:00:00"] },
      { label: "最近一个月", value: ["2026-11-22 00:00:00", "2026-12-21 18:00:00"] },
      { label: "今天", value: ["2026-12-21 00:00:00", "2026-12-21 18:00:00"] },
    ];
  const opts = { range: true, showTime: true } as const;
  const draft = ["2026-11-22 00:00:00", "2026-12-21 18:00:00"];
  render(
    <DateShortcuts
      shortcuts={items}
      describe={(item) => {
        const candidate = Array.isArray(item.value) ? item.value : undefined;
        return {
          disabled: false,
          selected: isShortcutSelected(candidate, draft, opts),
          summary: formatShortcutSummary(candidate, opts),
        };
      }}
      onChoose={choose}
      onPreview={preview}
    />,
  );
  const unselected = screen.getByRole("button", { name: "最近三天" });
  const selected = screen.getByRole("button", { name: "最近一个月" });
  const sameDay = screen.getByRole("button", { name: "今天" });
  expect(unselected.classList.contains("mp-date-range-quick-panel__item--selected")).toBe(false);
  expect(unselected.getAttribute("aria-pressed")).toBe("false");
  expect(unselected.querySelector(".mp-date-range-quick-panel__value")?.textContent).toBe("2026-12-19 – 2026-12-21");
  expect(unselected.querySelector(".mp-date-range-quick-panel__check svg")).toBeNull();
  expect(selected.classList.contains("mp-date-range-quick-panel__item--selected")).toBe(true);
  expect(selected.getAttribute("aria-pressed")).toBe("true");
  expect(selected.querySelector(".mp-date-range-quick-panel__value")?.textContent).toBe("2026-11-22 – 2026-12-21");
  expect(selected.querySelector(".mp-date-range-quick-panel__check svg")).toBeTruthy();
  expect(sameDay.querySelector(".mp-date-range-quick-panel__value")?.textContent).toBe("12-21 00:00 – 18:00");
});

it("initializes both range pages and rejects navigation with a missing month", () => {
  const incomplete = new Array<string>(2);
  incomplete[0] = "2026-02-10";
  const o = { ...options(), defaultPickerValue: incomplete };
  const { result } = renderHook(() => useDatePanelTools(o));
  expect(result.current.pickerValue).toEqual(["2026-02-10", "2026-03-10"]);
  const missingStart = new Array<string>(2);
  missingStart[1] = "2026-09-20";
  for (const pair of [missingStart, incomplete]) {
    act(() => { expect(result.current.navigate(pair)).toBe(false); });
  }
  expect(result.current.pickerValue).toEqual(["2026-02-10", "2026-03-10"]);
  expect(o.onNavigate).not.toHaveBeenCalled();
});

it("shows explicitly spaced pages and follows a replacement controlled viewport without publishing", () => {
  const initial = ["2025-11-01", "2026-03-01"];
  const replacement = ["2026-08-01", "2027-02-01"];
  const o = { ...options(), value: [null, "2026-05-10"], defaultPickerValue: initial };
  const { result, rerender } = renderHook(
    ({ pickerValue }: { pickerValue?: string[] }) => useDatePanelTools({ ...o, pickerValue }),
    { initialProps: { pickerValue: undefined } as { pickerValue?: string[] } },
  );
  expect(result.current.pickerValue).toEqual(initial);
  rerender({ pickerValue: replacement });
  expect(result.current.pickerValue).toEqual(replacement);
  expect(o.onNavigate).not.toHaveBeenCalled();
  expect(o.select).not.toHaveBeenCalled();
});

it("opens an end-only selection at the current month unless a viewport is supplied", () => {
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date(2026, 3, 12, 12));
    const o = { ...options(), value: [null, "2027-01-08"] };
    const { result } = renderHook(() => useDatePanelTools(o));
    expect(result.current.pickerValue).toEqual(["2026-04-12", "2026-05-12"]);
    expect(o.onNavigate).not.toHaveBeenCalled();
    expect(o.select).not.toHaveBeenCalled();
  } finally {
    vi.useRealTimers();
  }
});
