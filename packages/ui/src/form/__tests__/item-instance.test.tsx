import { createRef, useState } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Form, FormItem, type FormItemInstance } from "../index";
import { Input } from "../../input";

afterEach(cleanup);

it("validates and resets one field on the existing DOM ref", async () => {
  const ref = createRef<FormItemInstance>();
  const notify = vi.fn();
  function Example() {
    const [model, update] = useState({code:"ABC", branch:"North"});
    return <Form model={model} onModelChange={next=>update(next as typeof model)}>
      <Form.Item ref={ref} field="code" label="Code" rules={value=>!!value || "Missing code"} onValidate={notify}>
        <Input value={model.code} onChange={code=>update({...model,code:code ?? ""})}/>
      </Form.Item>
      <input aria-label="Branch" value={model.branch} onChange={e=>update({...model,branch:e.target.value})}/>
    </Form>;
  }
  render(<Example/>);
  expect(ref.current).toBeInstanceOf(HTMLDivElement);
  const code = screen.getByRole<HTMLInputElement>("textbox",{name:"Code"});
  const branch = screen.getByRole<HTMLInputElement>("textbox",{name:"Branch"});
  fireEvent.change(branch,{target:{value:"East"}});
  fireEvent.change(code,{target:{value:""}});
  await act(async () => expect(await ref.current!.validate()).toMatchObject({field:"code",message:"Missing code"}));
  expect(notify.mock.calls).toEqual([[false]]);
  act(()=>ref.current!.resetValidation());
  expect(code.value).toBe("");
  expect(screen.queryByText("Missing code")).toBeNull();
  act(()=>ref.current!.reset());
  expect(code.value).toBe("ABC");
  expect(branch.value).toBe("East");
  await act(async () => expect(await ref.current!.validate()).toBeUndefined());
  expect(notify.mock.calls).toEqual([[false],[true]]);
});

it("returns a superseded standalone result without notifying after clear or unmount", async () => {
  let finish!: (value:string) => void;
  const rule = () => new Promise<string>(resolve=>{finish=resolve});
  const notify = vi.fn();
  const ref = createRef<FormItemInstance>();
  const view = render(<FormItem ref={ref} rules={rule} onValidate={notify}/>);
  let pending!: ReturnType<FormItemInstance["validate"]>;
  act(()=>{pending=ref.current!.validate();ref.current!.clearValidate();});
  await act(async ()=>{finish("Old");expect(await pending).toMatchObject({message:"Old"});});
  expect(notify).not.toHaveBeenCalled();
  expect(screen.queryByText("Old")).toBeNull();
  act(()=>{pending=ref.current!.validate();});
  view.unmount();
  finish("Unmounted");
  await expect(pending).resolves.toMatchObject({message:"Unmounted"});
  expect(notify).not.toHaveBeenCalled();
  expect(ref.current).toBeNull();
});

it("cancels only the owning item's open draft even when two items have the same field", () => {
  const first = createRef<FormItemInstance>();
  render(<Form model={{code:"A"}}>
    <Form.Item ref={first} field="code"><Input ariaLabel="First" value="A" editMode="popup" defaultOpen/></Form.Item>
    <Form.Item field="code"><Input ariaLabel="Second" value="A" editMode="popup" defaultOpen/></Form.Item>
  </Form>);
  expect(screen.getAllByRole("dialog")).toHaveLength(2);
  act(()=>first.current!.resetField());
  expect(screen.queryByRole("dialog",{name:"First"})).toBeNull();
  expect(screen.getByRole("dialog",{name:"Second"})).toBeDefined();
});
