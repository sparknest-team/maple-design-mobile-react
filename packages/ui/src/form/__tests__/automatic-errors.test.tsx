import {createRef} from "react";
import {act,cleanup,fireEvent,render,waitFor} from "@testing-library/react";
import {afterEach,expect,it,onTestFinished,vi} from "vitest";
import {Form,type FormInstance} from "..";
import {Input} from "../../input";

afterEach(cleanup);

it("discards a pending submission when a nested value changes in the same model object", async () => {
  const ref = createRef<FormInstance>(), submitted = vi.fn(), failed = vi.fn();
  const model = { person: { name: "Ada" } };
  let release!: () => void;
  const pending = new Promise<void>(resolve => { release = resolve; });
  const rule = async (value: string) => {
    if (value !== "Ada") return true;
    await pending;
    return "Ada is unavailable";
  };
  const draw = () => <Form ref={ref} model={model} onSubmit={submitted} onSubmitFailed={failed}>
    <Form.Item field="person.name" label="Name" validateTrigger={[]} rules={rule} feedback><Input /></Form.Item>
  </Form>;
  const view = render(draw());
  fireEvent.submit(ref.current!);
  model.person.name = "Grace";
  view.rerender(draw());
  await act(async () => { release(); await pending; });

  expect(submitted).not.toHaveBeenCalled();
  expect(failed).not.toHaveBeenCalled();
  expect(view.queryByText("Ada is unavailable")).toBeNull();
  await act(async () => { fireEvent.submit(ref.current!); });
  expect(submitted).toHaveBeenCalledExactlyOnceWith({ values: model, errors: undefined }, expect.anything());
});

it.each([false, true])("discards a submission if editing opens during validation (closed before resolution: %s)", async closeEarly => {
  const ref = createRef<FormInstance>(), submitted = vi.fn(), failed = vi.fn();
  const model = { name: "Ada" };
  let release!: () => void;
  const pending = new Promise<void>(resolve => { release = resolve; });
  const rule = async () => { await pending; return true; };
  const draw = (open: boolean) => <Form ref={ref} model={model} onSubmit={submitted} onSubmitFailed={failed}>
    <Form.Item field="name" label="Name" validateTrigger={[]} rules={rule}>
      <Input editMode="popup" open={open} />
    </Form.Item>
  </Form>;
  const view = render(draw(false));
  fireEvent.submit(ref.current!);
  view.rerender(draw(true));
  if (closeEarly) view.rerender(draw(false));
  await act(async () => { release(); await pending; });
  expect(submitted).not.toHaveBeenCalled();
  expect(failed).not.toHaveBeenCalled();
  if (!closeEarly) view.rerender(draw(false));
  await act(async () => { fireEvent.submit(ref.current!); });
  expect(submitted).toHaveBeenCalledTimes(1);
});

const modes=["blur-throw","blur-reject","submit-throw","submit-reject"] as const;
it.each(modes.flatMap(mode=>[false,true].map(noStyle=>[mode,noStyle] as const)))("reports automatic validation %s in the owning window and recovers (noStyle: %s)",async(mode,noStyle)=>{
  const frame=document.body.appendChild(document.createElement("iframe"));
  const owner=frame.contentDocument!,report=vi.fn();
  Object.defineProperty(frame.contentWindow!,"reportError",{configurable:true,value:report});
  const cause=new Error("Validation service unavailable");
  let fail=true;
  const rule=()=>{
    if(fail) {
      if(mode.endsWith("reject"))return Promise.reject(cause);
      throw cause;
    }
    return true;
  };
  const ref=createRef<FormInstance>(),submit=vi.fn(),failed=vi.fn();
  const view=render(<Form ref={ref} model={{name:"Ada"}} onSubmit={submit} onSubmitFailed={failed}>
    <Form.Item field="name" noStyle={noStyle} rules={rule} validateTrigger="blur" feedback><Input/></Form.Item>
  </Form>,{container:owner.body.appendChild(owner.createElement("div"))});
  onTestFinished(()=>{view.unmount();frame.remove();});
  if(mode.startsWith("blur"))fireEvent.blur(view.getByRole("textbox"));
  else fireEvent.submit(ref.current!);
  await waitFor(()=>expect(report).toHaveBeenCalledExactlyOnceWith(cause));
  expect(submit).not.toHaveBeenCalled();
  expect(failed).not.toHaveBeenCalled();
  fail=false;
  await act(async()=>fireEvent.submit(ref.current!));
  expect(submit).toHaveBeenCalledTimes(1);
  expect(failed).not.toHaveBeenCalled();
});

it.each(["rule","field"] as const)("ignores an obsolete submission after replacing its %s",async replacement=>{
  const ref=createRef<FormInstance>(),submitted=vi.fn(),started=vi.fn();
  const model={name:"Ada"};
  let release!:()=>void;
  const pending=new Promise<void>(resolve=>{release=resolve;});
  const oldRule=async()=>{started();await pending;return "Obsolete validation";};
  const freshRule=()=>true;
  const draw=(changed:boolean)=><Form ref={ref} model={model} onSubmit={submitted}>
    {!(changed && replacement==="field") && <Form.Item field="name" label="Name" validateTrigger={[]}
      rules={changed ? freshRule : oldRule}><Input/></Form.Item>}
  </Form>;
  const view=render(draw(false));
  fireEvent.submit(ref.current!);
  await waitFor(()=>expect(started).toHaveBeenCalledOnce());
  view.rerender(draw(true));
  fireEvent.submit(ref.current!);
  await waitFor(()=>expect(submitted).toHaveBeenCalledTimes(1));
  await act(async()=>{release();await pending;});
  expect(submitted).toHaveBeenCalledTimes(1);
  expect(submitted.mock.calls[0]?.[0]).toEqual({values:model,errors:undefined});
  expect(view.queryByText("Obsolete validation")).toBeNull();
});

it("discards a pending submit when its rule changes in place", async () => {
  const ref = createRef<FormInstance>();
  const submit = vi.fn();
  const started = vi.fn();
  const model = {name: "Ada"};
  let release!: () => void;
  const pending = new Promise<void>(resolve => { release = resolve; });
  const rules = [async (): Promise<string | true> => {
    started();
    await pending;
    return "Obsolete validation";
  }];
  const draw = () => <Form ref={ref} model={model} onSubmit={submit}>
    <Form.Item field="name" label="Name" rules={rules} validateTrigger={[]} feedback><Input /></Form.Item>
  </Form>;
  const view = render(draw());
  fireEvent.submit(ref.current!);
  await waitFor(() => expect(started).toHaveBeenCalledOnce());
  expect(view.container.querySelector(".mp-input-feedback--validating")).toBeTruthy();
  rules[0] = async () => true;
  view.rerender(draw());
  expect(view.container.querySelector(".mp-input-feedback--validating")).toBeNull();
  await act(async () => { release(); await pending; });
  expect(submit).not.toHaveBeenCalled();
  expect(view.queryByText("Obsolete validation")).toBeNull();
  await act(async () => { fireEvent.submit(ref.current!); });
  expect(submit).toHaveBeenCalledExactlyOnceWith({values: model, errors: undefined}, expect.anything());
});
