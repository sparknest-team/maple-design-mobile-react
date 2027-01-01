import { useState } from "react";
import { flushSync } from "react-dom";
import { InputNumber } from "..";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen, fireEvent, act } from "@testing-library/react";
import { NumberField } from "../NumberField";

afterEach(() => { cleanup(); vi.useRealTimers(); });
function down(node: Element) {
  const event = new MouseEvent("pointerdown",{button:0,bubbles:true,cancelable:true});
  Object.defineProperty(event,"isPrimary",{value:true});
  fireEvent(node,event);
}
function advance(ms: number) { act(() => { vi.advanceTimersByTime(ms); }); }
it.each(["readonly", "fieldset", "limit", "controlled value"] as const)(
  "uses the current field after focusing from a step button (%s)", state => {
    const updates = vi.fn(), stepped = vi.fn();
    function Fixture() {
      const [focused, setFocused] = useState(false);
      return <fieldset><InputNumber editMode="direct" value={focused && state === "controlled value" ? 7 : 2}
        max={focused && state === "limit" ? 2 : undefined} readOnly={focused && state === "readonly"}
        plus="Increase quantity" onChange={updates} onStep={stepped}
        onFocus={event => {
          if (state === "fieldset") {
            const fieldset = (event.currentTarget as HTMLElement).closest("fieldset") as HTMLFieldSetElement;
            fieldset.disabled = true;
          }
          flushSync(() => setFocused(true));
        }} /></fieldset>;
    }

    render(<Fixture />);
    const increase = screen.getByText("Increase quantity").closest("button")!;
    fireEvent.click(increase, { detail: 0 });

    const expected = state === "controlled value" ? [[8]] : [];
    expect(updates.mock.calls.map(([next]) => [next])).toEqual(expected);
    expect(stepped.mock.calls.map(([next]) => [next])).toEqual(expected);
  },
);

it("focuses the native input, repeats after 800 ms then every 150 ms and stops on outside release", () => {
  vi.useFakeTimers();
  const change = vi.fn();
  render(<NumberField defaultValue={0} onChange={change} plus="Add"/>);
  const add = screen.getByText("Add").closest("button")!;
  down(add);
  expect(document.activeElement).toBe(screen.getByRole("spinbutton"));
  advance(799);
  expect(change.mock.calls.map(c=>c[0])).toEqual([1]);
  advance(1);
  advance(150);
  fireEvent.pointerUp(window);
  advance(1000);
  fireEvent.click(add,{detail:1});
  expect(change.mock.calls.map(c=>c[0])).toEqual([1,2,3]);
  fireEvent.click(add,{detail:0});
  expect(change.mock.calls.at(-1)?.[0]).toBe(4);
});
it("keeps the repeat owned by the initiating pointer until that pointer is released", () => {
  vi.useFakeTimers();
  const change = vi.fn();
  render(<NumberField defaultValue={0} onChange={change} plus="Add" />);
  const button = screen.getByText("Add").closest("button")!;
  function pointer(target: EventTarget, type: string, pointerId: number) {
    const event = new MouseEvent(type, {button: 0, bubbles: true, cancelable: true});
    Object.defineProperties(event, {isPrimary: {value: true}, pointerId: {value: pointerId}});
    fireEvent(target as Element, event);
  }

  pointer(button, "pointerdown", 3);
  pointer(window, "pointerup", 7);
  pointer(button, "pointercancel", 8);
  advance(800);
  expect(change.mock.calls.map(([value]) => value)).toEqual([1, 2]);
  pointer(window, "pointerup", 3);
  advance(1000);
  expect(change.mock.calls.map(([value]) => value)).toEqual([1, 2]);
});

it("stops repeating when the native fieldset is disabled, and waits for a new press after enabling", () => {
  vi.useFakeTimers();
  const change = vi.fn();
  const view = render(<fieldset><NumberField defaultValue={0} onChange={change} plus="Add" /></fieldset>);
  const fieldset = view.container.querySelector("fieldset")!;
  const button = screen.getByText("Add").closest("button")!;
  down(button);
  advance(800);
  expect(change.mock.calls.map(([value]) => value)).toEqual([1, 2]);

  fieldset.disabled = true;
  expect(button.matches(":disabled")).toBe(true);
  advance(450);
  down(button);
  fieldset.disabled = false;
  advance(1000);
  expect(change.mock.calls.map(([value]) => value)).toEqual([1, 2]);
  down(button);
  fireEvent.pointerUp(window);
  expect(change.mock.calls.map(([value]) => value)).toEqual([1, 2, 3]);
});

it("cancels a hold when the fieldset is disabled and re-enabled between ticks", async () => {
  vi.useFakeTimers();
  const change = vi.fn();
  const view = render(<fieldset><NumberField defaultValue={0} onChange={change} plus="Add" /></fieldset>);
  const fieldset = view.container.querySelector("fieldset")!;
  down(screen.getByText("Add").closest("button")!);
  await act(async () => { fieldset.disabled = true; });
  fieldset.disabled = false;
  advance(1000);
  expect(change.mock.calls.map(([value]) => value)).toEqual([1]);
});

it.each(["blur","field-blur","disable","readonly","unmount"] as const)("releases the repeat timer on %s", reason => {
  vi.useFakeTimers();
  const change = vi.fn();
  const v = render(<NumberField defaultValue={0} onChange={change} plus="Add"/>);
  down(screen.getByText("Add").closest("button")!);
  if (reason === "blur") fireEvent.blur(window);
  else if (reason === "field-blur") act(() => (screen.getByRole("spinbutton") as HTMLElement).blur());
  else if (reason === "disable") v.rerender(<NumberField disabled onChange={change} plus="Add"/>);
  else if (reason === "readonly") v.rerender(<NumberField readOnly onChange={change} plus="Add"/>);
  else v.unmount();
  advance(1400);
  expect(change.mock.calls.map(c=>c[0])).toEqual([1]);
});
it("supports button and input layouts, hides readonly buttons and honors direction-specific bounds", () => {
  const v = render(<NumberField defaultValue={0} mode="button" disableInput min={0} max={1} plus="Add" minus="Remove"/>);
  const minus = screen.getByText("Remove").closest("button")!, plus = screen.getByText("Add").closest("button")!;
  expect(minus.disabled).toBe(true);
  fireEvent.click(plus,{detail:0});
  expect(plus.disabled).toBe(true);
  expect((screen.getByRole("spinbutton") as HTMLInputElement).value).toBe("1");
  v.rerender(<NumberField mode="input"/>);
  expect(screen.queryAllByRole("button")).toHaveLength(0);
  v.rerender(<NumberField readOnly/>);
  expect(screen.queryAllByRole("button")).toHaveLength(0);
});

it.each(["keyboard", "accessible click", "opposite press", "configuration"] as const)("retires an existing repeat on %s", reason => {
  vi.useFakeTimers();
  const change = vi.fn();
  const props = {defaultValue: 0, onChange: change, plus: "Add", minus: "Subtract"};
  const view = render(<NumberField {...props} />);
  down(screen.getByText("Add").closest("button")!);
  advance(500);
  const subtract = screen.getByText("Subtract").closest("button")!;
  if (reason === "keyboard") fireEvent.keyDown(screen.getByRole("spinbutton"), {key: "ArrowDown"});
  if (reason === "accessible click") fireEvent.click(subtract, {detail: 0});
  if (reason === "opposite press") down(subtract);
  if (reason === "configuration") view.rerender(<NumberField {...props} disableInput />);
  advance(799);
  expect(change.mock.calls.map(([n]) => n)).toEqual(reason === "configuration" ? [1] : [1, 0]);
  advance(1);
  const expected = reason === "opposite press" ? [1, 0, -1] : reason === "configuration" ? [1] : [1, 0];
  expect(change.mock.calls.map(([n]) => n)).toEqual(expected);
});
