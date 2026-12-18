import { FormItem } from "../../form";
import { Activity } from "react";
import { createPortal } from "react-dom";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Switch, switchProps, type SwitchBeforeChange } from "../index";
afterEach(cleanup);

it.each(["click", "Enter", " "] as const)("lets onClick cancel %j activation before requesting permission", async key => {
  const change = vi.fn(), beforeChange = vi.fn<SwitchBeforeChange>(() => true);
  const click = vi.fn((event: {preventDefault():void}) => event.preventDefault());
  const view = render(<Switch onClick={click} beforeChange={beforeChange} onValueChange={change}/>);
  const button = view.getByRole("switch");
  await act(async () => {
    if (key === "click") fireEvent.click(button);
    else fireEvent.keyDown(button, {key});
  });
  expect(click).toHaveBeenCalledTimes(1);
  expect(beforeChange).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(button.getAttribute("aria-checked")).toBe("false");
});

it.each([false, true])("uses the accepted value for two clicks in one batch (controlled=%s)", controlled => {
  const change = vi.fn();
  render(<Switch value={controlled ? 0 : undefined} defaultValue={0} checkedValue={1}
    uncheckedValue={0} onValueChange={change} />);
  const button = screen.getByRole("switch");
  act(() => {
    button.click();
    button.click();
  });
  expect(change.mock.calls.map(([value]) => value)).toEqual(controlled ? [1, 1] : [1, 0]);
  expect(button.getAttribute("aria-checked")).toBe("false");
});

it("toggles a typed uncontrolled value on click or keyboard and ignores repeated keys", () => {
  const change = vi.fn();
  render(<Switch aria-label="Delivery" defaultValue={0} checkedValue={1} uncheckedValue={0}
    onChange={change} checkedText="Enabled" uncheckedText="Disabled" />);
  const button = screen.getByRole("switch", {name:"Delivery"});
  fireEvent.keyDown(button, {key:"Enter"});
  fireEvent.keyDown(button, {key:"Enter",repeat:true});
  expect(button.getAttribute("aria-checked")).toBe("true");
  expect(button.textContent).toBe("Enabled");
  fireEvent.click(button);
  expect(change.mock.calls.map(([value, event]) => [value, event.type])).toEqual([[1,"keydown"],[0,"click"]]);
});

it("leaves activation and focus events from portaled switch content on the external control", async () => {
  const click = vi.fn(), change = vi.fn(), guard = vi.fn(() => true);
  const focus = vi.fn(), blur = vi.fn(), key = vi.fn(), externalClick = vi.fn();
  render(<Switch aria-label="Delivery updates" beforeChange={guard}
    onClick={click} onKeyDown={key} onChange={change} onFocus={focus} onBlur={blur}
    uncheckedIcon={<>
      <span data-testid="switch-icon" aria-hidden="true">○</span>
      {createPortal(<button type="button" onClick={externalClick}>View schedule</button>, document.body)}
    </>} />);
  const button = screen.getByRole("switch");
  const external = screen.getByRole("button", {name: "View schedule"});

  act(() => external.focus());
  expect(fireEvent.keyDown(external, {key: "Enter"})).toBe(true);
  fireEvent.click(external);
  act(() => external.blur());
  await act(async () => {});

  expect(externalClick).toHaveBeenCalledOnce();
  expect([click, key, focus, blur, guard, change].map(spy => spy.mock.calls.length)).toEqual([0, 0, 0, 0, 0, 0]);
  expect(button.getAttribute("aria-checked")).toBe("false");

  act(() => button.focus());
  await act(async () => { fireEvent.click(screen.getByTestId("switch-icon")); });
  expect([click, focus, guard, change].map(spy => spy.mock.calls.length)).toEqual([1, 1, 1, 1]);
  expect(button.getAttribute("aria-checked")).toBe("true");
});

it("treats null as controlled and keeps a read-only switch focusable", () => {
  const change = vi.fn(), click = vi.fn();
  const view = render(<Switch value={null} onChange={change} onClick={click} />);
  const button = screen.getByRole("switch") as HTMLButtonElement;
  fireEvent.click(button);
  expect(change).toHaveBeenCalledOnce();
  expect(button.getAttribute("aria-checked")).toBe("false");
  view.rerender(<Switch value readOnly onChange={change} onClick={click} />);
  button.focus();
  fireEvent.keyDown(button,{key:" "});
  expect(click).toHaveBeenCalledTimes(2);
  expect(change).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(button);
  expect(button.getAttribute("aria-readonly")).toBe("true");
});

it("waits for explicit callback completion and aborts stale transitions", async () => {
  let finish: (allowed?: boolean) => void = () => {};
  let signal: AbortSignal | undefined;
  const guard: SwitchBeforeChange = (_, done, ctx) => { finish = done; signal = ctx.signal; };
  const change = vi.fn();
  const tree = (value: string) => <Switch value={value} checkedValue="on" uncheckedValue="off"
    beforeChange={guard} onChange={change} />;
  const view = render(tree("off"));
  const button = screen.getByRole("switch") as HTMLButtonElement;
  fireEvent.click(button);
  expect(button.disabled).toBe(true);
  expect(button.getAttribute("aria-busy")).toBe("true");
  view.rerender(tree("on"));
  expect(signal?.aborted).toBe(true);
  await act(async () => finish(true));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(button);
  await act(async () => finish());
  expect(change.mock.calls[0][0]).toBe("off");
  expect(button.disabled).toBe(false);
});

it("recovers from a rejected guard, then accepts a promised change", async () => {
  const guard = vi.fn().mockRejectedValueOnce(Error("Rejected")).mockResolvedValueOnce(true);
  const update = vi.fn(), change = vi.fn();
  render(<Switch onValueChange={update} onChange={change} beforeChange={guard} size="sm" checkedText="Yes" uncheckedText="No" />);
  const button = screen.getByRole("switch");
  await act(async () => { fireEvent.click(button); });
  expect(button.getAttribute("aria-checked")).toBe("false");
  await act(async () => { fireEvent.click(button); });
  expect(button.getAttribute("aria-checked")).toBe("true");
  expect(update.mock.calls).toEqual([[true]]);
  expect(change.mock.calls).toEqual([[true, expect.any(Event)]]);
  expect(update.mock.invocationCallOrder[0]).toBeLessThan(change.mock.invocationCallOrder[0]);
  expect(screen.queryByText("Yes")).toBeNull();
});

it("honors configured readOnly and typed values, including explicit instance overrides", () => {
  Switch.setPropsDefaults({ readOnly: true, checkedValue: "on", uncheckedValue: "off", defaultValue: "on" });
  try {
    const change = vi.fn();
    const view = render(<Switch onChange={change} />);
    const control = screen.getByRole("switch");
    expect(control.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(control);
    expect(change).not.toHaveBeenCalled();
    view.rerender(<Switch readOnly={false} onChange={change} />);
    fireEvent.click(control);
    expect(change.mock.calls[0][0]).toBe("off");
    expect(control.getAttribute("aria-checked")).toBe("false");
  } finally {
    Switch.setPropsDefaults({ readOnly: undefined, checkedValue: undefined, uncheckedValue: undefined, defaultValue: undefined });
  }
});

it.each([false, true])("aborts a pending change when switching value ownership (initially controlled: %s)", async initiallyControlled => {
  let signal!: AbortSignal;
  let finish!: (allow?: boolean) => void;
  const change = vi.fn();
  const guard: SwitchBeforeChange = (_, done, context) => {
    finish = done;
    signal = context.signal;
  };
  const tree = (controlled: boolean) => (
    <Switch value={controlled ? false : undefined} defaultValue={false} beforeChange={guard} onChange={change} />
  );
  const view = render(tree(initiallyControlled));
  const button = screen.getByRole("switch") as HTMLButtonElement;
  fireEvent.click(button);
  view.rerender(tree(!initiallyControlled));
  expect(signal.aborted).toBe(true);
  expect(button.disabled).toBe(false);
  await act(async () => finish(true));
  expect(change).not.toHaveBeenCalled();
  expect(button.getAttribute("aria-checked")).toBe("false");
});

it("finishes the original guard when replaced and notifies the current change listener", async () => {
  let signal!: AbortSignal;
  let finish!: (allow?: boolean) => void;
  const guard: SwitchBeforeChange = (_, done, context) => {
    signal = context.signal;
    finish = done;
  };
  const previous = vi.fn(), latest = vi.fn(), replacement = vi.fn(() => true);
  const view = render(<Switch beforeChange={guard} onChange={previous}/>);
  const button = screen.getByRole("switch");
  fireEvent.click(button);
  view.rerender(<Switch beforeChange={replacement} onChange={latest}/>);
  expect(signal.aborted).toBe(false);
  await act(async () => finish(true));
  expect(replacement).not.toHaveBeenCalled();
  expect(previous).not.toHaveBeenCalled();
  expect(latest).toHaveBeenCalledOnce();
  expect(button.getAttribute("aria-checked")).toBe("true");
});

it("ignores keyboard activation while hidden and resumes when revealed", () => {
  const change = vi.fn();
  const click = vi.fn();
  const control = <Switch onChange={change} onClick={click} />;
  const view = render(<Activity mode="visible">{control}</Activity>);
  const button = screen.getByRole("switch");
  view.rerender(<Activity mode="hidden">{control}</Activity>);
  fireEvent.keyDown(button, { key: "Enter" });
  expect(click).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  view.rerender(<Activity mode="visible">{control}</Activity>);
  fireEvent.keyDown(button, { key: "Enter" });
  expect(change).toHaveBeenCalledOnce();
});

it("skips the change guard when the click listener unmounts the switch", () => {
  const guard = vi.fn(() => true);
  const change = vi.fn();
  const view = render(<Switch onClick={() => view.unmount()} beforeChange={guard} onChange={change} />);
  fireEvent.click(screen.getByRole("switch"));
  expect(guard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});

it.each(["default", "outline", "tonal", "line"] as const)("reflects field validation on the %s switch", variant => {
  const tree = (invalid: boolean) => (
    <FormItem validateStatus={invalid ? "danger" : "success"} label="Delivery">
      <Switch variant={variant} aria-invalid="grammar" />
    </FormItem>
  );
  const view = render(tree(true));
  const button = screen.getByRole("switch");
  expect(button.classList.contains("mp-switch--status-danger")).toBe(true);
  expect(button.getAttribute("aria-invalid")).toBe("true");
  view.rerender(tree(false));
  expect(button.classList.contains("mp-switch--status-danger")).toBe(false);
  expect(button.getAttribute("aria-invalid")).toBe("grammar");
});

it.each(["default", "outline", "tonal", "line"] as const)("renders each supported size and shape of the %s variant", variant => {
  expect(switchProps.variant.validator(variant)).toBe(true);
  const view = render(<Switch />);
  for (const shape of ["default", "rounded", "pill"] as const) {
    expect(switchProps.shape.validator(shape)).toBe(true);
    view.rerender(<Switch shape={shape} variant={variant} />);
    expect(view.getByRole("switch").classList.contains("mp-switch--shape-" + shape)).toBe(shape !== "default");
  }
  for (const size of ["sm", "md", "lg"] as const) {
    expect(switchProps.size.validator(size)).toBe(true);
    for (const value of [false, true]) {
      view.rerender(<Switch size={size} variant={variant} value={value} checkedText="Enabled" uncheckedText="Disabled" />);
      const control = view.getByRole("switch");
      expect(control.classList.contains("mp-switch--size-" + size)).toBe(true);
      expect(control.classList.contains("mp-switch--variant-" + variant)).toBe(true);
      const content = size === "sm" || variant === "line" ? "" : value ? "Enabled" : "Disabled";
      expect(control.textContent).toBe(content);
    }
  }
});

it.each([{ isComposing: true }, { keyCode: 229 }])("leaves IME confirmation keys to the input method (%j)", composition => {
  const update = vi.fn();
  render(<Switch aria-label="Choice" onValueChange={update} />);
  const node = screen.getByRole("switch", { name: "Choice" });
  const space = { key: " " };
  fireEvent.keyDown(node, { key: "Enter", ...composition });
  fireEvent.keyDown(node, { ...space, ...composition });
  expect(update).not.toHaveBeenCalled();

  fireEvent.keyDown(node, { key: "Enter" });
  expect(update.mock.calls).toEqual([[true]]);
});
