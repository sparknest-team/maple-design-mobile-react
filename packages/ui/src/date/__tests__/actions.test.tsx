import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DatePanelActions } from "../DatePanelActions";
import { LocaleProvider } from "../../locale-provider";
afterEach(cleanup);
it("uses scoped action labels and exposes the quick selection toggle state", () => {
  const props = {
    showQuick: true,
    showNow: true,
    showConfirm: true,
    nowDisabled: true,
    canConfirm: false,
    onSelectNow: vi.fn(),
    onConfirm: vi.fn(),
    onToggleQuick: vi.fn(),
  };
  const view = (open: boolean) => (
    <LocaleProvider
      locale="en"
      messages={{
        en: {
          "dateQuick.open": "Show presets",
          "dateQuick.back": "Back to calendar",
          datePickerNowButtonText: "Now",
          pickerConfirmButtonText: "Confirm",
        },
      }}
    >
      <DatePanelActions {...props} quickOpen={open} />
    </LocaleProvider>
  );
  const { rerender } = render(view(false));
  fireEvent.click(screen.getByRole("button", { name: "Now" }));
  fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
  fireEvent.click(screen.getByRole("button", { name: "Show presets" }));
  expect(props.onConfirm).not.toHaveBeenCalled();
  expect(props.onSelectNow).not.toHaveBeenCalled();
  expect(props.onToggleQuick).toHaveBeenCalledTimes(1);
  rerender(view(true));
  expect(
    screen
      .getByRole("button", { name: "Back to calendar" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
});
