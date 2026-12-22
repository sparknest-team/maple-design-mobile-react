import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DatePanelActions, DatePanelModeSwitch } from "../DatePanelActions";
import { LocaleProvider } from "../../locale-provider";

afterEach(cleanup);

it("uses scoped action labels and exposes the top mode switch states", () => {
  const props = {
    showNow: true,
    showConfirm: true,
    nowDisabled: true,
    canConfirm: false,
    onSelectNow: vi.fn(),
    onConfirm: vi.fn(),
  };
  const onSelectQuick = vi.fn();
  const onSelectCustom = vi.fn();
  const onSelectEndpoint = vi.fn();
  const view = (open: boolean, endpointMode = false) => (
    <LocaleProvider
      locale="en"
      messages={{
        en: {
          "dateQuick.tab": "Quick",
          "dateQuick.custom": "Custom",
          "fieldPresentation.rangeStart": "Start",
          "fieldPresentation.rangeEnd": "End",
          datePickerNowButtonText: "Now",
          pickerConfirmButtonText: "Confirm",
        },
      }}
    >
      <DatePanelModeSwitch
        showQuick
        quickOpen={open}
        endpointMode={endpointMode}
        activeEndpoint={0}
        locked={[false, true]}
        onSelectQuick={onSelectQuick}
        onSelectCustom={onSelectCustom}
        onSelectEndpoint={onSelectEndpoint}
      />
      <DatePanelActions {...props} />
    </LocaleProvider>
  );
  const { rerender } = render(view(false));
  fireEvent.click(screen.getByRole("button", { name: "Now" }));
  fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
  const quick = screen.getByRole("button", { name: "Quick" });
  const custom = screen.getByRole("button", { name: "Custom" });
  expect(quick.getAttribute("aria-pressed")).toBe("false");
  expect(custom.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(quick);
  expect(props.onConfirm).not.toHaveBeenCalled();
  expect(props.onSelectNow).not.toHaveBeenCalled();
  expect(onSelectQuick).toHaveBeenCalledTimes(1);

  rerender(view(true));
  expect(screen.getByRole("button", { name: "Quick" }).getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("button", { name: "Custom" }).getAttribute("aria-pressed")).toBe("false");
  fireEvent.click(screen.getByRole("button", { name: "Custom" }));
  expect(onSelectCustom).toHaveBeenCalledTimes(1);

  rerender(view(false, true));
  const start = screen.getByRole("button", { name: "Start" }) as HTMLButtonElement;
  const end = screen.getByRole("button", { name: "End" }) as HTMLButtonElement;
  expect(start.getAttribute("aria-pressed")).toBe("true");
  expect(end.disabled).toBe(true);
  fireEvent.click(start);
  expect(onSelectEndpoint).toHaveBeenCalledWith(0);
});
