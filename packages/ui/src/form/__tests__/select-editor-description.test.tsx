import { createRef } from "react";
import { act, render, waitFor } from "@testing-library/react";
import { expect, it } from "vitest";
import { Select } from "../../select";
import { Form, type FormInstance } from "../index";

it("keeps Form feedback on the focused Select search input across editor roots", async () => {
  const host = document.body.appendChild(document.createElement("div"));
  const shadow = host.attachShadow({mode: "closed"});
  const mount = shadow.appendChild(document.createElement("div"));
  const inlinePopup = shadow.appendChild(document.createElement("div"));
  const portaledPopup = document.body.appendChild(document.createElement("div"));
  for (const root of [inlinePopup, portaledPopup]) {
    const hint = root.appendChild(document.createElement("p"));
    hint.id = "route-format";
    hint.textContent = "Search by route name";
  }
  const form = createRef<FormInstance>();
  const model = {route: "north"};
  const renderForm = (popupContainer: HTMLElement, help?: string) => <Form ref={form} model={model}>
    <Form.Item field="route" label="Delivery route" help={help}>
      <Select open editMode="popup" filterable popupContainer={popupContainer}
        options={[{label: "North gate", value: "north"}]} aria-describedby="route-format" />
    </Form.Item>
  </Form>;
  const view = render(renderForm(portaledPopup, "Check the route"), {container: mount});

  function editorInput(container: HTMLElement) {
    return container.querySelector<HTMLInputElement>('[role="dialog"] input')!;
  }
  function descriptionIds(container: HTMLElement) {
    return editorInput(container).getAttribute("aria-describedby")?.split(" ") ?? [];
  }

  try {
    const search = editorInput(portaledPopup);
    expect(search).toBeTruthy();
    await waitFor(() => expect(document.activeElement).toBe(search));
    const [hintId, mirroredId] = descriptionIds(portaledPopup);
    expect(hintId).toBe("route-format");
    expect(document.getElementById(mirroredId!)?.textContent).toBe("Check the route");
    expect(document.getElementById(mirroredId!)?.hidden).toBe(true);

    await act(async () => { form.current!.setFields({route: {message: "Choose an available route"}}); });
    expect(descriptionIds(portaledPopup)).toEqual([hintId, mirroredId]);
    expect(document.getElementById(mirroredId!)?.textContent).toBe("Choose an available route");
    expect(document.activeElement).toBe(search);

    view.rerender(renderForm(inlinePopup, "Check the route"));
    const [localHint, localId] = descriptionIds(inlinePopup);
    expect(localHint).toBe(hintId);
    expect(localId).not.toBe(mirroredId);
    expect(shadow.getElementById(localId!)?.textContent).toBe("Choose an available route");
    expect(document.getElementById(mirroredId!)).toBeNull();

    await act(async () => { form.current!.clearValidate(); });
    view.rerender(renderForm(portaledPopup));
    expect(descriptionIds(portaledPopup)).toEqual([hintId]);
  } finally {
    view.unmount();
    host.remove();
    portaledPopup.remove();
  }
});
