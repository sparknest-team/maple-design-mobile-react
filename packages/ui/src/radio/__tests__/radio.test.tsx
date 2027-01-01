import { FormFieldContext } from "../../form/context";
import { createRef } from "react";
import { flushSync } from "react-dom";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Radio, type RadioInstance } from "../index";
afterEach(cleanup);

it("restores the uncontrolled radio model after native reset and preserves controlled choices", async () => {
  const change = vi.fn();
  const fixture = (value: string) => <form aria-label="Delivery">
    <Radio.Group name="speed" defaultValue="standard" onChange={change}>
      <Radio value="standard">Standard</Radio>
      <Radio value="express">Express</Radio>
    </Radio.Group>
    <Radio.Group name="method" value={value}>
      <Radio value="door">Door</Radio>
      <Radio value="locker">Locker</Radio>
    </Radio.Group>
  </form>;
  const view = render(fixture("door"));
  const form = view.getByRole("form") as HTMLFormElement;
  const standard = view.getByRole("radio", { name: "Standard" }) as HTMLInputElement;
  const express = view.getByRole("radio", { name: "Express" }) as HTMLInputElement;
  fireEvent.click(express);
  view.rerender(fixture("locker"));
  form.addEventListener("reset", event => event.preventDefault(), { once: true });
  await act(async () => form.reset());
  expect(new FormData(form).get("speed")).toBe("express");
  await act(async () => form.reset());
  expect(new FormData(form).get("method")).toBe("locker");
  expect(new FormData(form).get("speed")).toBe("standard");
  expect([standard.checked, standard.tabIndex, express.checked, express.tabIndex]).toEqual([true, 0, false, -1]);
  expect(change.mock.calls.map(([v]) => v)).toEqual(["express"]);
  fireEvent.click(express);
  expect(change.mock.calls.map(([v]) => v)).toEqual(["express", "express"]);
});

it("does not select an option owned by another form during a group reset", async () => {
  const change = vi.fn();
  const view = render(<>
    <form id="delivery" aria-label="Delivery" />
    <form id="pickup" aria-label="Pickup" />
    <Radio.Group name="speed" defaultValue="standard" onChange={change}>
      <Radio form="delivery" value="standard">Standard</Radio>
      <Radio form="pickup" value="locker">Locker</Radio>
    </Radio.Group>
  </>);
  const delivery = view.getByRole("form", { name: "Delivery" }) as HTMLFormElement;
  const pickup = view.getByRole("form", { name: "Pickup" }) as HTMLFormElement;
  fireEvent.click(view.getByRole("radio", { name: "Locker" }));
  await act(async () => delivery.reset());
  expect(new FormData(delivery).get("speed")).toBeNull();
  expect(new FormData(pickup).get("speed")).toBe("locker");
  await act(async () => pickup.reset());
  expect(new FormData(delivery).get("speed")).toBeNull();
  expect(new FormData(pickup).get("speed")).toBeNull();
  await act(async () => delivery.reset());
  expect(new FormData(delivery).get("speed")).toBe("standard");
  expect(change.mock.calls.map(([v]) => v)).toEqual(["locker"]);
});

it.each([false, true])("uses the accepted value for successive radio selections (controlled=%s)", controlled => {
  const a = createRef<RadioInstance>(), b = createRef<RadioInstance>(), single = createRef<RadioInstance>();
  const change = vi.fn(), changeSingle = vi.fn();
  render(<>
    <Radio.Group value={controlled ? "a" : undefined} defaultValue="a" onChange={change}>
      <Radio ref={a} value="a">A</Radio>
      <Radio ref={b} value="b">B</Radio>
    </Radio.Group>
    <Radio ref={single} value={0} checked={controlled ? null : undefined}
      onChange={changeSingle}>Single</Radio>
  </>);
  act(() => {
    b.current!.select();
    b.current!.select();
    a.current!.select();
    single.current!.select();
    single.current!.select();
  });
  expect(change.mock.calls.map(([value]) => value)).toEqual(controlled ? ["b", "b"] : ["b", "a"]);
  expect(changeSingle.mock.calls.map(([value]) => value)).toEqual(controlled ? [0, 0] : [0]);
  expect(screen.getAllByRole<HTMLInputElement>("radio").map(input => input.checked)).toEqual([true, false, !controlled]);
});
it.each(["capture", "bubble"] as const)("respects a native selection click canceled during %s", phase => {
  const change = vi.fn(), notify = vi.fn();
  let cancel = true;
  const prevent = (event: { preventDefault(): void }) => { if (cancel) event.preventDefault(); };
  const view = render(<FormFieldContext.Provider value={{notify}}>
    <div onClickCapture={phase === "capture" ? prevent : undefined} onClick={phase === "bubble" ? prevent : undefined}>
      <Radio.Group defaultValue="week" onChange={change}><Radio value="week">week</Radio><Radio value="month">month</Radio></Radio.Group>
    </div>
  </FormFieldContext.Provider>);
  const choice = view.getByRole("radio", {name:"month"}) as HTMLInputElement;
  expect(fireEvent.click(choice)).toBe(false);
  expect(choice.checked).toBe(false);
  expect((view.getByRole("radio", {name:"week"}) as HTMLInputElement).checked).toBe(true);
  expect(change).not.toHaveBeenCalled();
  expect(notify).not.toHaveBeenCalledWith("change");

  cancel = false;
  fireEvent.click(choice);
  expect(choice.checked).toBe(true);
  expect(change).toHaveBeenCalledOnce();
});

const input = (name: string) =>
  screen.getByRole("radio", { name }) as HTMLInputElement;

it.each(["readOnly", "disabled", "remove", "replacement"] as const)(
  "uses the radio member after its focus callback applies %s",
  transition => {
    const changed = vi.fn();
    const draw = (updated = false) => (
      <Radio.Group defaultValue="first" onChange={changed}>
        <Radio value="first">First</Radio>
        {(!updated || transition !== "remove") && <Radio
          value={updated && transition === "replacement" ? "new" : "second"}
          readOnly={updated && transition === "readOnly"}
          disabled={updated && transition === "disabled"}
          onFocus={() => { flushSync(() => view.rerender(draw(true))); }}>
          Second
        </Radio>}
      </Radio.Group>
    );
    const view = render(draw());
    const first = input("First");
    act(() => first.focus());
    fireEvent.keyDown(first, {key:"ArrowRight"});
    const replaced = transition === "replacement";
    const second = screen.queryByRole<HTMLInputElement>("radio", {name:"Second"});
    expect(changed.mock.calls.map(([v]) => v)).toEqual(replaced ? ["new"] : []);
    expect(first.checked).toBe(!replaced);
    expect(first.tabIndex).toBe(replaced ? -1 : 0);
    expect(Boolean(second)).toBe(transition !== "remove");
    expect(second?.checked ?? false).toBe(replaced);
  },
);

it("skips radios disabled by a native fieldset when navigating and submitting", () => {
  const change = vi.fn();
  const blockedRef = createRef<RadioInstance>();
  const draw = (disabled: boolean) => <form aria-label="Delivery">
    <Radio.Group name="method" defaultValue="standard" onChange={change}>
      <Radio value="standard">Standard</Radio>
      <fieldset disabled={disabled}>
        <legend><Radio value="pickup">Pickup</Radio></legend>
        <Radio ref={blockedRef} value="express">Express</Radio>
      </fieldset>
      <Radio value="scheduled">Scheduled</Radio>
    </Radio.Group>
  </form>;
  const view = render(draw(true));
  const input = (name: string) => view.getByRole("radio", {name}) as HTMLInputElement;
  const form = view.getByRole("form") as HTMLFormElement;
  act(() => input("Standard").focus());

  fireEvent.keyDown(input("Standard"), {key: "ArrowRight"});
  expect(document.activeElement).toBe(input("Pickup"));
  fireEvent.keyDown(input("Pickup"), {key: "ArrowRight"});
  expect(document.activeElement).toBe(input("Scheduled"));
  expect(new FormData(form).get("method")).toBe("scheduled");
  act(() => blockedRef.current?.select());
  expect(change.mock.calls.map(([value]) => value)).toEqual(["pickup", "scheduled"]);
  expect(input("Scheduled").tabIndex).toBe(0);

  view.rerender(draw(false));
  fireEvent.keyDown(input("Scheduled"), {key: "ArrowLeft"});
  expect(document.activeElement).toBe(input("Express"));
  expect(new FormData(form).get("method")).toBe("express");
});

it("maintains one tab stop in current DOM order and focuses read-only items without selecting them", () => {
  const fn = vi.fn();
  const tree = (options: number[], dir: "rtl" | "ltr") => (
    <Radio.Group onChange={fn} dir={dir}>
      {options.map((n) => (
        <Radio key={n} value={n} disabled={n === 2} readOnly={n === 3}>
          {n}
        </Radio>
      ))}
    </Radio.Group>
  );
  const view = render(tree([1, 2, 3, 4], "ltr"));
  expect([
    input("1").tabIndex,
    input("3").tabIndex,
    input("4").tabIndex,
  ]).toEqual([0, -1, -1]);
  fireEvent.keyDown(input("1"), { key: "ArrowRight" });
  expect(document.activeElement).toBe(input("3"));
  expect(fn).not.toHaveBeenCalled();
  fireEvent.keyDown(input("3"), { key: "End" });
  expect(input("4").checked).toBe(true);
  expect(input("4").tabIndex).toBe(0);
  view.rerender(tree([4, 1, 2, 3], "rtl"));
  fireEvent.keyDown(input("4"), { key: "ArrowLeft" });
  expect(document.activeElement).toBe(input("1"));
  expect(input("1").checked).toBe(true);
  expect(fn.mock.calls[1][1]).toBeInstanceOf(KeyboardEvent);
  fireEvent.keyDown(input("1"), { key: "Home" });
  expect(input("4").checked).toBe(true);
});
it("resolves arrow navigation across a shadow host and respects a nearer direction", () => {
  const host = document.createElement("div");
  host.dir = "rtl";
  const container = document.createElement("div");
  host.attachShadow({ mode: "open" }).append(container);
  document.body.append(host);
  try {
    const view = render(
      <Radio.Group options={["A", "B", "C"]} />,
      { container },
    );
    const [a, b, c] = view.container.querySelectorAll("input");
    fireEvent.keyDown(a!, { key: "ArrowLeft" });
    expect(b!.checked).toBe(true);
    container.dir = "ltr";
    fireEvent.keyDown(b!, { key: "ArrowRight" });
    expect(c!.checked).toBe(true);
  } finally {
    host.remove();
  }
});
it("restores both same-name radios on rejected controlled changes and submits only the accepted value", () => {
  const fn = vi.fn();
  const tree = (value: boolean) => (
    <form aria-label="Delivery">
      <Radio.Group name="speed" value={value} onChange={fn}>
        <Radio value={true}>Fast</Radio>
        <Radio value={false}>Slow</Radio>
      </Radio.Group>
    </form>
  );
  const view = render(tree(false));
  fireEvent.click(screen.getByText("Fast"));
  expect(fn.mock.calls[0][0]).toBe(true);
  expect(input("Slow").checked).toBe(true);
  expect(input("Fast").checked).toBe(false);
  expect(
    new FormData(screen.getByRole("form") as HTMLFormElement).get("speed"),
  ).toBe("false");
  view.rerender(tree(true));
  expect(input("Fast").checked).toBe(true);
  expect(input("Slow").checked).toBe(false);
});
it("preserves primitive identity, supports refs and prevents duplicate activation", () => {
  const api = createRef<RadioInstance>(),
    fn = vi.fn();
  render(
    <Radio
      ref={api}
      value={0}
      defaultChecked={false}
      onChange={fn}
      aria-label="Zero" required
    />,
  );
  const native = input("Zero");
  expect(native.required).toBe(true);
  act(() => api.current!.focus());
  expect(document.activeElement).toBe(native);
  fireEvent.keyDown(native, { key: " " });
  fireEvent.blur(native);
  fireEvent.keyUp(native, { key: " " });
  expect(fn).not.toHaveBeenCalled();
  act(() => api.current!.select());
  fireEvent.keyDown(native, { key: "Enter" });
  expect(fn.mock.calls).toEqual([[0, undefined]]);
  expect(native.checked).toBe(true);
});
it("renders business labels and isolates draft selection until confirmed", () => {
  const fn = vi.fn();
  const options = [
    { code: 0, title: "Standard" },
    { code: 1, title: "Express" },
  ];
  const view = render(
    <Radio.Group
      readPretty
      value={0}
      options={options}
      fieldNames={{ label: "title", value: "code" }}
    />,
  );
  expect(screen.getByText("Standard")).toBeTruthy();
  expect(screen.queryByRole("radiogroup")).toBeNull();
  view.rerender(
    <Radio.Group
      editMode="popup"
      aria-label="Delivery"
      options={options}
      fieldNames={{ label: "title", value: "code" }}
      value={0}
      onChange={fn}
    />,
  );
  const ref = screen.getByRole("button", { name: "Delivery" });
  fireEvent.click(ref);
  fireEvent.click(screen.getByText("Express"));
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  expect(fn).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(ref);
  fireEvent.click(ref);
  expect(input("Standard").checked).toBe(true);
  fireEvent.click(input("Express"));
  fireEvent.click(
    within(screen.getByRole("dialog")).getByRole("button", {
      name: /确认|确定|保存|confirm|save/i,
    }),
  );
  expect(fn.mock.calls[0][0]).toBe(1);
  expect(ref.textContent).toBe("Standard");
});

it("keeps state on the native input when aliases supply conflicting state", () => {
  const view = render(
    <Radio
      checked={false}
      aria-checked="true"
      type="checkbox"
      tabIndex={8}
      id="shipment"
      ariaLabel="Shipment"
    />,
  );
  const native = input("Shipment");
  expect([
    native.id,
    native.type,
    native.checked,
    native.tabIndex,
    native.hasAttribute("aria-checked"),
  ]).toEqual(["shipment", "radio", false, 0, false]);
  view.rerender(<Radio checked={true} ariaLabel="Shipment" />);
  expect(native.checked).toBe(true);
});
it("keeps a single keyboard entry after options are replaced and rejects stale loader results", async () => {
  let resolve: ((items: string[]) => void) | undefined;
  let signal: AbortSignal | undefined;
  const load = vi.fn((_query: string, context: { signal: AbortSignal }) => {
    signal = context.signal;
    return new Promise<string[]>((finish) => {
      resolve = finish;
    });
  });
  const view = render(<Radio.Group value="future" options={load} />);
  await act(async () => {
    await Promise.resolve();
  });
  view.rerender(
    <Radio.Group
      value="future"
      variant="capsule"
      options={[{ value: "skip", disabled: true }, "new", "future"]}
    />,
  );
  expect(signal?.aborted).toBe(true);
  await act(async () => resolve!(["obsolete"]));
  expect(input("future").checked).toBe(true);
  expect([input("new").tabIndex, input("future").tabIndex]).toEqual([-1, 0]);
  expect(input("future").closest("label")?.className).toContain("--segment");
  expect(input("future").closest("label")?.className).toContain("--variant-capsule");
  expect(screen.queryByRole("radio", { name: "obsolete" })).toBeNull();
});

it("submits the checked radio to its associated form and validates required selection", () => {
  const view = render(<>
    <form id="shipping" aria-label="Shipping" />
    <Radio.Group name="speed">
      <Radio value="standard" form="shipping" required aria-label="Standard" />
      <Radio value="express" form="shipping" aria-label="Express" />
    </Radio.Group>
  </>);
  const form = view.getByRole("form") as HTMLFormElement;
  expect(form.checkValidity()).toBe(false);
  expect(new FormData(form).get("speed")).toBeNull();
  fireEvent.click(input("Express"));
  expect(form.checkValidity()).toBe(true);
  expect(new FormData(form).getAll("speed")).toEqual(["express"]);
});

it.each([false, true])("keeps the initial group isolation (%s) until remount", (initial) => {
  const tree = (isolate: boolean, generation: number, disabled: boolean) => (
    <Radio.Group name="choices" disabled={disabled}>
      <Radio key={generation} uninjectGroupContext={isolate} value="one">One</Radio>
    </Radio.Group>
  );
  const view = render(tree(initial, 0, true));
  const field = () => screen.getByRole("radio", { name: "One" }) as HTMLInputElement;
  expect(field().disabled).toBe(!initial);
  view.rerender(tree(!initial, 0, false));
  expect(field().disabled).toBe(false);
  expect(field().name).toBe(initial ? "" : "choices");
  view.rerender(tree(!initial, 0, true));
  expect(field().disabled).toBe(!initial);
  view.rerender(tree(!initial, 1, true));
  expect(field().disabled).toBe(initial);
  expect(field().name).toBe(initial ? "choices" : "");
});

it("respects explicit group overrides while an isolated child still inherits form restrictions", () => {
  render(
    <FormFieldContext.Provider value={{ disabled: true, readOnly: true, status: "danger" }}>
      <Radio.Group disabled={false} readOnly={false} status="default">
        <Radio value="member">Member</Radio>
        <Radio value="standalone" uninjectGroupContext>Standalone</Radio>
      </Radio.Group>
    </FormFieldContext.Provider>,
  );
  const member = screen.getByRole("radio", { name: "Member" }) as HTMLInputElement;
  const standalone = screen.getByRole("radio", { name: "Standalone" }) as HTMLInputElement;
  expect(standalone.disabled).toBe(true);
  expect(standalone.getAttribute("aria-readonly")).toBe("true");
  expect(standalone.getAttribute("aria-invalid")).toBe("true");
  expect(member.disabled).toBe(false);
  expect(member.getAttribute("aria-readonly")).not.toBe("true");
  expect(member.getAttribute("aria-invalid")).not.toBe("true");
  fireEvent.click(member);
  expect(member.checked).toBe(true);
});

it("opens a deferred editor through retained focus and respects read-only and unmounted states", () => {
  const ref = createRef<RadioInstance>();
  const tree = (readOnly = false) => <Radio ref={ref} aria-label="Option" editMode="popup" readOnly={readOnly} />;
  const view = render(tree());
  const { focus, blur } = ref.current!;
  act(() => focus());
  const control = within(screen.getByRole("dialog")).getByRole("radio");
  expect(document.activeElement).toBe(control);
  act(() => blur());
  expect(document.activeElement).not.toBe(control);
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  view.rerender(tree(true));
  act(() => focus());
  expect(screen.queryByRole("dialog")).toBeNull();
  view.unmount();
  act(() => { focus(); blur(); });
  expect(screen.queryByRole("dialog")).toBeNull();
});

it.each([false, true])("publishes the proposed model via onChange without replacing controlled state (group: %s)", grouped => {
  const change = vi.fn(), childUpdate = vi.fn();
  render(grouped ? <Radio.Group value="old" onChange={change}>
    <Radio value="new" onChange={childUpdate}>New</Radio>
  </Radio.Group> : <Radio checked="old" value="new" onChange={change}>New</Radio>);
  const field = screen.getByRole<HTMLInputElement>("radio", {name:"New"});
  fireEvent.click(field);
  const expected = "new";
  expect(change.mock.calls).toEqual([[expected, expect.any(Event)]]);
  expect(childUpdate).not.toHaveBeenCalled();
  expect(field.checked).toBe(false);
});

it("supports both boolean checked and option-value checked on standalone Radio", () => {
  const view = render(<Radio value="a" checked={false} ariaLabel="Option A" />);
  const native = input("Option A");
  expect(native.checked).toBe(false);
  view.rerender(<Radio value="a" checked={true} ariaLabel="Option A" />);
  expect(native.checked).toBe(true);
  view.rerender(<Radio value="a" checked="b" ariaLabel="Option A" />);
  expect(native.checked).toBe(false);
  view.rerender(<Radio value="a" checked="a" ariaLabel="Option A" />);
  expect(native.checked).toBe(true);
});

it.each([{ isComposing: true }, { keyCode: 229 }])("leaves IME activation and arrow keys with the input method (%j)", composition => {
  const update = vi.fn();
  render(<Radio.Group defaultValue="a" onChange={update}>
    <Radio value="a">Morning</Radio>
    <Radio value="b">Evening</Radio>
  </Radio.Group>);
  const morning = input("Morning");
  const evening = input("Evening");
  morning.focus();
  fireEvent.keyDown(morning, { key: "ArrowRight", ...composition });
  expect(document.activeElement).toBe(morning);
  fireEvent.keyDown(evening, { key: "Enter", ...composition });
  fireEvent.keyDown(evening, { key: " " });
  fireEvent.keyUp(evening, { key: " ", ...composition });
  fireEvent.keyUp(evening, { key: " " });
  expect(update).not.toHaveBeenCalled();

  fireEvent.keyDown(morning, { key: "ArrowRight" });
  expect(document.activeElement).toBe(evening);
  expect(update.mock.calls.map(([v]) => v)).toEqual(["b"]);
});
