import { cleanup,fireEvent,render,screen } from "@testing-library/react";
import { afterEach,expect,it,vi } from "vitest";
import Mention from "..";

afterEach(cleanup);
function clipboard() {
  const data=new Map<string,string>();
  return {setData:(format:string,value:string)=>data.set(format,value),getData:(format:string)=>data.get(format) ?? ""};
}
it.each(["input","textarea"] as const)("copies the complete ID from a partial label and restores it in another %s",type=>{
  const change=vi.fn(),data=clipboard();
  render(<><Mention aria-label="Source" type={type} atomic defaultValue="Hello @[!n:42]!" options={[{value:42,label:"Alice"}]}/>
    <Mention aria-label="Target" type={type} atomic defaultValue="To: " options={[{value:42,label:"Ada"}]} onChange={change}/></>);
  const source=screen.getByLabelText("Source") as HTMLInputElement,target=screen.getByLabelText("Target") as HTMLInputElement;
  source.focus(); source.setSelectionRange(8,10);
  fireEvent.copy(source,{clipboardData:data});
  expect(data.getData("text/plain")).toBe("@Alice");
  expect(data.getData("application/x-cedar-mention")).toBe("@[!n:42]");
  target.focus(); target.setSelectionRange(4,4);
  fireEvent.paste(target,{clipboardData:data});
  expect(change).toHaveBeenLastCalledWith("To: @[!n:42]");
  expect(target.value).toBe("To: @Ada");
  expect(target.selectionStart).toBe(8);
  fireEvent.keyDown(target,{key:"z",ctrlKey:true});
  expect(target.value).toBe("To: ");
  expect(target.selectionStart).toBe(4);
  fireEvent.keyDown(target,{key:"z",metaKey:true,shiftKey:true});
  expect(target.value).toBe("To: @Ada");
  expect(target.selectionStart).toBe(8);
});
it("cuts a whole token, undoes it, and invalidates redo after a fresh edit",()=>{
  const change=vi.fn(),data=clipboard();
  render(<Mention atomic defaultValue="Hi @[name]." options={[{value:"name",label:"林岚"}]} onChange={change}/>);
  const input=screen.getByRole("combobox") as HTMLInputElement;
  input.focus(); input.setSelectionRange(4,5);
  fireEvent.cut(input,{clipboardData:data});
  expect(input.value).toBe("Hi .");
  expect(input.selectionStart).toBe(3);
  fireEvent.keyDown(input,{key:"z",ctrlKey:true});
  expect(input.value).toBe("Hi @林岚.");
  input.setSelectionRange(4,4);
  const text=clipboard();
  text.setData("text/plain","@[literal]");
  fireEvent.paste(input,{clipboardData:text});
  expect(input.value).toBe("Hi @[literal].");
  expect(change).toHaveBeenLastCalledWith("Hi \\@[literal].");
  fireEvent.keyDown(input,{key:"y",ctrlKey:true});
  expect(input.value).toBe("Hi @[literal].");
});
it("moves over atomic text in RTL and deletes the entire entity at a boundary",()=>{
  render(<Mention atomic defaultValue="@[id]!" fallbackOption={()=>({label:"Alice"})}/>);
  const field=screen.getByRole("combobox") as HTMLInputElement;
  field.focus(); field.style.direction="rtl"; field.setSelectionRange(0,0);
  fireEvent.keyDown(field,{key:"ArrowLeft"});
  expect(field.selectionStart).toBe(6);
  fireEvent.keyDown(field,{key:"Backspace"});
  expect(field.value).toBe("!");
  fireEvent.keyDown(field,{key:"z",ctrlKey:true});
  expect(field.value).toBe("@Alice!");
  expect(field.selectionStart).toBe(6);
});
it("preserves a null clear during redo and discards history on external replacement",()=>{
  const change=vi.fn();
  const view=render(<Mention atomic clearable emptyValue={null} defaultValue="@[a]" onChange={change}/>);
  const field=screen.getByRole("combobox") as HTMLInputElement;
  field.focus();
  fireEvent.click(screen.getByRole("button"));
  fireEvent.keyDown(field,{key:"z",ctrlKey:true});
  expect(field.value).toBe("@a");
  fireEvent.keyDown(field,{key:"y",ctrlKey:true});
  expect(change).toHaveBeenLastCalledWith(null);
  view.rerender(<Mention atomic value="External" onChange={change}/>);
  change.mockClear();
  fireEvent.keyDown(field,{key:"z",ctrlKey:true});
  expect(change).not.toHaveBeenCalled();
});
