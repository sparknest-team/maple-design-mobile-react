import { Activity, createRef } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { CountTo, type CountToInstance } from "../index";
afterEach(() => {cleanup();vi.restoreAllMocks();vi.unstubAllGlobals();});
function clock() {
  let now = 0, sequence = 0;
  const frames = new Map<number,FrameRequestCallback>();
  vi.spyOn(performance,"now").mockImplementation(() => now);
  vi.stubGlobal("requestAnimationFrame",(fn:FrameRequestCallback) => {frames.set(++sequence,fn);return sequence;});
  vi.stubGlobal("cancelAnimationFrame",(id:number) => frames.delete(id));
  return (elapsed:number) => act(() => {
    now += elapsed;
    const current = [...frames.values()]; frames.clear();
    current.forEach(fn => fn(now));
  });
}
it("pauses, resumes, snapshots easing at reset and finishes once", () => {
  const advance = clock(), ref = createRef<CountToInstance>(), onEnd = vi.fn();
  const props = {ref,from:0,to:100,duration:100,autoStart:false,onEnd};
  const view = render(<CountTo {...props}/>);
  act(() => ref.current!.start()); advance(30);
  expect(view.container.textContent).toBe("30");
  act(() => ref.current!.pause()); advance(50);
  view.rerender(<CountTo {...props} timingFunction={() => 0}/>);
  act(() => ref.current!.start()); advance(50);
  expect(view.container.textContent).toBe("80");
  advance(20);act(() => ref.current!.start());advance(100);
  expect(onEnd).toHaveBeenCalledTimes(1);
  act(() => {ref.current!.reset();ref.current!.start();});advance(25);
  expect(view.container.textContent).toBe("0");
});
it("preserves paused time through React Activity", () => {
  const advance = clock(), onEnd = vi.fn();
  const element = <CountTo from={0} to={100} duration={100} onEnd={onEnd}/>;
  const view = render(<Activity mode="visible">{element}</Activity>);
  advance(25);view.rerender(<Activity mode="hidden">{element}</Activity>);
  advance(1000);expect(onEnd).not.toHaveBeenCalled();
  view.rerender(<Activity mode="visible">{element}</Activity>);advance(75);
  expect(onEnd).toHaveBeenCalledOnce();
});
it("floors scientific notation and resolves an overflowing range on its next frame", () => {
  const advance = clock(), onEnd = vi.fn();
  const view = render(<CountTo from={-1.234e-7} precision="9" autoStart={false}>{({value}) => String(value)}</CountTo>);
  expect(view.container.textContent).toBe("-1.24e-7");
  view.rerender(<CountTo from={-1e308} to="1e308" onEnd={onEnd}/>);
  expect(onEnd).not.toHaveBeenCalled();advance(1);
  expect(view.container.textContent).toBe("1e+308");expect(onEnd).toHaveBeenCalledOnce();
});

it("keeps a pause requested inside the easing callback and finishes only after resuming", () => {
  const advance = clock(), ref = createRef<CountToInstance>(), end = vi.fn();
  let interrupt = true;
  const view = render(<CountTo from={0} to={100} duration={100} ref={ref} onEnd={end}
    timingFunction={progress => {
      if (interrupt) {
        interrupt = false;
        ref.current!.pause();
      }
      return progress;
    }}/>);
  advance(25);
  const frozen = view.container.textContent;
  advance(200);
  expect(view.container.textContent).toBe(frozen);
  expect(end).not.toHaveBeenCalled();
  act(() => ref.current!.start());
  advance(75);
  expect(view.container.textContent).toBe("100");
  expect(end).toHaveBeenCalledOnce();
});

it("ignores retained playback methods after unmount", () => {
  const advance = clock(), ref = createRef<CountToInstance>(), end = vi.fn();
  const view = render(<CountTo ref={ref} to={100} duration={100} onEnd={end}/>);
  const controls = ref.current!;
  view.unmount();
  act(() => { controls.reset(); controls.start(); });
  advance(200);
  expect(end).not.toHaveBeenCalled();
});

it("applies a retained reset on reveal and honors a subsequent pause", () => {
  const advance = clock(), ref = createRef<CountToInstance>(), end = vi.fn();
  const tree = (hidden: boolean) => <Activity mode={hidden ? "hidden" : "visible"}>
    <CountTo from={10} to={110} duration={100} ref={ref} onEnd={end}/>
  </Activity>;
  const view = render(tree(false));
  const controls = ref.current!;
  advance(30);
  expect(view.container.textContent).toBe("40");
  view.rerender(tree(true));
  act(() => { controls.reset(); controls.pause(); });
  advance(500);
  view.rerender(tree(false));
  advance(500);
  expect(view.container.textContent).toBe("10");
  expect(end).not.toHaveBeenCalled();
  act(() => controls.start());
  advance(100);
  expect(end).toHaveBeenCalledOnce();
});
