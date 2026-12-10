import { Activity, StrictMode, createRef } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import { Countdown, type CountdownInstance } from "../index";
afterEach(() => {cleanup();vi.restoreAllMocks();vi.unstubAllGlobals();});

function clock() {
  let now = 0;
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(performance,"now").mockImplementation(() => now);
  vi.stubGlobal("requestAnimationFrame",(fn:FrameRequestCallback) => frames.push(fn));
  vi.stubGlobal("cancelAnimationFrame",vi.fn());
  return {at:(ms:number) => {now = ms;}, frame:(i:number) => act(() => frames[i](now)), frames};
}
it("freezes between frames and rejects cancelled or already consumed frames after resume", () => {
  const time=clock(), ref=createRef<CountdownInstance>(), end=vi.fn(), change=vi.fn();
  const view=render(<Countdown time={1000} format="ss.SSS" ref={ref} onEnd={end} onChange={change}/>);
  time.at(400); change.mockClear(); act(() => ref.current!.pause());
  expect(view.container.textContent).toBe("00.600");
  expect(change).not.toHaveBeenCalled();
  time.at(1000);act(() => ref.current!.start()); change.mockClear();
  time.frame(0);expect(change).not.toHaveBeenCalled();
  time.at(1600);time.frame(1);time.frame(1);
  expect(view.container.textContent).toBe("00.000");
  expect(end).toHaveBeenCalledTimes(1);
});
it("rolls omitted units into the next token, including repeated fractional tokens", () => {
  const view=render(<Countdown time="90061007" autoStart={false} format="HH:mm:ss.SSS / SS / S"/>);
  expect(view.container.textContent).toBe("25:01:01.007 / 00 / 0");
  view.rerender(<Countdown time={-9} autoStart={false}>{data => data.seconds + " seconds"}</Countdown>);
  expect(view.container.textContent).toBe("0 seconds");
});
it("reconciles a changed duration on Activity reveal and permits pausing inside a change callback", () => {
  const time=clock(), ref=createRef<CountdownInstance>(), end=vi.fn();
  const renderTimer = (hidden:boolean,ms:number) => <Activity mode={hidden ? "hidden" : "visible"}><Countdown time={ms}
    ref={ref} onEnd={end} onChange={data => {if (data.milliseconds === 500) ref.current?.pause();}} format="ss.SSS"/></Activity>;
  const view=render(renderTimer(false,2000));
  view.rerender(renderTimer(true,2000));time.at(3000);
  view.rerender(renderTimer(false,1000));expect(view.container.textContent).toBe("01.000");
  time.at(3500);time.frame(time.frames.length-1);
  expect(view.container.textContent).toBe("00.500");
  time.at(5000);time.frame(time.frames.length-1);expect(end).not.toHaveBeenCalled();
});

it("finishes an empty timer once in StrictMode and permits a fresh explicit reset", () => {
  const ref = createRef<CountdownInstance>(), end = vi.fn();
  render(<StrictMode><Countdown time="invalid" ref={ref} onEnd={end}/></StrictMode>);
  expect(end).toHaveBeenCalledTimes(1);
  act(() => ref.current!.start());
  expect(end).toHaveBeenCalledTimes(1);
  act(() => ref.current!.reset());
  expect(end).toHaveBeenCalledTimes(2);
});

it("starts and resets an instance using the configured duration", () => {
  const time = clock();
  const ref = createRef<CountdownInstance>();
  const end = vi.fn();
  Countdown.setPropsDefaults({time: 2000, format: "ss.SSS", autoStart: false});
  onTestFinished(() => Countdown.setPropsDefaults({time: undefined, format: undefined, autoStart: undefined}));

  const view = render(<Countdown ref={ref} onEnd={end}/>);
  expect(view.container.textContent).toBe("02.000");
  expect(time.frames).toHaveLength(0);
  act(() => ref.current!.start());
  time.at(2000);
  time.frame(0);
  expect(end).toHaveBeenCalledTimes(1);
  expect(view.container.textContent).toBe("00.000");
  act(() => ref.current!.reset());
  expect(view.container.textContent).toBe("02.000");
  expect(time.frames).toHaveLength(1);
});

it.each([false, true])("retains a reset during Activity suspension (pause after reset: %s)", pauseAfterReset => {
  const time = clock(), ref = createRef<CountdownInstance>(), end = vi.fn();
  const tree = (hidden: boolean) => <Activity mode={hidden ? "hidden" : "visible"}>
    <Countdown time={1000} format="ss.SSS" ref={ref} onEnd={end}/>
  </Activity>;
  const view = render(tree(false));
  const controls = ref.current!;
  time.at(600);
  view.rerender(tree(true));
  const scheduled = time.frames.length;
  act(() => {
    controls.reset();
    if (pauseAfterReset) controls.pause();
  });
  expect(time.frames).toHaveLength(scheduled);
  time.at(3000);
  view.rerender(tree(false));
  expect(view.container.textContent).toBe("01.000");
  expect(time.frames.length).toBe(scheduled + (pauseAfterReset ? 0 : 1));
  if (pauseAfterReset) act(() => controls.start());
  time.at(4000);
  time.frame(time.frames.length - 1);
  expect(end).toHaveBeenCalledOnce();
  view.unmount();
  act(() => { controls.reset(); controls.start(); });
  expect(end).toHaveBeenCalledOnce();
});
