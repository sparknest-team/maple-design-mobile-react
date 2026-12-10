import {act,cleanup,createEvent,fireEvent,render,waitFor} from "@testing-library/react";
import {Loading} from "../../loading";
import {createRef} from "react";
import {afterEach,expect,it,vi} from "vitest";
import {Upload,uploadProps,type UploadFileItem,type UploadItemSlotProps,type UploadInstance} from "../index";
afterEach(cleanup);

it("cancels disabled download activation and restores the original link in read-only mode", () => {
  const item = {uid: "report", name: "report.txt", url: "data:text/plain,report", status: "success", percent: 100} as const;
  const activation = vi.fn();
  const view = render(<div onClick={event => activation(event.defaultPrevented)}>
    <Upload editMode="direct" defaultValue={[item]} showDownloadButton readOnly />
  </div>);
  const link = view.getByRole("link");
  expect(link.getAttribute("href")).toBe(item.url);
  expect(link.getAttribute("download")).toBe(item.name);
  view.rerender(<div onClick={event => activation(event.defaultPrevented)}>
    <Upload editMode="direct" defaultValue={[item]} showDownloadButton readOnly disabled />
  </div>);
  expect(view.getByRole("link")).toBe(link);
  expect(link.hasAttribute("href")).toBe(false);
  expect(link.getAttribute("aria-disabled")).toBe("true");
  expect(link.tabIndex).toBe(-1);
  const click = createEvent.click(link);
  fireEvent(link, click);
  expect(click.defaultPrevented).toBe(true);
  expect(activation).toHaveBeenCalledExactlyOnceWith(true);
  view.rerender(<div onClick={event => activation(event.defaultPrevented)}>
    <Upload editMode="direct" defaultValue={[item]} showDownloadButton readOnly />
  </div>);
  expect(view.getByRole("link")).toBe(link);
  expect(link.getAttribute("href")).toBe(item.url);
  expect(link.getAttribute("download")).toBe(item.name);
  expect(link.tabIndex).toBe(0);
});

it("cancels all queued automatic uploads without blocking the next selection", async () => {
  const ref = createRef<UploadInstance>();
  const uploads: string[] = [];
  const view = render(<Upload ref={ref} editMode="direct" multiple resolveType="file"
    customRequest={({ file }) => { uploads.push(file.name!); }}
    onRead={file => { if (file.name === "hold.txt") ref.current!.abort(); }} />);
  const input = view.container.querySelector<HTMLInputElement>('input[type="file"]')!;
  await act(async () => {
    fireEvent.change(input, { target: { files: [new File(["a"], "hold.txt"), new File(["b"], "also-hold.txt")] } });
  });
  expect(uploads).toEqual([]);
  expect(ref.current!.getFiles("ready").map(file => file.name)).toEqual(["hold.txt", "also-hold.txt"]);

  await act(async () => {
    fireEvent.change(input, { target: { files: [new File(["c"], "next.txt")] } });
  });
  expect(uploads).toEqual(["next.txt"]);
  await act(async () => { await ref.current!.submit(ref.current!.getFiles("ready")[0]); });
  expect(uploads).toEqual(["next.txt", "hold.txt"]);
});

it("adds a native selection, releases capacity after removal and invokes the chooser once",async()=>{
  const ref=createRef<UploadInstance>(),choose=vi.fn();
  const view=render(<Upload ref={ref} resolveType="file" accept=".pdf" maxFiles={1} requestChoose={choose} aria-label="Receipts"/>);
  const input=view.container.querySelector("input")!;
  fireEvent.click(view.container.querySelector(".mp-upload__trigger")!);
  expect(choose).toHaveBeenCalledOnce();
  fireEvent.change(input,{target:{files:[new File(["ok"],"bill.pdf")]}});
  await view.findByText("bill.pdf");
  expect(view.container.querySelector(".mp-upload__trigger")).toBeNull();
  expect(ref.current?.getFiles("ready")).toHaveLength(1);
  fireEvent.click(view.container.querySelector(".mp-upload__action")!);
  await waitFor(()=>expect(view.queryByText("bill.pdf")).toBeNull());
  expect(view.container.querySelector(".mp-upload__trigger")).toBeTruthy();
});

it("provides a one-file chooser on replacement and restores directory selection on the next ordinary pick",async()=>{
  const ref=createRef<UploadInstance>(),item={uid:"1",name:"old",status:"success" as const,percent:100};
  const view=render(<Upload directory multiple ref={ref} defaultValue={[item]}/>);
  const input=view.container.querySelector("input")!;
  vi.spyOn(input,"click").mockImplementation(()=>{});
  await ref.current!.replace(item);
  expect(input.multiple).toBe(false);
  expect(input.hasAttribute("webkitdirectory")).toBe(false);
  fireEvent(input,new Event("cancel"));
  await ref.current!.chooseFile();
  expect(input.multiple).toBe(true);
  expect(input.hasAttribute("webkitdirectory")).toBe(true);
});

it("applies package defaults to the trigger and each file, with per-instance overrides",()=>{
  const files=uploadProps.defaultValue.default();
  expect(files).not.toBe(uploadProps.defaultValue.default());
  expect(uploadProps.triggerPosition.validator("before")).toBe(true);
  expect(uploadProps.triggerPosition.validator("top")).toBe(false);
  const ref=createRef<UploadInstance>();
  const item={uid:"invoice",name:"invoice.pdf",status:"ready" as const,percent:0};
  Upload.setPropsDefaults({defaultValue:[item],elevation:true,triggerPosition:"before"});
  try {
    const view=render(<Upload ref={ref}/>);
    const trigger=view.container.querySelector(".mp-upload__trigger")!;
    const row=view.container.querySelector(".mp-upload__item")!;
    expect(trigger.parentElement!.firstElementChild).toBe(trigger);
    expect(trigger.classList.contains("mp-elevation--2")).toBe(true);
    expect(row.classList.contains("mp-elevation--2")).toBe(true);
    expect(ref.current!.getFiles()).toEqual([item]);
    view.rerender(<Upload elevation={6} triggerPosition="after"/>);
    expect(trigger.parentElement!.lastElementChild).toBe(trigger);
    expect(row.classList.contains("mp-elevation--6")).toBe(true);
  } finally {
    Upload.setPropsDefaults({defaultValue:undefined,elevation:undefined,triggerPosition:undefined});
  }
});

it("applies ripple only when the upload trigger owns the interaction",async()=>{
  vi.useFakeTimers();
  try {
    const view=render(<Upload renderTrigger={()=> <span>Add</span>}/>);
    const trigger=view.getByRole("button",{name:"Add"});
    function press(){
      fireEvent.mouseDown(trigger,{button:0});
      act(()=>vi.advanceTimersByTime(80));
      return trigger.querySelector('[aria-hidden="true"]');
    }
    expect(press()).toBeTruthy();
    view.rerender(<Upload ripple={false} renderTrigger={()=> <span>Add</span>}/>);
    expect(press()).toBeNull();
    await act(async()=>view.rerender(<Upload renderTrigger={()=> <button>Add</button>}/>));
    expect(trigger.hasAttribute("role")).toBe(false);
    expect(press()).toBeNull();
  } finally {
    vi.useRealTimers();
  }
});

it("lets custom removal actions await the guard while the parent controls the accepted list", async () => {
  const first = {uid:"a", name:"Budget", status:"ready" as const, percent:0};
  const second = {...first, uid:"b", name:"Invoice"};
  const files = [first, second];
  const change = vi.fn(), settled = vi.fn();
  let decide!: (allow:boolean) => void;
  const guard = vi.fn(() => new Promise<boolean>(resolve => { decide = resolve; }));
  const action = vi.fn(({file, index, remove}:UploadItemSlotProps) =>
    <button type="button" onClick={async () => { await remove(); settled(); }}>
      {index + 1}. Remove {file.name}
    </button>);
  const props = {value:files, onChange:change, beforeRemove:guard, renderRemoveButton:action};
  const view = render(<Upload {...props}/>);
  const remove = view.getByRole("button", {name:"2. Remove Invoice"});
  fireEvent.click(remove);
  expect(settled).not.toHaveBeenCalled();
  await act(async () => decide(false));
  expect(settled).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(remove);
  await act(async () => decide(true));
  expect(settled).toHaveBeenCalledTimes(2);
  expect(change.mock.calls[0][0]).toEqual([first]);
  expect(view.getByText("Invoice")).toBeTruthy();
  action.mockClear();
  view.rerender(<Upload {...props} value={[first]} showRemoveButton={false}/>);
  expect(action).not.toHaveBeenCalled();
  expect(view.queryByText("Invoice")).toBeNull();
  expect(view.queryByRole("button", {name:"1. Remove Budget"})).toBeNull();
});

it("announces configured pending feedback while awaiting permission to remove a file", async () => {
  let decide!: (allow: boolean) => void;
  const beforeRemove = () => new Promise<boolean>(resolve => { decide = resolve; });
  const file = {uid:"parcel", name:"Invoice", status:"ready" as const, percent:0};
  try {
    Loading.setPropsDefaults({tip:"Checking invoice", hideIcon:true});
    const view = render(<Upload defaultValue={[file]} beforeRemove={beforeRemove} aria-label="Receipts"/>);
    fireEvent.click(view.container.querySelector(".mp-upload__action")!);
    const status = await view.findByRole("status");
    expect(status.textContent).toBe("Checking invoice");
    expect(status.querySelector(".mp-loading__circle")).toBeNull();
    expect(view.getByRole("group", {name:"Receipts"}).getAttribute("aria-busy")).toBe("true");
    await act(async () => decide(false));
    expect(view.queryByRole("status")).toBeNull();
    expect(view.getByText("Invoice")).toBeTruthy();
    expect(view.getByRole("group", {name:"Receipts"}).hasAttribute("aria-busy")).toBe(false);
  } finally {
    Loading.setPropsDefaults({tip:undefined, hideIcon:undefined});
  }
});

it.each(["local file", "URL"])("lets a same-uid replacement start its own removal guard for a changed %s", async kind => {
  const makeFile = (name: string): UploadFileItem => ({
    uid: "receipt", name, status: "success", percent: 100,
    ...(kind === "URL" ? {url: `data:text/plain,${name}`} : {file: new File([name], name)}),
  });
  const original = makeFile("Draft.txt"), replacement = makeFile("Final.txt");
  const decisions: Array<(allow: boolean) => void> = [];
  const beforeRemove = vi.fn((_file: UploadFileItem) => new Promise<boolean>(resolve => decisions.push(resolve)));
  const onValueChange = vi.fn(), onChange = vi.fn(), onRemove = vi.fn();
  const props = {beforeRemove, onValueChange, onChange, onRemove, showUploadButton: false, showPreviewButton: false};
  const view = render(<Upload {...props} value={[original]}/>);
  const clickRemove = () => fireEvent.click(view.getByRole("button"));

  clickRemove();
  view.rerender(<Upload {...props} value={[replacement]}/>);
  clickRemove();
  expect(beforeRemove.mock.calls.map(([file]) => file)).toEqual([original, replacement]);

  await act(async () => decisions[0](true));
  expect(view.getByText("Final.txt")).toBeTruthy();
  expect(onValueChange).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
  expect(onRemove).not.toHaveBeenCalled();
  clickRemove();
  expect(beforeRemove).toHaveBeenCalledTimes(2);

  await act(async () => decisions[1](true));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith([]);
  expect(onChange).toHaveBeenCalledExactlyOnceWith([], {...replacement, status: "removed"});
  expect(onRemove).toHaveBeenCalledExactlyOnceWith(replacement);
  expect(view.getByRole("group").hasAttribute("aria-busy")).toBe(false);
});

it.each(["disabled", "readOnly"] as const)("leaves native drops unclaimed when %s", async state => {
  const beforeAdd = vi.fn((files:File[]) => files);
  const view = render(<Upload draggable {...{[state]:true}} beforeAdd={beforeAdd} resolveType="file" />);
  const trigger = view.container.querySelector(".mp-upload__trigger")!;
  const file = new File(["content"], "note.txt");
  expect(fireEvent.drop(trigger, {dataTransfer:{files:[file]}})).toBe(true);
  await Promise.resolve();
  expect(beforeAdd).not.toHaveBeenCalled();
  view.rerender(<Upload draggable beforeAdd={beforeAdd} resolveType="file" />);
  expect(fireEvent.drop(trigger, {dataTransfer:{files:[file]}})).toBe(false);
  await view.findByText("note.txt");
});

it.each(["chooser", "drop"])("validates %s files before passing the accepted subset to beforeAdd", async source => {
  const pdf = new File(["pdf"], "invoice.pdf", {type: "application/pdf"});
  const text = new File(["notes"], "notes.txt", {type: "text/plain"});
  const beforeRead = vi.fn();
  const beforeAdd = vi.fn(async (files: File[]) => files);
  const rejected = vi.fn();
  const view = render(<Upload accept="application/pdf" draggable multiple autoUpload={false}
    resolveType="file" beforeAdd={beforeAdd} beforeRead={beforeRead} onRejected={rejected}/>);
  if (source === "chooser") {
    fireEvent.change(view.container.querySelector('input[type="file"]')!, {target: {files: [text, pdf]}});
  } else {
    fireEvent.drop(view.container.querySelector(".mp-upload__trigger")!, {dataTransfer: {files: [text, pdf]}});
  }
  await view.findByText("invoice.pdf");
  expect(beforeAdd).toHaveBeenCalledExactlyOnceWith([pdf]);
  expect(beforeRead).toHaveBeenCalledExactlyOnceWith(pdf);
  expect(rejected).toHaveBeenCalledExactlyOnceWith([{file: text, reason: "accept"}]);
});

it("reports the initial accept rejection alongside an asynchronous beforeAdd error", async () => {
  const pdf = new File(["pdf"], "invoice.pdf", {type: "application/pdf"});
  const text = new File(["notes"], "notes.txt", {type: "text/plain"});
  const rejected = vi.fn();
  const view = render(<Upload accept=".pdf" draggable multiple autoUpload={false} resolveType="file"
    beforeAdd={async () => { throw new Error("Approval unavailable"); }} onRejected={rejected}/>);
  fireEvent.drop(view.container.querySelector(".mp-upload__trigger")!, {dataTransfer: {files: [text, pdf]}});
  await waitFor(() => expect(rejected).toHaveBeenCalledExactlyOnceWith([
    {file: text, reason: "accept"}, {file: pdf, reason: "before-add"},
  ]));
  expect(view.queryByText("invoice.pdf")).toBeNull();
});
