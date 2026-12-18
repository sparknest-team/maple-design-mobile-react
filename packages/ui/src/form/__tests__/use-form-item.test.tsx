import { useState } from "react";
import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Form, FormItem, useFormItem, type UseFormItemOptions } from "../index";

afterEach(cleanup);

function Probe(props: UseFormItemOptions) {
  const state = useFormItem(props);
  return <output>{JSON.stringify([state.mergedDisabled, state.mergedReadonly, state.mergedSize,
    state.mergedStatus ?? null, state.hasOuterLabel, !!state.formItem, Object.keys(state.eventHandlers).length])}</output>;
}

it("resolves overrides, form-only context, and opting out of item injection", () => {
  expect(Form.Item.useFormItem).toBe(useFormItem);
  expect(Form.useFormItem).toBe(FormItem.useFormItem);
  const view = render(<Form disabled readOnly size="lg"><Probe formSize="xs"/></Form>);
  const state = () => JSON.parse(screen.getByRole("status").textContent!);
  expect(state()).toEqual([true,true,"xs",null,false,false,0]);
  const tree = (options:UseFormItemOptions) => <Form disabled size="lg">
    <FormItem label="Code" readOnly validateStatus="danger"><Probe {...options}/></FormItem></Form>;
  view.rerender(tree({formSize:"xs",disabled:false}));
  expect(state()).toEqual([false,true,"lg","danger",true,true,5]);
  view.rerender(tree({uninject:true,formSize:"xs",status:"default"}));
  expect(state()).toEqual([false,false,"xs","default",false,false,0]);
});

it("validates a custom control on blur and reports recovery after editing", async () => {
  function Field({value,update}:{value:string;update:(text:string)=>void}) {
    const state = useFormItem();
    return <input aria-label="Code" value={value} onChange={event=>{
      update(event.target.value);
      state.eventHandlers.onChange?.(event);
    }} onBlur={state.eventHandlers.onBlur} aria-invalid={state.mergedStatus === "danger"}
      data-error={state.errorMessage} data-feedback={state.feedback}/>;
  }
  function Example() {
    const [value,update] = useState("");
    return <Form model={{code:value}}><Form.Item field="code" feedback validateTrigger="blur"
      rules={text=>!!text || "Enter a code"}><Field value={value} update={update}/></Form.Item></Form>;
  }
  render(<Example/>);
  const field = screen.getByRole("textbox");
  fireEvent.blur(field);
  await waitFor(()=>expect(field.getAttribute("data-error")).toBe("Enter a code"));
  expect(field.getAttribute("data-feedback")).toBe("danger");
  fireEvent.change(field,{target:{value:"A01"}});
  expect(field.getAttribute("aria-invalid")).toBe("true");
  fireEvent.blur(field);
  await waitFor(()=>expect(field.getAttribute("aria-invalid")).toBe("false"));
  expect(field.getAttribute("data-error")).toBe("");
});
