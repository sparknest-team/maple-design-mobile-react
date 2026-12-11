import {afterEach,expect,it,onTestFinished,vi} from "vitest";
import {uploadRequest} from "../utils/request";
import {isAcceptedFile} from "../utils/accept";
import type {UploadRequestOptions} from "../interfaces";
afterEach(()=>vi.unstubAllGlobals());
function setup() {
  const xhr={upload:{onprogress:(_e:ProgressEvent)=>{}},open:vi.fn(),send:vi.fn(),abort:vi.fn(),
    setRequestHeader:vi.fn(),getResponseHeader:()=>"application/json",status:201,responseText:'{"id":7}',
    onload:(_e:ProgressEvent)=>{},onerror:(_e:ProgressEvent)=>{},withCredentials:false};
  vi.stubGlobal("XMLHttpRequest",class {constructor(){return xhr;}});
  const raw=new File(["body"],"photo.JPG",{type:"image/jpeg"});
  const options:UploadRequestOptions={action:"/attachments",method:"POST",file:{uid:"a",name:raw.name,file:raw,status:"ready",percent:0},
    name:()=>"attachment",withCredentials:true,onProgress:vi.fn(),onSuccess:vi.fn(),onError:vi.fn()};
  return {xhr,options,raw};
}

it("resolves multipart fields and headers, publishes progress, and settles only once",async()=>{
  const {xhr,options,raw}=setup();
  uploadRequest({...options,headers:async()=>({"X-Revision":4}),data:async()=>({published:false,skip:null})});
  await vi.waitFor(()=>expect(xhr.send).toHaveBeenCalledOnce());
  const body=xhr.send.mock.calls[0][0] as FormData;
  expect(xhr.open).toHaveBeenCalledWith("POST","/attachments",true);
  expect(xhr.setRequestHeader).toHaveBeenCalledWith("X-Revision","4");
  expect(xhr.withCredentials).toBe(true);
  expect(body.get("attachment")).toEqual(raw);
  expect(body.get("published")).toBe("false");
  expect(body.has("skip")).toBe(false);
  const event=new ProgressEvent("progress",{loaded:1,total:4,lengthComputable:true});
  xhr.upload.onprogress(event);
  expect(options.onProgress).toHaveBeenCalledWith(expect.objectContaining({percent:25}));
  xhr.onload(event);xhr.onerror(event);xhr.upload.onprogress(event);
  expect(options.onSuccess).toHaveBeenCalledWith({id:7},event);
  expect(options.onProgress).toHaveBeenCalledTimes(1);
  expect(options.onError).not.toHaveBeenCalled();
});

it("cancels before async request configuration resolves and ignores late transport signals",async()=>{
  const {xhr,options}=setup();
  let resolve!:()=>void;
  const data=new Promise<void>(done=>{resolve=done;});
  const request=uploadRequest({...options,data:async()=>{await data;return {};}});
  request.abort?.();request.abort?.();resolve();
  await new Promise(done=>setTimeout(done,0));
  xhr.onload(new ProgressEvent("load"));
  expect(xhr.abort).toHaveBeenCalledTimes(1);
  expect(xhr.send).not.toHaveBeenCalled();
  expect(options.onSuccess).not.toHaveBeenCalled();
});

it("matches accept rules by MIME family or case-insensitive extension",()=>{
  const {raw}=setup();
  expect(isAcceptedFile(raw," application/pdf, .jpg ")).toBe(true);
  expect(isAcceptedFile(raw,"image/*")).toBe(true);
  expect(isAcceptedFile(raw,".jpeg,application/pdf")).toBe(false);
});

it("keeps files and blobs from another window as binary multipart fields", async () => {
  const {xhr,options} = setup();
  const frame = document.body.appendChild(document.createElement("iframe"));
  onTestFinished(() => frame.remove());
  const realm = frame.contentWindow as Window & typeof globalThis;
  const evidence = new realm.File(["receipt"], "receipt.txt", {type:"text/plain"});
  const checksum = new realm.Blob(["checksum"], {type:"application/octet-stream"});
  expect(evidence instanceof Blob).toBe(false);
  uploadRequest({...options,data:async () => ({evidence,checksum,revision:0})});
  await vi.waitFor(() => expect(xhr.send).toHaveBeenCalledOnce());
  const body = xhr.send.mock.calls[0][0] as FormData;
  expect(body.get("evidence")).toMatchObject({name:"receipt.txt",size:7,type:"text/plain"});
  expect(body.get("checksum")).toMatchObject({size:8,type:"application/octet-stream"});
  expect(body.get("revision")).toBe("0");
});
