import { cleanup,fireEvent,render,screen } from "@testing-library/react";
import { afterEach,expect,it,vi } from "vitest";
import Mention from "..";
afterEach(cleanup);

function before(node:HTMLElement,inputType:string,data:string|null=null) {
  const event=new InputEvent("beforeinput",{bubbles:true,cancelable:true,inputType,data});
  fireEvent(node,event);
  return event.defaultPrevented;
}

it.each(["input","textarea"] as const)("edits the selected identity when two labels match in %s",type=>{
  const change=vi.fn();
  render(<Mention type={type} atomic defaultValue="@[first]@[second]" fallbackOption={()=>({label:"同名"})} onChange={change}/>);
  const field=screen.getByRole(type==="input"?"combobox":"textbox") as HTMLInputElement;
  field.focus();field.setSelectionRange(1,2);
  expect(before(field,"insertText","X")).toBe(true);
  expect(change).toHaveBeenLastCalledWith("X@[second]");
  expect(field.value).toBe("X@同名");
  expect(before(field,"historyUndo")).toBe(true);
  expect(field.value).toBe("@同名@同名");
  field.setSelectionRange(3,3);
  expect(before(field,"deleteContentForward")).toBe(true);
  expect(change).toHaveBeenLastCalledWith("@[first]");
  expect(before(field,"historyUndo")).toBe(true);
  expect(before(field,"historyRedo")).toBe(true);
  expect(field.value).toBe("@同名");
});

it("hides highlighted labels during composition and restores the correct second identity",()=>{
  const change=vi.fn(),view=render(<Mention atomic defaultValue="@[first]@[second]" fallbackOption={()=>({label:"同名"})} onChange={change}/>);
  const field=screen.getByRole("combobox") as HTMLInputElement;
  const highlighted=()=>view.container.querySelectorAll("[aria-hidden=true] [class$=mention-atomic-token]");
  expect(highlighted()).toHaveLength(2);
  field.focus();field.setSelectionRange(1,2);
  fireEvent.compositionStart(field);
  expect(highlighted()).toHaveLength(0);
  fireEvent.change(field,{target:{value:"@中名@同名"}});
  expect(change).not.toHaveBeenCalled();
  fireEvent.compositionEnd(field,{data:"中"});
  expect(change.mock.calls).toEqual([["中@[second]"]]);
  expect(field.value).toBe("中@同名");
  expect(highlighted()).toHaveLength(1);
  expect(highlighted()[0].textContent).toBe("@同名");
});

it("retains a readonly token for copying and leaves native paste untouched",()=>{
  const change=vi.fn();
  render(<Mention atomic readOnly defaultValue="@[first]" onChange={change}/>);
  const input=screen.getByRole("combobox") as HTMLInputElement;
  input.setSelectionRange(1,3);
  const data={setData:vi.fn(),getData:()=> "ignored"};
  fireEvent.copy(input,{clipboardData:data});
  expect(data.setData).toHaveBeenCalledWith("text/plain","@first");
  fireEvent.cut(input,{clipboardData:data});
  fireEvent.paste(input,{clipboardData:data});
  expect(change).not.toHaveBeenCalled();
  expect(input.value).toBe("@first");
});
