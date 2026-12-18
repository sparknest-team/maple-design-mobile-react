import { FormFieldContext } from "../../form/context";
import { createRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import {
  Checkbox,
  type CheckboxInstance,
  type CheckboxGroupInstance,
} from "../index";
afterEach(cleanup);

it("restores standalone defaults, keeps controlled values and ignores canceled native resets", async () => {
  const change = vi.fn();
  const fixture = (checked: boolean) => <form aria-label="Delivery">
    <Checkbox name="local" defaultChecked indeterminate onChange={change}>Local</Checkbox>
    <Checkbox name="accepted" checked={checked}>Accepted</Checkbox>
  </form>;
  const view = render(fixture(false));
  const form = view.getByRole("form") as HTMLFormElement;
  const local = view.getByRole("checkbox", { name: "Local" }) as HTMLInputElement;
  fireEvent.click(local);
  expect(new FormData(form).has("local")).toBe(false);
  const prevent = (event: Event) => event.preventDefault();
  view.rerender(fixture(true));
  form.addEventListener("reset", prevent, { once: true });
  await act(async () => form.reset());
  expect(local.checked).toBe(false);
  await act(async () => form.reset());
  expect(local.checked).toBe(true);
  expect(local.indeterminate).toBe(true);
  expect(new FormData(form).has("local")).toBe(true);
  expect(new FormData(form).has("accepted")).toBe(true);
  expect(change).toHaveBeenCalledOnce();
  fireEvent.click(local);
  expect(change).toHaveBeenCalledTimes(2);
  expect(change.mock.lastCall?.[0]).toBe(false);
});

it("resets an external form’s group members without changing members owned by another form", async () => {
  const change = vi.fn();
  const view = render(<div>
    <form id="first-form" aria-label="First" />
    <form id="second-form" aria-label="Second" />
    <Checkbox.Group name="days" defaultValue={["mon"]} onChange={change}>
      <Checkbox form="first-form" value="mon">Monday</Checkbox>
      <Checkbox form="first-form" value="tue">Tuesday</Checkbox>
      <Checkbox form="second-form" value="fri">Friday</Checkbox>
    </Checkbox.Group>
  </div>);
  const first = view.getByRole("form", { name: "First" }) as HTMLFormElement;
  const second = view.getByRole("form", { name: "Second" }) as HTMLFormElement;
  for (const label of ["Monday", "Tuesday", "Friday"]) {
    fireEvent.click(view.getByRole("checkbox", { name: label }));
  }
  expect(new FormData(first).getAll("days")).toEqual(["tue"]);
  await act(async () => first.reset());
  expect(new FormData(first).getAll("days")).toEqual(["mon"]);
  expect(new FormData(second).getAll("days")).toEqual(["fri"]);
  expect(change).toHaveBeenCalledTimes(3);
  fireEvent.click(view.getByRole("checkbox", { name: "Tuesday" }));
  expect(change.mock.lastCall?.[0]).toEqual(expect.arrayContaining(["mon", "tue", "fri"]));
  await act(async () => {
    first.reset();
    second.reset();
  });
  expect(new FormData(first).getAll("days")).toEqual(["mon"]);
  expect(new FormData(second).getAll("days")).toEqual([]);
  expect(change).toHaveBeenCalledTimes(4);
});

it.each([
  { initial: false, controlled: false, expected: [true, false] },
  { initial: null, controlled: false, expected: [true, false] },
  { initial: ["keep"], controlled: false, expected: [["keep", "pick"], ["keep"]] },
  { initial: false, controlled: true, expected: [true, true] },
])("uses the latest accepted state for repeated instance toggles ($initial, controlled=$controlled)",
  ({ initial, controlled, expected }) => {
    const box = createRef<CheckboxInstance>();
    const change = vi.fn();
    render(<Checkbox ref={box} value="pick" defaultChecked={initial}
      checked={controlled ? initial : undefined} onValueChange={change}>Delivery</Checkbox>);
    act(() => {
      box.current!.toggle();
      box.current!.toggle();
      box.current!.toggle(false);
    });
    expect(change.mock.calls.map(([value]) => value)).toEqual(expected);
    expect(screen.getByRole<HTMLInputElement>("checkbox", { name: "Delivery" }).checked).toBe(false);
  });

it.each([false, true])("uses the latest accepted selection for successive group commands (controlled=%s)", controlled => {
  const group = createRef<CheckboxGroupInstance>();
  const first = createRef<CheckboxInstance>();
  const second = createRef<CheckboxInstance>();
  const change = vi.fn();
  render(<Checkbox.Group ref={group} value={controlled ? [] : undefined} onValueChange={change}>
    <Checkbox ref={first} value="a">A</Checkbox>
    <Checkbox ref={second} value="b">B</Checkbox>
  </Checkbox.Group>);
  act(() => {
    first.current!.toggle();
    second.current!.toggle();
    first.current!.toggle();
    expect(group.current!.checkAll()).toEqual(controlled ? ["a", "b"] : ["b", "a"]);
    expect(group.current!.inverseAll()).toEqual(controlled ? ["a", "b"] : []);
  });
  expect(change.mock.calls.map(([value]) => value)).toEqual(controlled
    ? [["a"], ["b"], ["a"], ["a", "b"], ["a", "b"]]
    : [["a"], ["a", "b"], ["b"], ["b", "a"], []]);
  expect(screen.getAllByRole<HTMLInputElement>("checkbox").map(input => input.checked)).toEqual([false, false]);
});

it("makes room under max immediately when another member is deselected", () => {
  const first = createRef<CheckboxInstance>();
  const second = createRef<CheckboxInstance>();
  const change = vi.fn();
  render(<Checkbox.Group defaultValue={["a"]} max={1} onValueChange={change}>
    <Checkbox ref={first} value="a">A</Checkbox>
    <Checkbox ref={second} value="b">B</Checkbox>
  </Checkbox.Group>);
  act(() => {
    first.current!.toggle();
    second.current!.toggle();
    first.current!.toggle(true);
  });
  expect(change.mock.calls.map(([value]) => value)).toEqual([[], ["b"]]);
  expect(screen.getAllByRole<HTMLInputElement>("checkbox").map(input => input.checked)).toEqual([false, true]);
});

it.each([false, true])("keeps native indeterminate in sync after a click (initially %s)", initial => {
  function Form() {
    const [chosen, setChosen] = useState(false);
    return <Checkbox checked={chosen} indeterminate={chosen ? !initial : initial}
      onChange={next => flushSync(() => setChosen(next === true))}>Include archived orders</Checkbox>;
  }
  render(<Form />);
  const input = screen.getByRole<HTMLInputElement>("checkbox", { name: "Include archived orders" });
  expect(input.indeterminate).toBe(initial);

  fireEvent.click(input);

  expect(input.checked).toBe(true);
  expect(input.indeterminate).toBe(!initial);
});

it("uses the indeterminate state committed by an earlier click handler", () => {
  function Form() {
    const [mixed, setMixed] = useState(true);
    return <Checkbox checked={false} indeterminate={mixed}
      onClick={() => flushSync(() => setMixed(false))}>Select a report</Checkbox>;
  }
  render(<Form />);
  const input = screen.getByRole<HTMLInputElement>("checkbox", { name: "Select a report" });
  expect(input.indeterminate).toBe(true);
  fireEvent.click(input);
  expect(input.indeterminate).toBe(false);
});

it.each([false, true])("preserves a controlled model committed while canceling a click (initially %s)", async initial => {
  const change = vi.fn();
  function Options() {
    const [checked, setChecked] = useState(initial);
    return <Checkbox checked={checked} indeterminate={!checked} onChange={change}
      onClick={event => {
        event.preventDefault();
        flushSync(() => setChecked(!initial));
      }}>Select all shipments</Checkbox>;
  }
  render(<Options />);
  const input = screen.getByRole<HTMLInputElement>("checkbox", {name: "Select all shipments"});
  expect([input.checked, input.indeterminate]).toEqual([initial, !initial]);

  await act(async () => { fireEvent.click(input); });

  expect([input.checked, input.indeterminate]).toEqual([!initial, initial]);
  expect(change).not.toHaveBeenCalled();
});

it.each(["capture", "bubble"] as const)("respects a native selection click canceled during %s", phase => {
  const update = vi.fn(), change = vi.fn(), notify = vi.fn();
  const prevent = (event: { preventDefault(): void }) => event.preventDefault();
  const view = render(<FormFieldContext.Provider value={{notify}}>
    <div onClickCapture={phase === "capture" ? prevent : undefined} onClick={phase === "bubble" ? prevent : undefined}>
      <Checkbox defaultChecked={false} onValueChange={update} onChange={change}>month</Checkbox>
    </div>
  </FormFieldContext.Provider>);
  const choice = view.getByRole("checkbox", {name:"month"});
  expect(fireEvent.click(choice)).toBe(false);
  expect(choice.closest("label")?.className).not.toContain("--checked");
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(notify).not.toHaveBeenCalledWith("change");
});

it("proposes array values while preserving controlled native and mixed state", () => {
  const ref = createRef<CheckboxInstance>(),
    fn = vi.fn();
  render(
    <Checkbox ref={ref} checked={[]} value={false} indeterminate onChange={fn}>
      Consent
    </Checkbox>,
  );
  const input = screen.getByRole("checkbox") as HTMLInputElement;
  fireEvent.click(input);
  expect(fn.mock.calls[0][0]).toEqual([false]);
  expect(input.checked).toBe(false);
  expect(input.indeterminate).toBe(true);
  act(() => ref.current!.focus());
  expect(document.activeElement).toBe(input);
  act(() => ref.current!.toggle(true));
  expect(fn.mock.calls[1]).toEqual([[false], undefined]);
});
it("handles Enter once and Space on release and cancels on blur", () => {
  render(<Checkbox>Messages</Checkbox>);
  const input = screen.getByRole("checkbox") as HTMLInputElement;
  fireEvent.keyDown(input, { key: "Enter" });
  fireEvent.keyDown(input, { key: "Enter", repeat: true });
  expect(input.checked).toBe(true);
  fireEvent.keyDown(input, { key: " " });
  fireEvent.blur(input);
  fireEvent.keyUp(input, { key: " " });
  expect(input.checked).toBe(true);
  fireEvent.keyDown(input, { key: " " });
  fireEvent.keyUp(input, { key: " " });
  expect(input.checked).toBe(false);
});
it("applies limits and preserves unloaded and locked values in DOM order", () => {
  const ref = createRef<CheckboxGroupInstance>(),
    change = vi.fn();
  const tree = (ordered: number[]) => (
    <Checkbox.Group
      ref={ref}
      max={3}
      defaultValue={["unknown"]}
      onChange={change}
      fieldNames={{ value: "id", disabled: "locked" }}
      options={ordered.map((id) => ({ id, locked: id === 2 }))}
    />
  );
  const view = render(tree([1, 2, 3, 4]));
  view.rerender(tree([4, 3, 2, 1]));
  act(() => {
    expect(ref.current!.checkAll()).toEqual(["unknown", 4, 3]);
  });
  act(() => {
    expect(ref.current!.inverseAll()).toEqual(["unknown", 1]);
  });
  expect(
    (screen.getByRole("checkbox", { name: "2" }) as HTMLInputElement).disabled,
  ).toBe(true);
  expect(change).toHaveBeenCalledTimes(2);
});
it("cancels replaced loaders and ignores stale results", async () => {
  let signal: AbortSignal | undefined,
    finish: ((items: string[]) => void) | undefined;
  const first = vi.fn((_query: string, ctx: { signal: AbortSignal }) => {
    signal = ctx.signal;
    return new Promise<string[]>((resolve) => {
      finish = resolve;
    });
  });
  const error = vi.fn();
  const view = render(<Checkbox.Group options={first} onLoadError={error} />);
  await waitFor(() =>
    expect(screen.getByRole("group").getAttribute("aria-busy")).toBe("true"),
  );
  view.rerender(<Checkbox.Group options={["Second"]} onLoadError={error} />);
  expect(signal?.aborted).toBe(true);
  await act(async () => finish!(["First"]));
  expect(screen.getAllByRole("checkbox")).toHaveLength(1);
  expect(screen.getByRole("checkbox", { name: "Second" })).toBeTruthy();
  view.rerender(
    <Checkbox.Group
      options={async () => {
        throw Error("fetch");
      }}
      onLoadError={error}
    />,
  );
  await waitFor(() => expect(error).toHaveBeenCalledTimes(1));
});

it("submits only selected enabled native fields and isolates an opted-out child", () => {
  const group = vi.fn(), individual = vi.fn();
  render(<form aria-label="Preferences">
    <Checkbox.Group name="topics" defaultValue={["orders","admin"]} onChange={group}>
      <Checkbox value="orders" readOnly>Orders</Checkbox>
      <Checkbox value="admin" disabled>Admin</Checkbox>
      <Checkbox value={false}>Offers</Checkbox>
      <Checkbox uninjectGroupContext name="separate" value={1} onChange={individual}>Separate</Checkbox>
    </Checkbox.Group>
  </form>);
  const form = screen.getByRole("form") as HTMLFormElement;
  const orders = screen.getByRole("checkbox",{name:"Orders"}) as HTMLInputElement;
  fireEvent.click(orders);
  expect(orders.checked).toBe(true);
  expect(group).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("Offers"));
  fireEvent.click(screen.getByText("Separate"));
  expect(group.mock.calls.map(([value])=>value)).toEqual([["orders","admin",false]]);
  expect(individual.mock.calls[0][0]).toBe(true);
  expect([...new FormData(form)]).toEqual([["topics","orders"],["topics","false"],["separate","1"]]);
});

it("applies the configured group limit to bulk selection and honors an explicit override", () => {
  const group = createRef<CheckboxGroupInstance>();
  const change = vi.fn();
  Checkbox.Group.setPropsDefaults({max: 1, defaultValue: ["A"]});
  onTestFinished(() => Checkbox.Group.setPropsDefaults({max: undefined, defaultValue: undefined}));
  const options = ["A", "B", "C"];
  const view = render(<Checkbox.Group ref={group} options={options} onChange={change}/>);
  const first = screen.getByRole("checkbox", {name: "A"}) as HTMLInputElement;
  expect(first.checked).toBe(true);
  act(() => { expect(group.current!.checkAll()).toEqual(["A"]); });
  expect(change).not.toHaveBeenCalled();
  view.rerender(<Checkbox.Group ref={group} options={options} onChange={change} max={2}/>);
  act(() => { expect(group.current!.checkAll()).toEqual(["A", "B"]); });
  expect(change.mock.calls.map(([selection]) => selection)).toEqual([["A", "B"]]);
});

it.each([false, true])("keeps the initial group isolation (%s) until remount", (initial) => {
  const tree = (isolate: boolean, generation: number, disabled: boolean) => (
    <Checkbox.Group name="choices" disabled={disabled}>
      <Checkbox key={generation} uninjectGroupContext={isolate} value="one">One</Checkbox>
    </Checkbox.Group>
  );
  const view = render(tree(initial, 0, true));
  const field = () => screen.getByRole("checkbox", { name: "One" }) as HTMLInputElement;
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
      <Checkbox.Group disabled={false} readOnly={false} status="default">
        <Checkbox value="member">Member</Checkbox>
        <Checkbox value="standalone" uninjectGroupContext>Standalone</Checkbox>
      </Checkbox.Group>
    </FormFieldContext.Provider>,
  );
  const member = screen.getByRole("checkbox", { name: "Member" }) as HTMLInputElement;
  const standalone = screen.getByRole("checkbox", { name: "Standalone" }) as HTMLInputElement;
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
  const ref = createRef<CheckboxInstance>();
  const tree = (readOnly = false) => <Checkbox ref={ref} aria-label="Option" editMode="popup" readOnly={readOnly} />;
  const view = render(tree());
  const { focus, blur } = ref.current!;
  act(() => focus());
  const control = within(screen.getByRole("dialog")).getByRole("checkbox");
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

it.each([false, true])("publishes the proposed model before change without replacing controlled state (group: %s)", grouped => {
  const update = vi.fn(), change = vi.fn(), childUpdate = vi.fn();
  render(grouped ? <Checkbox.Group value={[]} onValueChange={update} onChange={change}>
    <Checkbox value="new" onValueChange={childUpdate}>New</Checkbox>
  </Checkbox.Group> : <Checkbox checked={false} onValueChange={update} onChange={change}>New</Checkbox>);
  const field = screen.getByRole<HTMLInputElement>("checkbox", {name:"New"});
  fireEvent.click(field);
  const expected = (grouped ? ["new"] : true);
  expect(update.mock.calls).toEqual([[expected]]);
  expect(change.mock.calls).toEqual([[expected, expect.any(Event)]]);
  expect(update.mock.invocationCallOrder[0]).toBeLessThan(change.mock.invocationCallOrder[0]);
  expect(childUpdate).not.toHaveBeenCalled();
  expect(field.checked).toBe(false);
});

it("applies consecutive native group clicks to the latest selection under max", () => {
  const update = vi.fn(), change = vi.fn();
  render(<Checkbox.Group max={1} onValueChange={update} onChange={change}>
    <Checkbox value="a">Delivery</Checkbox>
    <Checkbox value="b">Pickup</Checkbox>
  </Checkbox.Group>);
  const delivery = screen.getByRole<HTMLInputElement>("checkbox", { name: "Delivery" });
  const pickup = screen.getByRole<HTMLInputElement>("checkbox", { name: "Pickup" });
  act(() => {
    fireEvent.click(delivery);
    fireEvent.click(delivery);
    fireEvent.click(pickup);
  });
  expect(update.mock.calls.map(([value]) => value)).toEqual([["a"], [], ["b"]]);
  expect(change.mock.calls.map(([value, event]) => [value, event.type])).toEqual([
    [["a"], "click"], [[], "click"], [["b"], "click"],
  ]);
  expect([delivery.checked, pickup.checked]).toEqual([false, true]);
});

it.each([false, true])("applies consecutive native clicks against the accepted checkbox value (controlled=%s)", controlled => {
  const update = vi.fn();
  render(<Checkbox defaultChecked={false} checked={controlled ? false : undefined}
    onValueChange={update}>Include weekend</Checkbox>);
  const checkbox = screen.getByRole<HTMLInputElement>("checkbox", { name: "Include weekend" });
  act(() => {
    fireEvent.click(checkbox);
    fireEvent.click(checkbox);
  });
  expect(update.mock.calls.map(([value]) => value)).toEqual(controlled ? [true, true] : [true, false]);
  expect(checkbox.checked).toBe(false);
});

it.each([{ isComposing: true }, { keyCode: 229 }])("leaves IME confirmation keys to the input method (%j)", composition => {
  const update = vi.fn();
  render(<Checkbox onValueChange={update}>Choice</Checkbox>);
  const node = screen.getByRole("checkbox", { name: "Choice" });
  const space = { key: " " };
  fireEvent.keyDown(node, { key: "Enter", ...composition });
  fireEvent.keyDown(node, space);
  fireEvent.keyUp(node, { ...space, ...composition });
  fireEvent.keyUp(node, space);
  expect(update).not.toHaveBeenCalled();

  fireEvent.keyDown(node, { key: "Enter" });
  expect(update.mock.calls).toEqual([[true]]);
});
