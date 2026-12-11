import {cleanup,fireEvent,render} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {Table} from "../Table";
afterEach(()=>{cleanup();vi.restoreAllMocks();});
const columns=[{dataIndex:"first",title:"First",width:120},{dataIndex:"second",title:"Second",minWidth:80}];
function mount() {
  vi.spyOn(HTMLElement.prototype,"getBoundingClientRect").mockReturnValue(DOMRect.fromRect({width:120}));
  const change=vi.fn();
  const grid=(dir:"rtl"|"ltr",mode:"fixed"|"auto")=><Table columns={columns} pagination={false}
    data={[{key:"a"}]} dir={dir} tableLayout={mode} columnResizable onColumnResize={change}/>;
  return {view:render(grid("ltr","fixed")),change,grid};
}
it("resizes in keyboard steps, respects direction and clamps to the minimum",()=>{
  const {view,change,grid}=mount();
  const handle=view.getByRole("separator",{name:"调整列宽 First"});
  expect(view.getAllByRole("separator")).toHaveLength(1);
  fireEvent.keyDown(handle,{key:"ArrowRight"});
  expect(change).toHaveBeenLastCalledWith("first",130);
  fireEvent.keyDown(handle,{key:"ArrowLeft",shiftKey:true});
  expect(handle.getAttribute("aria-valuenow")).toBe("80");
  view.rerender(grid("rtl","fixed"));
  fireEvent.keyDown(handle,{key:"ArrowLeft",shiftKey:true});
  expect(change).toHaveBeenLastCalledWith("first",130);
  fireEvent.keyDown(handle,{key:"Home"});
  fireEvent.keyDown(handle,{key:"ArrowRight"});
  expect(view.container.querySelector("col")?.style.width).toBe("40px");
  view.rerender(grid("rtl","auto"));
  expect(view.queryByRole("separator")).toBeNull();
});
it("tracks one pointer and releases the cursor and listeners on cancellation or layout changes",()=>{
  const {view,change,grid}=mount();
  const handle=view.getByRole("separator");
  const pointer=(type:string,id:number,x:number)=>Object.assign(new MouseEvent(type,{
    bubbles:true,cancelable:true,button:0,clientX:x,
  }),{pointerId:id,isPrimary:true});
  const down=(id:number)=>fireEvent(handle,pointer("pointerdown",id,90));
  const move=(id:number,x:number)=>fireEvent(window,pointer("pointermove",id,x));
  down(1);
  move(2,150);
  expect(change).not.toHaveBeenCalled();
  move(1,150);
  expect(change).toHaveBeenLastCalledWith("first",180);
  fireEvent(window,pointer("pointercancel",1,150));
  move(1,170);
  expect(change).toHaveBeenCalledTimes(1);
  view.rerender(grid("rtl","fixed"));
  down(3);
  move(3,70);
  expect(change).toHaveBeenLastCalledWith("first",140);
  view.rerender(grid("rtl","auto"));
  expect(document.body.style.cursor).not.toBe("col-resize");
  move(3,40);
  expect(change).toHaveBeenCalledTimes(2);
});
