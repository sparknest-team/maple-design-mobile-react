import {createRef, useLayoutEffect} from "react";
import {createPortal} from "react-dom";
import {act, cleanup, fireEvent, render, screen} from "@testing-library/react";
import {afterEach, expect, it, vi} from "vitest";
import {Form, type FormInstance, type FormFieldController} from "../index";

afterEach(cleanup);

function Probe({name}:{name:string}) {
  const {form} = Form.useForm();
  return <output aria-label={name}>{JSON.stringify(form && [
    form.id, form.layout, form.model?.code, form.size, form.readonly, form.layoutOptions.maxLabelWidth,
  ])}</output>;
}

it("reads the nearest form through an item and through a portal", () => {
  render(<><Probe name="outside"/><Form id="outer" layout="horizontal" model={{code:"A"}} size="lg" readOnly>
    <Form.Item size="xs" readOnly={false}><Probe name="parent"/></Form.Item>
    {createPortal(<Form id="inner" model={{code:"B"}} size="sm"><Probe name="child"/></Form>,document.body)}
  </Form></>);
  expect(screen.getByLabelText("outside").textContent).toBe("");
  expect(JSON.parse(screen.getByLabelText("parent").textContent!)).toEqual(["outer","horizontal","A","lg",true,0]);
  expect(JSON.parse(screen.getByLabelText("child").textContent!)).toEqual(["inner","vertical","B","sm",null,0]);
});

it("registers external controllers once and cleans up label widths and stale validation callbacks", async () => {
  const ref = createRef<FormInstance>();
  const field: FormFieldController = {
    field:"custom", validate:vi.fn(async () => undefined), clearValidate:vi.fn(), resetField:vi.fn(), setField:vi.fn(),
  };
  function Custom() {
    const {form} = Form.useForm();
    const register = form?.registerField, set = form?.setLabelWidth, remove = form?.removeLabelWidth;
    useLayoutEffect(() => {
      const key = Symbol("label");
      const unregister = register!(field);
      register!(field)();
      set!(72,key);
      set!(-10,key);
      return () => {remove!(key);unregister();unregister();};
    },[register,set,remove]);
    return null;
  }
  const tree = (visible:boolean) => <Form ref={ref}><Probe name="state"/>{visible && <Custom/>}</Form>;
  const view = render(tree(true));
  expect(JSON.parse(screen.getByLabelText("state").textContent!).at(-1)).toBe(72);
  await ref.current!.validateField("custom");
  expect(field.validate).toHaveBeenCalledTimes(1);
  act(()=>{ ref.current!.resetFields("custom");ref.current!.setFields({custom:{value:"X"}});ref.current!.clearValidate("custom"); });
  expect(field.resetField).toHaveBeenCalledTimes(1);
  expect(field.setField).toHaveBeenCalledWith({value:"X"});
  expect(field.clearValidate).toHaveBeenCalledTimes(1);
  let finish!: () => void;
  vi.mocked(field.validate).mockImplementationOnce(()=>new Promise(resolve=>{finish=()=>resolve(undefined);}));
  const notify = vi.fn();
  const pending = ref.current!.validate(notify);
  view.rerender(tree(false));
  finish();await pending;
  expect(notify).not.toHaveBeenCalled();
  expect(JSON.parse(screen.getByLabelText("state").textContent!).at(-1)).toBe(0);
  await ref.current!.validateField("custom");
  expect(field.validate).toHaveBeenCalledTimes(2);
});

it("routes same-name external fields to their respective forms across portals", async () => {
  const outer = createRef<FormInstance>(), inner = createRef<FormInstance>();
  const outerValidate = vi.fn(async () => undefined), innerValidate = vi.fn(async () => undefined);
  function Field({validate}:{validate:FormFieldController["validate"]}) {
    const register = Form.useForm().form?.registerField;
    useLayoutEffect(() => register?.({field:"code",validate,clearValidate(){},resetField(){}}), [register,validate]);
    return null;
  }
  render(<Form ref={outer}><Field validate={outerValidate}/>
    {createPortal(<Form ref={inner}><Field validate={innerValidate}/></Form>,document.body)}
  </Form>);
  await inner.current!.validateField("code");
  expect(innerValidate).toHaveBeenCalledTimes(1);
  expect(outerValidate).not.toHaveBeenCalled();
  await outer.current!.validateField("code");
  expect(outerValidate).toHaveBeenCalledTimes(1);
  expect(innerValidate).toHaveBeenCalledTimes(1);
});

it("invalidates a pending submit without discarding a newer explicit validation", async () => {
  const ref = createRef<FormInstance>();
  const submitted = vi.fn(), validated = vi.fn();
  const completions: Array<() => void> = [];
  function Field() {
    const {registerField, invalidateSubmitInputs} = Form.useForm().form!;
    useLayoutEffect(() => registerField({
      field: "code", clearValidate() {}, resetField() {},
      validate: () => new Promise(resolve => completions.push(() => resolve(undefined))),
    }), [registerField]);
    return <button type="button" onClick={invalidateSubmitInputs}>Change input</button>;
  }
  render(<Form ref={ref} onSubmit={submitted}><Field/></Form>);
  const changed = screen.getByRole("button", {name: "Change input"});
  fireEvent.submit(ref.current!);
  fireEvent.click(changed);
  await act(async () => completions.shift()!());
  expect(submitted).not.toHaveBeenCalled();

  fireEvent.submit(ref.current!);
  const manual = ref.current!.validateField("code", validated);
  fireEvent.click(changed);
  await act(async () => { completions.splice(0).forEach(finish => finish()); await manual; });
  expect(submitted).not.toHaveBeenCalled();
  expect(validated).toHaveBeenCalledExactlyOnceWith(undefined);
});

it("isolates each validation result from a custom controller's reusable error", async () => {
  const ref = createRef<FormInstance>();
  const error = {field: "code", label: "Code", value: "", message: "Required", type: "required", isRequiredError: true};
  function Field() {
    const {registerField} = Form.useForm().form!;
    useLayoutEffect(() => registerField({
      field: "code", validate: async () => error, clearValidate() {}, resetField() {},
    }), [registerField]);
    return null;
  }
  render(<Form ref={ref}><Field/></Form>);
  const first = await ref.current!.validate();
  first!.code.message = "Translated message";
  expect(error.message).toBe("Required");
  const next = await ref.current!.validateField("code");
  expect(next!.code.message).toBe("Required");
  expect(next!.code).not.toBe(error);
});
