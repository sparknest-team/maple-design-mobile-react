import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Date as DateField } from "../index";
import { DateRange } from "../../date-range";

afterEach(cleanup);

it.each([
  ["Date", DateField],
  ["DateRange", DateRange],
] as const)("clears an uncontrolled %s panel when the field becomes read only", (_, Field) => {
  const onOpenChange = vi.fn();
  const view = render(<Field editMode="direct" defaultOpen onOpenChange={onOpenChange} />);
  expect(view.getByRole("dialog")).toBeTruthy();

  view.rerender(<Field editMode="direct" defaultOpen readOnly onOpenChange={onOpenChange} />);
  expect(view.queryByRole("dialog")).toBeNull();
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);

  view.rerender(<Field editMode="direct" defaultOpen onOpenChange={onOpenChange} />);
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.click(view.getAllByRole("combobox")[0]);
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(onOpenChange.mock.calls).toEqual([[false], [true]]);
});

it("keeps a partially disabled range open until both endpoints are disabled", () => {
  const onOpenChange = vi.fn();
  const field = (disabled: boolean[]) => <DateRange editMode="direct" defaultOpen
    defaultValue={["2026-12-01", "2026-12-02"]} disabled={disabled} onOpenChange={onOpenChange} />;
  const view = render(field([true, false]));
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(onOpenChange).not.toHaveBeenCalled();
  view.rerender(field([true, true]));
  expect(view.queryByRole("dialog")).toBeNull();
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  view.rerender(field([false, true]));
  expect(view.queryByRole("dialog")).toBeNull();
});

it("asks a controlled date panel to close once and respects the owner's state", () => {
  const onOpenChange = vi.fn(), otherHandler = vi.fn(), change = vi.fn();
  const view = render(<DateField editMode="direct" open value="2026-12-01"
    onOpenChange={onOpenChange} onValueChange={change} />);
  view.rerender(<DateField editMode="direct" open disabled value="2026-12-01"
    onOpenChange={onOpenChange} onValueChange={change} />);
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  view.rerender(<DateField editMode="direct" open disabled value="2026-12-01"
    onOpenChange={otherHandler} onValueChange={change} />);
  expect(otherHandler).not.toHaveBeenCalled();
  view.rerender(<DateField editMode="direct" open value="2026-12-01"
    onOpenChange={otherHandler} onValueChange={change} />);
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
});


it("discards the direct date calendar draft when its native fieldset becomes disabled", async () => {
  const open = vi.fn(), update = vi.fn();
  const view = render(<fieldset><DateField editMode="direct" aria-label="Travel date"
    defaultValue="2026-12-02" onOpenChange={open} onValueChange={update} /></fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const input = view.getByRole("combobox", { name: "Travel date" }) as HTMLInputElement;
  fireEvent.keyDown(input, { key: "ArrowDown" });
  const panel = view.getByRole("dialog");
  expect(group.contains(panel)).toBe(false);
  fireEvent.click(within(panel).getByRole("button", { name: "2026-12-03" }));
  const confirm = within(panel).getByRole("button", { name: "确认" });
  expect(update).not.toHaveBeenCalled();

  await act(async () => {
    group.disabled = true;
    fireEvent.click(confirm);
  });
  expect(update).not.toHaveBeenCalled();
  expect(view.queryByRole("dialog")).toBeNull();
  expect(open.mock.calls).toEqual([[true], [false]]);
  expect(input.value).toBe("2026-12-02");

  await act(async () => { group.disabled = false; });
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.keyDown(input, { key: "ArrowDown" });
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button", { name: "2026-12-04" }));
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button", { name: "确认" }));
  expect(update).toHaveBeenCalledExactlyOnceWith("2026-12-04");
});

it("discards the direct date range text draft without disabling the first legend", async () => {
  const update = vi.fn(), open = vi.fn(), legendOpen = vi.fn();
  const view = render(<fieldset>
    <legend><DateField editMode="direct" aria-label="Legend date" defaultValue="2026-12-02"
      onOpenChange={legendOpen} /></legend>
    <DateRange editMode="direct" aria-label="Range" defaultValue={["2026-12-02", "2026-12-05"]}
      onValueChange={update} onOpenChange={open} />
  </fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const input = view.getAllByRole("combobox", { name: "Range" })[0] as HTMLInputElement;
  fireEvent.change(input, { target: { value: "2026-12-03" } });
  expect(input.value).toBe("2026-12-03");
  await act(async () => {
    group.disabled = true;
    fireEvent.keyDown(input, { key: "Enter" });
  });
  expect(input.value).toBe("2026-12-02");
  expect(update).not.toHaveBeenCalled();
  expect(open).not.toHaveBeenCalled();
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.keyDown(view.getByRole("combobox", { name: "Legend date" }), { key: "ArrowDown" });
  expect(legendOpen).toHaveBeenCalledExactlyOnceWith(true);
  expect(view.getByRole("dialog")).toBeTruthy();
});


it("honors an initially disabled fieldset without sending a spurious controlled close request", async () => {
  const open = vi.fn();
  const view = render(<fieldset disabled><DateField editMode="direct" open
    defaultValue="2026-12-02" onOpenChange={open} /></fieldset>);
  const group = view.container.querySelector("fieldset")!;
  expect(view.queryByRole("dialog")).toBeNull();
  expect(open).not.toHaveBeenCalled();

  await act(async () => { group.disabled = false; });
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(open).not.toHaveBeenCalled();
});
