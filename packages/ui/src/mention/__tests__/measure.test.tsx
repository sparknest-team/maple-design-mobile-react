import {cleanup,fireEvent,render,screen,waitFor} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import Mention from "..";
afterEach(()=>{cleanup();vi.restoreAllMocks();});
it("anchors multiline suggestions to the measured prefix and synchronizes scrolling back to zero",async()=>{
  let top=120;
  const original=HTMLElement.prototype.getBoundingClientRect;
  vi.spyOn(HTMLElement.prototype,"getBoundingClientRect").mockImplementation(function(this:HTMLElement){
    if(this.matches(".mp-mention-measure > span")) return new DOMRect(83,top,8,18);
    if(this.matches(".mp-mention")) return new DOMRect(20,60,240,90);
    return original.call(this);
  });
  const view=render(<Mention type="textarea" prefix="##" options={["alice"]}/>);
  const field=screen.getByRole("textbox") as HTMLTextAreaElement;
  field.focus();field.scrollTop=30;
  fireEvent.change(field,{target:{value:"Line one\nLater ##al tail",selectionStart:19,selectionEnd:19}});
  const option=await screen.findByRole("option");
  const popup=option.closest<HTMLElement>("div.mp-trigger")!;
  const mirror=view.container.querySelector<HTMLElement>(".mp-mention-measure")!;
  expect(mirror.textContent).toBe(field.value);
  expect(mirror.querySelector("span")?.textContent).toBe("##");
  expect(mirror.scrollTop).toBe(30);
  await waitFor(()=>expect([popup.style.left,popup.style.top]).toEqual(["83px","142px"]));
  top=150;field.scrollTop=0;fireEvent.scroll(field);
  expect(mirror.scrollTop).toBe(0);
  expect(popup.style.top).toBe("172px");
  fireEvent.keyDown(field,{key:"Escape"});
  expect(view.container.querySelector(".mp-mention-measure")).toBeNull();
});
