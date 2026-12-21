import { Rate } from "../../rate";
import { Switch } from "../../switch";
import { Radio } from "../../radio";
import { checkboxProps } from "../index";
import { createRef } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Checkbox, type CheckboxGroupInstance, type CheckboxGroupProps } from "../index";
import { Form, type FormInstance } from "../../form";
import { FormFieldContext } from "../../form/context";

afterEach(cleanup);

it.each(["button", "shortcut"])("commits the latest draft when %s confirmation follows a bulk edit immediately", async method => {
  const group = createRef<CheckboxGroupInstance>();
  const change = vi.fn();
  const guard = vi.fn<NonNullable<CheckboxGroupProps["beforeCommit"]>>(() => true);
  render(<Checkbox.Group ref={group} editMode="popup" aria-label="Topics"
    defaultValue={["a"]} options={["a", "b"]} onValueChange={change} beforeCommit={guard} />);
  fireEvent.click(screen.getByRole("button", { name: "Topics" }));
  const dialog = screen.getByRole("dialog");
  await act(async () => {
    expect(group.current!.checkAll()).toEqual(["a", "b"]);
    expect(change).not.toHaveBeenCalled();
    if (method === "button") {
      fireEvent.click(within(dialog).getByRole("button", { name: /确认|确定|confirm/i }));
    } else {
      fireEvent.keyDown(dialog, { key: "Enter", ctrlKey: true });
    }
  });
  expect(guard.mock.calls[0]?.[0]).toEqual({ value: ["a", "b"], previousValue: ["a"] });
  expect(change).toHaveBeenCalledExactlyOnceWith(["a", "b"]);
});

it("renders local read values, mapped labels and form empty text and skips remote work", () => {
  const loader = vi.fn(async () => ["Never"]);
  const view = render(
    <FormFieldContext.Provider
      value={{ readPretty: true, emptyText: "Unspecified" }}
    >
      <Checkbox.Group options={loader} value={[]} aria-label="Topics" />
    </FormFieldContext.Provider>,
  );
  expect(screen.getByLabelText("Topics").textContent).toBe("Unspecified");
  expect(loader).not.toHaveBeenCalled();
  view.rerender(
    <Checkbox.Group
      readPretty
      value={[2, "legacy"]}
      fieldNames={{ value: "code", label: "title" }}
      options={[{ code: 2, title: "Delivery" }]}
    />,
  );
  expect(screen.getByText("Delivery, legacy")).toBeTruthy();
  view.rerender(
    <Checkbox
      readPretty
      checked={false}
      renderRead={(value, text) => String(value) + " " + text}
    />,
  );
  expect(screen.getByText("false —")).toBeTruthy();
  expect(screen.queryByRole("checkbox")).toBeNull();
});

it("discards array drafts on Escape and preserves them across equal external arrays", async () => {
  const change = vi.fn(),
    guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValue(true);
  const tree = (value: string[]) => (
    <Checkbox.Group
      editMode="popup"
      value={value}
      onChange={change}
      beforeCommit={guard}
      aria-label="Topics"
      options={["a", "b"]}
    />
  );
  const view = render(tree(["a"]));
  const trigger = screen.getByRole("button", { name: "Topics" });
  fireEvent.click(trigger);
  fireEvent.click(screen.getByRole("checkbox", { name: "b" }));
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  expect(document.activeElement).toBe(trigger);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(trigger);
  const b = screen.getByRole("checkbox", { name: "b" }) as HTMLInputElement;
  expect(b.checked).toBe(false);
  fireEvent.click(b);
  view.rerender(tree(["a"]));
  expect(b.checked).toBe(true);
  const confirm = within(screen.getByRole("dialog")).getByRole("button", {
    name: /确认|确定|保存|confirm|save/i,
  });
  await act(async () => {
    fireEvent.click(confirm);
  });
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  await act(async () => {
    fireEvent.click(confirm);
  });
  expect(change.mock.calls[0][0]).toEqual(["a", "b"]);
  expect(change.mock.calls[0][1].target).toBe(confirm);
  expect(trigger.textContent).toBe("a");
});
it("skips unchanged array commits, limits bulk methods to active drafts and supports explicit null clears", async () => {
  const api = createRef<CheckboxGroupInstance>(),
    change = vi.fn(),
    guard = vi.fn(() => true);
  render(
    <Checkbox.Group
      ref={api}
      aria-label="Topics"
      defaultValue={["a"]}
      options={["a", "b"]}
      editMode="popup"
      clearable
      emptyValue={() => null}
      onChange={change}
      beforeCommit={guard}
    />,
  );
  const trigger = screen.getByRole("button", { name: "Topics" });
  expect(api.current!.checkAll()).toEqual(["a"]);
  fireEvent.click(trigger);
  act(() => {
    expect(api.current!.checkAll()).toEqual(["a", "b"]);
  });
  fireEvent.click(screen.getByRole("checkbox", { name: "b" }));
  fireEvent.keyDown(screen.getByRole("dialog"), {
    key: "Enter",
    ctrlKey: true,
  });
  expect(guard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(trigger);
  fireEvent.click(
    within(screen.getByRole("dialog")).getByRole("button", {
      name: /清空|清除|clear/i,
    }),
  );
  await act(async () => {
    fireEvent.keyDown(screen.getByRole("dialog"), {
      key: "Enter",
      ctrlKey: true,
    });
  });
  expect(change.mock.calls[0][0]).toBeNull();
  expect(trigger.textContent).toBe("-");
});
it("inherits popup editing and keeps draft validation off the committed form", async () => {
  const notify = vi.fn();
  const change = vi.fn();
  render(
    <FormFieldContext.Provider value={{ editMode: "popup", notify }}>
      <Checkbox aria-label="Express" defaultChecked={false} onChange={change} />
    </FormFieldContext.Provider>,
  );
  const trigger = screen.getByRole("button", { name: "Express" });
  fireEvent.click(trigger);
  expect(screen.getByRole("dialog").getAttribute("aria-modal")).toBe("true");
  fireEvent.click(screen.getByRole("checkbox"));
  expect(notify).not.toHaveBeenCalledWith("change");
  fireEvent.keyDown(screen.getByRole("dialog"), {
    key: "Enter",
    ctrlKey: true,
  });
  expect(change.mock.calls[0][0]).toBe(true);
  expect(notify).toHaveBeenCalledWith("change");
});

it("aborts pending confirmation when the parent supplies a different selection", async () => {
  let release: (() => void) | undefined;
  let signal: AbortSignal | undefined;
  const change = vi.fn();
  const tree = (value: string[]) => (
    <Checkbox.Group
      aria-label="Topics"
      editMode="popup"
      value={value}
      options={["a", "b", "c"]}
      onChange={change}
      beforeCommit={(_request, done, context) => {
        signal = context.signal;
        release = () => done(true);
      }}
    />
  );
  const view = render(tree(["a"]));
  fireEvent.click(screen.getByRole("button", { name: "Topics" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "b" }));
  fireEvent.keyDown(screen.getByRole("dialog"), {
    key: "Enter",
    ctrlKey: true,
  });
  expect(signal?.aborted).toBe(false);
  view.rerender(tree(["c"]));
  expect(signal?.aborted).toBe(true);
  await act(async () => release!());
  expect(change).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByRole("button", { name: "Topics" }).textContent).toBe("c");
});

it("uses one option request for the readout and reopened editor", async () => {
  const loader = vi.fn(async () => [{ value: "a", label: "Email" }]);
  render(
    <Checkbox.Group
      defaultValue={["a"]}
      aria-label="Topics"
      editMode="popup"
      options={loader}
    />,
  );
  const trigger = screen.getByRole("button", { name: "Topics" });
  await screen.findByText("Email");
  fireEvent.click(trigger);
  expect(screen.getByRole("checkbox", { name: "Email" })).toBeTruthy();
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  fireEvent.click(trigger);
  expect(loader).toHaveBeenCalledTimes(1);
});

it("shares configured checkbox defaults with both entry points and keeps explicit props", () => {
  const original = checkboxProps.indeterminate;
  try {
    Checkbox.setPropsDefaults({ indeterminate: true });
    const view = render(
      <>
        <Checkbox>Default</Checkbox>
        <Checkbox indeterminate={false}>Explicit</Checkbox>
      </>,
    );
    const [first, second] = screen.getAllByRole(
      "checkbox",
    ) as HTMLInputElement[];
    expect(first.indeterminate).toBe(true);
    expect(second.indeterminate).toBe(false);
    view.unmount();
  } finally {
    Object.assign(checkboxProps, { indeterminate: original });
  }
  render(<Checkbox>Restored</Checkbox>);
  expect((screen.getByRole("checkbox") as HTMLInputElement).indeterminate).toBe(
    false,
  );
});

it("retained bulk methods return the last accepted selection when closed and after disposal", () => {
  const api = createRef<CheckboxGroupInstance>();
  const change = vi.fn(), open = vi.fn();
  const tree = (value: string[] | null) => <Checkbox.Group ref={api} editMode="popup"
    value={value} options={["a", "b"]} onChange={change} onOpenChange={open} />;
  const view = render(tree(["a"]));
  const { checkAll, inverseAll } = api.current!;
  view.rerender(tree(null));
  expect(checkAll()).toEqual([]);
  view.rerender(tree(["b"]));
  const result = inverseAll();
  expect(result).toEqual(["b"]);
  result.push("extra");
  expect(checkAll()).toEqual(["b"]);
  view.unmount();
  expect(inverseAll()).toEqual(["b"]);
  expect(change).not.toHaveBeenCalled();
  expect(open).not.toHaveBeenCalled();
});

it("submits the accepted checked options under their native form names", () => {
  const change = vi.fn();
  const tree = (value: string[], disabled = false) => <>
    <form id="delivery" data-testid="form" />
    <Checkbox.Group editMode="direct" name="days" value={value} disabled={disabled} onChange={change}>
      <Checkbox form="delivery" value="mon">Monday</Checkbox>
      <Checkbox form="delivery" name="priority" value="fri">Friday</Checkbox>
      <Checkbox form="delivery" value="sun" disabled>Sunday</Checkbox>
    </Checkbox.Group>
  </>;
  const view = render(tree(["mon", "sun"]));
  const data = () => [...new FormData(screen.getByTestId<HTMLFormElement>("form")).entries()];
  expect(data()).toEqual([["days", "mon"]]);
  fireEvent.click(screen.getByRole("checkbox", { name: "Friday" }));
  expect(change.mock.calls[0][0]).toEqual(["mon", "sun", "fri"]);
  expect(data()).toEqual([["days", "mon"]]);
  view.rerender(tree(["mon", "fri", "sun"]));
  expect(data()).toEqual([["days", "mon"], ["priority", "fri"]]);
  view.rerender(tree(["mon", "fri", "sun"], true));
  expect(data()).toEqual([]);
});

it.each(["checkbox","checkbox-group","radio","switch","rate"] as const)(
  "ignores queued %s activation when its controlled editor cancels",
  async kind => {
    const clicked = vi.fn(), keyed = vi.fn(), hovered = vi.fn(), changed = vi.fn(), requested = vi.fn();
    const guard = vi.fn(() => true);
    const options = { open: true, editMode: "popup" as const, "aria-label": "Choice", onOpenChange: requested };
    const callbacks = {onClick: clicked, onKeyDown: keyed};
    render(kind === "checkbox" ? <Checkbox {...options} {...callbacks} onValueChange={changed}/>
      : kind === "checkbox-group" ? <Checkbox.Group {...options} onValueChange={changed}>
        <Checkbox {...callbacks} value="a">A</Checkbox>
      </Checkbox.Group>
      : kind === "radio" ? <Radio.Group {...options} onValueChange={changed}>
        <Radio {...callbacks} value="a">A</Radio>
      </Radio.Group>
      : kind === "switch" ? <Switch {...options} {...callbacks} beforeChange={guard} onValueChange={changed}/>
      : <Rate {...options} {...callbacks} defaultValue={2} onHoverChange={hovered} onValueChange={changed}
        character={({value}) => <span data-testid={`rating-${value}`}>{value}</span>}/>);
    const dialog = within(screen.getByRole("dialog"));
    const role = kind === "checkbox-group" ? "checkbox" : kind === "rate" ? "slider" : kind;
    const old = dialog.getByRole(role);
    act(() => old.focus());
    if (role === "checkbox" || role === "radio") fireEvent.keyDown(old,{key:" "});
    keyed.mockClear();

    await act(async () => {
      fireEvent.click(dialog.getByRole("button",{name:/^(关闭|close)$/i}));
      fireEvent.keyDown(old,{key:"End"});
      fireEvent.click(old);
      if (kind === "rate") fireEvent.mouseMove(dialog.getByTestId("rating-5"));
    });

    expect(requested).toHaveBeenCalledExactlyOnceWith(false);
    for (const callback of [clicked,keyed,hovered,guard,changed]) expect(callback).not.toHaveBeenCalled();
    const resumed = dialog.getByRole(role);
    expect(document.activeElement).toBe(resumed);
    if (role === "checkbox" || role === "radio") fireEvent.keyUp(resumed,{key:" "});
    expect((resumed as HTMLInputElement).checked).toBe(role === "checkbox" || role === "radio" ? false : undefined);

    await act(async () => {
      if (kind === "rate") fireEvent.keyDown(resumed,{key:"ArrowRight"});
      else fireEvent.click(resumed);
    });
    fireEvent.click(dialog.getByRole("button",{name:/确定|确认|confirm/i}));
    const expected = kind === "rate" ? 3 : kind === "checkbox-group" ? ["a"] : kind === "radio" ? "a" : true;
    expect(changed).toHaveBeenCalledExactlyOnceWith(expected);
  },
);

it.each(["checkbox", "checkbox group", "radio", "radio group"] as const)(
  "associates the popup %s with form feedback at the appropriate element",
  async kind => {
    const form = createRef<FormInstance>();
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "closed" });
    const container = document.createElement("div");
    const popup = document.createElement("div");
    const hint = document.createElement("p");
    hint.id = "shipping-choice-hint";
    hint.textContent = "Choose a shipping option";
    const optionHint = document.createElement("p");
    optionHint.id = "shipping-option-hint";
    optionHint.textContent = "Text messages use your mobile number";
    shadow.append(container);
    popup.append(hint, optionHint);
    document.body.append(host, popup);
    const model = { choice: "sms" };
    const common = { open: true, editMode: "popup", popupContainer: popup,
      "aria-label": "Shipping choice", "aria-describedby": hint.id } as const;
    const controls = {
      checkbox: <Checkbox {...common} />,
      "checkbox group": <Checkbox.Group {...common} defaultValue={["sms"]}>
        <Checkbox value="sms" aria-describedby={optionHint.id}>Text</Checkbox>
      </Checkbox.Group>,
      radio: <Radio {...common} value="sms" defaultValue="sms" />,
      "radio group": <Radio.Group {...common} defaultValue="sms">
        <Radio value="sms" aria-describedby={optionHint.id}>Text</Radio>
      </Radio.Group>,
    };
    const role = { checkbox: "checkbox", "checkbox group": "group", radio: "radio", "radio group": "radiogroup" }[kind];
    const field = (help?: string) => <Form ref={form} model={model}>
      <Form.Item field="choice" label="Shipping choice" help={help}>{controls[kind]}</Form.Item>
    </Form>;
    const view = render(field("Review your choice"), { container });
    try {
      const dialog = within(popup).getByRole("dialog", { name: "Shipping choice" });
      const surface = within(dialog).getByRole(role, { name: "Shipping choice" });
      const description = dialog.getAttribute("aria-describedby")!;
      const feedbackId = description.split(" ")[1];
      expect(document.getElementById(feedbackId)?.textContent).toBe("Review your choice");
      expect(surface.getAttribute("aria-describedby")).toBe(description);
      const option = within(surface).queryByRole(kind === "radio group" ? "radio" : "checkbox", { name: "Text" });
      expect(option?.getAttribute("aria-describedby")).toBe(kind.endsWith("group") ? optionHint.id : undefined);

      await act(async () => { form.current!.setFields({ choice: { message: "This option is unavailable" } }); });
      expect(surface.getAttribute("aria-describedby")).toBe(description);
      expect(document.getElementById(feedbackId)?.textContent).toBe("This option is unavailable");
      await act(async () => { form.current!.clearValidate(); });
      view.rerender(field());
      expect(surface.getAttribute("aria-describedby")).toBe(hint.id);
      expect(document.getElementById(feedbackId)).toBeNull();
    } finally {
      view.unmount();
      host.remove();
      popup.remove();
    }
  },
);
