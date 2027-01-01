import {createRef,useState} from "react";
import {act,cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import { Form, type FormInstance } from "../../form";
import {FormFieldContext} from "../../form/context";
import {Upload,type UploadInstance,type UploadFileItem} from "..";

afterEach(()=>{cleanup();vi.unstubAllGlobals();});
it("keeps added files in the draft and waits for both a hook and thumbnail before confirming",async()=>{
  let releaseRead!:(value:boolean)=>void,releaseThumbnail!:(url:string)=>void;
  const onChange=vi.fn(), guard=vi.fn(()=>true), notify=vi.fn();
  const ref=createRef<UploadInstance>();
  const view=render(<FormFieldContext.Provider value={{editMode:"popup",notify}}>
    <Upload defaultOpen aria-label="Receipts" autoUpload={false} ref={ref} onChange={onChange} beforeCommit={guard}
      beforeRead={()=>new Promise(resolve=>{releaseRead=resolve;})}
      createThumbnailUrl={()=>new Promise(resolve=>{releaseThumbnail=resolve;})}/>
  </FormFieldContext.Provider>);
  const panel=view.getByRole("dialog"), confirm=within(panel).getByRole("button",{name:"确认"}) as HTMLButtonElement;
  await act(async()=>{fireEvent.change(panel.querySelector("input")!,{target:{files:[new File(["x"],"receipt.pdf")]}});});
  expect(confirm.disabled).toBe(true);
  await act(async()=>releaseRead(true));
  expect(confirm.disabled).toBe(true);
  fireEvent.click(confirm);
  expect(guard).not.toHaveBeenCalled();
  await act(async()=>releaseThumbnail("/receipt"));
  expect(confirm.disabled).toBe(false);
  expect(onChange).not.toHaveBeenCalled();
  await act(async()=>fireEvent.click(confirm));
  expect(guard).toHaveBeenCalledOnce();
  expect(notify).toHaveBeenCalledExactlyOnceWith("change");
  expect(onChange.mock.calls[0][0][0].name).toBe("receipt.pdf");
  const snapshot=ref.current!.getFiles();snapshot[0].name="altered";
  expect(ref.current!.getFiles()[0].name).toBe("receipt.pdf");
});
it("releases canceled previews but keeps confirmed object URLs until the committed field unmounts",async()=>{
  const revoke=vi.fn();let sequence=0;
  vi.stubGlobal("URL",class extends URL {static createObjectURL(){return "blob:"+ ++sequence;} static revokeObjectURL=revoke;});
  const onChange=vi.fn();
  const view=render(<Upload defaultOpen editMode="popup" aria-label="Receipts" autoUpload={false} onChange={onChange}/>);
  async function add(name:string){
    await act(async()=>{fireEvent.change(view.getByRole("dialog").querySelector("input")!,{target:{files:[new File(["x"],name)]}});});
  }
  await add("discard.pdf");
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button",{name:"关闭"}));
  expect(revoke).toHaveBeenCalledExactlyOnceWith("blob:1");
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button",{name:"Receipts"}));
  await add("keep.pdf");
  await act(async()=>fireEvent.click(within(view.getByRole("dialog")).getByRole("button",{name:"确认"})));
  expect(onChange.mock.calls[0][0][0].url).toBe("blob:2");
  expect(revoke).toHaveBeenCalledTimes(1);
  view.unmount();
  expect(revoke).toHaveBeenLastCalledWith("blob:2");
});

it("allows clearing to null and retrying a rejected commit without publishing twice",async()=>{
  const existing={uid:"budget",name:"Budget",status:"success" as const,percent:100};
  const change=vi.fn(),guard=vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);
  const view=render(<Upload editMode="popup" defaultOpen clearable emptyValue={()=>null} defaultValue={[existing]}
    onChange={change} beforeCommit={guard}/>);
  const panel=view.getByRole("dialog");
  fireEvent.click(within(panel).getByRole("button",{name:"清空"}));
  const confirm=within(panel).getByRole("button",{name:"确认"});
  await act(async()=>fireEvent.click(confirm));
  expect(change).not.toHaveBeenCalled();
  await act(async()=>fireEvent.click(confirm));
  expect(change).toHaveBeenCalledExactlyOnceWith(null);
  expect(view.queryByRole("dialog")).toBeNull();
});

it("discards a canceled batch that finishes in a later editing session",async()=>{
  let resolve!:(allow:boolean)=>void;
  const beforeRead=vi.fn(()=>new Promise<boolean>(done=>{resolve=done;}));
  const change=vi.fn();
  const view=render(<Upload editMode="popup" aria-label="Files" defaultOpen beforeRead={beforeRead}
    onChange={change} resolveType="file" autoUpload={false}/>);
  const panel=view.getByRole("dialog");
  await act(async()=>{fireEvent.change(panel.querySelector("input")!,{target:{files:[new File(["x"],"old.txt")]}});});
  fireEvent.click(within(panel).getByRole("button",{name:"关闭"}));
  fireEvent.click(view.getByRole("button",{name:"Files"}));
  await act(async()=>resolve(true));
  expect(view.queryByText("old.txt")).toBeNull();
  expect(change).not.toHaveBeenCalled();
  expect((within(view.getByRole("dialog")).getByRole("button",{name:"确认"}) as HTMLButtonElement).disabled).toBe(false);
});

it("retires removals from a closed editor and keeps saved methods connected to the new draft", async () => {
  const first: UploadFileItem = {uid: "a", name: "First receipt", status: "success", percent: 100};
  const second: UploadFileItem = {uid: "b", name: "Second receipt", status: "success", percent: 100};
  const ref = createRef<UploadInstance>();
  const change = vi.fn();
  let allowRemoval!: (allowed: boolean) => void;
  const beforeRemove = vi.fn(() => new Promise<boolean>(resolve => { allowRemoval = resolve; }));
  const props = {editMode: "popup" as const, defaultValue: [first, second], ref, onChange: change};
  const view = render(<Upload {...props} open beforeRemove={beforeRemove}/>);
  const {remove, getFiles} = ref.current!;
  let pendingRemoval!: Promise<void>;
  await act(async () => { pendingRemoval = remove(first); });
  expect(beforeRemove).toHaveBeenCalledOnce();

  view.rerender(<Upload {...props} open={false} beforeRemove={beforeRemove}/>);
  view.rerender(<Upload {...props} open beforeRemove={() => true}/>);
  await act(async () => {
    allowRemoval(true);
    await pendingRemoval;
  });
  expect(getFiles()).toEqual([first, second]);
  expect(change).not.toHaveBeenCalled();
  expect(ref.current?.remove).toBe(remove);
  expect(ref.current?.getFiles).toBe(getFiles);

  await act(async () => { await remove(first); });
  expect(getFiles()).toEqual([second]);
  expect(change).not.toHaveBeenCalled();
  await act(async () => fireEvent.click(within(view.getByRole("dialog")).getByRole("button", {name: "确认"})));
  expect(change).toHaveBeenCalledExactlyOnceWith([second], undefined);
});

it("a saved getFiles method reads the latest accepted list while the editor is closed", () => {
  const ref = createRef<UploadInstance>();
  const first = {uid: "a", name: "A", status: "ready" as const, percent: 0};
  const second = {uid: "b", name: "B", status: "success" as const, percent: 100};
  const view = render(<Upload editMode="popup" value={[first]} ref={ref}/>);
  const getFiles = ref.current!.getFiles;
  view.rerender(<Upload editMode="popup" value={[second]} ref={ref}/>);
  expect(getFiles("ready")).toEqual([]);
  expect(getFiles("success")).toEqual([second]);
  expect(getFiles()[0]).not.toBe(second);
});

it.each(["image/png","video/mp4"])("keeps the draft open on pointer interaction and Escape inside a %s preview",async type=>{
  const change=vi.fn();
  const media={uid:"media",name:"Media",status:"success" as const,percent:100,url:"/file",type};
  const other={uid:"other",name:"Draft only",status:"success" as const,percent:100};
  const view=render(<Upload defaultOpen editMode="popup" aria-label="Files" defaultValue={[media,other]} onChange={change}/>);
  const panel=view.getByRole("dialog",{name:"Files"});
  await act(async()=>fireEvent.click(within(panel).getAllByRole("button",{name:"删除"})[1]));
  const opener=within(panel).getByRole("button",{name:"预览"});
  opener.focus();
  await act(async()=>fireEvent.click(opener));
  const target=type==="video/mp4" ? document.querySelector("video")! : document.querySelector(".mp-image-preview__toolbar button")!;
  expect(target).toBeTruthy();
  fireEvent.pointerDown(target);
  expect(change).not.toHaveBeenCalled();
  expect(view.getByRole("dialog",{name:"Files"})).toBe(panel);
  await act(async()=>fireEvent.keyDown(document.activeElement ?? target,{key:"Escape"}));
  expect(document.querySelector(type==="video/mp4"?"video":".mp-image-preview__toolbar")).toBeNull();
  expect(panel.isConnected).toBe(true);
  expect(document.activeElement).toBe(opener);
  expect(change).not.toHaveBeenCalled();
  expect(within(panel).queryByText("Draft only")).toBeNull();
  await act(async()=>fireEvent.keyDown(opener,{key:"Escape"}));
  expect(panel.isConnected).toBe(false);
  const reference=view.getByRole("button",{name:"Files"});
  expect(document.activeElement).toBe(reference);
  fireEvent.click(reference);
  expect(within(view.getByRole("dialog",{name:"Files"})).getByText("Draft only")).toBeTruthy();
});

it("focuses and wraps to a visible action when the native file field is hidden", () => {
  const css = document.createElement("style");
  css.textContent = ".mp-upload__input { display: none }";
  document.head.append(css);
  try {
    const view = render(<Upload editMode="popup" defaultOpen />);
    const panel = view.getByRole("dialog");
    const choose = within(panel).getByRole("button", {name: "上传"});
    const close = within(panel).getByRole("button", {name: "关闭"});
    const confirm = within(panel).getByRole("button", {name: "确认"});
    expect(document.activeElement).toBe(choose);
    close.focus();
    fireEvent.keyDown(close, {key: "Tab", shiftKey: true});
    expect(document.activeElement).toBe(confirm);
    fireEvent.keyDown(confirm, {key: "Tab"});
    expect(document.activeElement).toBe(close);
  } finally {
    css.remove();
  }
});

it.each(["ignore", "accept", "rename"])("keeps the accepted controlled list and its object URLs when parents %s a draft",async response=>{
  const revoke=vi.fn(), change=vi.fn(), ref=createRef<UploadInstance>();
  vi.stubGlobal("URL",class extends URL {
    static createObjectURL(){return "blob:receipt";}
    static revokeObjectURL=revoke;
  });
  function Field(){
    const [files,setFiles]=useState<UploadFileItem[]>([]);
    return <Upload editMode="popup" defaultOpen value={files} ref={ref} autoUpload={false}
      onChange={candidate=>{
        change(candidate);
        if(response==="accept")setFiles(candidate);
        if(response==="rename")setFiles(candidate.map(file=>({...file,name:"Renamed.pdf"})));
      }}/>;
  }
  const view=render(<Field/>);
  const panel=view.getByRole("dialog");
  await act(async()=>fireEvent.change(panel.querySelector("input")!,{target:{files:[new File(["x"],"Receipt.pdf")]}}));
  await act(async()=>fireEvent.click(within(panel).getByRole("button",{name:"确认"})));
  expect(change).toHaveBeenCalledOnce();
  expect(view.queryByRole("dialog")).toBeNull();
  expect(ref.current!.getFiles().map(file=>file.name)).toEqual(
    response==="ignore" ? [] : [response==="rename" ? "Renamed.pdf" : "Receipt.pdf"]);
  expect(revoke).toHaveBeenCalledTimes(response==="ignore" ? 1 : 0);
  view.unmount();
  expect(revoke).toHaveBeenCalledExactlyOnceWith("blob:receipt");
});

it("keeps the accepted list when a controlled parent declines a null clear",async()=>{
  const existing:UploadFileItem={uid:"budget",name:"Budget.pdf",status:"success",percent:100};
  const ref=createRef<UploadInstance>(), change=vi.fn();
  const view=render(<Upload ref={ref} editMode="popup" defaultOpen clearable emptyValue={null}
    value={[existing]} onChange={change}/>);
  const panel=view.getByRole("dialog");
  fireEvent.click(within(panel).getByRole("button",{name:"清空"}));
  await act(async()=>fireEvent.click(within(panel).getByRole("button",{name:"确认"})));
  expect(change).toHaveBeenCalledExactlyOnceWith(null);
  expect(view.queryByRole("dialog")).toBeNull();
  expect(ref.current!.getFiles("success")).toEqual([existing]);
});

it.each([false, true])("rejects queued upload actions after cancellation (controlled open: %s)", async controlled => {
  const ref = createRef<UploadInstance>();
  const beforeAdd = vi.fn((files:File[]) => files);
  const beforeRemove = vi.fn(() => true);
  const beforeUpload = vi.fn(() => true);
  const transport = vi.fn(async () => ({ ok: true }));
  const changed = vi.fn();
  const requested = vi.fn();
  const file = new File(["receipt"], "receipt.txt", {type:"text/plain"});
  const existing: UploadFileItem = {uid:"receipt", name:file.name, status:"ready", percent:0, file};
  let releaseChoose!: (allow: boolean) => void;
  const choose = vi.fn<NonNullable<import("..").UploadProps["beforeChoose"]>>(
    () => new Promise<boolean>(resolve => { releaseChoose = resolve; }),
  );
  const view = render(<Upload ref={ref} editMode="popup" defaultOpen open={controlled ? true : undefined}
    aria-label="Receipts" defaultValue={[existing]} autoUpload={false} draggable resolveType="file"
    renderTrigger={() => <span>Attach file</span>}
    beforeAdd={beforeAdd} beforeRemove={beforeRemove} beforeUpload={beforeUpload} request={transport}
    beforeChoose={choose} onChange={changed} onOpenChange={requested}/>);
  const panel = view.getByRole("dialog");
  const attach = within(panel).getByRole("button", {name:"Attach file"});
  const input = panel.querySelector('input[type="file"]') as HTMLInputElement;
  const nativeChoose = vi.spyOn(input, "click").mockImplementation(() => {});
  fireEvent.click(attach);
  const staleRelease = releaseChoose;
  choose.mockClear();

  await act(async () => {
    fireEvent.keyDown(panel, {key:"Escape"});
    fireEvent.click(attach);
    staleRelease(true);
    fireEvent.change(input, {target:{files:[new File(["stale"],"stale.txt")]}});
    fireEvent.drop(attach, {dataTransfer:{files:[new File(["drop"],"drop.txt")]}});
    void ref.current!.remove(existing);
    void ref.current!.submit(existing);
  });
  expect(requested.mock.calls).toEqual([[false]]);
  expect(choose).not.toHaveBeenCalled();
  expect(nativeChoose).not.toHaveBeenCalled();
  expect(beforeAdd).not.toHaveBeenCalled();
  expect(beforeRemove).not.toHaveBeenCalled();
  expect(beforeUpload).not.toHaveBeenCalled();
  expect(transport).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();
  expect(!!view.queryByRole("dialog")).toBe(controlled);

  if (!controlled) fireEvent.click(view.getByRole("button", {name:"Receipts"}));
  const current = view.getByRole("dialog");
  fireEvent.click(within(current).getByRole("button", {name:"Attach file"}));
  expect(choose).toHaveBeenCalledOnce();
  await act(async () => { releaseChoose(true); });
  await act(async () => { await ref.current!.submit(existing); });
  expect(beforeUpload).toHaveBeenCalledOnce();
  expect(transport).toHaveBeenCalledOnce();
});

it("keeps the popup upload group, trigger and file input described by local form feedback", async () => {
  const form = createRef<FormInstance>();
  const host = document.createElement("div");
  const shadow = host.attachShadow({ mode: "closed" });
  const container = document.createElement("div");
  const popup = document.createElement("div");
  const hint = document.createElement("p");
  hint.id = "receipt-type-hint";
  hint.textContent = "Attach a PDF receipt";
  shadow.append(container);
  popup.append(hint);
  document.body.append(host, popup);
  const field = (help?: string) => <Form ref={form} model={{ receipt: [] }}>
    <Form.Item field="receipt" label="Receipts" help={help}>
      <Upload open editMode="popup" popupContainer={popup} aria-label="Receipts"
        aria-describedby={hint.id} autoUpload={false} />
    </Form.Item>
  </Form>;
  const view = render(field("Add a receipt"), { container });
  try {
    const dialog = within(popup).getByRole("dialog", { name: "Receipts" });
    const group = within(dialog).getByRole("group", { name: "Receipts" });
    const file = group.querySelector('input[type="file"]')!;
    const trigger = within(group).getByRole("button");
    const controls = [dialog, group, file, trigger];
    const describedBy = () => controls.map(control => control.getAttribute("aria-describedby")?.split(" ") ?? []);
    const feedbackId = describedBy()[0][1];
    expect(document.getElementById(feedbackId)?.textContent).toBe("Add a receipt");
    expect(describedBy()).toEqual(controls.map(() => [hint.id, feedbackId]));

    await act(async () => { form.current!.setFields({ receipt: { message: "The receipt could not be read" } }); });
    expect(describedBy()).toEqual(controls.map(() => [hint.id, feedbackId]));
    expect(document.getElementById(feedbackId)?.textContent).toBe("The receipt could not be read");

    await act(async () => { form.current!.clearValidate(); });
    view.rerender(field());
    expect(describedBy()).toEqual(controls.map(() => [hint.id]));
    expect(document.getElementById(feedbackId)).toBeNull();
  } finally {
    view.unmount();
    host.remove();
    popup.remove();
  }
});
