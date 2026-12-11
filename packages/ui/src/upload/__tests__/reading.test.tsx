import {act,cleanup,fireEvent,render} from "@testing-library/react";
import {createRef} from "react";
import {afterEach,expect,it,vi} from "vitest";
import {FormFieldContext} from "../../form/context";
import Upload,{type UploadFileItem,type UploadInstance} from "../index";

afterEach(cleanup);
const first:UploadFileItem={uid:"a",name:"receipt.pdf",status:"success",percent:100};
it("inherits form reading mode, preserves null and lets the component override the form",()=>{
  const read=vi.fn(({text}:{text:string})=>text);
  const renderField=(override?:boolean)=><FormFieldContext.Provider value={{readPretty:true,emptyText:"No receipts",labelId:"title"}}>
    <span id="title">Receipts</span><Upload value={null} readPretty={override} renderRead={read}/>
  </FormFieldContext.Provider>;
  const view=render(renderField());
  expect(view.getByRole("group",{name:"Receipts"}).textContent).toBe("No receipts");
  expect(read).toHaveBeenCalledWith({value:null,text:"No receipts"});
  expect(view.container.querySelector("input")).toBeNull();
  view.rerender(renderField(false));
  expect(view.container.querySelector('input[type="file"]')).toBeTruthy();
});

it("retains uncontrolled files across presentation changes and isolates the read-mode instance snapshot",async()=>{
  const ref=createRef<UploadInstance>(),change=vi.fn();
  const props={ref,defaultValue:[first],resolveType:"file" as const,onChange:change};
  const view=render(<Upload {...props}/>);
  fireEvent.change(view.container.querySelector("input")!,{target:{files:[new File(["a"],"notes.txt")]}});
  await view.findByText("notes.txt");
  view.rerender(<Upload {...props} readPretty/>);
  expect(view.getByText("receipt.pdf, notes.txt")).toBeTruthy();
  const copies=ref.current!.getFiles("success");
  copies[0].name="overwritten";
  await act(async()=>{ref.current!.reset();await ref.current!.remove(first);await ref.current!.submit();});
  expect(change).toHaveBeenCalledOnce();
  view.rerender(<Upload {...props}/>);
  expect(view.getByText("receipt.pdf")).toBeTruthy();
  expect(view.getByText("notes.txt")).toBeTruthy();
});

it("discards file preparation started before a round trip through read mode",async()=>{
  let release!:(files:File[])=>void;
  const beforeAdd=vi.fn(()=>new Promise<File[]>(done=>{release=done;}));
  const change=vi.fn(),props={beforeAdd,onChange:change,resolveType:"file" as const};
  const view=render(<Upload {...props}/>);
  const file=new File(["a"],"late.txt");
  await act(async()=>fireEvent.change(view.container.querySelector("input")!,{target:{files:[file]}}));
  view.rerender(<Upload {...props} readPretty/>);
  view.rerender(<Upload {...props}/>);
  await act(async()=>release([file]));
  expect(change).not.toHaveBeenCalled();
});
