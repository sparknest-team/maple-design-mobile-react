import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { CalendarWeek } from "../CalendarWeek";
afterEach(cleanup);
const button = (name: string) => screen.getByRole("button", { name });
it("navigates a bounded cross-year week independently of selection", () => {
  const onNavigate = vi.fn(),
    onSelect = vi.fn();
  render(
    <CalendarWeek
      pickerValue="2026-01-01"
      min="2025-12-30"
      max="2026-01-05"
      range
      dayStartOfWeek={1}
      onNavigate={onNavigate}
      onSelect={onSelect}
    />,
  );
  expect(screen.getByText("2025.12.29 – 2026.01.04")).toBeTruthy();
  expect((button("2025-12-29") as HTMLButtonElement).disabled).toBe(true);
  const [previous, next] = screen.getAllByRole("button");
  expect((previous as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(next!);
  expect(onNavigate).toHaveBeenCalledWith(["2026-01-05", "2026-02-05"]);
  expect(onSelect).not.toHaveBeenCalled();
});
it("orders range endpoints, preserves time, and exposes interval and current day", () => {
  const onSelect = vi.fn();
  const props = {
    pickerValue: "2026-01-01",
    range: true,
    showTime: true,
    today: "2026-01-01",
    onSelect,
    onNavigate: vi.fn(),
  };
  const { rerender } = render(
    <CalendarWeek {...props} modelValue={["2026-01-02 09:30:00"]} />,
  );
  fireEvent.click(button("2025-12-31"));
  const range = ["2025-12-31 09:30:00", "2026-01-02 09:30:00"];
  expect(onSelect).toHaveBeenCalledWith(range);
  rerender(<CalendarWeek {...props} modelValue={range} rangeEndpoint={1} />);
  expect(button("2026-01-01").getAttribute("aria-current")).toBe("date");
  expect(button("2026-01-01").hasAttribute("data-in-range")).toBe(true);
  fireEvent.click(button("2026-01-01"));
  expect(onSelect).toHaveBeenLastCalledWith("2026-01-01");
});
it("toggles multiple values and blocks disabled and readonly dates", () => {
  const onSelect = vi.fn();
  const props = {
    pickerValue: "2026-01-01",
    multiple: true,
    modelValue: ["2026-01-02 19:10"],
    disabledDate: (text: string) => text === "2026-01-01",
    onSelect,
    onNavigate: vi.fn(),
  };
  const { rerender } = render(<CalendarWeek {...props} />);
  fireEvent.click(button("2026-01-01"));
  fireEvent.click(button("2026-01-02"));
  expect(onSelect.mock.calls).toEqual([[[]]]);
  rerender(<CalendarWeek {...props} readonly />);
  fireEvent.click(button("2026-01-03"));
  expect(onSelect).toHaveBeenCalledTimes(1);
});
