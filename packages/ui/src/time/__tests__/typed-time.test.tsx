import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Time } from "../index";
import { TimeRange } from "../../time-range";

afterEach(cleanup);

it.each(["single", "range"] as const)("leaves the %s panel and draft intact during IME key events", kind => {
  const change = vi.fn(), confirm = vi.fn();
  const update = vi.fn();
  const props = {onValueChange: update, editMode: "direct" as const, format: "HH:mm", inputEditable: true, defaultOpen: true,
    onChange: change, onConfirm: confirm};
  const view = render(kind === "single" ? <Time {...props} defaultValue="08:30"/> :
    <TimeRange {...props} defaultValue={["08:00","17:00"]}/>);
  const input = view.getAllByRole("combobox").at(-1) as HTMLInputElement;
  act(() => input.focus());
  fireEvent.compositionStart(input);
  fireEvent.change(input, {target: {value: "18:30"}});
  for (const key of ["Enter", "Escape"]) fireEvent.keyDown(input, {key});
  expect(input.value).toBe("18:30");
  expect(view.getByRole("dialog")).toBeTruthy();
  fireEvent.compositionEnd(input);
  for (const key of ["Enter", "Escape"]) fireEvent.keyDown(input, {key, keyCode: 229});
  expect(input.value).toBe("18:30");
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
  fireEvent.keyDown(input, {key:"Enter"});
  expect(update).toHaveBeenCalledExactlyOnceWith(kind === "single" ? "18:30" : ["08:00","18:30"]);
  expect(update).toHaveBeenCalledBefore(change);
  expect(change.mock.lastCall?.[0]).toEqual(kind === "single" ? "18:30" : ["08:00","18:30"]);
  expect(confirm).toHaveBeenCalledOnce();
  expect(view.queryByRole("dialog")).toBeNull();
});

it("commits a valid time on blur without refocusing and discards invalid or composing text", () => {
  const change = vi.fn(), confirm = vi.fn();
  const view = render(<><Time editMode="direct" inputEditable format="HH:mm" defaultValue="09:00"
    onChange={change} onConfirm={confirm}/><button>Continue</button></>);
  const input = view.getByRole("combobox") as HTMLInputElement;
  const next = view.getByText("Continue");
  for (const value of ["10:15", "99:99", "12:00"]) {
    act(() => input.focus());
    if (value === "12:00") fireEvent.compositionStart(input);
    fireEvent.change(input,{target:{value}});
    act(() => next.focus());
    expect(document.activeElement).toBe(next);
    expect(input.value).toBe("10:15");
  }
  expect(change).toHaveBeenCalledOnce();
  expect(confirm).toHaveBeenCalledOnce();
});

it("restores a rejected text proposal and abandons drafts when input editing is turned off", () => {
  const change = vi.fn();
  const panel = (editable: boolean) => <Time editMode="direct" value="09:00" inputEditable={editable}
    format="HH:mm" onChange={change}/>;
  const view = render(panel(true));
  const input = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input, {target:{value:"08:78"}});
  fireEvent.keyDown(input, {key:"Enter"});
  expect(input.value).toBe("09:00");
  fireEvent.change(input, {target:{value:"10:15"}});
  fireEvent.blur(input);
  expect(change.mock.lastCall?.[0]).toBe("10:15");
  expect(input.value).toBe("09:00");
  fireEvent.change(input, {target:{value:"11:30"}});
  view.rerender(panel(false));
  view.rerender(panel(true));
  expect(input.value).toBe("09:00");
  expect(change).toHaveBeenCalledOnce();
});
