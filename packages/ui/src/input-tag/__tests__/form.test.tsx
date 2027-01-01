import { createRef, useState, type RefObject } from "react";
import { flushSync } from "react-dom";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Form, type FormInstance } from "../../form";
import { InputTag, type InputTagInstance } from "..";
import { TagField } from "../TagField";
import type { InputTagValue } from "../SelectedTags";

afterEach(cleanup);

it("associates the native input with its label and validates the committed tag model", async () => {
  const user = userEvent.setup();
  const changed = vi.fn(), cleared = vi.fn();
  function Example() {
    const [tags,setTags] = useState<InputTagValue>(["Paris"]);
    return <Form model={{tags}}>
      <span id="help-tags">Enter a city</span>
      <Form.Item label="Cities" field="tags" validateTrigger={["clear","blur"]} rules={(value:unknown)=>(Array.isArray(value) && value.length > 0) || "Add a city"}>
        <TagField value={tags} clearable aria-invalid={false} aria-describedby="help-tags"
          onChange={value=>{changed(value);setTags(value);}} onClear={cleared}
          renderClearIcon={({buttonProps})=><button {...buttonProps}>Erase</button>}/>
      </Form.Item>
    </Form>;
  }
  render(<Example/>);
  const input = screen.getByRole("textbox",{name:"Cities"});
  await user.click(input);
  await user.click(screen.getByText("Erase"));
  expect(document.activeElement).toBe(input);
  expect(changed.mock.calls).toEqual([[[]]]);
  expect(cleared).toHaveBeenCalledTimes(1);
  const error = await screen.findByText("Add a city");
  const ids = input.getAttribute("aria-describedby")!.split(" ");
  expect(ids).toContain("help-tags");
  expect(ids.some(id=>document.getElementById(id)?.contains(error))).toBe(true);
  expect(input.getAttribute("aria-invalid")).toBe("true");
  await user.type(input,"Rome{Enter}");
  await user.tab();
  await waitFor(()=>expect(screen.queryByText("Add a city")).toBeNull());
  expect(input.getAttribute("aria-invalid")).toBe("false");
  expect(changed.mock.calls).toEqual([[[]],[["Rome"]]]);
});

it("inherits disabled and read-only state and recognizes a configured single empty value", async () => {
  const user = userEvent.setup();
  const clearValue = vi.fn(()=>"none");
  function field(disabled:boolean,readOnly:boolean) {
    return <Form model={{}} disabled={disabled} readOnly={readOnly}>
      <TagField aria-label="City" multiple={false} defaultValue="Paris" emptyValue={clearValue} emptyValues={["none"]}
        clearable renderClearIcon={({buttonProps})=><button {...buttonProps}>Erase</button>}/>
    </Form>;
  }
  const view = render(field(true,false));
  const input = screen.getByRole("textbox",{name:"City"}) as HTMLInputElement;
  expect(input.disabled).toBe(true);
  expect(screen.queryByText("Erase")).toBeNull();
  view.rerender(field(false,true));
  expect(input.readOnly).toBe(true);
  expect(screen.queryByText("Erase")).toBeNull();
  view.rerender(field(false,false));
  await user.click(screen.getByText("Erase"));
  expect(clearValue).toHaveBeenCalledTimes(1);
  expect(screen.queryByText("none")).toBeNull();
  expect(screen.queryByText("Erase")).toBeNull();
});

it("uses the effective status in a direct field and isolates popup draft from outer Form.Item status", () => {
  const field = (mode: "direct" | "popup", status?: "danger" | "default", ref?: RefObject<InputTagInstance | null>) => (
    <Form.Item validateStatus="danger" help="Check the tags">
      <InputTag ref={ref} editMode={mode} status={status} aria-label="Tags" aria-invalid="grammar" />
    </Form.Item>
  );
  const direct = render(field("direct"));
  const directInput = screen.getByRole("textbox", { name: "Tags" });
  expect(directInput.getAttribute("aria-invalid")).toBe("true");
  expect(directInput.closest(".mp-field-decorator--status-danger")).toBeTruthy();

  direct.rerender(field("direct", "default"));
  expect(directInput.getAttribute("aria-invalid")).toBe("grammar");
  expect(directInput.closest(".mp-field-decorator--status-danger")).toBeNull();
  expect(directInput.getAttribute("aria-describedby")).toBeTruthy();
  direct.unmount();

  const ref = createRef<InputTagInstance>();
  const draft = render(field("popup", undefined, ref));
  act(() => ref.current?.focus());
  const draftInput = screen.getByRole("textbox", { name: "Tags" });
  expect(draftInput.getAttribute("aria-invalid")).toBe("grammar");
  expect(draftInput.closest(".mp-field-decorator--status-danger")).toBeNull();
  expect(draftInput.getAttribute("aria-describedby")).toBeTruthy();

  draft.rerender(field("popup", "danger", ref));
  expect(draftInput.getAttribute("aria-invalid")).toBe("true");
  expect(draftInput.closest(".mp-field-decorator--status-danger")).toBeTruthy();
});

it("keeps the popup's native tag input described by current form feedback in its own DOM root", async () => {
  const form = createRef<FormInstance>();
  const host = document.createElement("div");
  const shadow = host.attachShadow({ mode: "closed" });
  const container = document.createElement("div");
  const popup = document.createElement("div");
  const hint = document.createElement("p");
  hint.id = "tag-format";
  hint.textContent = "Enter one city at a time";
  popup.append(hint);
  shadow.append(container);
  document.body.append(host, popup);

  const model = { tags: ["Paris"] };
  const field = (help?: string) => <Form ref={form} model={model}>
    <Form.Item field="tags" label="Cities" help={help}>
      <InputTag open editMode="popup" value={model.tags} popupContainer={popup}
        aria-label="Cities" aria-describedby={"tag-format\ttag-format"}/>
    </Form.Item>
  </Form>;
  const view = render(field("Check the tags"), { container });
  try {
    const input = popup.querySelector<HTMLInputElement>('[role="dialog"] input')!;
    const descriptions = () => input.getAttribute("aria-describedby")?.split(" ");
    const feedback = descriptions()?.at(1);
    expect(descriptions()).toEqual([hint.id, feedback]);
    expect(document.getElementById(feedback!)?.textContent).toBe("Check the tags");
    expect(document.getElementById(feedback!)?.hidden).toBe(true);
    expect(document.activeElement).toBe(input);

    await act(async () => { form.current!.setFields({ tags: { message: "Server rejected these tags" } }); });
    expect(descriptions()).toEqual([hint.id, feedback]);
    expect(document.getElementById(feedback!)?.textContent).toBe("Server rejected these tags");
    expect(document.activeElement).toBe(input);

    await act(async () => { form.current!.clearValidate(); });
    view.rerender(field());
    expect(descriptions()).toEqual([hint.id]);
    expect(document.getElementById(feedback!)).toBeNull();
  } finally {
    view.unmount();
    host.remove();
    popup.remove();
  }
});

it.each(["replace", "lock", "fieldset", "unmount", "unchanged"] as const)(
  "checks the live InputTag before publishing a clear result after %s",
  action => {
    const changed = vi.fn(), cleared = vi.fn();
    const emptyValue = vi.fn(() => {
      if (action === "fieldset") {
        view.getByTestId("field-group").setAttribute("disabled", "");
      } else {
        flushSync(() => view.rerender(draw(true)));
      }
      return [];
    });
    const draw = (revised: boolean) => (
      <fieldset data-testid="field-group">
        {(!revised || action !== "unmount") && <InputTag editMode="direct" clearable aria-label="Destinations"
          value={[revised && action === "replace" ? { value: "south", label: "South" } : { value: "north", label: "North" }]}
          readOnly={revised && action === "lock"} onChange={changed} onClear={cleared} emptyValue={emptyValue} />}
      </fieldset>
    );
    const view = render(draw(false));
    fireEvent.click(view.getByRole("button", { name: /^(清空|Clear)$/i }));
    expect(emptyValue).toHaveBeenCalledOnce();
    expect(changed.mock.calls.map(([v]) => v)).toEqual(action === "unchanged" ? [[]] : []);
    expect(cleared).toHaveBeenCalledTimes(action === "unchanged" ? 1 : 0);
  },
);

it("keeps the replacement popup draft when an InputTag clear factory updates the owner", () => {
  const changed = vi.fn(), cleared = vi.fn();
  const emptyValue = vi.fn(() => {
    flushSync(() => view.rerender(draw(["South"])));
    return [];
  });
  const draw = (value: string[]) => <InputTag editMode="popup" open clearable value={value}
    aria-label="Destinations" onChange={changed} onClear={cleared} emptyValue={emptyValue} />;
  const view = render(draw(["North"]));
  fireEvent.click(view.getByRole("button", { name: /^(清空|Clear)$/i }));
  expect(emptyValue).toHaveBeenCalledOnce();
  expect(changed).not.toHaveBeenCalled();
  expect(cleared).not.toHaveBeenCalled();
  expect(view.getByRole("dialog").textContent).toContain("South");
});
