import {flushSync} from "react-dom";
import {useState} from "react";
import type {UploadFileItem} from "../interfaces";
import type {UploadProps} from "../Upload";
import {act,cleanup,renderHook} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {useUploader} from "../use-uploader";
afterEach(()=>{cleanup();vi.unstubAllGlobals();});
function file(name:string){return new File(["abc"],name,{type:"text/plain"});}
type RequestFn = NonNullable<UploadProps["request"]>;

it("serializes selections and validates the transformed files against the live queue",async()=>{
  let release!:(file:File)=>void;
  const first=file("first.tmp"),second=file("next.txt"),converted=file("first.txt");
  const beforeRead=vi.fn().mockImplementationOnce(()=>new Promise<File>(done=>{release=done;})).mockReturnValue(true);
  const rejected=vi.fn(),exceed=vi.fn(),read=vi.fn();
  const {result}=renderHook(()=>useUploader({beforeRead,accept:".txt",maxFiles:1,resolveType:"file",onRead:read,onRejected:rejected,onExceed:exceed}));
  await act(async()=>{
    const one=result.current.addFiles([first]),two=result.current.addFiles([second]);
    await Promise.resolve();
    expect(beforeRead).toHaveBeenCalledTimes(1);
    release(converted);
    await Promise.all([one,two]);
  });
  expect(result.current.fileList.map(item=>item.file)).toEqual([converted]);
  expect(read).toHaveBeenCalledOnce();
  expect(rejected).toHaveBeenCalledWith([{file:second,reason:"max-files"}]);
  expect(exceed).toHaveBeenCalledOnce();
});

it("lets a new selection finish after reset while the original beforeAdd is still pending",async()=>{
  let release!:(files:File[])=>void;
  const old=file("old.txt"),fresh=file("new.txt");
  const guard=vi.fn().mockImplementationOnce(()=>new Promise<File[]>(done=>{release=done;})).mockImplementation(files=>files);
  const read=vi.fn();
  const {result}=renderHook(()=>useUploader({resolveType:"file",beforeAdd:guard,onRead:read}));
  await act(async()=>{
    const pending=result.current.addFiles([old]);
    await Promise.resolve();
    result.current.reset();
    await result.current.addFiles([fresh]);
    release([old]);await pending;
  });
  expect(result.current.fileList.map(item=>item.file)).toEqual([fresh]);
  expect(read).toHaveBeenCalledOnce();
});

it("enforces current capacity after thumbnail creation and releases the rejected URL", async () => {
  const first = file("first.txt"), second = file("second.txt");
  const occupied: UploadFileItem = {uid: "existing", size: 4, status: "success", percent: 100};
  let release!: () => void, entered!: () => void;
  const preparing = new Promise<void>(resolve => { entered = resolve; });
  const createThumbnailUrl = vi.fn().mockReturnValueOnce(undefined).mockImplementationOnce(() => new Promise<void>(done => {
    release = done;
    entered();
  }));
  const update = vi.fn(), reject = vi.fn(), read = vi.fn(), revoke = vi.fn();
  vi.stubGlobal("URL", class extends URL {
    static createObjectURL(candidate: File) { return "blob:" + candidate.name; }
    static revokeObjectURL = revoke;
  });
  const initial: UploadFileItem[] = [];
  const {result, rerender} = renderHook(({value}: {value: UploadFileItem[]}) =>
    useUploader({value, maxTotalSize: 8, createThumbnailUrl, onChange: update, onRejected: reject, onRead: read}),
  {initialProps: {value: initial}});
  let pending!: Promise<void>;
  await act(async () => { pending = result.current.addFiles([first, second]); await preparing; });
  rerender({value: [occupied]});
  await act(async () => { release(); await pending; });
  expect(update).toHaveBeenCalledExactlyOnceWith([occupied, expect.objectContaining({file: first})], expect.objectContaining({file: first}));
  expect(read).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({file: first}));
  expect(reject).toHaveBeenCalledExactlyOnceWith([{file: second, reason: "max-total-size"}]);
  expect(revoke).toHaveBeenCalledExactlyOnceWith("blob:second.txt");
});

it("keeps an unaccepted proposal readable and dispatches it exactly once after later acceptance",async()=>{
  const request=vi.fn<RequestFn>(()=>new Promise(()=>{})),revoke=vi.fn(),propose=vi.fn();
  vi.stubGlobal("URL",class extends URL { static createObjectURL(){return "blob:test";}static revokeObjectURL=revoke; });
  const initial:UploadFileItem[]=[];
  const {result,rerender}=renderHook(({value}:{value:UploadFileItem[]})=>
    useUploader({value,request,onChange:propose}),{initialProps:{value:initial}});
  await act(()=>result.current.addFiles([file("pending.txt")]));
  const [proposal]=propose.mock.calls[0][0] as UploadFileItem[];
  expect(result.current.fileList).toEqual([]);
  expect(request).not.toHaveBeenCalled();
  expect(revoke).not.toHaveBeenCalled();
  rerender({value:[]});
  expect(revoke).not.toHaveBeenCalled();
  await act(async()=>rerender({value:[proposal]}));
  expect(request).toHaveBeenCalledOnce();
  expect(request.mock.calls[0]![0]).toMatchObject({uid:proposal.uid,url:"blob:test"});
  await act(async()=>rerender({value:[{...proposal}]}));
  expect(request).toHaveBeenCalledOnce();
  rerender({value:[]});
  expect(revoke).toHaveBeenCalledExactlyOnceWith("blob:test");
});

it.each(["remove","reset","unmount"] as const)("releases an unaccepted local proposal on %s without touching external URLs",async action=>{
  const request=vi.fn<RequestFn>(()=>new Promise(()=>{})),revoke=vi.fn(),propose=vi.fn();
  vi.stubGlobal("URL",class extends URL { static createObjectURL(){return "blob:pending";}static revokeObjectURL=revoke; });
  const external:UploadFileItem={uid:"external",status:"success",percent:100,url:"blob:external"};
  const {result,unmount}=renderHook(()=>useUploader({value:[external],request,onChange:propose}));
  await act(()=>result.current.addFiles([file("pending.txt")]));
  const proposal=(propose.mock.calls[0][0] as UploadFileItem[]).find(item=>item.uid!==external.uid)!;
  expect(revoke).not.toHaveBeenCalled();
  if(action==="unmount")unmount();
  else if(action==="reset")act(()=>result.current.reset());
  else await act(()=>result.current.remove(proposal));
  expect(request).not.toHaveBeenCalled();
  expect(revoke).toHaveBeenCalledExactlyOnceWith("blob:pending");
});

it("retains the original on a rejected replacement, then replaces in place and uploads the new file",async()=>{
  const beforeRemove=vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const request=vi.fn<RequestFn>(()=>new Promise(()=>{})),initial={uid:"original",file:file("old.txt"),status:"success" as const,percent:100};
  const {result}=renderHook(()=>useUploader({defaultValue:[initial],maxFiles:1,resolveType:"file",request,beforeRemove}));
  await act(()=>result.current.replace(initial,file("denied.txt")));
  expect(result.current.fileList[0].uid).toBe("original");
  await act(()=>result.current.replace(initial,file("new.txt")));
  expect(result.current.fileList[0]).toMatchObject({name:"new.txt",status:"uploading"});
  expect(request).toHaveBeenCalledOnce();
});

it("keeps the original in-flight request until the parent accepts a replacement",async()=>{
  const original:UploadFileItem={uid:"original",file:file("original.txt"),status:"ready",percent:0};
  const abortOriginal=vi.fn(),propose=vi.fn();
  const request=vi.fn<RequestFn>((item,{signal})=>new Promise(()=>{
    if(item.uid===original.uid)signal.addEventListener("abort",abortOriginal,{once:true});
  }));
  const {result,rerender}=renderHook(({value}:{value:UploadFileItem[]})=>
    useUploader({value,resolveType:"file",request,onChange:propose}),
    {initialProps:{value:[original]}});
  await act(async()=>{void result.current.submit(original);await Promise.resolve();});
  expect(request).toHaveBeenCalledOnce();
  await act(()=>result.current.replace(original,file("replacement.txt")));
  const replacement=(propose.mock.lastCall![0] as UploadFileItem[])[0];
  expect(result.current.fileList).toEqual([original]);
  expect(abortOriginal).not.toHaveBeenCalled();
  await act(async()=>{rerender({value:[replacement]});await Promise.resolve();});
  expect(abortOriginal).toHaveBeenCalledOnce();
  expect(request.mock.calls.map(([item])=>item.uid)).toEqual([original.uid,replacement.uid]);
});

it("honors cancellation before automatic dispatch even when the owner keeps the file ready", async () => {
  const events: string[] = [];
  const request = vi.fn<RequestFn>(() => new Promise(() => {}));
  const {result} = renderHook(() => {
    const [files, setFiles] = useState<UploadFileItem[]>([]);
    const uploader = useUploader({
      value: files, resolveType: "file", request,
      onChange(next) {
        if (!next.some(item => item.status === "canceled")) flushSync(() => setFiles(next));
      },
      beforeUpload(item) {
        events.push(`beforeUpload:${item.name}`);
        return true;
      },
      onRead(item) {
        events.push(`read:${item.name}`);
        if (item.name === "hold.txt") uploader.abort(item);
      },
    });
    return uploader;
  });
  await act(() => result.current.addFiles([file("hold.txt"), file("send.txt")]));
  expect(request.mock.calls.map(([item]) => item.name)).toEqual(["send.txt"]);
  const held = result.current.fileList.find(item => item.name === "hold.txt")!;
  expect(held.status).toBe("ready");
  await act(async () => { void result.current.submit(held); await Promise.resolve(); });
  expect(request.mock.calls.map(([item]) => item.name)).toEqual(["send.txt", "hold.txt"]);
});
