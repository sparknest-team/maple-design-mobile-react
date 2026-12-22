import { Activity } from "react";
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import { FloatingPanel } from "../index";
import { nearestPanelAnchor, panelAnchors, panelDuration } from "../normalize";

afterEach(cleanup);
const touches = (y: number) => [{identifier:1,clientY:y}];
it("deduplicates finite anchors, retains tie order, and validates animation duration", () => {
  expect(panelAnchors([300,NaN,100,300,-1],()=>900)).toEqual([300,100]);
  expect(nearestPanelAnchor(200,[300,100])).toBe(300);
  expect(panelAnchors([],()=>900)).toEqual([100,540]);
  expect(panelDuration("0")).toBe(0);
  expect(panelDuration("")).toBe(300);
});
it("applies resisted overflow and snaps on release while honoring a rejected controlled proposal", () => {
  FloatingPanel.setPropsDefaults({anchors:[100,300]});
  onTestFinished(() => FloatingPanel.setPropsDefaults({anchors:undefined}));
  const value = vi.fn(), change = vi.fn(), height = vi.fn();
  const {getByText} = render(<FloatingPanel popupContainer={false} value={100}
    onValueChange={value} onChange={change} onHeightChange={height} header="Move" />);
  const panel = getByText("Move");
  fireEvent.touchStart(panel,{touches:touches(300)});
  expect(document.documentElement.classList.contains("mp--lock")).toBe(true);
  fireEvent.touchMove(panel,{touches:touches(50)});
  expect(panel.style.transform).toContain("310px");
  fireEvent.touchEnd(panel,{touches:[]});
  expect(panel.style.transform).toContain("100px");
  expect(value).toHaveBeenCalledExactlyOnceWith(300);
  expect(change.mock.calls).toEqual([[300]]);
  expect(height.mock.calls).toEqual([[300]]);
  expect(value.mock.invocationCallOrder[0]).toBeLessThan(change.mock.invocationCallOrder[0]);
  expect(change.mock.invocationCallOrder[0]).toBeLessThan(height.mock.invocationCallOrder[0]);
  expect(document.documentElement.classList.contains("mp--lock")).toBe(false);
});

it.each([false, true])("handles consecutive gestures in one batch (controlled=%s)", controlled => {
  const events: [string, number][] = [];
  const {getByText} = render(<FloatingPanel popupContainer={false} anchors={[100,300]} value={controlled ? 100 : undefined}
    onValueChange={value => events.push(["value",value])}
    onChange={value => events.push(["change",value])}
    onHeightChange={value => events.push(["height",value])}
    header={<button>Grab</button>} />);
  const header = getByText("Grab");
  function drag(start: number, stop: number) {
    fireEvent.touchStart(header,{touches:touches(start)});
    fireEvent.touchMove(header,{touches:touches(stop)});
    fireEvent.touchEnd(header,{touches:[]});
  }
  act(() => {
    drag(250,50);
    drag(50,250);
  });
  const expansion: [string, number][] = [["value",300],["change",300],["height",300]];
  const collapse: [string, number][] = [["value",100],["change",100],["height",100]];
  expect(events).toEqual(controlled ? expansion : [...expansion,...collapse]);
  expect(header.parentElement?.style.transform).toContain("100px");
  expect(document.documentElement.classList.contains("mp--lock")).toBe(false);
});

it("cancels an active draft on anchor change and ignores content starts when locked to the header", () => {
  const change = vi.fn(), value = vi.fn();
  const view = (top:number) => <FloatingPanel popupContainer={false} contentDraggable={false} onChange={change} onValueChange={value}
    anchors={[100,top]} header={<button>Grab</button>}>Notes</FloatingPanel>;
  const {getByText,rerender} = render(view(300));
  const body = getByText("Notes"), header = getByText("Grab"), panel = header.parentElement!;
  fireEvent.touchStart(body,{touches:touches(300)});
  expect(document.documentElement.classList.contains("mp--lock")).toBe(false);
  fireEvent.touchStart(header,{touches:touches(300)});
  fireEvent.touchMove(header,{touches:touches(90)});
  rerender(view(240));
  fireEvent.touchEnd(header,{touches:[]});
  expect(change).not.toHaveBeenCalled();
  expect(value).not.toHaveBeenCalled();
  fireEvent.touchStart(header,{touches:touches(240)});
  fireEvent.touchMove(header,{touches:touches(100)});
  fireEvent.touchEnd(header,{touches:[]});
  expect(panel.style.transform).toContain("240px");
  expect(value).toHaveBeenCalledExactlyOnceWith(240);
});

it.each([0, -12])("scrolls when expanded, consumes bottom overflow, and collapses from scrollTop %s", scrollTop => {
  const height = vi.fn();
  const { getByText } = render(<FloatingPanel defaultValue={300} anchors={[100,300]} onHeightChange={height} popupContainer={false}>Notes</FloatingPanel>);
  const body = getByText("Notes");
  Object.defineProperties(body, {scrollHeight:{value:600},clientHeight:{value:200}});
  body.scrollTop = 80;
  fireEvent.touchStart(body, {touches:touches(200)});
  expect(fireEvent.touchMove(body, {touches:touches(160),cancelable:true})).toBe(true);
  body.scrollTop = 400;
  expect(fireEvent.touchMove(body, {touches:touches(120),cancelable:true})).toBe(false);
  fireEvent.touchEnd(body, {touches:[]});
  expect(height).not.toHaveBeenCalled();
  body.scrollTop = scrollTop;
  fireEvent.touchStart(body, {touches:touches(50)});
  fireEvent.touchCancel(body, {touches:touches(50),changedTouches:[{identifier:2,clientY:0}]});
  expect(document.documentElement.classList.contains("mp--lock")).toBe(true);
  expect(fireEvent.touchMove(body, {touches:touches(220),cancelable:true})).toBe(false);
  fireEvent.touchEnd(body, {touches:[]});
  expect(height).toHaveBeenCalledWith(100);
});

it("releases the former document, preserves the live panel and locks only its next owner", () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  try {
    const other = frame.contentDocument!;
    const view = (target: HTMLElement | false) => <FloatingPanel popupContainer={target} defaultValue={100}
      anchors={[100,300]} header={<button>Move</button>}><input aria-label="Draft" /></FloatingPanel>;
    const { getByText, getByLabelText, rerender, unmount } = render(view(false));
    const header = getByText("Move"), input = getByLabelText("Draft") as HTMLInputElement;
    fireEvent.change(input,{target:{value:"Receipt"}});
    fireEvent.touchStart(header,{touches:touches(200)});
    fireEvent.touchMove(header,{touches:touches(80)});
    expect(document.documentElement.classList.contains("mp--lock")).toBe(true);
    rerender(view(other.body));
    expect(other.querySelector("input")).toBe(input);
    expect(input.value).toBe("Receipt");
    expect(document.documentElement.classList.contains("mp--lock")).toBe(false);
    expect(other.documentElement.classList.contains("mp--lock")).toBe(false);
    fireEvent.touchEnd(header,{touches:[]});
    expect(header.parentElement?.style.transform).toContain("100px");
    fireEvent.touchStart(header,{touches:touches(200)});
    expect(other.documentElement.classList.contains("mp--lock")).toBe(true);
    expect(document.documentElement.classList.contains("mp--lock")).toBe(false);
    unmount();
    expect(other.documentElement.classList.contains("mp--lock")).toBe(false);
    expect(other.documentElement.style.overflow).toBe("");
  } finally { frame.remove(); }
});

it.each([false, undefined] as const)("retains panel content and drops the old touch across Activity transitions (container: %s)", popupContainer => {
  const change = vi.fn();
  const tree = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <FloatingPanel popupContainer={popupContainer} anchors={[100, 300]} onHeightChange={change} header={<button>Move</button>}>
      <input aria-label="Draft" />
    </FloatingPanel>
  </Activity>;
  const view = render(tree("visible"));
  const header = view.getByRole("button", { name: "Move" });
  const input = view.getByRole("textbox", { name: "Draft" }) as HTMLInputElement;
  fireEvent.change(input, { target: { value: "Unsaved parcel" } });
  const panel = header.parentElement!;
  fireEvent.touchStart(header, { touches: touches(300) });
  fireEvent.touchMove(header, { touches: touches(120) });
  expect(panel.style.transform).toContain("280px");
  expect(document.documentElement.classList.contains("mp--lock")).toBe(true);

  view.rerender(tree("hidden"));
  expect(document.documentElement.classList.contains("mp--lock")).toBe(false);
  view.rerender(tree("visible"));
  expect(view.getByRole("button", { name: "Move" })).toBe(header);
  expect(view.getByRole("textbox", { name: "Draft" })).toBe(input);
  expect(input.value).toBe("Unsaved parcel");
  expect(panel.style.transform).toContain("100px");
  fireEvent.touchMove(header, { touches: touches(90) });
  fireEvent.touchEnd(header, { touches: [] });
  expect(change).not.toHaveBeenCalled();

  fireEvent.touchStart(header, { touches: touches(300) });
  fireEvent.touchMove(header, { touches: touches(120) });
  fireEvent.touchEnd(header, { touches: [] });
  expect(change).toHaveBeenCalledExactlyOnceWith(300);
});

it("follows the source direction through a portal without replacing the panel or canceling its gesture", async () => {
  const host = document.createElement("div");
  host.dir = "ltr";
  document.body.append(host);
  const change = vi.fn();
  const draw = (inherited: "ltr" | "rtl", dir?: "ltr") => <section dir={inherited}>
    <FloatingPanel dir={dir} popupContainer={host} defaultValue={100} anchors={[100, 300]}
      onHeightChange={change} header={<button>Handle</button>}><input aria-label="Draft" /></FloatingPanel>
  </section>;
  const view = render(draw("rtl"));
  try {
    const panel = host.querySelector<HTMLDivElement>(".mp-floating-panel")!;
    const handle = view.getByRole("button", {name:"Handle"});
    const input = view.getByRole("textbox", {name:"Draft"}) as HTMLInputElement;
    expect(panel.dir).toBe("rtl");
    fireEvent.change(input, {target:{value:"Parcel"}});
    fireEvent.touchStart(handle, {touches:touches(300)});
    fireEvent.touchMove(handle, {touches:touches(150)});
    expect(panel.style.transform).toContain("250px");

    view.rerender(draw("ltr"));
    await waitFor(() => expect(panel.dir).toBe("ltr"));
    expect(host.querySelector(".mp-floating-panel")).toBe(panel);
    expect(input.value).toBe("Parcel");
    expect(panel.style.transform).toContain("250px");
    expect(document.documentElement.classList.contains("mp--lock")).toBe(true);
    fireEvent.touchEnd(handle, {touches:[]});
    expect(change).toHaveBeenCalledExactlyOnceWith(300);
    expect(document.documentElement.classList.contains("mp--lock")).toBe(false);

    view.rerender(draw("rtl", "ltr"));
    expect(panel.dir).toBe("ltr");
    view.rerender(draw("rtl"));
    await waitFor(() => expect(panel.dir).toBe("rtl"));
  } finally {
    view.unmount();
    host.remove();
  }
});
