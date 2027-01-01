import {act,cleanup,render,renderHook} from "@testing-library/react";
import {createRef, useState} from "react";
import {flushSync} from "react-dom";
import {afterEach,expect,it,vi} from "vitest";
import type {UploadFileItem} from "../interfaces";
import {Upload, type UploadInstance, type UploadProps} from "..";
import {useUploadQueue} from "../use-upload-queue";
import {useUploadRequests,type UploadTransportProps} from "../use-upload-requests";

type RequestFn = NonNullable<UploadProps["request"]>;
type RequestContext = Parameters<RequestFn>[1];
interface ControlledRequest {
  file: UploadFileItem;
  context: RequestContext;
  resolve: (value?: Awaited<ReturnType<RequestFn>>) => void;
  reject: (reason?: unknown) => void;
}
function createDeferredRequest(onStart?: (entry: ControlledRequest) => void) {
  const calls: ControlledRequest[] = [];
  const fn = vi.fn<RequestFn>((file, context) => new Promise((resolve, reject) => {
    const entry: ControlledRequest = {file, context, resolve, reject};
    calls.push(entry);
    onStart?.(entry);
  }));
  return {calls, fn};
}

afterEach(cleanup);
const raw=new File(["hello"],"note.txt",{type:"text/plain"});
const initial:UploadFileItem={uid:"one",file:raw,name:raw.name,size:raw.size,percent:0,status:"ready"};
function setup(props:UploadTransportProps) {
  return renderHook(()=>{
    const queue=useUploadQueue({defaultValue:[initial]});
    return {...useUploadRequests(queue,props),queue};
  });
}

it.each(["throw", "reject"] as const)("reports an observer %s without interrupting failure and retry", async failure => {
  const ref = createRef<UploadInstance>();
  const reportError = vi.fn();
  const transportError = new Error("Upload failed");
  const progressObserverError = new Error("Progress callback failed");
  const errorObserverError = new Error("Error callback failed");
  const successObserverError = new Error("Success callback failed");
  const observer = (error: Error) => vi.fn(() => {
    if (failure === "throw") throw error;
    return Promise.reject(error);
  });
  const onProgress = observer(progressObserverError);
  const onError = observer(errorObserverError);
  const onSuccess = observer(successObserverError);
  const event = new ProgressEvent("progress", {loaded:30,total:100});
  const request = vi.fn<RequestFn>()
    .mockImplementationOnce(async (_file, {onProgress: reportProgress}) => {
      reportProgress(30, event);
      throw transportError;
    })
    .mockImplementationOnce(async () => ({url: "https://cdn.example.com/note.txt", thumbnailUrl: "https://cdn.example.com/note-thumb.png", id: "stored"}));
  vi.stubGlobal("reportError",reportError);
  try {
    render(<Upload ref={ref} defaultValue={[initial]} editMode="direct" autoUpload={false}
      request={request} onProgress={onProgress} onError={onError} onSuccess={onSuccess}/>);
    await act(async()=>{await expect(ref.current!.submit()).resolves.toBeUndefined();});
    const failed = ref.current!.getFiles()[0];
    expect(failed).toMatchObject({status:"error",percent:0,error:transportError});
    expect(onProgress).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({status:"uploading",percent:30}),expect.objectContaining({percent:30}));
    expect(onError).toHaveBeenCalledExactlyOnceWith(failed);
    await act(async()=>{await expect(ref.current!.retry(failed)).resolves.toBeUndefined();});
    const accepted = ref.current!.getFiles()[0];
    expect(accepted).toMatchObject({
      status:"success",
      percent:100,
      url:"https://cdn.example.com/note.txt",
      thumbnailUrl:"https://cdn.example.com/note-thumb.png",
      response:{url:"https://cdn.example.com/note.txt",thumbnailUrl:"https://cdn.example.com/note-thumb.png",id:"stored"},
    });
    expect(accepted.error).toBeUndefined();
    expect(onSuccess).toHaveBeenCalledExactlyOnceWith(accepted);
    expect(reportError.mock.calls).toEqual([[progressObserverError],[errorObserverError],[successObserverError]]);
  } finally {
    vi.unstubAllGlobals();
  }
});

it.each([
  { lock: "disabled", complete: "resolve", status: "success", percent: 100 },
  { lock: "readOnly", complete: "reject", status: "error", percent: 0 },
] as const)("keeps updating an active request while suppressing transport callbacks when $lock", async ({ lock, complete, status, percent }) => {
  const ref = createRef<UploadInstance>();
  const onProgress = vi.fn(), onSuccess = vi.fn(), onError = vi.fn();
  const deferred = createDeferredRequest();
  const upload = (locked: boolean) => <Upload ref={ref} editMode="direct" autoUpload={false}
    defaultValue={[initial]} request={deferred.fn} onProgress={onProgress}
    onSuccess={onSuccess} onError={onError} {...{ [lock]: locked }} />;
  const view = render(upload(false));
  let firstSubmit!: Promise<void>;
  await act(async () => { firstSubmit = ref.current!.submit(); await Promise.resolve(); });
  expect(deferred.calls).toHaveLength(1);
  view.rerender(upload(true));
  const progress = new ProgressEvent("progress", { loaded: 45, total: 100 });
  act(() => deferred.calls[0]!.context.onProgress(45, progress));
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "uploading", percent: 45 });
  expect(onProgress).not.toHaveBeenCalled();
  await act(async () => {
    if (complete === "resolve") deferred.calls[0]!.resolve({ ok: true });
    else deferred.calls[0]!.reject(new Error("finished"));
    await firstSubmit;
  });
  expect(ref.current!.getFiles()[0]).toMatchObject({ status, percent });
  expect(onSuccess).not.toHaveBeenCalled();
  expect(onError).not.toHaveBeenCalled();

  view.rerender(upload(false));
  let secondSubmit!: Promise<void>;
  await act(async () => { secondSubmit = ref.current!.retry(initial); await Promise.resolve(); });
  expect(deferred.calls).toHaveLength(2);
  act(() => deferred.calls[1]!.context.onProgress(145, progress));
  await act(async () => {
    deferred.calls[1]!.resolve({ stored: true });
    await secondSubmit;
  });
  expect(onProgress).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ percent: 100 }), expect.objectContaining({ percent: 100 }));
  expect(onSuccess).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ status: "success", response: { stored: true } }));
});

it("aborts a pending request via AbortSignal, prevents AbortError from overwriting canceled status, and ignores stale callbacks after retry", async () => {
  const aborted = vi.fn(), success = vi.fn(), error = vi.fn();
  const deferred = createDeferredRequest(entry => {
    entry.context.signal.addEventListener("abort", () => {
      aborted();
      entry.reject(new DOMException("Aborted", "AbortError"));
    }, { once: true });
  });
  const { result } = setup({ request: deferred.fn, onSuccess: success, onError: error });
  let pending!: Promise<void>;
  await act(async () => { pending = result.current.submit(); await Promise.resolve(); });
  await act(async () => {
    result.current.abort(initial);
    await pending;
  });
  expect(aborted).toHaveBeenCalledOnce();
  expect(deferred.calls[0]!.context.signal.aborted).toBe(true);
  expect(result.current.queue.files[0].status).toBe("canceled");
  expect(error).not.toHaveBeenCalled();

  let retryPending!: Promise<void>;
  await act(async () => { retryPending = result.current.retry(initial); await Promise.resolve(); });
  act(() => {
    deferred.calls[0]!.context.onProgress(80);
    deferred.calls[0]!.resolve({ stale: true });
  });
  expect(result.current.queue.files[0].status).toBe("uploading");
  await act(async () => {
    deferred.calls[1]!.resolve({ ok: true });
    await retryPending;
  });
  expect(result.current.queue.files[0]).toMatchObject({ status: "success", percent: 100, response: { ok: true } });
  expect(success).toHaveBeenCalledOnce();
  expect(error).not.toHaveBeenCalled();
});

it.each([
  { disposition: "returns false", before: () => false, reports: false },
  { disposition: "resolves false", before: async () => false, reports: false },
  { disposition: "throws", before: () => { throw new Error("Approval unavailable"); }, reports: true },
  { disposition: "rejects", before: async () => { throw new Error("Approval unavailable"); }, reports: true },
])("can retry when beforeUpload $disposition", async ({ before, reports }) => {
  const ref = createRef<UploadInstance>();
  const beforeUpload = vi.fn().mockImplementationOnce(before).mockReturnValue(true);
  const onError = vi.fn();
  const request = vi.fn<RequestFn>(async () => ({ stored: true }));
  render(<Upload ref={ref} defaultValue={[initial]} editMode="direct" autoUpload={false}
    beforeUpload={beforeUpload} request={request} onError={onError} />);

  await act(async () => { await ref.current!.submit(); });
  expect(request).not.toHaveBeenCalled();
  expect(ref.current!.getFiles()[0].status).toBe(reports ? "error" : "ready");
  expect(onError.mock.calls.map(([file]) => file.error.message)).toEqual(reports ? ["Approval unavailable"] : []);

  await act(async () => { await ref.current!.retry(initial); });
  expect(beforeUpload).toHaveBeenCalledTimes(2);
  expect(request).toHaveBeenCalledTimes(1);
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "success", response: { stored: true } });
});

it("validates transformed file size before dispatch and allows a subsequent retry",async()=>{
  const rejected=vi.fn(),request=vi.fn<RequestFn>(async()=>{});
  const guard=vi.fn().mockResolvedValueOnce(new Blob(["too large"])).mockResolvedValueOnce(raw);
  const {result}=setup({request,beforeUpload:guard,maxFileSize:5,onRejected:rejected});
  await act(()=>result.current.submit());
  expect(request).not.toHaveBeenCalled();
  expect(result.current.queue.files[0].status).toBe("ready");
  expect(rejected.mock.calls[0][0][0].reason).toBe("max-file-size");
  await act(()=>result.current.retry(initial));
  expect(request).toHaveBeenCalledOnce();
});

it.each([false, true])("rechecks transport after the uploading notification (disabled: %s)", async disabled => {
  const original = vi.fn<RequestFn>(() => new Promise(() => {}));
  const latest = vi.fn<RequestFn>(() => new Promise(() => {}));
  const {result} = renderHook(() => {
    const [started, setStarted] = useState(false);
    const queue = useUploadQueue({
      defaultValue: [initial],
      onChange: items => {
        if (items[0]?.status === "uploading") flushSync(() => setStarted(true));
      },
    });
    return {
      ...useUploadRequests(queue, started
        ? {request: latest, disabled}
        : {request: original}),
      queue,
    };
  });
  await act(async () => { void result.current.submit(); await Promise.resolve(); });
  expect(original).not.toHaveBeenCalled();
  expect(latest).toHaveBeenCalledTimes(disabled ? 0 : 1);
  expect(result.current.queue.files[0].status).toBe(disabled ? "ready" : "uploading");
});

it("restores the original file and error when a transformed upload cannot dispatch", async () => {
  const converted = new File(["transformed"],"note.bin",{type:"application/octet-stream"});
  const earlierError = new Error("previous attempt");
  const startItem:UploadFileItem = {...initial,type:raw.type,status:"error",error:earlierError,percent:19};
  const send = vi.fn<RequestFn>(() => new Promise(() => {}));
  const {result} = renderHook(() => {
    const [disabled,setDisabled] = useState(false);
    const queue = useUploadQueue({
      defaultValue:[startItem],
      onChange: items => {
        if (items[0]?.status === "uploading") flushSync(() => setDisabled(true));
      },
    });
    const requests = useUploadRequests(queue,{disabled,request:send,beforeUpload:()=>converted});
    return {queue,requests};
  });
  await act(() => result.current.requests.retry(startItem));
  const [restored] = result.current.queue.files;
  expect(send).not.toHaveBeenCalled();
  expect(restored.file).toBe(raw);
  expect(restored).toMatchObject({size:raw.size,type:raw.type,status:"error",error:earlierError,percent:19});
});

it("deduplicates pending guards and aborts signal on unmount",async()=>{
  let allow!:(value:boolean)=>void;
  const beforeUpload=vi.fn(()=>new Promise<boolean>(done=>{allow=done;})),abort=vi.fn();
  const deferred=createDeferredRequest(entry=>{
    entry.context.signal.addEventListener("abort",abort,{once:true});
  });
  const {result,unmount}=setup({beforeUpload,request:deferred.fn});
  await act(async()=>{
    void result.current.submit();
    void result.current.retry(initial);
    allow(true);
    await Promise.resolve();
    await Promise.resolve();
  });
  expect(beforeUpload).toHaveBeenCalledOnce();
  expect(deferred.calls).toHaveLength(1);
  unmount();
  expect(abort).toHaveBeenCalledOnce();
});

it.each(["success", "error"] as const)("does not abort signal after request settles with %s", async status => {
  const abort = vi.fn();
  const deferred = createDeferredRequest(entry => {
    entry.context.signal.addEventListener("abort", abort, { once: true });
  });
  const { result } = setup({ request: deferred.fn });
  let pending!: Promise<void>;
  await act(async () => { pending = result.current.submit(); await Promise.resolve(); });
  await act(async () => {
    if (status === "success") deferred.calls[0]!.resolve({ ok: true });
    else deferred.calls[0]!.reject(new Error("failed"));
    await pending;
  });
  expect(result.current.queue.files[0].status).toBe(status);
  expect(abort).not.toHaveBeenCalled();
});

it.each(["abort", "remove"] as const)("keeps the same-uid replacement installed by the transport's %s handler", async operation => {
  const replacement = new File(["new"], "replacement.txt", {type:"text/plain"});
  const next: UploadFileItem = {...initial, file:replacement, name:replacement.name, size:replacement.size};
  const ref = createRef<UploadInstance>();
  const deferred = createDeferredRequest(entry => {
    if (deferred.calls.length === 1) {
      entry.context.signal.addEventListener("abort", () => flushSync(() => setOwnerFiles([next])), { once: true });
    }
  });
  let setOwnerFiles!: (files: UploadFileItem[]) => void;
  const onRemove = vi.fn();
  const onSuccess = vi.fn();
  function Owner() {
    const [files, setFiles] = useState([initial]);
    setOwnerFiles = setFiles;
    return <Upload ref={ref} editMode="direct" autoUpload={false} value={files} onChange={nextFiles => setFiles(nextFiles ?? [])}
      onRemove={onRemove} onSuccess={onSuccess} request={deferred.fn}/>;
  }
  render(<Owner />);
  await act(async () => { void ref.current!.submit(); await Promise.resolve(); await Promise.resolve(); });
  expect(ref.current!.getFiles()[0].status).toBe("uploading");
  await act(async () => { await ref.current![operation](initial); });
  expect(ref.current!.getFiles()).toEqual([next]);
  expect(onRemove).not.toHaveBeenCalled();

  await act(async () => { deferred.calls[0]!.resolve({ obsolete: true }); });
  expect(onSuccess).not.toHaveBeenCalled();
  let second!: Promise<void>;
  await act(async () => { second = ref.current!.submit(); await Promise.resolve(); await Promise.resolve(); });
  expect(deferred.calls).toHaveLength(2);
  expect(deferred.calls[1]!.file.file).toBe(replacement);
  await act(async () => { deferred.calls[1]!.resolve({ accepted: true }); await second; });
  expect(ref.current!.getFiles()[0]).toMatchObject({status:"success", response:{accepted:true}});
  expect(onSuccess).toHaveBeenCalledOnce();
});

it("retires an active request when the owner replaces a URL-only item with the same uid", async () => {
  const ref = createRef<UploadInstance>();
  const oldItem: UploadFileItem = {uid: "remote", url: "/old.txt", status: "ready", percent: 0};
  const newItem = {...oldItem, url: "/replacement.txt"};
  const abort = vi.fn(), progress = vi.fn(), failure = vi.fn(), success = vi.fn();
  const deferred = createDeferredRequest(entry => {
    entry.context.signal.addEventListener("abort", abort, { once: true });
  });
  let updateOwner!: (items: UploadFileItem[]) => void;
  function Owner() {
    const [files, setFiles] = useState([oldItem]);
    updateOwner = setFiles;
    return <Upload ref={ref} editMode="direct" autoUpload={false}
      value={files} onChange={nextFiles => setFiles(nextFiles ?? [])} onProgress={progress} onError={failure} onSuccess={success}
      request={deferred.fn} />;
  }
  render(<Owner />);
  await act(async () => { void ref.current!.submit(); await Promise.resolve(); await Promise.resolve(); });
  expect(deferred.calls[0]!.file.url).toBe(oldItem.url);
  act(() => updateOwner([newItem]));
  expect(abort).toHaveBeenCalledTimes(1);

  let second!: Promise<void>;
  await act(async () => { second = ref.current!.submit(); await Promise.resolve(); await Promise.resolve(); });
  expect(deferred.calls.map(entry => entry.file.url)).toEqual([oldItem.url, newItem.url]);
  const event = new ProgressEvent("progress", {loaded: 60, total: 100});
  await act(async () => {
    deferred.calls[0]!.context.onProgress(60, event);
    deferred.calls[0]!.reject(new Error("superseded"));
  });
  expect(ref.current!.getFiles()[0]).toMatchObject({url: newItem.url, status: "uploading", percent: 0});
  expect(progress).not.toHaveBeenCalled();
  expect(failure).not.toHaveBeenCalled();
  expect(success).not.toHaveBeenCalled();

  await act(async () => {
    deferred.calls[1]!.resolve({ url: "/final.txt", accepted: true });
    await second;
  });
  expect(ref.current!.getFiles()[0]).toMatchObject({url: "/final.txt", status: "success", response: { url: "/final.txt", accepted: true }});
  expect(success).toHaveBeenCalledExactlyOnceWith(ref.current!.getFiles()[0]);
});

it.each(["success", "error"] as const)("reports only the retried request when onChange retries after %s", async status => {
  const ref = createRef<UploadInstance>();
  const deferred = createDeferredRequest();
  const success = vi.fn(), failure = vi.fn();

  function Owner() {
    const [files, setFiles] = useState([initial]);
    return <Upload ref={ref} editMode="direct" autoUpload={false} value={files}
      onChange={next => {
        const list = next ?? [];
        setFiles(list);
        const item = list[0];
        if (deferred.calls.length === 1 && item?.status === status) void ref.current!.retry(item);
      }}
      onSuccess={success} onError={failure}
      request={deferred.fn} />;
  }

  render(<Owner />);
  await act(async () => { void ref.current!.submit(); await Promise.resolve(); await Promise.resolve(); });
  expect(deferred.calls).toHaveLength(1);
  await act(async () => {
    if (status === "success") deferred.calls[0]!.resolve({ superseded: true });
    else deferred.calls[0]!.reject(new Error("Superseded failure"));
    await Promise.resolve();
    await Promise.resolve();
  });
  expect(deferred.calls).toHaveLength(2);
  expect(ref.current!.getFiles()[0].status).toBe("uploading");
  expect(success).not.toHaveBeenCalled();
  expect(failure).not.toHaveBeenCalled();

  await act(async () => { deferred.calls[1]!.resolve({ accepted: true }); await Promise.resolve(); });
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "success", response: { accepted: true } });
  expect(success).toHaveBeenCalledExactlyOnceWith(ref.current!.getFiles()[0]);
  expect(failure).not.toHaveBeenCalled();
});

it.each(["success", "error"] as const)("reports current queue metadata on progress and %s", async status => {
  const ref = createRef<UploadInstance>();
  const deferred = createDeferredRequest();
  let updateOwner!: (files: UploadFileItem[]) => void;
  const progress = vi.fn(), success = vi.fn(), failure = vi.fn();
  const starter: UploadFileItem = {...initial, url:"https://example.test/original"};
  function Owner() {
    const [files, setFiles] = useState([starter]);
    updateOwner = setFiles;
    return <Upload ref={ref} editMode="direct" autoUpload={false} value={files} onChange={next => setFiles(next ?? [])}
      onProgress={progress} onSuccess={success} onError={failure}
      request={deferred.fn} />;
  }
  render(<Owner />);
  let pending!: Promise<void>;
  await act(async () => { pending = ref.current!.submit(); await Promise.resolve(); await Promise.resolve(); });
  expect(deferred.calls[0]!.file).toMatchObject({file:raw, name:starter.name, url:starter.url});
  const name = "renamed.txt", url = "https://example.test/renamed";
  act(() => updateOwner([{...ref.current!.getFiles()[0], name, url}]));

  const event = new ProgressEvent("progress", {loaded:37, total:100});
  act(() => deferred.calls[0]!.context.onProgress(37, event));
  const projectedProgress = ref.current!.getFiles()[0];
  expect(projectedProgress).toMatchObject({file:raw, name, url, percent:37});
  expect(progress).toHaveBeenCalledExactlyOnceWith(projectedProgress, event);
  expect(progress.mock.calls[0][0]).not.toBe(projectedProgress);

  const payload = {message:"Transport result"};
  await act(async () => {
    if (status === "success") deferred.calls[0]!.resolve(payload);
    else deferred.calls[0]!.reject(payload);
    await pending;
  });
  const completed = ref.current!.getFiles()[0];
  const output = status === "success" ? success : failure;
  const other = status === "success" ? failure : success;
  expect(completed).toMatchObject({file:raw, name, url, status});
  expect(output).toHaveBeenCalledExactlyOnceWith(completed);
  expect(output.mock.calls[0][0]).not.toBe(completed);
  expect(other).not.toHaveBeenCalled();
});

it("clears auto-mirrored local blob thumbnailUrl when request resolves only url and falls back to url in picture-card", async () => {
  const revoke = vi.fn();
  const create = vi.fn(() => "blob:only-url");
  vi.stubGlobal("URL", class extends URL {
    static createObjectURL = create;
    static revokeObjectURL = revoke;
  });
  try {
    const ref = createRef<UploadInstance>();
    const onSuccess = vi.fn();
    const request = vi.fn<NonNullable<UploadProps["request"]>>(async () => ({
      url: "https://cdn.example.test/only-url.png",
    }));
    const view = render(
      <Upload
        ref={ref}
        editMode="direct"
        listType="picture-card"
        autoUpload={false}
        onSuccess={onSuccess}
        request={request}
      />,
    );
    const input = view.container.querySelector('input[type="file"]') as HTMLInputElement;
    const image = new File(["img"], "only-url.png", { type: "image/png" });
    await act(async () => {
      Object.defineProperty(input, "files", { value: [image], configurable: true });
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(ref.current!.getFiles()[0]).toMatchObject({
      url: "blob:only-url",
      thumbnailUrl: "blob:only-url",
    });

    await act(async () => {
      await ref.current!.submit();
    });

    const uploaded = ref.current!.getFiles()[0];
    expect(uploaded.status).toBe("success");
    expect(uploaded.url).toBe("https://cdn.example.test/only-url.png");
    expect(uploaded.thumbnailUrl).toBeUndefined();
    expect(onSuccess).toHaveBeenCalledTimes(1);
    expect(onSuccess.mock.calls[0][0].thumbnailUrl).toBeUndefined();
    expect(revoke).toHaveBeenCalledWith("blob:only-url");
    expect(view.container.querySelector("img")?.getAttribute("src")).toBe("https://cdn.example.test/only-url.png");
  } finally {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  }
});

it("preserves distinct custom thumbnailUrl when request resolves only url", async () => {
  const ref = createRef<UploadInstance>();
  const customItem: UploadFileItem = {
    uid: "custom-thumb",
    name: "photo.png",
    type: "image/png",
    file: new File(["img"], "photo.png", { type: "image/png" }),
    url: "https://local.example.test/original.png",
    thumbnailUrl: "https://local.example.test/custom-thumb.png",
    status: "ready",
    percent: 0,
  };
  const view = render(
    <Upload
      ref={ref}
      editMode="direct"
      listType="picture-card"
      autoUpload={false}
      defaultValue={[customItem]}
      request={async () => ({ url: "https://cdn.example.test/only-url.png" })}
    />,
  );
  await act(async () => {
    await ref.current!.submit();
  });
  const uploaded = ref.current!.getFiles()[0];
  expect(uploaded.status).toBe("success");
  expect(uploaded.url).toBe("https://cdn.example.test/only-url.png");
  expect(uploaded.thumbnailUrl).toBe("https://local.example.test/custom-thumb.png");
  expect(view.container.querySelector("img")?.getAttribute("src")).toBe("https://local.example.test/custom-thumb.png");
});
