import {act,cleanup,fireEvent,render,waitFor} from "@testing-library/react";
import {createPortal} from "react-dom";
import {renderToString} from "react-dom/server";
import {afterEach,expect,it,vi} from "vitest";
import {Upload} from "../index";
afterEach(cleanup);

it("leaves keyboard activation with the nested button and opens only once when its click calls chooseFile",()=>{
  const beforeChoose=vi.fn();
  const view=render(<Upload beforeChoose={beforeChoose} renderTrigger={({chooseFile})=><button onClick={chooseFile}>Attach</button>}/>);
  const button=view.getByRole("button",{name:"Attach"});
  const native=vi.spyOn(view.container.querySelector("input")!,"click").mockImplementation(()=>{});
  expect(view.getAllByRole("button")).toHaveLength(1);
  fireEvent.keyDown(button,{key:"Enter"});
  expect(beforeChoose).not.toHaveBeenCalled();
  fireEvent.click(button);
  expect(native).toHaveBeenCalledOnce();
  expect(beforeChoose).not.toHaveBeenCalled();
});

it("uses the wrapper for plain trigger content, shows pending feedback during async beforeChoose, and locks duplicate activation",async()=>{
  let decide!:(allowed?:boolean)=>void;
  const beforeChoose=vi.fn(()=>new Promise<boolean|void>(resolve=>{decide=resolve;}));
  const view=render(<Upload aria-label="Receipts" beforeChoose={beforeChoose} renderTrigger={()=><span>Receipt</span>}/>);
  const button=view.getByRole("button",{name:"Receipt"});
  const group=view.getByRole("group",{name:"Receipts"});
  const native=vi.spyOn(view.container.querySelector("input")!,"click").mockImplementation(()=>{});
  fireEvent.keyDown(button,{key:" "});
  fireEvent.click(button);
  expect(beforeChoose).toHaveBeenCalledOnce();
  expect(group.getAttribute("aria-busy")).toBe("true");
  expect(view.container.querySelector(".mp-pending-feedback")).not.toBeNull();
  expect(native).not.toHaveBeenCalled();
  await act(async()=>{decide(true);});
  expect(group.hasAttribute("aria-busy")).toBe(false);
  expect(native).toHaveBeenCalledOnce();

  // Returning false vetoes opening the native file picker
  fireEvent.click(button);
  expect(beforeChoose).toHaveBeenCalledTimes(2);
  await act(async()=>{decide(false);});
  expect(native).toHaveBeenCalledTimes(1);
});

it("only runs the default chooser for native trigger clicks and allows explicit portal actions", async () => {
  const beforeChoose = vi.fn(() => true);
  const view = render(<Upload editMode="direct" beforeChoose={beforeChoose} renderTrigger={({chooseFile}) => <>
    <span>Choose invoice</span>
    {createPortal(<aside>
      <p>Choose a PDF file.</p>
      <button type="button" onClick={chooseFile}>Choose from help</button>
    </aside>, document.body)}
  </>}/>);
  const native = vi.spyOn(view.container.querySelector<HTMLInputElement>('input[type="file"]')!, "click")
    .mockImplementation(() => {});

  await act(async () => { fireEvent.click(view.getByText("Choose a PDF file.")); });
  expect(beforeChoose).not.toHaveBeenCalled();
  expect(native).not.toHaveBeenCalled();

  await act(async () => { fireEvent.click(view.getByRole("button", {name: "Choose from help"})); });
  expect(beforeChoose).not.toHaveBeenCalled();
  expect(native).toHaveBeenCalledTimes(1);

  await act(async () => { fireEvent.click(view.getByText("Choose invoice")); });
  expect(beforeChoose).toHaveBeenCalledTimes(1);
  expect(native).toHaveBeenCalledTimes(2);
});

it("updates the wrapper tab stop when a nested widget becomes hidden or visible",async()=>{
  const view=render(<Upload renderTrigger={()=><span role="unknown BUTTON" tabIndex={-1}>Attach</span>}/>);
  const host=view.container.querySelector<HTMLElement>(".mp-upload__trigger")!;
  const widget=host.firstElementChild as HTMLElement;
  expect(host.hasAttribute("tabindex")).toBe(false);
  widget.hidden=true;
  await waitFor(()=>expect(host.tabIndex).toBe(0));
  widget.hidden=false;
  await waitFor(()=>expect(host.hasAttribute("tabindex")).toBe(false));
});

it("honors prevented clicks, rejected beforeChoose guards and the initial server-rendered ownership hint",async()=>{
  const beforeChoose=vi.fn(()=>Promise.reject(new Error("Canceled")));
  const view=render(<Upload beforeChoose={beforeChoose} renderTrigger={()=><button onClick={e=>e.preventDefault()}>Attach</button>}/>);
  fireEvent.click(view.getByRole("button",{name:"Attach"}));
  expect(beforeChoose).not.toHaveBeenCalled();
  view.rerender(<Upload beforeChoose={beforeChoose} renderTrigger={()=><span>Choose</span>}/>);
  const native=vi.spyOn(view.container.querySelector("input")!,"click").mockImplementation(()=>{});
  await act(async()=>{fireEvent.click(view.getByText("Choose"));});
  expect(beforeChoose).toHaveBeenCalledOnce();
  expect(native).not.toHaveBeenCalled();
  expect(renderToString(<Upload initialTriggerInteractive renderTrigger={()=><button>Attach</button>}/>)).not.toContain('role="button"');
});

function drag(eventType: string, target: HTMLElement, relatedTarget: EventTarget | null = null, files: File[] = []) {
  const event = new Event(eventType, { bubbles: true, cancelable: true });
  Object.defineProperties(event, {
    relatedTarget: { value: relatedTarget },
    dataTransfer: { value: { files } },
  });
  fireEvent(target, event);
  return event;
}

it("retains drag feedback across descendants and clears it when the trigger becomes unavailable", () => {
  function uploader(options: { disabled?: boolean; draggable?: boolean; showUploadButton?: boolean }) {
    return <Upload draggable {...options} renderTrigger={({ dragOver }) =>
      <span data-testid="feedback" data-over={dragOver}><span>File</span><span>Folder</span></span>}/>;
  }
  const view = render(uploader({}));
  const feedback = () => view.getByTestId("feedback");
  drag("dragover", view.getByText("File"));
  expect(feedback().getAttribute("data-over")).toBe("true");
  drag("dragleave", view.getByText("File"), view.getByText("Folder"));
  expect(feedback().getAttribute("data-over")).toBe("true");
  drag("dragleave", view.getByText("Folder"), document.body);
  expect(feedback().getAttribute("data-over")).toBe("false");

  for (const unavailable of [{ disabled: true }, { draggable: false }, { showUploadButton: false }]) {
    drag("dragover", view.getByText("File"));
    expect(feedback().getAttribute("data-over")).toBe("true");
    view.rerender(uploader(unavailable));
    expect(view.queryByTestId("feedback")?.getAttribute("data-over")).toBe(unavailable.showUploadButton === false ? undefined : "false");
    view.rerender(uploader({}));
    expect(feedback().getAttribute("data-over")).toBe("false");
  }
});

it("handles a drop in the nearest active uploader only", async () => {
  const outer = vi.fn();
  const inner = vi.fn();
  function uploaders(innerDisabled = false, portalled = false) {
    const nested = <Upload draggable disabled={innerDisabled} autoUpload={false} onChange={inner} renderTrigger={({ dragOver: over }) =>
      <span data-testid="inner" data-over={over}>Nested files</span>}/>;
    return <Upload draggable autoUpload={false} onChange={outer} renderTrigger={({ dragOver }) =>
      <div data-testid="outer" data-over={dragOver}>
        {portalled ? createPortal(nested, document.body) : nested}
      </div>}/>;
  }
  const view = render(uploaders());
  const from = view.getByTestId("inner");
  const file = new File(["contents"], "notes.txt", { type: "text/plain" });
  expect(drag("dragover", from).defaultPrevented).toBe(true);
  expect(from.getAttribute("data-over")).toBe("true");
  expect(view.getByTestId("outer").getAttribute("data-over")).toBe("false");
  await act(async () => { drag("drop", from, null, [file]); });
  expect(inner).toHaveBeenCalledOnce();
  expect(outer).not.toHaveBeenCalled();
  expect(from.getAttribute("data-over")).toBe("false");

  view.rerender(uploaders(true));
  expect(drag("dragover", from).defaultPrevented).toBe(true);
  expect(from.getAttribute("data-over")).toBe("false");
  expect(view.getByTestId("outer").getAttribute("data-over")).toBe("true");
  await act(async () => { drag("drop", from, null, [file]); });
  expect(inner).toHaveBeenCalledOnce();
  expect(outer).toHaveBeenCalledOnce();

  view.rerender(uploaders(true, true));
  const portalled = view.getByTestId("inner");
  expect(drag("dragover", portalled).defaultPrevented).toBe(false);
  await act(async () => { drag("drop", portalled, null, [file]); });
  expect(view.getByTestId("outer").getAttribute("data-over")).toBe("false");
  expect(inner).toHaveBeenCalledOnce();
  expect(outer).toHaveBeenCalledOnce();
});
