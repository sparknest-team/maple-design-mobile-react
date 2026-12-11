import { useState } from "react";
import { flushSync } from "react-dom";
import { afterEach, expect, it } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { InputNumber } from "../index";
import { Form } from "../../form";
afterEach(cleanup);

it.each(["replace", "lock", "unmount"] as const)("discards a direct numeric clear after its factory changes the field (%s)", action => {
  const events: string[] = [];
  const emptyValue = () => {
    flushSync(() => view.rerender(draw(true)));
    return null;
  };
  const draw = (changed: boolean) => changed && action === "unmount" ? null : <InputNumber
    editMode="direct" aria-label="Shipment quantity" clearable emptyValue={emptyValue}
    value={changed && action === "replace" ? 8 : 2} readOnly={changed && action === "lock"}
    onClear={() => events.push("clear")} onInput={() => events.push("input")}
    onValueChange={() => events.push("value")} onCommit={() => events.push("commit")} />;
  const view = render(draw(false));
  fireEvent.click(screen.getByRole("button", {name: "清空"}));
  expect(events).toEqual([]);
  expect(screen.queryByRole<HTMLInputElement>("spinbutton", {name: "Shipment quantity"})?.value)
    .toBe({replace: "8", lock: "2", unmount: undefined}[action]);
});

it("waits for clear approval and publishes clear, input, model and commit in order", async () => {
  const events: unknown[] = [];
  let approve: ((allowed?: boolean) => void) | undefined;
  render(<InputNumber defaultValue={3} clearable emptyValue={() => null}
    beforeCommit={(_payload,done) => { approve = done; }}
    renderClearIcon={({buttonProps}) => <button {...buttonProps}>Erase</button>}
    onClear={() => events.push("clear")} onInput={(n,text) => events.push(["input",n,text])}
    onValueChange={n => events.push(["value",n])}
    onChange={n => events.push(["change",n])} onCommit={n => events.push(["commit",n])}/>);
  const field = screen.getByRole("spinbutton") as HTMLInputElement;
  fireEvent.click(screen.getByText("Erase"));
  expect(field.value).toBe("3");
  expect(events).toEqual([]);
  expect(document.activeElement).toBe(field);
  await act(async () => approve?.(false));
  expect(field.value).toBe("3");
  expect(events).toEqual([]);
  fireEvent.click(screen.getByText("Erase"));
  await act(async () => approve?.());
  expect(field.value).toBe("");
  expect(events).toEqual(["clear",["input",null,""],["value",null],["change",null],["commit",null]]);
});
it("validates the cleared model and connects the error to the spinbutton", async () => {
  function Example() {
    const [count,setCount] = useState<number | null | undefined>(1);
    return <Form model={{count}}><Form.Item field="count" label="Quantity" validateTrigger="clear"
      rules={(n:unknown) => n != null || "Enter a quantity"}>
      <InputNumber value={count} onChange={setCount} clearable emptyValue={null}
        renderClearIcon={({buttonProps}) => <button {...buttonProps}>Erase</button>}/>
    </Form.Item></Form>;
  }
  render(<Example/>);
  const control = screen.getByRole("spinbutton",{name:"Quantity"});
  fireEvent.click(screen.getByText("Erase"));
  const error = await screen.findByText("Enter a quantity");
  expect(control.getAttribute("aria-invalid")).toBe("true");
  expect(control.getAttribute("aria-describedby")?.split(" ").some(id => document.getElementById(id)?.contains(error))).toBe(true);
});

it("keeps form feedback readable inside the numeric editor's Shadow DOM", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const shadow = host.attachShadow({mode: "open"});
  const destination = document.createElement("div");
  shadow.append(destination);
  const hint = document.createElement("p");
  hint.id = "quantity-unit";
  hint.textContent = "Cartons";
  shadow.append(hint);
  const tree = (help: string, popupContainer: HTMLElement | false) =>
    <Form model={{count: 2}}><Form.Item field="count" help={help}>
      <InputNumber defaultOpen editMode="popup" value={2} popupContainer={popupContainer}
        aria-label="Quantity" aria-describedby="quantity-unit" />
    </Form.Item></Form>;
  const view = render(tree("Order quantity", destination));
  try {
    const input = shadow.querySelector("input")!;
    const ids = input.getAttribute("aria-describedby")!.split(" ");
    expect(ids[0]).toBe("quantity-unit");
    expect(ids).toHaveLength(2);
    const feedback = shadow.getElementById(ids[1]);
    expect(feedback?.textContent).toBe("Order quantity");
    await act(async () => view.rerender(tree("Maximum ten cartons", destination)));
    expect(feedback?.textContent).toBe("Maximum ten cartons");
    view.rerender(tree("Maximum ten cartons", false));
    const inline = screen.getByRole("spinbutton");
    const inlineIds = inline.getAttribute("aria-describedby")!.split(" ");
    expect(inlineIds[1]).not.toBe(ids[1]);
    expect(document.getElementById(inlineIds[1])?.textContent).toBe("Maximum ten cartons");
  } finally {
    view.unmount();
    host.remove();
  }
});

it("describes a rejected numeric draft in its portal and clears the error after retry", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const shadow = host.attachShadow({mode: "open"});
  const target = document.createElement("div");
  shadow.append(target);
  const view = render(<Form model={{count: 2}}>
    <Form.Item field="count" rules={(value: unknown) => Number(value) <= 10 || "Maximum ten cartons"}>
      <InputNumber defaultValue={2} editMode="popup" defaultOpen popupContainer={target} />
    </Form.Item>
  </Form>);
  try {
    const input = shadow.querySelector("input")!;
    fireEvent.change(input, {target: {value: "12"}});
    await act(async () => { fireEvent.keyDown(input, {key: "Enter"}); });
    const id = input.getAttribute("aria-describedby");
    expect(id).toBeTruthy();
    expect(shadow.getElementById(id!)?.textContent).toBe("Maximum ten cartons");
    fireEvent.change(input, {target: {value: "8"}});
    await act(async () => { fireEvent.keyDown(input, {key: "Enter"}); });
    expect(shadow.querySelector('[role="dialog"]')).toBeNull();
    expect(screen.queryByText("Maximum ten cartons")).toBeNull();
  } finally {
    view.unmount();
    host.remove();
  }
});
