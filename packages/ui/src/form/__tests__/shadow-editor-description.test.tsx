import { createRef } from "react";
import { act, render, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { Form, type FormInstance } from "../Form";
import { Slider } from "../../slider";

it.each(["open", "closed"] as const)("keeps deferred slider descriptions local to the control root (%s shadow root)", async mode => {
  const host = document.createElement("div");
  const shadow = host.attachShadow({ mode });
  const mount = document.createElement("div");
  const localPopup = document.createElement("div");
  shadow.append(mount, localPopup);
  document.body.append(host);
  const form = createRef<FormInstance>();
  const model = { budget: [20, 60] };
  const contents = (popupContainer: HTMLElement, help?: string) => (
    <Form ref={form} model={model}>
      <p id="budget-hint">Budget for this quarter</p>
      <Form.Item field="budget" label="Budget" validateStatus={help ? "danger" : undefined} help={help}>
        <Slider open editMode="popup" popupContainer={popupContainer} range showInput showTooltip={false}
          aria-describedby="budget-hint" ariaLabel={["Minimum budget", "Maximum budget"]} />
      </Form.Item>
    </Form>
  );
  const view = render(contents(document.body, "Check this range"), { container: mount });
  function check(root: Document | ShadowRoot, message?: string) {
    const dialog = root.querySelector<HTMLElement>('[role="dialog"]')!;
    expect(dialog).toBeTruthy();
    const controls = within(dialog);
    const described = [...controls.getAllByRole("slider"), ...Array.from(dialog.querySelectorAll("input"))];
    expect(described).toHaveLength(4);
    const references = described.map(control => control.getAttribute("aria-describedby")?.split(/\s+/) ?? []);
    for (const ids of references) {
      expect(ids[0]).toBe("budget-hint");
      const feedback = ids.slice(1).map(id => root.getElementById(id));
      expect(feedback.map(element => element?.textContent)).toEqual(message ? [message] : []);
      const mirrors = root === document ? feedback : [];
      expect(mirrors.map(element => element?.hidden)).toEqual(message && root === document ? [true] : []);
      expect(mirrors.some(element => element?.hasAttribute("role"))).toBe(false);
    }
    return references[0]?.[1];
  }
  try {
    const initial = check(document, "Check this range");
    await act(async () => { form.current!.setFields({ budget: { message: "Server rejected this range" } }); });
    expect(check(document, "Server rejected this range")).toBe(initial);
    view.rerender(contents(localPopup, "Check this range"));
    expect(check(shadow, "Server rejected this range")).not.toBe(initial);
    view.rerender(contents(document.body, "Check this range"));
    expect(check(document, "Server rejected this range")).toBe(initial);
    await act(async () => { form.current!.clearValidate(); });
    check(document, "Check this range");
    view.rerender(contents(document.body));
    check(document);
    expect(initial && document.getElementById(initial)).toBeNull();
  } finally {
    view.unmount();
    host.remove();
  }
});
