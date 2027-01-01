import {Activity,createRef} from "react";
import {act,cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import Upload,{type UploadFileItem,type UploadInstance,type UploadProps} from "..";

afterEach(()=>{cleanup();vi.unstubAllGlobals();});

type RequestFn = NonNullable<UploadProps["request"]>;

const attachment:UploadFileItem={
  uid:"dispatch",
  file:new File(["ready"],"dispatch.txt",{type:"text/plain"}),
  name:"dispatch.txt",
  status:"ready",
  percent:0,
};

it("clears a paused guard on resume and ignores its late reply before a fresh retry",async()=>{
  const ref=createRef<UploadInstance>(),send=vi.fn<RequestFn>(async()=>({ok:true}));
  let allow!: (result:boolean)=>void;
  const beforeUpload=vi.fn()
    .mockImplementationOnce(()=>new Promise<boolean>(resolve=>{allow=resolve;}))
    .mockReturnValue(true);
  function view(mode:"visible"|"hidden"){
    return <Activity mode={mode}><Upload ref={ref} defaultValue={[attachment]} aria-label="Dispatch"
      autoUpload={false} beforeUpload={beforeUpload} request={send}/></Activity>;
  }
  const mounted=render(view("visible"));
  let pending!:Promise<void>;
  await act(async()=>{pending=ref.current!.submit();});
  expect(mounted.getByRole("group",{name:"Dispatch"}).getAttribute("aria-busy")).toBe("true");
  mounted.rerender(view("hidden"));
  mounted.rerender(view("visible"));
  expect(mounted.getByRole("group",{name:"Dispatch"}).getAttribute("aria-busy")).not.toBe("true");
  expect(ref.current!.getFiles()[0].status).toBe("canceled");
  await act(async()=>{allow(true);await pending;});
  expect(send).not.toHaveBeenCalled();
  await act(()=>ref.current!.retry(attachment));
  expect(send).toHaveBeenCalledOnce();
});

it("aborts a hidden request, restores a retryable row and ignores its stale callbacks",async()=>{
  const ref=createRef<UploadInstance>(),abort=vi.fn(),completed=vi.fn();
  const resolvers:Array<(value:Record<string, unknown> | void)=>void>=[];
  const request:RequestFn=(_file,{signal})=>new Promise((resolve,reject)=>{
    resolvers.push(resolve);
    signal.addEventListener("abort",()=>{
      abort();
      reject(new DOMException("Aborted","AbortError"));
    },{once:true});
  });
  function view(mode:"visible"|"hidden"){
    return <Activity mode={mode}><Upload ref={ref} defaultValue={[attachment]} aria-label="Dispatch"
      autoUpload={false} request={request} onSuccess={completed}/></Activity>;
  }
  const mounted=render(view("visible"));
  await act(async()=>{void ref.current!.submit();await Promise.resolve();await Promise.resolve();});
  expect(ref.current!.getFiles()[0].status).toBe("uploading");
  await act(async()=>{mounted.rerender(view("hidden"));});
  expect(abort).toHaveBeenCalledOnce();
  mounted.rerender(view("visible"));
  expect(ref.current!.getFiles()[0]).toMatchObject({status:"canceled",percent:0});
  let retryPending!:Promise<void>;
  await act(async()=>{retryPending=ref.current!.retry(attachment);await Promise.resolve();await Promise.resolve();});
  expect(resolvers).toHaveLength(2);
  await act(async()=>resolvers[0]!({stale:true}));
  expect(ref.current!.getFiles()[0].status).toBe("uploading");
  expect(completed).not.toHaveBeenCalled();
  await act(async()=>{resolvers[1]!({result:"new response"});await retryPending;});
  expect(ref.current!.getFiles()[0]).toMatchObject({status:"success",response:{result:"new response"}});
  expect(completed).toHaveBeenCalledOnce();
});

it("preserves an owner update made while the upload is hidden",async()=>{
  const ref=createRef<UploadInstance>(),abort=vi.fn(),changed=vi.fn();
  const sending={...attachment,status:"uploading" as const};
  const completed={...attachment,status:"success" as const,percent:100};
  const request:RequestFn=(_file,{signal})=>new Promise(()=>{
    signal.addEventListener("abort",abort,{once:true});
  });
  function view(mode:"visible"|"hidden",item:UploadFileItem){
    return <Activity mode={mode}><Upload ref={ref} value={[item]} autoUpload={false}
      request={request} onChange={changed}/></Activity>;
  }
  const mounted=render(view("visible",sending));
  await act(async()=>{void ref.current!.submit(sending);await Promise.resolve();await Promise.resolve();});
  changed.mockClear();
  mounted.rerender(view("hidden",sending));
  expect(abort).toHaveBeenCalledOnce();
  expect(changed).not.toHaveBeenCalled();
  mounted.rerender(view("visible",completed));
  expect(changed).not.toHaveBeenCalled();
  expect(ref.current!.getFiles()[0].status).toBe("success");
});

it.each(["direct", "popup"] as const)("keeps %s object URLs while hidden and revokes them on final removal", async editMode => {
  const revoke = vi.fn();
  vi.stubGlobal("URL", class extends URL {
    static createObjectURL() { return "blob:local-preview"; }
    static revokeObjectURL = revoke;
  });
  const ref = createRef<UploadInstance>();
  const draw = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <Upload ref={ref} aria-label="Local image" editMode={editMode} defaultOpen
      autoUpload={false} listType="picture" />
  </Activity>;
  const view = render(draw("visible"));
  const scope = editMode === "direct" ? view.container : view.getByRole("dialog");
  await act(async () => {
    fireEvent.change(scope.querySelector("input[type=file]")!, {
      target: { files: [new File(["image"], "dispatch.png", { type: "image/png" })] },
    });
  });
  if (editMode !== "direct") {
    await act(async () => fireEvent.click(within(scope as HTMLElement).getByRole("button", { name: "确认" })));
  }
  expect(ref.current!.getFiles()[0].url).toBe("blob:local-preview");
  view.rerender(draw("hidden"));
  expect(revoke).not.toHaveBeenCalled();
  view.rerender(draw("visible"));
  expect(ref.current!.getFiles()[0].thumbnailUrl).toBe("blob:local-preview");
  expect(revoke).not.toHaveBeenCalled();

  view.rerender(draw("hidden"));
  await act(async () => view.unmount());
  expect(revoke).toHaveBeenCalledExactlyOnceWith("blob:local-preview");
});

it("retains the open preview's URL lease across a temporary hide", async () => {
  const revoke = vi.fn();
  vi.stubGlobal("URL", class extends URL {
    static createObjectURL() { return "blob:open-preview"; }
    static revokeObjectURL = revoke;
  });
  const ref = createRef<UploadInstance>();
  const draw = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <Upload ref={ref} editMode="direct" autoUpload={false} listType="picture" />
  </Activity>;
  const view = render(draw("visible"));
  await act(async () => {
    fireEvent.change(view.container.querySelector("input[type=file]")!, {
      target: { files: [new File(["image"], "dispatch.png", { type: "image/png" })] },
    });
  });
  const item = ref.current!.getFiles()[0];
  act(() => ref.current!.preview(item));
  view.rerender(draw("hidden"));
  view.rerender(draw("visible"));
  expect(document.querySelector("[data-image-preview-image]")?.getAttribute("src")).toBe(item.url);
  await act(() => ref.current!.remove(item));
  expect(revoke).not.toHaveBeenCalled();
  act(() => ref.current!.closePreview());
  expect(revoke).toHaveBeenCalledExactlyOnceWith("blob:open-preview");
});
