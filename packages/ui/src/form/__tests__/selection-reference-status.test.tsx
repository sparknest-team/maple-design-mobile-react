import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader } from "../../cascader";
import { Select } from "../../select";
import { LocaleProvider } from "../../locale-provider";
import { enUS } from "../../locale";
import { Form } from "../index";

afterEach(cleanup);

const cases = [{ name: "Select", Field: Select }, { name: "Cascader", Field: Cascader }];
const options = [{ label: "North gate", value: "north" }, { label: "East gate", value: "east" }];

it.each(cases)("keeps the $name icon reference named during inherited restrictions and loading", ({ Field }) => {
  const openChange = vi.fn();
  const tree = (disabled: boolean, readOnly: boolean, loading: boolean) => <Form disabled={disabled} readOnly={readOnly}>
    <p id="delivery-name">Delivery route</p>
    <p id="route-hint">Choose a gate</p>
    <Form.Item label="Route">
      <Field editMode="popup" openTriggerTarget="icon" defaultValue="north" options={options}
        aria-labelledby="delivery-name" aria-describedby="route-hint" loading={loading} onOpenChange={openChange} />
    </Form.Item>
  </Form>;
  const view = render(tree(true, false, true));
  const trigger = screen.getByRole<HTMLButtonElement>("button", { name: "Delivery route" });
  const reference = trigger.closest(".mp-field-presentation__reference--icon")!;
  expect(trigger.disabled).toBe(true);
  expect(trigger.getAttribute("aria-describedby")).toBe("route-hint");
  expect(reference.getAttribute("aria-busy")).toBe("true");
  expect(reference.querySelector(".mp-pending-feedback")).toBeTruthy();
  fireEvent.click(trigger);
  expect(openChange).not.toHaveBeenCalled();

  view.rerender(tree(false, true, false));
  expect(screen.getByRole("button", { name: "Delivery route" })).toBe(trigger);
  expect(trigger.disabled).toBe(true);
  expect(reference.hasAttribute("aria-busy")).toBe(false);
  expect(reference.querySelector(".mp-pending-feedback")).toBeNull();
  fireEvent.click(trigger);
  expect(openChange).not.toHaveBeenCalled();

  view.rerender(tree(false, false, true));
  expect(trigger.disabled).toBe(false);
  expect(reference.getAttribute("aria-busy")).toBe("true");
  fireEvent.click(trigger);
  expect(openChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(screen.getByRole("dialog", { name: "Delivery route" })).toBeTruthy();
});

it.each(cases)("marks the $name icon reference busy only while confirmation is pending", async ({ Field }) => {
  let finish!: (allow: boolean) => void;
  const beforeCommit = vi.fn(() => new Promise<boolean>(resolve => { finish = resolve; }));
  const change = vi.fn();
  render(<LocaleProvider locale="en-US" messages={{"en-US":enUS}}>
    <Field editMode="popup" openTriggerTarget="icon" aria-label="Delivery route" needConfirm
      defaultValue="north" options={options} beforeCommit={beforeCommit} onValueChange={change} />
  </LocaleProvider>);
  const trigger = screen.getByRole<HTMLButtonElement>("button", { name: "Delivery route" });
  const reference = trigger.closest(".mp-field-presentation__reference--icon")!;
  fireEvent.click(trigger);
  const panel = screen.getByRole("dialog", { name: "Delivery route" });
  fireEvent.click(within(panel).getByText("East gate"));
  const confirm = within(panel).getByRole("button", { name: "Confirm" });
  fireEvent.click(confirm);
  expect(beforeCommit.mock.calls).toHaveLength(1);
  expect(trigger.disabled).toBe(true);
  expect(reference.getAttribute("aria-busy")).toBe("true");
  expect(reference.querySelector(".mp-pending-feedback")).toBeTruthy();
  await act(async () => finish(false));
  expect(change).not.toHaveBeenCalled();
  expect(trigger.disabled).toBe(false);
  expect(reference.hasAttribute("aria-busy")).toBe(false);

  fireEvent.click(confirm);
  await act(async () => finish(true));
  await waitFor(() => expect(screen.queryByRole("dialog", { name: "Delivery route" })).toBeNull());
  expect(change).toHaveBeenCalledExactlyOnceWith("east");
  expect(reference.hasAttribute("aria-busy")).toBe(false);
});
