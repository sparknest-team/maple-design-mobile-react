import {act,cleanup,fireEvent,render,waitFor,within} from "@testing-library/react";
import {afterEach,expect,it,onTestFinished,vi} from "vitest";
import {Trigger} from "..";
import {listenPopupClicks} from "../popup-click";

afterEach(cleanup);

it("waits past capture-listener microtasks for the closed-root event path",async()=>{
  vi.useFakeTimers();
  const host=document.body.appendChild(document.createElement("div"));
  const root=host.attachShadow({mode:"closed"});
  const panel=root.appendChild(document.createElement("button"));
  const listener=vi.fn();
  const release=listenPopupClicks([document],[panel],listener);
  try {
    const event=new MouseEvent("click");
    const path=vi.spyOn(event,"composedPath").mockReturnValue([host,document]);
    document.dispatchEvent(event);
    await Promise.resolve();
    expect(listener).not.toHaveBeenCalled();
    path.mockReturnValue([panel,root,host,document]);
    root.dispatchEvent(event);
    expect(listener).toHaveBeenCalledExactlyOnceWith(event,[panel,root,host,document],document);
    vi.runAllTimers();
    expect(listener).toHaveBeenCalledOnce();
  } finally {release();host.remove();vi.useRealTimers();}
});

it.each(["open","closed","nested"] as const)("distinguishes inside and outside clicks in a %s shadow root",async mode=>{
  const host=document.body.appendChild(document.createElement("div"));
  const outer=host.attachShadow({mode:mode==="open" ? "open" : "closed"});
  const root=mode==="nested" ? outer.appendChild(document.createElement("div")).attachShadow({mode:"closed"}) : outer;
  const container=root.appendChild(document.createElement("div"));
  const changes=vi.fn(),outside=vi.fn();
  const view=render(<><button>Outside</button><Trigger trigger="click" popupContainer={false}
    onOpenChange={changes} onClickOutside={outside} content={<button>Panel action</button>}>
    <button>Open</button></Trigger></>,{container});
  onTestFinished(()=>{view.unmount();host.remove();});
  const page=within(container),open=page.getByRole("button",{name:"Open"});
  fireEvent.click(open);
  fireEvent.click(page.getByRole("button",{name:"Panel action"}));
  expect(changes.mock.calls).toEqual([[true]]);
  expect(outside).not.toHaveBeenCalled();
  fireEvent.click(page.getByRole("button",{name:"Outside"}));
  expect(changes.mock.calls).toEqual([[true],[false]]);
  expect(outside).toHaveBeenCalledOnce();
  fireEvent.click(open);
  await act(async()=>fireEvent.click(document.body));
  expect(changes.mock.calls).toEqual([[true],[false],[true],[false]]);
  expect(outside).toHaveBeenCalledTimes(2);
  fireEvent.click(open);
  await act(async()=>fireEvent.click(host));
  await waitFor(()=>expect(changes).toHaveBeenCalledTimes(6));
  expect(changes.mock.calls).toEqual([[true],[false],[true],[false],[true],[false]]);
  expect(outside).toHaveBeenCalledTimes(3);
});

it("allows synchronous cancellation inside a closed root and releases deferred host clicks on unmount",async()=>{
  const host=document.body.appendChild(document.createElement("div"));
  const root=host.attachShadow({mode:"closed"});
  const container=root.appendChild(document.createElement("div"));
  const changes=vi.fn(),outside=vi.fn((event:Event)=>event.preventDefault());
  const view=render(<><button>Outside</button><Trigger defaultOpen popupContainer={false}
    onOpenChange={changes} onClickOutside={outside} content={<button onClick={event=>event.stopPropagation()}>Panel action</button>}>
    <button>Open</button></Trigger></>,{container});
  onTestFinished(()=>{view.unmount();host.remove();});
  const page=within(container);
  await act(async()=>fireEvent.click(page.getByRole("button",{name:"Panel action"})));
  expect(outside).not.toHaveBeenCalled();
  expect(fireEvent.click(page.getByRole("button",{name:"Outside"}))).toBe(false);
  expect(outside).toHaveBeenCalledOnce();
  expect(changes).not.toHaveBeenCalled();
  await act(async()=>{fireEvent.click(host);view.unmount();});
  expect(outside).toHaveBeenCalledOnce();
});
