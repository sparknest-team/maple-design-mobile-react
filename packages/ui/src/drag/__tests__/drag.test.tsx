import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { Activity, createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { createPortal } from "react-dom";
import Drag, { type DragInstance } from "../index";
afterEach(cleanup);

it("tracks the finger that starts on the handle when another finger is already down", () => {
  const click = vi.fn();
  const view = render(<Drag popupContainer={false} axis="x" onClick={click}>Handle</Drag>);
  const node = view.getByText("Handle");
  vi.spyOn(node, "getBoundingClientRect").mockReturnValue(new DOMRect(20, 10, 60, 40));
  const other = { identifier: 1, clientX: 300, clientY: 100 };
  const finger = (clientX: number) => ({ identifier: 2, clientX, clientY: 20 });
  fireEvent.touchStart(node, { touches: [other, finger(40)], changedTouches: [finger(40)] });
  const otherMoved = { ...other, clientX: 320 };
  expect(fireEvent.touchMove(node, { touches: [otherMoved, finger(40)], changedTouches: [otherMoved] })).toBe(true);
  expect(node.style.transform).toBe("");
  fireEvent.touchMove(node, { touches: [other, finger(70)], changedTouches: [finger(70)] });
  expect(node.style.transform).toBe("translate(50px, 10px)");

  fireEvent.touchEnd(node, { touches: [other], changedTouches: [finger(70)] });
  fireEvent.touchCancel(node, { touches: [], changedTouches: [other] });
  fireEvent.click(node);
  expect(click).not.toHaveBeenCalled();
});

it("applies the current attraction when releasing an already positioned handle without moving it", () => {
  const ref = createRef<DragInstance>(), click = vi.fn();
  const draw = (snap: boolean) => <Drag ref={ref} popupContainer={false} onClick={click}
    attraction={snap ? "x" : undefined}>Handle</Drag>;
  const view = render(draw(true));
  const node = view.getByText("Handle");
  const rect = vi.spyOn(node, "getBoundingClientRect").mockReturnValue(new DOMRect(50, 20, 60, 40));
  const finger = (clientX: number) => ({ identifier: 1, clientX, clientY: 20 });
  const tap = () => {
    fireEvent.touchStart(node, { touches: [finger(60)], changedTouches: [finger(60)] });
    fireEvent.touchEnd(node, { touches: [], changedTouches: [finger(60)] });
    fireEvent.click(node);
  };

  tap();
  expect(node.style.transform).toBe("");
  expect(click).toHaveBeenCalledTimes(1);
  view.rerender(draw(false));
  fireEvent.touchStart(node, { touches: [finger(60)] });
  fireEvent.touchMove(node, { touches: [finger(100)] });
  fireEvent.touchEnd(node, { touches: [] });
  expect(node.style.transform).toBe("translate(90px, 20px)");

  view.rerender(draw(true));
  rect.mockReturnValue(new DOMRect(90, 20, 60, 40));
  tap();
  expect(node.style.transform).toBe("translate(0px, 20px)");
  expect(click).toHaveBeenCalledTimes(2);

  act(() => ref.current!.reset());
  rect.mockReturnValue(new DOMRect(50, 20, 60, 40));
  tap();
  expect(node.style.transform).toBe("");
  expect(click).toHaveBeenCalledTimes(3);
});

it("clamps updated bounds, retires disabled drags and restores caller styling on reset", () => {
  const ref = createRef<DragInstance>(), click = vi.fn();
  const view = (right: number, disabled = false) => <Drag popupContainer={false} ref={ref} disabled={disabled}
    boundary={{right}} onClick={click} style={{left:12,color:"red"}}>Handle</Drag>;
  const {getByText,rerender} = render(view(0));
  const node = getByText("Handle"), parent = node.parentElement!;
  Object.defineProperty(node,"offsetParent",{value:parent});
  Object.defineProperties(parent,{clientWidth:{value:300},clientHeight:{value:200}});
  vi.spyOn(node,"getBoundingClientRect").mockReturnValue(new DOMRect(0,0,60,40));
  const finger = (n: number) => [{identifier:1, clientX:n, clientY:n}];
  fireEvent.touchStart(node,{touches:finger(0)});
  fireEvent.touchMove(node,{touches:finger(500)});
  expect(node.style.transform).toBe("translate(240px, 160px)");
  fireEvent.click(node);
  expect(click).not.toHaveBeenCalled();
  rerender(view(100,true));
  expect(node.style.transform).toBe("translate(140px, 160px)");
  fireEvent.touchEnd(node,{touches:[]});
  fireEvent.click(node);
  expect(click).toHaveBeenCalledTimes(1);
  act(() => ref.current!.reset());
  expect(node.style.transform).toBe("");
  expect(node.style.left).toBe("12px");
  expect(node.style.color).toBe("red");
});
it("mounts in the selected portal and falls back to the owner body", () => {
  const target = document.createElement("aside");
  document.body.append(target);
  try {
    const { rerender } = render(<Drag popupContainer={target}>Pin</Drag>);
    expect(target.querySelector(".mp-drag")?.textContent).toBe("Pin");
    rerender(<Drag popupContainer="#missing">Pin</Drag>);
    expect(document.body.querySelector(":scope > div[style] > .mp-drag")?.textContent).toBe("Pin");
    expect(target.childElementCount).toBe(0);
  } finally { target.remove(); }
});

it("follows the source direction through a portal while preserving the focused field and active drag", async () => {
  const destination = document.createElement("aside");
  destination.dir = "ltr";
  document.body.append(destination);
  try {
    const view = (dir?: string) => <section dir="rtl">
      <Drag popupContainer={destination} dir={dir}><input aria-label="Note" defaultValue="Draft" /></Drag>
    </section>;
    const { container, rerender } = render(view());
    const node = destination.querySelector<HTMLElement>(".mp-drag")!;
    const field = node.querySelector("input")!;
    const source = container.querySelector("section")!;
    const finger = (x: number) => [{ identifier: 1, clientX: x, clientY: 0 }];
    expect(node.dir).toBe("rtl");
    field.focus();
    fireEvent.touchStart(node, { touches: finger(0) });
    fireEvent.touchMove(node, { touches: finger(20) });
    expect(node.style.transform).toBe("translate(20px, 0px)");
    source.dir = "ltr";
    await waitFor(() => expect(node.dir).toBe("ltr"));
    fireEvent.touchMove(node, { touches: finger(45) });
    expect(node.style.transform).toBe("translate(45px, 0px)");
    rerender(view("rtl"));
    expect(destination.querySelector("input")).toBe(field);
    expect(document.activeElement).toBe(field);
    expect(field.value).toBe("Draft");
    expect(node.dir).toBe("rtl");
  } finally { destination.remove(); }
});

it("preserves live children across inline, external and iframe destinations and cancels the prior gesture", () => {
  const target = document.createElement("aside"), frame = document.createElement("iframe");
  document.body.append(target, frame);
  try {
    const view = (destination: false | HTMLElement) => <Drag popupContainer={destination}><input aria-label="Note" /></Drag>;
    const {getByLabelText,rerender,unmount} = render(view(false));
    const input = getByLabelText("Note") as HTMLInputElement;
    fireEvent.change(input,{target:{value:"Keep this note"}});
    const node = input.parentElement!;
    const finger = (x: number) => [{identifier:2,clientX:x,clientY:0}];
    fireEvent.touchStart(node,{touches:finger(10)});
    rerender(view(target));
    expect(target.querySelector("input")).toBe(input);
    fireEvent.touchMove(node,{touches:finger(50)});
    expect(node.style.transform).toBe("");
    rerender(view(frame.contentDocument!.body));
    expect(frame.contentDocument!.querySelector("input")).toBe(input);
    fireEvent.touchStart(node,{touches:finger(0)});
    fireEvent.touchMove(node,{touches:finger(30)});
    expect(node.style.transform).toBe("translate(30px, 0px)");
    rerender(view(false));
    expect(getByLabelText("Note")).toBe(input);
    expect(input.value).toBe("Keep this note");
    unmount();
    expect(target.children).toHaveLength(0);
    expect(frame.contentDocument!.body.children).toHaveLength(0);
  } finally { target.remove(); frame.remove(); }
});

it("continues a live gesture from the remeasured visual position", () => {
  const ref = createRef<DragInstance>();
  const view = render(<Drag ref={ref} axis="x" popupContainer={false}>Handle</Drag>);
  const node = view.getByText("Handle");
  const geometry = vi.spyOn(node, "getBoundingClientRect").mockReturnValue(new DOMRect(10, 20, 60, 40));
  const finger = (x: number) => ({touches: [{identifier: 1, clientX: x, clientY: 20}]});
  fireEvent.touchStart(node, finger(10));
  fireEvent.touchMove(node, finger(40));
  expect(node.style.transform).toBe("translate(40px, 20px)");

  geometry.mockReturnValue(new DOMRect(85, 20, 60, 40));
  act(() => ref.current!.resize());
  expect(node.style.transform).toBe("translate(85px, 20px)");
  fireEvent.touchMove(node, finger(50));
  expect(node.style.transform).toBe("translate(95px, 20px)");
});

it("keeps the original starting inset until the first move of a new drag after reset", () => {
  const ref = createRef<DragInstance>();
  const view = render(<Drag ref={ref} axis="x" attraction="x" boundary={{ left: 40 }}
    popupContainer={false} style={{ left: 10 }}>Handle</Drag>);
  const node = view.getByText("Handle");
  vi.spyOn(node, "getBoundingClientRect").mockReturnValue(new DOMRect(10, 20, 60, 40));
  const finger = (identifier: number, clientX: number) => [{ identifier, clientX, clientY: 20 }];
  fireEvent.touchStart(node, { touches: finger(1, 10) });
  fireEvent.touchMove(node, { touches: finger(1, 95) });
  expect(node.style.transform).toBe("translate(95px, 20px)");

  act(() => ref.current!.reset());
  fireEvent.touchEnd(node, { touches: [], changedTouches: finger(1, 95) });
  expect(node.style.transform).toBe("");
  expect(node.style.left).toBe("10px");
  expect(node.classList.contains("mp-drag--transition")).toBe(false);

  fireEvent.touchStart(node, { touches: finger(2, 10) });
  act(() => ref.current!.resize());
  fireEvent.touchMove(node, { touches: finger(2, 45) });
  expect(node.style.transform).toBe("translate(45px, 20px)");
  fireEvent.touchEnd(node, { touches: [], changedTouches: finger(2, 45) });
  expect(node.style.transform).toBe("translate(40px, 20px)");
});

it("rebinds to a new document when the same portal target is adopted between gestures", async () => {
  const target = document.createElement("aside"), frame = document.createElement("iframe");
  document.body.append(target, frame);
  try {
    const view = render(<Drag popupContainer={target}>Adopted handle</Drag>);
    const node = view.getByText("Adopted handle");
    const rect = vi.spyOn(node, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 60, 40));
    const finger = (x: number) => ({touches:[{identifier:1, clientX:x, clientY:0}]});
    fireEvent.touchStart(node, finger(0));
    fireEvent.touchMove(node, finger(40));
    expect(node.style.transform).toBe("translate(40px, 0px)");

    const nextDocument = frame.contentDocument!;
    nextDocument.body.append(target);
    fireEvent.touchMove(node, finger(100));
    expect(node.style.transform).toBe("translate(40px, 0px)");
    await act(async () => {});
    expect(target.querySelector(".mp-drag")).toBe(node);
    fireEvent.touchMove(node, finger(140));
    expect(node.style.transform).toBe("translate(40px, 0px)");

    rect.mockReturnValue(new DOMRect(85, 0, 60, 40));
    fireEvent(window, new Event("resize"));
    expect(node.style.transform).toBe("translate(40px, 0px)");
    fireEvent(frame.contentWindow!, new Event("resize"));
    expect(node.style.transform).toBe("translate(85px, 0px)");
    fireEvent.touchStart(node, finger(20));
    fireEvent.touchMove(node, finger(45));
    expect(node.style.transform).toBe("translate(110px, 0px)");
  } finally {
    cleanup();
    target.remove();
    frame.remove();
  }
});

it("keeps the dragged position when retained commands run during Activity suspension", () => {
  const ref = createRef<DragInstance>(), click = vi.fn();
  const tree = (mode: "hidden" | "visible") => <Activity mode={mode}>
    <Drag popupContainer={false} ref={ref} onClick={click}>Handle</Drag>
  </Activity>;
  const view = render(tree("visible"));
  const node = view.getByText("Handle"), retained = ref.current!;
  const finger = (x: number) => ({touches:[{identifier:1, clientX:x, clientY:0}]});
  fireEvent.touchStart(node, finger(0));
  fireEvent.touchMove(node, finger(40));
  view.rerender(tree("hidden"));
  act(() => retained.reset());
  fireEvent.click(node);
  expect(click).not.toHaveBeenCalled();
  view.rerender(tree("visible"));
  expect(node.style.transform).toBe("translate(40px, 0px)");
  act(() => retained.reset());
  expect(node.style.transform).toBe("");
});

it("emits native content clicks and ignores clicks inside an external child portal", () => {
  const click = vi.fn(), outside = vi.fn();
  const view = render(<Drag popupContainer={false} onClick={click}>
    <button>Open detail</button>
    {createPortal(<button onClick={outside}>Portal action</button>, document.body)}
  </Drag>);
  fireEvent.click(view.getByRole("button", {name: "Portal action"}));
  expect(outside).toHaveBeenCalledOnce();
  expect(click).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", {name: "Open detail"}));
  expect(click).toHaveBeenCalledOnce();
});
