import {createRef} from "react";
import {act,cleanup,fireEvent,render} from "@testing-library/react";
import {afterEach,expect,it,onTestFinished,vi} from "vitest";
import {Upload,type UploadInstance,type UploadRequestOptions} from "..";

afterEach(cleanup);

async function uploadReplacement(stage: "read" | "upload" | "blob" | "size limit") {
  const frame = document.body.appendChild(document.createElement("iframe"));
  onTestFinished(() => frame.remove());
  const realm = frame.contentWindow as Window & typeof globalThis;
  const inputFile = new File(["a"], "input.txt", {type:"text/plain"});
  const replacement = new realm.File(["longer"], "replacement.txt", {type:"text/plain"});
  expect(replacement instanceof File).toBe(false);
  const blob = new realm.Blob(["blob payload"], {type:"text/plain"});
  const ref = createRef<UploadInstance>();
  const request = vi.fn((_options: UploadRequestOptions) => undefined);
  const rejected = vi.fn();
  const view = render(<Upload ref={ref} editMode="direct" autoUpload={false} resolveType="file"
    beforeRead={stage === "read" ? () => replacement : undefined}
    beforeUpload={stage === "read" ? undefined : () => stage === "blob" ? blob : replacement}
    maxFileSize={stage === "size limit" ? 2 : undefined}
    customRequest={request} onRejected={rejected}/>);
  await act(async () => {fireEvent.change(view.container.querySelector('input[type="file"]')!, {target:{files:[inputFile]}});});
  await act(async () => {await ref.current!.submit();});
  return {request, rejected, inputFile, replacement, blob};
}

it.each(["read", "upload"] as const)("uses a replacement File from another window during %s", async stage => {
  const {request, replacement} = await uploadReplacement(stage);
  expect(request).toHaveBeenCalledOnce();
  expect(request.mock.calls[0][0].file.file).toBe(replacement);
});

it("wraps a Blob from another window using the original filename", async () => {
  const {request, inputFile, blob} = await uploadReplacement("blob");
  expect(request).toHaveBeenCalledOnce();
  expect(request.mock.calls[0][0].file.file).toMatchObject({name:inputFile.name,size:blob.size,type:blob.type});
});

it("checks the size of a replacement File from another window", async () => {
  const {request, rejected, replacement} = await uploadReplacement("size limit");
  expect(rejected).toHaveBeenCalledExactlyOnceWith([{file:replacement,reason:"max-file-size"}]);
  expect(request).not.toHaveBeenCalled();
});
