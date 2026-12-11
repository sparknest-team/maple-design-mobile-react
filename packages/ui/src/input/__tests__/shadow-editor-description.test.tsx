import { createRef } from "react";
import { act, render } from "@testing-library/react";
import { expect, it } from "vitest";
import { Form, type FormInstance } from "../../form";
import { Textarea } from "../../textarea";
import { Input } from "../index";

it.each([
  { name: "Input", Field: Input, selector: "input" },
  { name: "Input.Password", Field: Input.Password, selector: "input" },
  { name: "Textarea", Field: Textarea, selector: "textarea" },
])("describes the native $name editor with current feedback in its own DOM root", async ({ Field, selector }) => {
  const ref = createRef<FormInstance>();
  const host = document.createElement("div");
  const shadow = host.attachShadow({mode: "closed"});
  const mount = document.createElement("div");
  const localPopup = document.createElement("div");
  const outsidePopup = document.createElement("div");
  for (const root of [shadow, outsidePopup]) {
    const note = document.createElement("p");
    note.id = "format-help";
    note.textContent = "Use the delivery format";
    root.append(note);
  }
  shadow.append(mount, localPopup);
  document.body.append(host, outsidePopup);

  const model = {note: "Ready"};
  const form = (popupContainer: HTMLElement, help?: string) => <Form ref={ref} model={model}>
    <Form.Item field="note" label="Dispatch note" help={help}>
      <Field open editMode="popup" popupContainer={popupContainer} value={model.note}
        aria-label="Dispatch note" aria-describedby={"format-help\tformat-help"} />
    </Form.Item>
  </Form>;
  const view = render(form(outsidePopup, "Check this note"), {container: mount});

  function descriptionIds(container: HTMLElement) {
    const panel = container.querySelector('[role="dialog"]')!;
    const control = panel.querySelector(selector)!;
    return control.getAttribute("aria-describedby")?.split(" ") ?? [];
  }

  try {
    const [hint, feedback] = descriptionIds(outsidePopup);
    expect(document.getElementById(hint!)?.textContent).toBe("Use the delivery format");
    expect(document.getElementById(feedback!)?.textContent).toBe("Check this note");
    expect(document.getElementById(feedback!)?.hidden).toBe(true);
    expect(descriptionIds(outsidePopup)).toEqual([hint, feedback]);

    await act(async () => { ref.current!.setFields({note: {message: "Server rejected this note"}}); });
    expect(descriptionIds(outsidePopup)).toEqual([hint, feedback]);
    expect(document.getElementById(feedback!)?.textContent).toBe("Server rejected this note");

    view.rerender(form(localPopup, "Check this note"));
    const [localHint, localFeedback] = descriptionIds(localPopup);
    expect(localHint).toBe(hint);
    expect(localFeedback).not.toBe(feedback);
    expect(shadow.getElementById(localFeedback!)?.textContent).toBe("Server rejected this note");
    expect(document.getElementById(feedback!)).toBeNull();

    await act(async () => { ref.current!.clearValidate(); });
    view.rerender(form(outsidePopup));
    expect(descriptionIds(outsidePopup)).toEqual([hint]);
  } finally {
    view.unmount();
    host.remove();
    outsidePopup.remove();
  }
});
