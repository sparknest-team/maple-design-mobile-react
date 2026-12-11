import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { PickerColumnView } from "../PickerColumnView";

afterEach(()=>{ cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
const column={index:0,options:Array.from({length:10},(_,n)=>({text:String(n)}))};
function mountWheel() {
  const select=vi.fn();
  const view=(disabled=false)=><PickerColumnView id="seat" label="Seat" column={column}
    center={110} optionHeight={44} disabled={disabled} onSelect={select} />;
  const ui=render(view());
  const list=ui.getByRole("listbox"), wheel=list.firstElementChild as HTMLDivElement;
  return {select,list,wheel,ui,view};
}
const touches=(y:number)=>[{identifier:1,clientY:y}];
function transition(node:Element, property="transform") {
  const event=new Event("transitionend",{bubbles:true});
  Object.defineProperty(event,"propertyName",{value:property});
  fireEvent(node,event);
}
it("projects a fast swipe to the last bounded row and publishes once after the transform finishes",()=>{
  const {select,list,wheel}=mountWheel();
  const now=vi.spyOn(window.performance,"now").mockReturnValue(100);
  fireEvent.touchStart(list,{touches:touches(200)});
  now.mockReturnValue(120);
  fireEvent.touchMove(list,{touches:touches(150)});
  fireEvent.touchEnd(list,{touches:[]});
  expect(wheel.style.transform).toBe("translateY(-286px)");
  expect(wheel.style.transitionDuration).toBe("1000ms");
  transition(wheel.firstElementChild!);
  transition(wheel,"opacity");
  expect(select).not.toHaveBeenCalled();
  transition(wheel);transition(wheel);
  expect(select.mock.calls).toEqual([[9, "touch"]]);
  expect(wheel.style.transform).toBe("translateY(110px)");
});
it("invalidates an interrupted completion and a drag disabled mid-gesture",()=>{
  const {select,list,wheel,ui,view}=mountWheel();
  const add=vi.spyOn(wheel,"addEventListener");
  fireEvent.click(ui.getByRole("option",{name:"2"}));
  const stale=add.mock.calls.find(([name])=>name==="transitionend")![1] as EventListener;
  fireEvent.touchStart(list,{touches:touches(100)});
  fireEvent.touchMove(list,{touches:touches(50)});
  stale({target:wheel,propertyName:"transform"} as unknown as TransitionEvent);
  ui.rerender(view(true));
  fireEvent.touchEnd(list,{touches:[]});
  transition(wheel);
  expect(select).not.toHaveBeenCalled();
  expect(wheel.style.transform).toBe("translateY(110px)");
});
it("settles an in-flight click immediately when reduced motion is enabled",()=>{
  const media=Object.assign(new EventTarget(),{matches:false});
  vi.stubGlobal("matchMedia",()=>media);
  const {ui,select,wheel}=mountWheel();
  fireEvent.click(ui.getByRole("option",{name:"4"}));
  expect(select).not.toHaveBeenCalled();
  media.matches=true;
  media.dispatchEvent(new Event("change"));
  expect(select.mock.calls).toEqual([[4, "click"]]);
  transition(wheel);
  fireEvent.click(ui.getByRole("option",{name:"1"}));
  expect(select.mock.calls).toEqual([[4, "click"], [1, "click"]]);
});
