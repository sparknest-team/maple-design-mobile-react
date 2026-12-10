import {act,cleanup,render,renderHook} from "@testing-library/react";
import {createRef, useState} from "react";
import {flushSync} from "react-dom";
import {afterEach,expect,it,vi} from "vitest";
import type {UploadFileItem,UploadRequestOptions} from "../interfaces";
import {Upload, type UploadInstance} from "..";
import {useUploadQueue} from "../use-upload-queue";
import {useUploadRequests,type UploadTransportProps} from "../use-upload-requests";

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
  const event = Object.assign(new ProgressEvent("progress", {loaded:30,total:100}), {percent:30});
  const customRequest = vi.fn()
    .mockImplementationOnce((request:UploadRequestOptions)=>{
      request.onProgress(event);
      request.onError(transportError);
      return {};
    })
    .mockImplementationOnce((request:UploadRequestOptions)=>{
      request.onSuccess("stored");
      return {};
    });
  vi.stubGlobal("reportError",reportError);
  try {
    render(<Upload ref={ref} defaultValue={[initial]} editMode="direct" autoUpload={false}
      customRequest={customRequest} onProgress={onProgress} onError={onError} onSuccess={onSuccess}/>);
    await act(async()=>{await expect(ref.current!.submit()).resolves.toBeUndefined();});
    const failed = ref.current!.getFiles()[0];
    expect(failed).toMatchObject({status:"error",percent:0,error:transportError});
    expect(onProgress).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({status:"uploading",percent:30}),event);
    expect(onError).toHaveBeenCalledExactlyOnceWith(failed);
    await act(async()=>{await expect(ref.current!.retry(failed)).resolves.toBeUndefined();});
    const accepted = ref.current!.getFiles()[0];
    expect(accepted).toMatchObject({status:"success",percent:100,response:"stored"});
    expect(accepted.error).toBeUndefined();
    expect(onSuccess).toHaveBeenCalledExactlyOnceWith(accepted);
    expect(reportError.mock.calls).toEqual([[progressObserverError],[errorObserverError],[successObserverError]]);
  } finally {
    vi.unstubAllGlobals();
  }
});

it.each([
  { lock: "disabled", complete: "onSuccess", status: "success", percent: 100 },
  { lock: "readOnly", complete: "onError", status: "error", percent: 0 },
] as const)("keeps updating an active request while suppressing transport callbacks when $lock", async ({ lock, complete, status, percent }) => {
  const ref = createRef<UploadInstance>();
  const onProgress = vi.fn(), onSuccess = vi.fn(), onError = vi.fn();
  let request: UploadRequestOptions | undefined;
  const customRequest = vi.fn((options: UploadRequestOptions) => {
    request = options;
    return {};
  });
  const upload = (locked: boolean) => <Upload ref={ref} editMode="direct" autoUpload={false}
    defaultValue={[initial]} customRequest={customRequest} onProgress={onProgress}
    onSuccess={onSuccess} onError={onError} {...{ [lock]: locked }} />;
  const view = render(upload(false));
  await act(async () => { await ref.current!.submit(); });
  expect(customRequest).toHaveBeenCalledTimes(1);
  view.rerender(upload(true));
  const progress = Object.assign(new ProgressEvent("progress", { loaded: 45, total: 100 }), { percent: 45 });
  act(() => request!.onProgress(progress));
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "uploading", percent: 45 });
  expect(onProgress).not.toHaveBeenCalled();
  act(() => request![complete]("finished"));
  expect(ref.current!.getFiles()[0]).toMatchObject({ status, percent });
  expect(onSuccess).not.toHaveBeenCalled();
  expect(onError).not.toHaveBeenCalled();

  view.rerender(upload(false));
  await act(async () => { await ref.current!.retry(initial); });
  act(() => request!.onProgress(progress));
  act(() => request!.onSuccess("stored"));
  expect(customRequest).toHaveBeenCalledTimes(2);
  expect(onProgress).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ percent: 45 }), progress);
  expect(onSuccess).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ status: "success", response: "stored" }));
});

it("cancels a pending custom request and ignores its progress and success after retry",async()=>{
  const calls:UploadRequestOptions[]=[];
  let release!:()=>void;
  const abort=vi.fn(),success=vi.fn();
  const {result}=setup({customRequest:options=>{
    calls.push(options);
    return calls.length===1?new Promise(resolve=>{release=()=>resolve({abort});}):{};
  },onSuccess:success});
  let pending!:Promise<void>;
  await act(async()=>{pending=result.current.submit();await Promise.resolve();});
  act(()=>result.current.abort(initial));
  expect(result.current.queue.files[0].status).toBe("canceled");
  await act(async()=>{await result.current.retry(initial);release();await pending;});
  act(()=>calls[0].onSuccess("stale"));
  expect(abort).toHaveBeenCalledOnce();
  expect(result.current.queue.files[0].status).toBe("uploading");
  act(()=>calls[1].onSuccess("ok"));
  expect(result.current.queue.files[0]).toMatchObject({status:"success",percent:100,response:"ok"});
  expect(success).toHaveBeenCalledOnce();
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
  const customRequest = vi.fn((request: UploadRequestOptions) => request.onSuccess("stored"));
  render(<Upload ref={ref} defaultValue={[initial]} editMode="direct" autoUpload={false}
    beforeUpload={beforeUpload} customRequest={customRequest} onError={onError} />);

  await act(async () => { await ref.current!.submit(); });
  expect(customRequest).not.toHaveBeenCalled();
  expect(ref.current!.getFiles()[0].status).toBe(reports ? "error" : "ready");
  expect(onError.mock.calls.map(([file]) => file.error.message)).toEqual(reports ? ["Approval unavailable"] : []);

  await act(async () => { await ref.current!.retry(initial); });
  expect(beforeUpload).toHaveBeenCalledTimes(2);
  expect(customRequest).toHaveBeenCalledTimes(1);
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "success", response: "stored" });
});

it("validates transformed file size before dispatch and allows a subsequent retry",async()=>{
  const rejected=vi.fn(),request=vi.fn();
  const guard=vi.fn().mockResolvedValueOnce(new Blob(["too large"])).mockResolvedValueOnce(raw);
  const {result}=setup({customRequest:request,beforeUpload:guard,maxFileSize:5,onRejected:rejected});
  await act(()=>result.current.submit());
  expect(request).not.toHaveBeenCalled();
  expect(result.current.queue.files[0].status).toBe("ready");
  expect(rejected.mock.calls[0][0][0].reason).toBe("max-file-size");
  await act(()=>result.current.retry(initial));
  expect(request).toHaveBeenCalledOnce();
});

it.each([false, true])("rechecks transport after the uploading notification (disabled: %s)", async disabled => {
  const original = vi.fn();
  const latest = vi.fn<(options: UploadRequestOptions) => void>();
  const {result} = renderHook(() => {
    const [started, setStarted] = useState(false);
    const queue = useUploadQueue({
      defaultValue: [initial],
      onValueChange: items => {
        if (items[0]?.status === "uploading") flushSync(() => setStarted(true));
      },
    });
    return {
      ...useUploadRequests(queue, started
        ? {action: "/new", customRequest: latest, disabled}
        : {action: "/old", customRequest: original}),
      queue,
    };
  });
  await act(async () => result.current.submit());
  expect(original).not.toHaveBeenCalled();
  expect(latest.mock.calls.map(([options]) => options.action)).toEqual(disabled ? [] : ["/new"]);
  expect(result.current.queue.files[0].status).toBe(disabled ? "ready" : "uploading");
});

it("restores the original file and error when a transformed upload cannot dispatch", async () => {
  const converted = new File(["transformed"],"note.bin",{type:"application/octet-stream"});
  const earlierError = new Error("previous attempt");
  const startItem:UploadFileItem = {...initial,type:raw.type,status:"error",error:earlierError,percent:19};
  const send = vi.fn<(options: UploadRequestOptions) => void>();
  const {result} = renderHook(() => {
    const [disabled,setDisabled] = useState(false);
    const queue = useUploadQueue({
      defaultValue:[startItem],
      onValueChange: items => {
        if (items[0]?.status === "uploading") flushSync(() => setDisabled(true));
      },
    });
    const requests = useUploadRequests(queue,{disabled,customRequest:send,beforeUpload:()=>converted});
    return {queue,requests};
  });
  await act(() => result.current.requests.retry(startItem));
  const [restored] = result.current.queue.files;
  expect(send).not.toHaveBeenCalled();
  expect(restored.file).toBe(raw);
  expect(restored).toMatchObject({size:raw.size,type:raw.type,status:"error",error:earlierError,percent:19});
});

it("deduplicates pending guards and cancels transport on unmount",async()=>{
  let allow!:(value:boolean)=>void;
  const beforeUpload=vi.fn(()=>new Promise<boolean>(done=>{allow=done;})),abort=vi.fn();
  const {result,unmount}=setup({beforeUpload,customRequest:()=>({abort})});
  await act(async()=>{
    const first=result.current.submit();
    const second=result.current.retry(initial);
    allow(true);
    await Promise.all([first,second]);
  });
  expect(beforeUpload).toHaveBeenCalledOnce();
  unmount();
  expect(abort).toHaveBeenCalledOnce();
});

it.each(["success", "error"] as const)("does not abort a custom request after it reports %s", async status => {
  let release!: () => void;
  const abort = vi.fn();
  const { result } = setup({
    customRequest: ({ onSuccess, onError }) => {
      if (status === "success") onSuccess("uploaded");
      else onError(new Error("failed"));
      return new Promise(resolve => { release = () => resolve({ abort }); });
    },
  });
  let pending!: Promise<void>;
  await act(async () => { pending = result.current.submit(); });
  expect(result.current.queue.files[0].status).toBe(status);
  await act(async () => { release(); await pending; });
  expect(abort).not.toHaveBeenCalled();
});

it.each(["abort", "remove"] as const)("keeps the same-uid replacement installed by the transport's %s handler", async operation => {
  const replacement = new File(["new"], "replacement.txt", {type:"text/plain"});
  const next: UploadFileItem = {...initial, file:replacement, name:replacement.name, size:replacement.size};
  const ref = createRef<UploadInstance>();
  const snapshots: UploadRequestOptions[] = [];
  const onRemove = vi.fn();
  const onSuccess = vi.fn();
  function Owner() {
    const [files, setFiles] = useState([initial]);
    return <Upload ref={ref} editMode="direct" autoUpload={false} value={files} onValueChange={setFiles}
      onRemove={onRemove} onSuccess={onSuccess} customRequest={options => {
        snapshots.push(options);
        return { abort: () => flushSync(() => setFiles([next])) };
      }}/>;
  }
  render(<Owner />);
  await act(async () => { await ref.current!.submit(); });
  expect(ref.current!.getFiles()[0].status).toBe("uploading");
  await act(async () => { await ref.current![operation](initial); });
  expect(ref.current!.getFiles()).toEqual([next]);
  expect(onRemove).not.toHaveBeenCalled();

  act(() => snapshots[0].onSuccess("obsolete"));
  expect(onSuccess).not.toHaveBeenCalled();
  await act(async () => { await ref.current!.submit(); });
  expect(snapshots).toHaveLength(2);
  expect(snapshots[1].file.file).toBe(replacement);
  act(() => snapshots[1].onSuccess("accepted"));
  expect(ref.current!.getFiles()[0]).toMatchObject({status:"success", response:"accepted"});
  expect(onSuccess).toHaveBeenCalledOnce();
});

it("retires a custom request when the owner replaces a URL-only item with the same uid", async () => {
  const ref = createRef<UploadInstance>();
  const oldItem: UploadFileItem = {uid: "remote", url: "/old.txt", status: "ready", percent: 0};
  const newItem = {...oldItem, url: "/replacement.txt"};
  const requests: UploadRequestOptions[] = [];
  const abort = vi.fn(), progress = vi.fn(), failure = vi.fn(), success = vi.fn();
  let updateOwner!: (items: UploadFileItem[]) => void;
  function Owner() {
    const [files, setFiles] = useState([oldItem]);
    updateOwner = setFiles;
    return <Upload ref={ref} editMode="direct" autoUpload={false}
      value={files} onValueChange={setFiles} onProgress={progress} onError={failure} onSuccess={success}
      customRequest={options => { requests.push(options); return {abort}; }} />;
  }
  render(<Owner />);
  await act(() => ref.current!.submit());
  expect(requests[0].file.url).toBe(oldItem.url);
  act(() => updateOwner([newItem]));
  expect(abort).toHaveBeenCalledTimes(1);

  await act(() => ref.current!.submit());
  expect(requests.map(request => request.file.url)).toEqual([oldItem.url, newItem.url]);
  const event = Object.assign(new ProgressEvent("progress", {loaded: 60, total: 100}), {percent: 60});
  act(() => {
    requests[0].onProgress(event);
    requests[0].onError(new Error("superseded"));
    requests[0].onSuccess("superseded");
  });
  expect(ref.current!.getFiles()[0]).toMatchObject({url: newItem.url, status: "uploading", percent: 0});
  expect(progress).not.toHaveBeenCalled();
  expect(failure).not.toHaveBeenCalled();
  expect(success).not.toHaveBeenCalled();

  act(() => requests[1].onSuccess("accepted"));
  expect(ref.current!.getFiles()[0]).toMatchObject({url: newItem.url, status: "success", response: "accepted"});
  expect(success).toHaveBeenCalledExactlyOnceWith(ref.current!.getFiles()[0]);
});

it.each(["success", "error"] as const)("reports only the retried request when onValueChange retries after %s", async status => {
  const ref = createRef<UploadInstance>();
  const requests: UploadRequestOptions[] = [];
  const success = vi.fn(), failure = vi.fn();

  function Owner() {
    const [files, setFiles] = useState([initial]);
    return <Upload ref={ref} editMode="direct" autoUpload={false} value={files}
      onValueChange={next => {
        setFiles(next);
        const item = next[0];
        if (requests.length === 1 && item?.status === status) void ref.current!.retry(item);
      }}
      onSuccess={success} onError={failure}
      customRequest={options => { requests.push(options); return {}; }} />;
  }

  render(<Owner />);
  await act(async () => ref.current!.submit());
  expect(requests).toHaveLength(1);
  await act(async () => {
    if (status === "success") requests[0].onSuccess("superseded");
    else requests[0].onError(new Error("Superseded failure"));
  });
  expect(requests).toHaveLength(2);
  expect(ref.current!.getFiles()[0].status).toBe("uploading");
  expect(success).not.toHaveBeenCalled();
  expect(failure).not.toHaveBeenCalled();

  act(() => requests[1].onSuccess("accepted"));
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "success", response: "accepted" });
  expect(success).toHaveBeenCalledExactlyOnceWith(ref.current!.getFiles()[0]);
  expect(failure).not.toHaveBeenCalled();
});

it.each(["success", "error"] as const)("reports current queue metadata on progress and %s", async status => {
  const ref = createRef<UploadInstance>();
  let request!: UploadRequestOptions;
  let updateOwner!: (files: UploadFileItem[]) => void;
  const progress = vi.fn(), success = vi.fn(), failure = vi.fn();
  const starter: UploadFileItem = {...initial, url:"https://example.test/original"};
  function Owner() {
    const [files, setFiles] = useState([starter]);
    updateOwner = setFiles;
    return <Upload ref={ref} editMode="direct" autoUpload={false} value={files} onValueChange={setFiles}
      onProgress={progress} onSuccess={success} onError={failure}
      customRequest={options => {request = options; return {};}} />;
  }
  render(<Owner />);
  await act(async () => { await ref.current!.submit(); });
  expect(request.file).toMatchObject({file:raw, name:starter.name, url:starter.url});
  const name = "renamed.txt", url = "https://example.test/renamed";
  act(() => updateOwner([{...ref.current!.getFiles()[0], name, url}]));

  const event = Object.assign(new ProgressEvent("progress", {loaded:37, total:100}), {percent:37});
  act(() => request.onProgress(event));
  const projectedProgress = ref.current!.getFiles()[0];
  expect(projectedProgress).toMatchObject({file:raw, name, url, percent:37});
  expect(progress).toHaveBeenCalledExactlyOnceWith(projectedProgress, event);
  expect(progress.mock.calls[0][0]).not.toBe(projectedProgress);

  const payload = {message:"Transport result"};
  act(() => {
    if (status === "success") request.onSuccess(payload);
    else request.onError(payload);
  });
  const completed = ref.current!.getFiles()[0];
  const output = status === "success" ? success : failure;
  const other = status === "success" ? failure : success;
  expect(completed).toMatchObject({file:raw, name, url, status});
  expect(output).toHaveBeenCalledExactlyOnceWith(completed);
  expect(output.mock.calls[0][0]).not.toBe(completed);
  expect(other).not.toHaveBeenCalled();
});
