import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Form, FormItem } from "../index";
import { Switch } from "../../switch";
import { Input } from "../../input";
afterEach(cleanup);

it("inherits form settings and lets explicit false override them on an item or field", () => {
  render(<Form disabled readOnly>
    <Form.Item label="Inherited"><Switch /></Form.Item>
    <FormItem label="Local" disabled={false} readOnly={false}><Switch/></FormItem>
    <FormItem label="Input"><Input disabled={false} readOnly={false}/></FormItem>
  </Form>);
  expect(Form.Item).toBe(FormItem);
  const inherited = screen.getByRole("switch", {name:"Inherited"}) as HTMLButtonElement;
  const local = screen.getByRole("switch", {name:"Local"}) as HTMLButtonElement;
  expect(inherited.disabled).toBe(true);
  expect(local.disabled).toBe(false);
  fireEvent.click(local);
  expect(local.getAttribute("aria-checked")).toBe("true");
  const input = screen.getByRole("textbox",{name:"Input"}) as HTMLInputElement;
  expect(input.disabled || input.readOnly).toBe(false);
});

it("reacts to presentation and help changes while preserving a consumer's description", () => {
  const tree = (pretty: boolean, help?: string) => <Form readPretty={pretty} emptyText="Unset" emptyValues={["none"]}>
    <FormItem label="Preference" help={help}><Switch value="none" aria-describedby="custom" /></FormItem>
  </Form>;
  const view = render(tree(false, "Instructions"));
  const button = screen.getByRole("switch",{name:"Preference"});
  const hint = screen.getByText("Instructions");
  expect(button.getAttribute("aria-describedby")).toBe("custom " + hint.id);
  view.rerender(tree(true));
  expect(screen.queryByRole("switch")).toBeNull();
  expect(screen.getByText("Unset").getAttribute("aria-describedby")).toBe("custom");
});

it("labels a group of fields and restores the native label association when one remains", () => {
  const tree = (multiple: boolean) => <Form><FormItem label="Preferences">
    <Switch id="delivery" aria-label="Delivery"/>
    {multiple && <Input aria-label="Notes"/>}
  </FormItem></Form>;
  const view = render(tree(true));
  const label = screen.getByText("Preferences") as HTMLLabelElement;
  expect(screen.getByRole("group", {name:"Preferences"})).toBeTruthy();
  expect(label.htmlFor).toBe("");
  view.rerender(tree(false));
  expect(screen.queryByRole("group")).toBeNull();
  expect(label.htmlFor).toBe("delivery");
});

it("inherits the editing mode and displays the field label on the dialog", () => {
  render(<Form editMode="popup"><FormItem label="Notifications"><Switch/></FormItem></Form>);
  fireEvent.click(screen.getByRole("button",{name:"Notifications"}));
  expect(screen.getByRole("dialog", {name:"Notifications"})).toBeTruthy();
  expect(screen.getByRole("switch")).toBeTruthy();
});

it("moves the explicit label association when the target changes", () => {
  const tree = (target: string, pretty = false) => <Form.Item htmlFor={target} readPretty={pretty} label="Delivery">
    <input id="pickup"/><input id="dropoff"/>
  </Form.Item>;
  const view = render(tree("pickup"));
  const label = screen.getByText("Delivery") as HTMLLabelElement;
  expect(label.control?.id).toBe("pickup");
  view.rerender(tree("dropoff"));
  expect(label.control?.id).toBe("dropoff");
  view.rerender(tree("dropoff", true));
  expect(label.control).toBeNull();
});

it("labels a native field nested in an unstyled item and groups it with visible siblings", async () => {
  const tree = (showNotes: boolean) => <Form.Item label="Contact">
    <Form.Item noStyle><input id="contact-email" /></Form.Item>
    {showNotes && <textarea aria-label="Notes" />}
    <Form.Item label="Independent field"><input id="independent-field" /></Form.Item>
    <form aria-label="Nested form"><input aria-label="Nested input" /></form>
  </Form.Item>;
  const view = render(tree(false));
  const label = screen.getByText("Contact") as HTMLLabelElement;
  const email = document.getElementById("contact-email");
  expect(label.control).toBe(email);
  await userEvent.click(label);
  expect(document.activeElement).toBe(email);

  view.rerender(tree(true));
  const group = screen.getByRole("group", {name: "Contact"});
  expect(group.contains(email)).toBe(true);
  expect(group.contains(screen.getByRole("textbox", {name: "Notes"}))).toBe(true);
  expect(label.control).toBeNull();
  expect(screen.getByLabelText("Independent field").id).toBe("independent-field");
  expect(screen.getByRole("textbox", {name: "Nested input"})).toBeTruthy();

  view.rerender(tree(false));
  expect(screen.queryByRole("group", {name: "Contact"})).toBeNull();
  expect(label.control).toBe(email);
});

it("focuses an explicitly targeted ARIA slider and respects cancellation by ancestors", async () => {
  const tree = (cancel: boolean) => <div onClick={e => { if (cancel) e.preventDefault(); }}>
    <Form.Item label="Volume" htmlFor="volume"><div role="slider" id="volume" tabIndex={0}/></Form.Item>
  </div>;
  const view = render(tree(true));
  fireEvent.click(screen.getByText("Volume"));
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(document.activeElement).not.toBe(screen.getByRole("slider"));
  view.rerender(tree(false));
  fireEvent.click(screen.getByText("Volume"));
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("slider")));
});

it("associates a native editor, groups visible fields, and releases only its generated id", async () => {
  const tree = (multiple: boolean, replacement: boolean) => <Form.Item label="Contact">
    <section role="region">{replacement ? <select/> : <input/>}</section>
    <div hidden={!multiple}><textarea aria-label="Notes"/></div>
    <Form.Item label="Nested"><input id="nested"/></Form.Item>
  </Form.Item>;
  const view = render(tree(false, false));
  const label = screen.getByText("Contact") as HTMLLabelElement;
  const first = label.control!;
  expect(first.tagName).toBe("INPUT");
  expect(first.id).toBeTruthy();
  view.rerender(tree(true, false));
  await waitFor(() => expect(screen.getByRole("group", {name:"Contact"})).toBeTruthy());
  expect(label.control).toBeNull();
  expect(first.hasAttribute("id")).toBe(false);
  view.rerender(tree(false, true));
  const replacement = screen.getByRole("combobox");
  await waitFor(() => expect(label.control).toBe(replacement));
  replacement.id = "preferred-contact";
  await waitFor(() => expect(label.htmlFor).toBe("preferred-contact"));
  view.unmount();
  expect(replacement.id).toBe("preferred-contact");
});

it("puts the shared name on the group and restores it to the remaining registered control", async () => {
  const tree = (second: boolean) => <Form.Item label="Preferences">
    <Switch/>{second && <input aria-label="Notes"/>}
  </Form.Item>;
  const view = render(tree(true));
  const button = screen.getByRole("switch");
  expect(screen.getByRole("group", {name:"Preferences"})).toBeTruthy();
  expect(button.hasAttribute("aria-labelledby")).toBe(false);
  view.rerender(tree(false));
  await waitFor(() => expect(screen.getByRole("switch", {name:"Preferences"})).toBe(button));
});
