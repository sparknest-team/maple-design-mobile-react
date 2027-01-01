import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Switch, type SwitchProps } from "../index";

import { Form, type FormInstance } from "../../form";

afterEach(cleanup);

it("formats typed values for reading and respects the caller's empty and render policies", () => {
  const view = render(<Switch readPretty value={false} aria-label="Setting" />);
  expect(screen.getByLabelText("Setting").textContent).toBe("—");
  view.rerender(<Switch readPretty value={0} emptyValues={[0]} emptyText="Unset"/>);
  expect(screen.getByText("Unset")).toBeTruthy();
  view.rerender(<Switch readPretty value={false} renderRead={value => value === false ? "Off" : "On"}/>);
  expect(screen.getByText("Off")).toBeTruthy();
  expect(screen.queryByRole("switch")).toBeNull();
});

it("discards cancelled drafts and publishes the confirm event only after an accepted commit", async () => {
  const change = vi.fn();
  const guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  render(<Switch editMode="popup" defaultValue={false} aria-label="Setting" onChange={change} beforeCommit={guard}/>);
  const reference = screen.getByRole("button", {name:"Setting"});
  fireEvent.click(reference);
  fireEvent.click(screen.getByRole("switch"));
  fireEvent.keyDown(screen.getByRole("dialog"), {key:"Escape"});
  expect(change).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(reference);
  fireEvent.click(reference);
  const button = screen.getByRole("switch");
  expect(button.getAttribute("aria-checked")).toBe("false");
  fireEvent.click(button);
  const confirm = within(screen.getByRole("dialog")).getByRole("button",{name:/确认|确定|保存|confirm|save/i});
  await act(async () => { fireEvent.click(confirm); });
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  await act(async () => { fireEvent.click(confirm); });
  expect(change.mock.calls[0][0]).toBe(true);
  expect(change.mock.calls[0][1].target).toBe(confirm);
  expect(reference.textContent).toBe("✓");
});

it("locks confirmation while the switch guard is pending and clears to an explicit null draft", async () => {
  let finish: (allowed?: boolean) => void = () => {};
  const guard: NonNullable<SwitchProps["beforeChange"]> = (_, done) => { finish = done; };
  const change = vi.fn();
  render(<Switch defaultOpen editMode="popup" defaultValue="on" checkedValue="on" uncheckedValue="off"
    beforeChange={guard} clearable emptyValue={() => null} onChange={change}/>);
  const panel = screen.getByRole("dialog");
  const confirm = within(panel).getByRole("button", {name:/确认|确定|保存|confirm|save/i}) as HTMLButtonElement;
  fireEvent.click(within(panel).getByRole("switch"));
  expect(confirm.disabled).toBe(true);
  await act(async () => finish(true));
  expect(confirm.disabled).toBe(false);
  fireEvent.click(within(panel).getByRole("button", {name:/清空|清除|clear/i}));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(confirm);
  expect(change.mock.calls[0][0]).toBeNull();
});

it("publishes the native shortcut event without toggling the focused draft twice", () => {
  const change = vi.fn();
  render(<Switch defaultOpen editMode="popup" defaultValue={false} onChange={change}/>);
  const draft = screen.getByRole("switch");
  fireEvent.click(draft);
  fireEvent.keyDown(draft, {key:"Enter", ctrlKey:true});
  expect(change.mock.calls[0][0]).toBe(true);
  expect(change.mock.calls[0][1]).toBeInstanceOf(KeyboardEvent);
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("shows external loading on the editor trigger while preventing draft toggles", () => {
  const change = vi.fn();
  const view = render(<Switch editMode="popup" defaultValue={false} aria-label="Delivery" loading onChange={change} />);
  const reference = screen.getByRole("button", {name: "Delivery"});
  expect(reference.hasAttribute("disabled")).toBe(false);
  expect(reference.closest('[aria-busy="true"]')?.querySelector(".mp-pending-feedback")).toBeTruthy();
  fireEvent.click(reference);
  const panel = screen.getByRole("dialog");
  const draft = within(panel).getByRole("switch");
  expect(draft.getAttribute("aria-busy")).toBe("true");
  expect(draft.hasAttribute("disabled")).toBe(true);
  fireEvent.click(draft);
  expect(draft.getAttribute("aria-checked")).toBe("false");
  expect(change).not.toHaveBeenCalled();
  view.rerender(<Switch readPretty defaultValue={false} aria-label="Delivery" loading />);
  expect(view.container.querySelector('[aria-busy="true"] .mp-pending-feedback')).toBeTruthy();
});

it("keeps the focused popup switch associated with current local form feedback", async () => {
  const form = createRef<FormInstance>();
  const host = document.createElement("div");
  const shadow = host.attachShadow({ mode: "closed" });
  const container = document.createElement("div");
  const popup = document.createElement("div");
  const hint = document.createElement("p");
  hint.id = "delivery-switch-hint";
  hint.textContent = "Changes apply to future deliveries";
  shadow.append(container);
  popup.append(hint);
  document.body.append(host, popup);
  const model = { alerts: false };
  const publish = vi.fn();
  const field = (help?: string) => <Form ref={form} model={model}>
    <Form.Item field="alerts" label="Delivery alerts" help={help}>
      <Switch open editMode="popup" value={model.alerts} popupContainer={popup} aria-label="Delivery alerts"
        aria-describedby={hint.id} onChange={publish} />
    </Form.Item>
  </Form>;
  const view = render(field("Review the alert settings"), { container });
  try {
    const dialog = within(popup).getByRole("dialog", { name: "Delivery alerts" });
    const control = within(dialog).getByRole("switch", { name: "Delivery alerts" });
    const description = dialog.getAttribute("aria-describedby")!;
    const feedbackId = description.split(" ")[1];
    expect(document.getElementById(feedbackId)?.textContent).toBe("Review the alert settings");
    expect(control.getAttribute("aria-describedby")).toBe(description);
    expect(document.activeElement).toBe(control);

    await act(async () => { form.current!.setFields({ alerts: { message: "An alert destination is required" } }); });
    expect(control.getAttribute("aria-describedby")).toBe(description);
    expect(document.getElementById(feedbackId)?.textContent).toBe("An alert destination is required");
    fireEvent.keyDown(control, { key: " " });
    expect(control.getAttribute("aria-checked")).toBe("true");
    expect(publish).not.toHaveBeenCalled();

    await act(async () => { form.current!.clearValidate(); });
    view.rerender(field());
    expect(control.getAttribute("aria-describedby")).toBe(hint.id);
    expect(document.getElementById(feedbackId)).toBeNull();
  } finally {
    view.unmount();
    host.remove();
    popup.remove();
  }
});
