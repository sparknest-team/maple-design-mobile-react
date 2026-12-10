import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { FormFieldContext } from "../../form/context";
import NumberKeyboard from "..";
import { Activity } from "react";

afterEach(cleanup);

it("rejects retained key presses while hidden by Activity and resumes the accepted draft", async () => {
  const change = vi.fn();
  const keyboard = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <NumberKeyboard defaultOpen defaultValue="8" theme="custom" deleteButtonText="Erase"
      closeButtonText="Done" onValueChange={change}/>
  </Activity>;
  const view = render(keyboard("visible"));
  const digit = screen.getByRole("button", {name:"5"});
  const erase = screen.getByRole("button", {name:"Erase"});
  const done = screen.getByRole("button", {name:"Done"});
  view.rerender(keyboard("hidden"));
  await act(async () => {
    digit.click();
    erase.click();
    done.click();
  });
  expect(change).not.toHaveBeenCalled();
  view.rerender(keyboard("visible"));
  fireEvent.click(screen.getByRole("button", {name:"5"}));
  expect(change).toHaveBeenCalledExactlyOnceWith("85");
});

it("keeps its editing draft when only initialization defaults change", () => {
  const change = vi.fn();
  const keyboard = (defaultValue: string, defaultOpen: boolean) => <NumberKeyboard
    defaultValue={defaultValue} defaultOpen={defaultOpen} onValueChange={change}/>;
  const view = render(keyboard("12", true));
  fireEvent.click(screen.getByRole("button", {name:"3"}));
  view.rerender(keyboard("99", false));
  fireEvent.click(screen.getByRole("button", {name:"4"}));
  expect(change.mock.calls).toEqual([["123"], ["1234"]]);
});

it.each([
  ["default", [], true, ["0","Delete"]],
  ["default", ["+","."], false, ["+",".","0"]],
  ["custom", [], true, ["","0",""]],
  ["custom", ["."], true, [".","0",""]],
  ["custom", ["+","."], true, ["+",".","0"]],
] as const)("lays out %s keys with extras %j", (theme,extraKey,showDeleteKey,expected) => {
  render(<NumberKeyboard defaultOpen theme={theme} extraKey={extraKey} showDeleteKey={showDeleteKey} deleteButtonText="Delete"/>);
  const rows = screen.getByRole("dialog").querySelectorAll(".mp-number-keyboard__row");
  expect(Array.from(rows).slice(0,3).map(row=>row.textContent)).toEqual(["123","456","789"]);
  expect(Array.from(rows[3]!.querySelectorAll("button")).map(key=>key.textContent)).toEqual(expected);
  for (const key of screen.getByRole("dialog").querySelectorAll("button")) {
    expect(key.type).toBe("button");
    expect(key.disabled).toBe(key.classList.contains("mp-number-keyboard__key--blank"));
  }
});
it("keeps an editing value between external updates and accepts entire extra keys only", () => {
  const change = vi.fn(), input = vi.fn(), del = vi.fn();
  const element = (value:string) => <NumberKeyboard defaultOpen value={value} onChange={change} onInput={input} onDelete={del}
    deleteButtonText="Delete" maxLength="2" extraKey="00"/>;
  const view = render(element(""));
  const press = (name:string) => fireEvent.click(screen.getByRole("button",{name}));
  press("Delete"); press("1"); press("00"); press("2"); press("3"); press("Delete");
  expect(change.mock.calls.flat()).toEqual(["1","12","1"]);
  expect(input.mock.calls.flat()).toEqual(["1","2"]);
  expect(del).toHaveBeenCalledTimes(1);
  view.rerender(element("9")); press("0");
  expect(change).toHaveBeenLastCalledWith("90");
});
it("composes consecutive key presses from the local draft and reports each accepted edit", () => {
  const report = vi.fn();
  const keyboard = (value: string) => <NumberKeyboard defaultOpen value={value} maxLength={3}
    extraKey="00" deleteButtonText="Erase" onChange={next => report("change", next)}
    onInput={key => report("input", key)} onDelete={() => report("delete")}
    onValueChange={next => report("value", next)}/>;
  const view = render(keyboard("9"));
  const press = (name: string) => screen.getByRole("button", {name}).click();
  act(() => {
    press("1");
    press("00");
    press("2");
    press("3");
    press("Erase");
    press("0");
  });
  expect(report.mock.calls).toEqual([
    ["change", "91"], ["input", "1"], ["value", "91"],
    ["change", "912"], ["input", "2"], ["value", "912"],
    ["change", "91"], ["delete"], ["value", "91"],
    ["change", "910"], ["input", "0"], ["value", "910"],
  ]);
  report.mockClear();
  view.rerender(keyboard(""));
  act(() => {
    press("Erase");
    press("7");
  });
  expect(report.mock.calls).toEqual([["change", "7"], ["input", "7"], ["value", "7"]]);
});
it("names the dialog, merges its field description, and sends close then blur",async () => {
  const events:string[] = [];
  render(<FormFieldContext.Provider value={{descriptionId:"error"}}>
    <NumberKeyboard open title="Payment" aria-describedby="tip" theme="custom" closeButtonText="Done"
      onOpenChange={v=>events.push(String(v))} onClose={()=>events.push("close")} onBlur={()=>events.push("blur")}/>
  </FormFieldContext.Provider>);
  expect(screen.getByRole("dialog",{name:"Payment"}).getAttribute("aria-describedby")).toBe("tip error");
  fireEvent.click(screen.getByRole("button",{name:"Done"}));
  await waitFor(()=>expect(events).toEqual(["false","close","blur"]));
});

it("ignores retained digit, delete and finish buttons once closing has started", async () => {
  const valueChange = vi.fn(), openChange = vi.fn();
  const keyboard = (open: boolean) => <NumberKeyboard open={open} theme="custom" defaultValue="8"
    deleteButtonText="Erase" closeButtonText="Done" onValueChange={valueChange} onOpenChange={openChange} />;
  const view = render(keyboard(true));
  const done = screen.getByRole("button", { name:"Done" });
  const digit = screen.getByRole("button", { name:"5" });
  const erase = screen.getByRole("button", { name:"Erase" });
  await act(async () => {
    done.click();
    digit.click();
    erase.click();
    done.click();
  });
  expect(openChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(valueChange).not.toHaveBeenCalled();

  view.rerender(keyboard(false));
  view.rerender(keyboard(true));
  fireEvent.click(screen.getByRole("button", { name:"5" }));
  expect(valueChange).toHaveBeenCalledExactlyOnceWith("85");
});
it("keeps the random permutation stable while typing and restores ordinary order when disabled",()=>{
  const element=(random:boolean)=><NumberKeyboard defaultOpen randomKeyOrder={random}/>;
  const view=render(element(true));
  const read=()=>Array.from(document.querySelectorAll(".mp-number-keyboard__key--number"),key=>key.textContent).join("");
  const first=read(); expect([...first].sort().join("")).toBe("0123456789");
  fireEvent.click(screen.getByRole("button",{name:"5"}));
  expect(read()).toBe(first);
  view.rerender(element(false)); expect(read()).toBe("1234567890");
});

it.each([
  ["2.9 digits", ["1", "12"]],
  ["0x10", []],
  ["1e999", []],
  ["Infinity", ["1", "12", "123"]],
  [Infinity, ["1", "12", "123"]],
] as const)("normalizes the public string or numeric length limit %s", (maxLength, expected) => {
  const change = vi.fn();
  render(<NumberKeyboard defaultOpen maxLength={maxLength} onChange={change}/>);
  for (const digit of ["1", "2", "3"]) fireEvent.click(screen.getByRole("button", { name: digit }));
  expect(change.mock.calls.flat()).toEqual(expected);
});

it.each(["default", "custom"] as const)("keeps the %s delete icon decorative and supports a visible replacement label", theme => {
  const view = render(<NumberKeyboard defaultOpen theme={theme}/>);
  const key = screen.getByRole("dialog").querySelector<HTMLButtonElement>(".mp-number-keyboard__key--delete")!;
  expect(key.getAttribute("aria-label")).toBeTruthy();
  expect(key.querySelector(".mp-icon.mp-number-keyboard__key-icon svg")?.getAttribute("aria-hidden")).toBe("true");
  view.rerender(<NumberKeyboard defaultOpen theme={theme} deleteButtonText="Erase digit"/>);
  expect(screen.getByRole("button", {name: "Erase digit"})).toBe(key);
  expect(key.querySelector("svg")).toBeNull();
});

it("restores current defaults when the parent removes value or open", async () => {
  const change = vi.fn();
  const openChange = vi.fn();
  const keyboard = (props: { value?: string; open?: boolean; defaultValue: string }) => (
    <NumberKeyboard {...props} onChange={change} onOpenChange={openChange} />
  );
  const view = render(keyboard({ value: "12", open: true, defaultValue: "3" }));
  view.rerender(keyboard({ open: true, defaultValue: "4" }));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name: "5"}));
  expect(change).toHaveBeenLastCalledWith("45");
  view.rerender(keyboard({ defaultValue: "4" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(openChange).not.toHaveBeenCalled();
});
