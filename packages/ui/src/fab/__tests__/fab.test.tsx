import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import { createPortal } from "react-dom";
import Fab from "../index";
afterEach(cleanup);

it("proposes state before click and open events, isolates action clicks and restores trigger focus on Escape",async()=>{
  const calls:string[]=[];
  const {getByRole}=render(<Fab popupContainer={false} aria-label="Tools" onOpenChange={v=>calls.push(String(v))}
    onClick={()=>calls.push("click")} onOpen={()=>calls.push("open")} onClose={()=>calls.push("close")}>
    <button>Save</button></Fab>);
  const trigger=getByRole("button",{name:"Tools"});
  act(()=>trigger.focus());
  fireEvent.click(trigger);
  expect(calls).toEqual(["true","click","open"]);
  const action=getByRole("button",{name:"Save"});
  expect(trigger.getAttribute("aria-controls")).toBe(action.closest('[role="presentation"]')?.id);
  fireEvent.click(action);
  expect(calls).toHaveLength(3);
  act(()=>action.focus());
  fireEvent.keyDown(action,{key:"Escape"});
  expect(document.activeElement).toBe(trigger);
  expect(calls.slice(-2)).toEqual(["false","close"]);
  await waitFor(()=>expect(trigger.getAttribute("aria-expanded")).toBe("false"));
});
it("retains parent ownership and only invokes click for an empty action list",()=>{
  const change=vi.fn(),click=vi.fn();
  const {getByRole,rerender}=render(<Fab popupContainer={false} open={false} aria-label="Tools" onOpenChange={change}><button>Save</button></Fab>);
  const trigger=getByRole("button",{name:"Tools"});
  fireEvent.click(trigger);
  expect(change.mock.calls).toEqual([[true]]);
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  rerender(<Fab popupContainer={false} aria-label="Tools" onClick={click} onOpenChange={change}><></></Fab>);
  fireEvent.click(trigger);
  expect(trigger.hasAttribute("aria-controls")).toBe(false);
  expect(click.mock.calls[0][0]).toBe(false);
  expect(change).toHaveBeenCalledTimes(1);
});
it("keeps a hovered menu open while its actions have focus and forwards custom trigger ARIA",async()=>{
  const {getByRole}=render(<Fab popupContainer={false} trigger="hover" aria-label="Compose"
    renderTrigger={({triggerProps})=><button {...triggerProps}>+</button>}><button>Mail</button></Fab>);
  const trigger=getByRole("button",{name:"Compose"});
  fireEvent.mouseEnter(trigger);
  const mail=getByRole("button",{name:"Mail"});
  act(()=>mail.focus());
  fireEvent.mouseLeave(mail);
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  act(()=>mail.blur());
  await waitFor(()=>expect(trigger.getAttribute("aria-expanded")).toBe("false"));
});

it("only finishes the current transition and supplies the live action container",async()=>{
  const entered=vi.fn(),left=vi.fn();
  const view=(open:boolean)=><Fab popupContainer={false} open={open} aria-label="Tools"
    onOpened={entered} onClosed={left}><button>Save</button></Fab>;
  const {getByRole,rerender,unmount}=render(view(false));
  const trigger=getByRole("button",{name:"Tools"});
  const actions=document.getElementById(trigger.getAttribute("aria-controls")!)!;
  rerender(view(true));
  rerender(view(false));
  await waitFor(()=>expect(left).toHaveBeenCalledWith(actions));
  expect(entered).not.toHaveBeenCalled();
  rerender(view(true));
  await waitFor(()=>expect(entered).toHaveBeenCalledWith(actions));
  rerender(view(false));
  unmount();
  await act(async()=>{});
  expect(left).toHaveBeenCalledTimes(1);
});
it("listens for outside clicks in the new owner document after an open menu moves",async()=>{
  const frame=document.createElement("iframe");
  document.body.append(frame);
  const close=vi.fn();
  const view=(destination:HTMLElement|false)=><Fab popupContainer={destination} open aria-label="Tools" onClose={close}><button>Save</button></Fab>;
  try {
    const {getByRole,rerender,unmount}=render(view(false));
    const trigger=getByRole("button",{name:"Tools"});
    rerender(view(frame.contentDocument!.body));
    expect(frame.contentDocument!.querySelector(".mp-fab__trigger")).toBe(trigger);
    fireEvent.click(document.body);
    expect(close).not.toHaveBeenCalled();
    fireEvent.click(frame.contentDocument!.body);
    expect(close).toHaveBeenCalledTimes(1);
    unmount();
    fireEvent.click(frame.contentDocument!.body);
    expect(close).toHaveBeenCalledTimes(1);
  } finally { frame.remove(); }
});

it("closes an initially expanded action list supplied by defaults", () => {
  Fab.setPropsDefaults({defaultOpen:true, popupContainer:false});
  onTestFinished(() => Fab.setPropsDefaults({defaultOpen:undefined, popupContainer:undefined}));
  const change = vi.fn();
  const view = render(<Fab aria-label="Tools" onOpenChange={change}><button>Save</button></Fab>);
  const trigger = view.getByRole("button", {name:"Tools"});
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  fireEvent.click(trigger);
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(change.mock.calls).toEqual([[false]]);
});

it("ignores Escape from a nested external portal without losing the real trigger's focus target", () => {
  const close = vi.fn();
  const view = render(<Fab popupContainer={false} aria-label="Tools" defaultOpen onClose={close}
    renderTrigger={({triggerProps}) => <>
      <button {...triggerProps}>Tools</button>
      {createPortal(<button>External field</button>, document.body)}
    </>}>
      <button>Save</button>
    </Fab>);
  const trigger = view.getByRole("button", {name:"Tools"});
  trigger.focus();
  const external = view.getByRole("button", {name:"External field"});
  external.focus();
  fireEvent.keyDown(external, {key:"Escape"});
  expect(close).not.toHaveBeenCalled();
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  const action = view.getByRole("button", {name:"Save"});
  action.focus();
  fireEvent.keyDown(action, {key:"Escape"});
  expect(close).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(trigger);
});

it("makes closing actions noninteractive before the animation has finished", () => {
  const finish = vi.fn();
  const draw = (open: boolean) => <Fab popupContainer={false} open={open} aria-label="Tools" onClosed={finish}>
    <button>Save</button>
  </Fab>;
  const view = render(draw(true));
  const action = view.getByRole("button", {name: "Save"});
  const actions = action.closest(".mp-fab__actions")!;
  view.rerender(draw(false));
  expect(finish).not.toHaveBeenCalled();
  expect(actions.getAttribute("aria-hidden")).toBe("true");
  expect(actions.hasAttribute("inert")).toBe(true);
  view.rerender(draw(true));
  expect(view.getByRole("button", {name:"Save"})).toBe(action);
  expect(actions.hasAttribute("inert")).toBe(false);
});
