import { useState } from "react";
import { flushSync } from "react-dom";
import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Time } from "../index";
import { TimeRange } from "../../time-range";

afterEach(cleanup);

it.each([
  ["Time", Time],
  ["TimeRange", TimeRange],
] as const)("closes and resets an uncontrolled %s when it becomes unavailable", (_, Field) => {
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

it("requests controlled closure only once and follows the owner's open state when enabled", () => {
  const first = vi.fn(), second = vi.fn(), change = vi.fn();
  const view = render(<Time editMode="direct" open value="09:00" format="HH:mm"
    onOpenChange={first} onValueChange={change} />);
  view.rerender(<Time editMode="direct" open disabled value="09:00" format="HH:mm"
    onOpenChange={first} onValueChange={change} />);
  expect(view.queryByRole("dialog")).toBeNull();
  expect(first).toHaveBeenCalledExactlyOnceWith(false);
  view.rerender(<Time editMode="direct" open disabled value="09:00" format="HH:mm"
    onOpenChange={second} onValueChange={change} />);
  expect(second).not.toHaveBeenCalled();

  view.rerender(<Time editMode="direct" open value="09:00" format="HH:mm"
    onOpenChange={second} onValueChange={change} />);
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
});


it.each([
  ["Time", false],
  ["TimeRange", true],
] as const)("discards %s picker and text drafts when the native fieldset becomes disabled", async (_, range) => {
  const open = vi.fn(), update = vi.fn();
  const props = { editMode: "direct", format: "HH:mm", inputEditable: true, disableConfirm: false, onOpenChange: open, onValueChange: update } as const;
  const view = render(<fieldset>
    {range ? <TimeRange {...props} defaultValue={["09:00", "11:00"]} /> : <Time {...props} defaultValue="09:00" />}
  </fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const input = view.getAllByRole("combobox")[0] as HTMLInputElement;
  const chooseNextMinute = () => fireEvent.keyDown(within(view.getByRole("dialog")).getAllByRole("listbox")[1], { key: "ArrowDown" });
  const confirm = () => within(view.getByRole("dialog")).getByRole("button", { name: "确认" });
  const openPicker = () => fireEvent.keyDown(input, { key: "ArrowDown" });
  const restoredValue = range ? ["09:01", "11:00"] : "09:01";

  openPicker();
  expect(group.contains(view.getByRole("dialog"))).toBe(false);
  chooseNextMinute();
  expect(update).not.toHaveBeenCalled();
  await act(async () => {
    group.disabled = true;
    fireEvent.click(confirm());
  });
  expect(update).not.toHaveBeenCalled();
  expect(view.queryByRole("dialog")).toBeNull();
  expect(open.mock.calls).toEqual([[true], [false]]);
  expect(input.value).toBe("09:00");

  await act(async () => { group.disabled = false; });
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.change(input, { target: { value: "09:45" } });
  expect(input.value).toBe("09:45");
  await act(async () => {
    group.disabled = true;
    fireEvent.keyDown(input, { key: "Enter" });
  });
  expect(update).not.toHaveBeenCalled();
  expect(input.value).toBe("09:00");

  await act(async () => { group.disabled = false; });
  openPicker();
  chooseNextMinute();
  fireEvent.click(confirm());
  expect(update).toHaveBeenCalledExactlyOnceWith(restoredValue);
});

it("honors the native first-legend exception and the owner's open state", async () => {
  const open = vi.fn(), legendOpen = vi.fn();
  const view = render(<fieldset disabled>
    <legend><Time editMode="direct" aria-label="Legend time" onOpenChange={legendOpen} /></legend>
    <Time editMode="direct" open aria-label="Travel time" onOpenChange={open} />
  </fieldset>);
  const group = view.container.querySelector("fieldset")!;
  expect(view.queryByRole("dialog")).toBeNull();
  expect(open).not.toHaveBeenCalled();
  const legend = view.getByRole("combobox", { name: "Legend time" });
  fireEvent.keyDown(legend, { key: "ArrowDown" });
  expect(view.getByRole("dialog")).toBeTruthy();
  fireEvent.keyDown(legend, { key: "Escape" });
  expect(view.queryByRole("dialog")).toBeNull();
  expect(legendOpen.mock.calls).toEqual([[true], [false]]);

  await act(async () => { group.disabled = false; });
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(open).not.toHaveBeenCalled();
});


it.each([
  ["Time", "disable", false], ["TimeRange", "disable", true],
  ["Time", "replace", false], ["TimeRange", "replace", true],
  ["Time", "unmount", false], ["TimeRange", "unmount", true],
] as const)("cancels a %s clear when emptyValue triggers %s (range=%s)", async (_, action, range) => {
  const update = vi.fn(), change = vi.fn(), clear = vi.fn();
  let owner: HTMLFieldSetElement;
  let first = true;
  function Owner() {
    const [start, setStart] = useState("09:00");
    const [visible, setVisible] = useState(true);
    const props = {
      editMode:"direct", clearable:true, format:"HH:mm",
      onValueChange:update, onChange:change, onClear:clear,
      emptyValue:() => {
        if (first) {
          first = false;
          if (action === "disable") owner.disabled = true;
          else if (action === "replace") flushSync(() => setStart("10:30"));
          else flushSync(() => setVisible(false));
        }
        return null;
      },
    } as const;
    return <fieldset ref={node => { if (node) owner = node; }}>
      {visible ? range ? <TimeRange {...props} value={[start, "11:00"]} /> : <Time {...props} value={start} />
        : <button type="button" onClick={() => setVisible(true)}>Restore field</button>}
    </fieldset>;
  }
  const view = render(<Owner />);
  const clearButton = () => view.getByRole("button", {name:/^清空$|^清除$|^Clear$/i});
  await act(async () => { fireEvent.click(clearButton()); });
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(clear).not.toHaveBeenCalled();

  if (action === "disable") await act(async () => { owner.disabled = false; });
  if (action === "unmount") fireEvent.click(view.getByRole("button", {name:"Restore field"}));
  const input = view.getAllByRole("combobox")[0] as HTMLInputElement;
  expect(input.value).toBe(action === "replace" ? "10:30" : "09:00");
  fireEvent.click(clearButton());
  expect(update).toHaveBeenCalledExactlyOnceWith(null);
  expect(change.mock.calls.map(([next]) => next)).toEqual([null]);
  expect(clear).toHaveBeenCalledOnce();
});
