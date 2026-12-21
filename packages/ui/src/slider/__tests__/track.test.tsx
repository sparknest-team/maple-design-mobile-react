import { createPortal, flushSync } from "react-dom";
import { LocaleProvider } from "../../locale-provider";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Activity, createRef } from "react";
import { Slider } from "../index";
import { SliderTrack, type SliderInstance } from "../SliderTrack";
import { sliderBounds, sliderValueAt, snap, stepValue } from "../model";

it.each(["focus", "hover"])("does not restore an old thumb tooltip after hiding a %s", interaction => {
  const draw = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <Slider defaultValue={30} aria-label="Volume" />
  </Activity>;
  const view = render(draw("visible"));
  const thumb = screen.getByRole("slider", { name: "Volume" });
  const show = interaction === "focus" ? fireEvent.focus : fireEvent.mouseEnter;
  show(thumb);
  expect(thumb.getAttribute("aria-describedby")).toBe(screen.getByRole("tooltip").id);
  view.rerender(draw("hidden"));
  view.rerender(draw("visible"));
  expect(screen.getByRole("slider")).toBe(thumb);
  expect(screen.queryByRole("tooltip")).toBeNull();
  expect(thumb.hasAttribute("aria-describedby")).toBe(false);
  expect(thumb.getAttribute("aria-valuenow")).toBe("30");
  show(thumb);
  expect(thumb.getAttribute("aria-describedby")).toBe(screen.getByRole("tooltip").id);
});

function pointer(target: Document | Element, name: string, x: number, id = 2) {
  const event = new MouseEvent(name,{bubbles:true,cancelable:true,clientX:x});
  Object.defineProperty(event,"pointerId",{value:id});
  fireEvent(target,event);
}

afterEach(cleanup);


it("uses native fieldset availability for both range thumbs and preserves the first legend", async () => {
  const model = vi.fn(), legendModel = vi.fn();
  const ref = createRef<SliderInstance>();
  const view = render(<fieldset disabled>
    <legend><Slider defaultValue={10} ariaLabel="Legend" onValueChange={legendModel} /></legend>
    <Slider ref={ref} range defaultValue={[20, 40]} ariaLabel={["Low", "High"]} onValueChange={model} />
  </fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const low = screen.getByRole("slider", { name: "Low" });
  const high = screen.getByRole("slider", { name: "High" });
  const legend = screen.getByRole("slider", { name: "Legend" });
  for (const thumb of [low, high]) {
    expect(thumb.getAttribute("aria-disabled")).toBe("true");
    expect(thumb.hasAttribute("tabindex")).toBe(false);
    fireEvent.keyDown(thumb, { key: "ArrowRight" });
  }
  act(() => ref.current?.focus());
  expect(document.activeElement).not.toBe(low);
  expect(model).not.toHaveBeenCalled();
  fireEvent.keyDown(legend, { key: "ArrowRight" });
  expect(legendModel).toHaveBeenCalledExactlyOnceWith(11);

  await act(async () => { group.disabled = false; });
  expect(low.tabIndex).toBe(0);
  expect(high.hasAttribute("aria-disabled")).toBe(false);
  act(() => ref.current?.focus());
  expect(document.activeElement).toBe(low);
  fireEvent.keyDown(low, { key: "ArrowRight" });
  expect(model).toHaveBeenCalledExactlyOnceWith([21, 40]);
});

it("ends a pointer drag once and ignores later movement when its fieldset is disabled", async () => {
  const model = vi.fn(), start = vi.fn(), end = vi.fn();
  const view = render(<fieldset><Slider defaultValue={10} onValueChange={model} onStart={start} onEnd={end} /></fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const thumb = screen.getByRole("slider");
  const track = thumb.parentElement!;
  vi.spyOn(track, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 100, 20));
  pointer(track, "pointerdown", 30);
  expect(model).toHaveBeenCalledExactlyOnceWith(30);

  await act(async () => {
    group.disabled = true;
    pointer(document, "pointermove", 80);
    pointer(document, "pointerup", 90);
  });
  expect(model).toHaveBeenCalledExactlyOnceWith(30);
  expect(end).toHaveBeenCalledExactlyOnceWith(30);
  expect(thumb.getAttribute("aria-valuenow")).toBe("30");

  await act(async () => { group.disabled = false; });
  pointer(track, "pointerdown", 50);
  pointer(document, "pointerup", 60);
  expect(start).toHaveBeenCalledTimes(2);
  expect(model.mock.calls).toEqual([[30], [50], [60]]);
  expect(end.mock.calls).toEqual([[30], [60]]);
});

it.each(["keyboard", "track click", "numeric input"])("ends %s with the original value if onStart locks the slider", interaction => {
  const change = vi.fn(), end = vi.fn();
  const renderSlider = (readOnly: boolean) => <Slider showInput defaultValue={20} readOnly={readOnly}
    onStart={start} onValueChange={change} onEnd={end}/>;
  const start = vi.fn(() => { flushSync(() => view.rerender(renderSlider(true))); });
  const view = render(renderSlider(false));
  const thumb = screen.getByRole("slider");
  const track = thumb.parentElement!;
  vi.spyOn(track,"getBoundingClientRect").mockReturnValue(new DOMRect(0,0,100,20));
  if (interaction === "keyboard") {
    fireEvent.keyDown(thumb,{key:"End"});
  } else if (interaction === "track click") {
    fireEvent.click(track,{clientX:60,detail:0});
  } else {
    const input = screen.getByRole("spinbutton");
    act(() => input.focus());
    fireEvent.change(input,{target:{value:"60"}});
    act(() => input.blur());
  }
  expect(start).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  expect(end).toHaveBeenCalledExactlyOnceWith(20);
  expect(thumb.getAttribute("aria-valuenow")).toBe("20");
});

it("drops a keyboard proposal when onStart removes the slider", () => {
  const change = vi.fn(), end = vi.fn();
  const view = render(<Slider defaultValue={20} onStart={() => flushSync(() => view.rerender(<div/>))}
    onValueChange={change} onEnd={end}/>);
  fireEvent.keyDown(screen.getByRole("slider"),{key:"End"});
  expect(screen.queryByRole("slider")).toBeNull();
  expect(change).not.toHaveBeenCalled();
  expect(end).toHaveBeenCalledExactlyOnceWith(20);
});

it("preserves tiny representable steps, decimal ties and off-grid endpoints", () => {
  for (const step of [1e-13, 1e-200, Number.MIN_VALUE]) {
    const bounds = sliderBounds(0, step * 10, step);
    expect(stepValue(step, 1, bounds)).toBe(step * 2);
    expect(stepValue(step * 2, -1, bounds)).toBe(step);
  }
  expect(snap(0.15, sliderBounds(0.1,1,0.1))).toBe(0.2);
  expect(stepValue(1,-1,sliderBounds(0,1,0.3))).toBe(0.9);
  expect(sliderValueAt(1, sliderBounds(-1e308, 1, 1))).toBe(1);
});
it("keeps range thumbs ordered and names, bounds and tooltips on the corresponding thumb", () => {
  const change = vi.fn(), end = vi.fn(), ref = createRef<SliderInstance>();
  render(<SliderTrack ref={ref} range defaultValue={[2,1]} ariaLabel={["Low","High"]} aria-description="Budget"
    onChange={change} onEnd={end} formatTooltip={n => n+" USD"}/>);
  const low = screen.getByRole("slider",{name:"Low"}), high = screen.getByRole("slider",{name:"High"});
  fireEvent.keyDown(low,{key:"End"});
  fireEvent.keyDown(low,{key:"ArrowRight"});
  expect(change.mock.calls).toEqual([[[2,2]]]);
  expect(end).toHaveBeenCalledTimes(2);
  expect(high.getAttribute("aria-valuemin")).toBe("2");
  expect(high.getAttribute("aria-description")).toBe("Budget");
  fireEvent.focus(high);
  expect(screen.getByRole("tooltip").textContent).toBe("2 USD");
  ref.current?.focus(1);
  expect(document.activeElement).toBe(high);
  ref.current?.blur();
  expect(document.activeElement).not.toBe(high);
});
it("supports reversed horizontal keyboard steps and leaves a controlled value to the owner", () => {
  const change = vi.fn();
  const tree = (readOnly: boolean) => <SliderTrack dir="rtl" value={0.3} max={1} step={0.1} readOnly={readOnly} onChange={change}/>;
  const view = render(tree(false));
  const thumb = screen.getByRole("slider");
  fireEvent.keyDown(thumb,{key:"ArrowRight"});
  expect(change).toHaveBeenLastCalledWith(0.2);
  expect(thumb.getAttribute("aria-valuenow")).toBe("0.3");
  view.rerender(tree(true));
  fireEvent.keyDown(thumb,{key:"Home"});
  expect(change).toHaveBeenCalledTimes(1);
});
it("finishes an interrupted controlled pointer session with its last proposal and drops document listeners", () => {
  const change = vi.fn(), start = vi.fn(), end = vi.fn();
  const update = vi.fn();
  const view = render(<Slider value={10} onValueChange={update} onChange={change} onStart={start} onEnd={end}/>);
  const track = screen.getByRole("slider").parentElement!;
  vi.spyOn(track,"getBoundingClientRect").mockReturnValue({left:0,right:100,width:100,height:20,bottom:20} as DOMRect);
  pointer(track,"pointerdown",30);
  pointer(document,"pointermove",50,4);
  pointer(document,"pointermove",45);
  pointer(document,"pointermove",45);
  view.unmount();
  pointer(document,"pointerup",90);
  expect(start).toHaveBeenCalledTimes(1);
  expect(change.mock.calls).toEqual([[30],[45]]);
  expect(update.mock.calls).toEqual([[30],[45]]);
  expect(update.mock.invocationCallOrder[1]).toBeLessThan(change.mock.invocationCallOrder[1]);
  expect(end.mock.calls).toEqual([[45]]);
});

it("ends a cancelled drag and accepts another gesture when pointer capture has expired", () => {
  const end = vi.fn();
  render(<SliderTrack defaultValue={10} onEnd={end}/>);
  const track = screen.getByRole("slider").parentElement!;
  vi.spyOn(track, "getBoundingClientRect").mockReturnValue({ left: 0, width: 100 } as DOMRect);
  Object.defineProperties(track, {
    hasPointerCapture: { value: () => true },
    releasePointerCapture: { value: () => { throw new DOMException("Pointer expired", "NotFoundError"); } },
  });
  pointer(track, "pointerdown", 25, 1);
  pointer(document, "pointercancel", 25, 1);
  pointer(document, "pointerup", 70, 1);
  expect(end.mock.calls).toEqual([[25]]);
  pointer(track, "pointerdown", 60);
  pointer(document, "pointerup", 65);
  expect(end.mock.calls).toEqual([[25], [65]]);
});

it("aligns both endpoints, fill and drag coordinates with the source reading direction", async () => {
  const host = document.createElement("section");
  const mount = document.createElement("div");
  host.attachShadow({ mode: "open" }).append(mount);
  document.body.append(host);
  const change = vi.fn();
  const ui = (vertical = false) => <LocaleProvider dir="rtl">{createPortal(
    <SliderTrack value={[20, 60]} range marks={{ 20: "Start" }} showTicks step={10}
      orientation={vertical ? "vertical" : "horizontal"} onChange={change} />, mount)}
  </LocaleProvider>;
  const view = render(ui());
  try {
    const [low, high] = Array.from(mount.querySelectorAll<HTMLElement>('[role="slider"]'));
    const track = low!.parentElement!;
    const fill = track.querySelector<HTMLElement>('[class$="__fill"]')!;
    const mark = track.querySelector<HTMLElement>('[class$="__mark"]')!;
    vi.spyOn(track, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 100, 100));
    expect([low!.style.left, high!.style.left, fill.style.left, fill.style.width, mark.style.left])
      .toEqual(["80%", "40%", "40%", "40%", "80%"]);
    fireEvent.keyDown(low!, { key: "ArrowLeft" });
    expect(change).toHaveBeenLastCalledWith([30, 60]);
    pointer(track, "pointerdown", 90);
    expect(change).toHaveBeenLastCalledWith([10, 60]);
    await act(async () => { host.dir = "ltr"; });
    pointer(document, "pointerup", 30);
    expect(change).toHaveBeenLastCalledWith([30, 60]);
    expect([low!.style.left, high!.style.left, fill.style.left, mark.style.left])
      .toEqual(["20%", "60%", "20%", "20%"]);
    view.rerender(ui(true));
    expect([low!.style.bottom, high!.style.bottom, fill.style.bottom, fill.style.height])
      .toEqual(["20%", "60%", "20%", "40%"]);
    fireEvent.keyDown(low!, { key: "ArrowUp" });
    expect(change).toHaveBeenLastCalledWith([30, 60]);
    fireEvent.click(track, { clientX: 10, clientY: 20, detail: 0 });
    expect(change).toHaveBeenLastCalledWith([20, 80]);
  } finally {
    view.unmount();
    host.remove();
  }
});

it("leaves portaled handle actions outside the slider gesture and tooltip", () => {
  const start = vi.fn(), end = vi.fn(), change = vi.fn(), action = vi.fn(), pointerDown = vi.fn();
  render(<div onPointerDown={pointerDown}>
    <SliderTrack defaultValue={20} onStart={start} onEnd={end} onChange={change}
      renderButton={() => <><span>Handle</span>{createPortal(
        <button onClick={action}>Details</button>, document.body
      )}</>} />
  </div>);
  const thumb = screen.getByRole("slider");
  const button = screen.getByRole("button", { name: "Details" });
  vi.spyOn(thumb.parentElement!, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 100, 20));
  act(() => button.focus());
  fireEvent.mouseOver(button);
  pointer(button, "pointerdown", 70);
  pointer(document, "pointerup", 80);
  fireEvent.click(button, { clientX: 75, detail: 0 });
  expect(pointerDown).toHaveBeenCalledOnce();
  expect(action).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(button);
  expect(screen.queryByRole("tooltip")).toBeNull();
  expect(start).not.toHaveBeenCalled();
  expect(end).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();

  pointer(screen.getByText("Handle"), "pointerdown", 20);
  pointer(document, "pointerup", 50);
  expect(document.activeElement).toBe(thumb);
  expect(change.mock.calls).toEqual([[50]]);
  expect(end.mock.calls).toEqual([[50]]);
});

it("keeps every decimal tick including an exact upper grid endpoint", () => {
  const view = render(<Slider min="0" max="0.3" step="0.1" defaultValue={0.2} showTicks />);
  expect([...view.container.querySelectorAll<HTMLElement>(".mp-slider__tick")].map(el => el.style.left))
    .toHaveLength(4);
  expect(view.container.querySelector<HTMLElement>(".mp-slider__tick:last-of-type")?.style.left)
    .toBe("100%");
});

it("positions and moves a thumb across bounds whose finite endpoints overflow on subtraction", () => {
  const change = vi.fn();
  const view = render(<Slider min={-1e308} max={1e308} step={1e308} defaultValue={0} showTicks onChange={change} />);
  const thumb = screen.getByRole("slider");
  const track = thumb.parentElement!;
  vi.spyOn(track, "getBoundingClientRect").mockReturnValue({ left: 0, right: 100, width: 100 } as DOMRect);
  expect(thumb.style.left).toBe("50%");
  expect(view.container.querySelectorAll(".mp-slider__tick")).toHaveLength(3);
  pointer(track, "pointerdown", 75);
  pointer(document, "pointerup", 100);
  expect(change).toHaveBeenCalledTimes(1);
  expect(change).toHaveBeenLastCalledWith(1e308);
  expect(thumb.style.left).toBe("100%");
});

it("chooses the nearer thumb when a pointer is outside a range with very large values", () => {
  const change = vi.fn();
  render(<Slider range min={-1e308} max={1e308} step={1e307}
    defaultValue={[9e307, 1e308]} onChange={change} />);
  const track = screen.getAllByRole("slider")[0].parentElement!;
  vi.spyOn(track, "getBoundingClientRect").mockReturnValue({ left: 0, right: 100, width: 100 } as DOMRect);
  pointer(track, "pointerdown", 0);
  pointer(document, "pointerup", 0);
  expect(change.mock.calls).toEqual([[[-1e308, 1e308]]]);
});

it.each([false,true])("retires the draft gesture and queued input on cancel (controlled: %s)", async controlled => {
  const start = vi.fn(), end = vi.fn(), changes = vi.fn(), opened = vi.fn(), nativeInput = vi.fn();
  render(<Slider showInput editMode="popup" defaultOpen open={controlled ? true : undefined} defaultValue={20}
    aria-label="Volume" onStart={start} onEnd={end} onValueChange={changes} onOpenChange={opened} onInput={nativeInput}/>);
  const thumb = screen.getByRole("slider");
  const track = thumb.parentElement!;
  const field = screen.getByRole<HTMLInputElement>("spinbutton");
  vi.spyOn(track,"getBoundingClientRect").mockReturnValue(new DOMRect(0,0,100,20));
  pointer(track,"pointerdown",35);
  pointer(document,"pointermove",40);
  expect(thumb.getAttribute("aria-valuenow")).toBe("40");

  await act(async () => {
    fireEvent.click(screen.getByRole("button",{name:/^(关闭|close)$/i}));
    pointer(document,"pointermove",80);
    pointer(document,"pointerup",85);
    fireEvent.keyDown(thumb,{key:"End"});
    fireEvent.input(field,{target:{value:"99"}});
    fireEvent.keyDown(field,{key:"Enter"});
  });

  expect(opened).toHaveBeenCalledExactlyOnceWith(false);
  expect(start).toHaveBeenCalledOnce();
  expect(end).toHaveBeenCalledExactlyOnceWith(40);
  expect(nativeInput).not.toHaveBeenCalled();
  expect(changes).not.toHaveBeenCalled();
  if (!controlled) fireEvent.click(screen.getByRole("button",{name:"Volume"}));
  const next = screen.getByRole("slider");
  expect(document.activeElement).toBe(next);
  expect(next.getAttribute("aria-valuenow")).toBe(controlled ? "40" : "20");
  fireEvent.keyDown(next,{key:"ArrowRight"});
  expect(end.mock.calls).toEqual([[40],[controlled ? 41 : 21]]);
  fireEvent.click(screen.getByRole("button",{name:/确定|确认|confirm/i}));
  expect(changes).toHaveBeenCalledExactlyOnceWith(controlled ? 41 : 21);
});
