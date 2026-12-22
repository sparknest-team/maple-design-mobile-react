import { useState } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { CalendarMonths } from "../CalendarMonths";
afterEach(cleanup);
it("windows a century, preserves a fractional scroll position on parent echo and follows external jumps", () => {
  const props = {
    min: "2000-01-10",
    max: "2099-12-31",
    pickerValue: "2026-11-01",
    onNavigate: vi.fn(),
    onSelect: vi.fn(),
  };
  const { container, rerender } = render(<CalendarMonths {...props} />);
  const scroll = container.querySelector<HTMLElement>(
    ".mp-calendar-viewport__scroll",
  )!;
  expect(scroll.parentElement?.dataset.totalMonths).toBe("1200");
  expect(container.querySelectorAll("[data-month]")).toHaveLength(4);
  scroll.scrollTop = 900 * 320 + 18;
  act(() => {
    fireEvent.scroll(scroll);
    rerender(<CalendarMonths {...props} pickerValue="2075-01-01" />);
  });
  expect(props.onNavigate).toHaveBeenCalledWith("2075-01-01");
  expect(scroll.scrollTop).toBe(900 * 320 + 18);
  expect(screen.getByRole("button", { name: "2075-01-27" })).toBeTruthy();
  rerender(<CalendarMonths {...props} pickerValue="2000-02-20" />);
  expect(scroll.scrollTop).toBe(320);
  scroll.scrollTop = 0;
  fireEvent.scroll(scroll);
  expect(props.onNavigate).toHaveBeenLastCalledWith("2000-01-10");
  expect(props.onSelect).not.toHaveBeenCalled();
});
it("does not runaway-prepend or snap fractional scroll during fast upward scrolling and scrollbar dragging", () => {
  let latestPicker = "2026-11-01";
  const onNavigate = vi.fn();
  const onSelect = vi.fn();
  function Harness() {
    const [picker, setPicker] = useState("2026-11-01");
    latestPicker = picker;
    return (
      <CalendarMonths
        pickerValue={picker}
        onNavigate={(next) => {
          onNavigate(next);
          setPicker(Array.isArray(next) ? next[0]! : next);
        }}
        onSelect={onSelect}
      />
    );
  }
  const { container } = render(<Harness />);
  const scroll = container.querySelector<HTMLElement>(
    ".mp-calendar-viewport__scroll",
  )!;
  expect(scroll.parentElement?.dataset.totalMonths).toBe("25");

  // Upward scroll by 1 month (near bottom of 2026-10) must not expand bounds or snap to top of month.
  scroll.scrollTop = 11 * 320 + 280;
  fireEvent.scroll(scroll);
  expect(latestPicker).toBe("2026-10-01");
  expect(scroll.parentElement?.dataset.totalMonths).toBe("25");
  expect(scroll.scrollTop).toBe(11 * 320 + 280);

  // Fast upward scroll into top threshold (index 1 = 2025-12) prepends once without runaway loop.
  scroll.scrollTop = 1 * 320 + 24;
  fireEvent.scroll(scroll);
  expect(latestPicker).toBe("2025-12-01");
  expect(scroll.parentElement?.dataset.totalMonths).toBe("49");
  expect(scroll.scrollTop).toBe(25 * 320 + 24);

  // Follow-up native scroll event emitted by programmatic scrollTop adjustment must be a no-op.
  const callsAfterPrepend = onNavigate.mock.calls.length;
  fireEvent.scroll(scroll);
  expect(onNavigate).toHaveBeenCalledTimes(callsAfterPrepend);
  expect(scroll.parentElement?.dataset.totalMonths).toBe("49");
  expect(scroll.scrollTop).toBe(25 * 320 + 24);

  // Dragging scrollbar thumb directly to top holds bounds steady until mouseup, then extends once.
  fireEvent.mouseDown(scroll, { button: 0 });
  for (let i = 0; i < 5; i++) {
    scroll.scrollTop = 0;
    fireEvent.scroll(scroll);
  }
  expect(scroll.parentElement?.dataset.totalMonths).toBe("49");
  act(() => {
    fireEvent.mouseUp(window);
  });
  expect(scroll.parentElement?.dataset.totalMonths).toBe("73");
  expect(scroll.scrollTop).toBe(24 * 320);
});
it("renders all requested months without virtualization and selects leap days within the bounds", () => {
  const props = {
    min: "2024-02-28",
    max: "2024-07-04",
    pickerValue: "2024-02-29",
    onNavigate: vi.fn(),
    onSelect: vi.fn(),
  };
  const { container } = render(
    <CalendarMonths
      {...props}
      useVirtualScroll={false}
      range
      modelValue={["2024-03-01"]}
    />,
  );
  expect(container.querySelectorAll("[data-month]")).toHaveLength(6);
  fireEvent.click(screen.getByRole("button", { name: "2024-02-27" }));
  fireEvent.click(screen.getByRole("button", { name: "2024-02-29" }));
  expect(props.onSelect.mock.calls).toEqual([[["2024-02-29", "2024-03-01"]]]);
  expect(props.onNavigate).not.toHaveBeenCalled();
});
