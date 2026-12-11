import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Trigger } from "../index";

afterEach(cleanup);

function pointer(target: Element, type: string, id = 1, primary = true) {
  const event = new MouseEvent(type, { bubbles: true, composed: true, button: 0 });
  Object.defineProperties(event, { pointerId: { value: id }, isPrimary: { value: primary } });
  fireEvent(target, event);
}

function setup(container?: HTMLElement) {
  const change = vi.fn(), outside = vi.fn();
  render(<><Trigger open trigger="focus" onOpenChange={change} onClickOutside={outside}
    popupContainer={container} content={<input aria-label="Panel field" />}>
    <button>Reference</button>
  </Trigger><label htmlFor="destination">Destination</label><input id="destination" /></>);
  const panel = (container ?? document).querySelector<HTMLInputElement>('[aria-label="Panel field"]')!;
  act(() => panel.focus());
  return { panel, destination: screen.getByLabelText("Destination"), change, outside };
}

it.each(["click", "drag", "label"])("requests closure once for an outside %s that transfers focus", kind => {
  const { destination, change, outside } = setup();
  const target = kind === "label" ? screen.getByText("Destination") : destination;
  pointer(target, "pointerdown", 1);
  act(() => destination.focus());
  expect(change.mock.calls).toEqual([[false]]);
  const release = kind === "drag" ? document.body : target;
  pointer(release, "pointerup", 1);
  fireEvent.click(release, { detail: 1, pointerId: 1 });
  expect(change.mock.calls).toEqual([[false]]);
  expect(outside).toHaveBeenCalled();
  fireEvent.click(destination, { detail: 0 });
  expect(change.mock.calls).toEqual([[false], [false]]);
});

it("keeps a second pointer independent and releases canceled gestures", () => {
  const { destination, change } = setup();
  pointer(destination, "pointerdown", 1);
  act(() => destination.focus());
  pointer(document.body, "pointercancel", 2);
  pointer(document.body, "pointerdown", 2, false);
  pointer(destination, "pointerup", 1);
  fireEvent.click(destination, { detail: 1, pointerId: 1 });
  expect(change.mock.calls).toEqual([[false]]);
  const reference = screen.getByText("Reference");
  act(() => reference.focus());
  pointer(destination, "pointerdown", 3);
  act(() => destination.focus());
  pointer(destination, "pointercancel", 3);
  fireEvent.click(destination, { detail: 1 });
  expect(change.mock.calls).toEqual([[false], [false], [false]]);
});

it("coalesces iframe focusout without a related target and preserves the next outside click", () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  try {
    const { panel, destination, change, outside } = setup(frame.contentDocument!.body);
    pointer(destination, "pointerdown");
    fireEvent.focusOut(panel, { relatedTarget: null });
    fireEvent.click(destination, { detail: 1 });
    expect(change.mock.calls).toEqual([[false]]);
    expect(outside).toHaveBeenCalledOnce();
    fireEvent.click(destination, { detail: 1 });
    expect(change.mock.calls).toEqual([[false], [false]]);
  } finally {
    frame.remove();
  }
});

it("keeps a hover and focus trigger open until both the pointer and focus leave", () => {
  const change = vi.fn();
  render(<><Trigger open trigger={["hover", "focus"]} mouseLeaveDelay={0} onOpenChange={change}
    content={<input aria-label="Panel field" />}><button>Reference</button></Trigger><button>Outside</button></>);
  const field = screen.getByLabelText("Panel field");
  const reference = screen.getByText("Reference");
  const outside = screen.getByText("Outside");
  fireEvent.mouseEnter(reference);
  act(() => field.focus());
  fireEvent.mouseLeave(reference);
  expect(change).not.toHaveBeenCalled();
  fireEvent.mouseEnter(field);
  act(() => outside.focus());
  expect(change).not.toHaveBeenCalled();
  fireEvent.mouseLeave(field);
  expect(change.mock.calls).toEqual([[false]]);
});

it("forgets released pointers before a later independent click", async () => {
  const { destination, change } = setup();
  pointer(destination, "pointerdown");
  act(() => destination.focus());
  pointer(destination, "pointerup");
  await new Promise(resolve => setTimeout(resolve, 20));
  fireEvent.click(destination, { detail: 1 });
  expect(change.mock.calls).toEqual([[false], [false]]);
});

it("leaves outside clicks unhandled when outside dismissal is disabled", () => {
  const change = vi.fn(), outside = vi.fn();
  render(<Trigger open clickOutsideToClose={false} onOpenChange={change} onClickOutside={outside}
    content="Menu"><button>Open menu</button></Trigger>);
  fireEvent.click(document.body, { detail: 1 });
  expect(outside).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});
