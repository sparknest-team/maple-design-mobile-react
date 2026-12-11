import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Statistic } from "../index";
afterEach(() => {cleanup();vi.restoreAllMocks();vi.unstubAllGlobals();});

it("switches between placeholder, custom content, formatted numbers and dates", () => {
  const view = render(<Statistic placeholder="Unavailable" prefix="$" suffix="USD"/>);
  expect(view.container.textContent).toBe("Unavailable");
  view.rerender(<Statistic prefix="$" suffix="USD"><strong>Pending</strong></Statistic>);
  expect(view.container.textContent).toBe("$PendingUSD");
  view.rerender(<Statistic value={1234.5} precision={2} showGroupSeparator separator="_">Ignored</Statistic>);
  expect(view.container.textContent).toBe("1_234.50");
  view.rerender(<Statistic value={new Date(2026,1,3,8,9,7)} format="YYYY/MM/DD [at] HH:mm:ss"/>);
  expect(view.container.textContent).toBe("2026/02/03 at 08:09:07");
});

it("pauses on start=false, replays on start=true and keeps animation progress when only formatting changes", () => {
  let now = 0, sequence = 0;
  const frames = new Map<number,FrameRequestCallback>();
  vi.spyOn(performance,"now").mockImplementation(() => now);
  vi.stubGlobal("requestAnimationFrame",(fn:FrameRequestCallback) => {frames.set(++sequence,fn);return sequence;});
  vi.stubGlobal("cancelAnimationFrame",(id:number) => frames.delete(id));
  function advance(ms:number) {
    act(() => {now+=ms;const current=[...frames.values()];frames.clear();current.forEach(fn=>fn(now));});
  }
  const props = {animation:true,value:100,valueFrom:0,animationDuration:100};
  const view = render(<Statistic {...props}/>);
  advance(25);expect(view.container.textContent).toBe("25");
  view.rerender(<Statistic {...props} precision={1}/>);
  advance(15);expect(view.container.textContent).toBe("40.0");
  view.rerender(<Statistic {...props} start={false}/>);advance(100);
  expect(view.container.textContent).toBe("40");
  view.rerender(<Statistic {...props}/>);expect(view.container.textContent).toBe("0");
  advance(100);expect(view.container.textContent).toBe("100");
});

it("avoids overflowing animation distances and handles invalid precision", () => {
  const warn=vi.spyOn(console,"warn").mockImplementation(() => {});
  const view=render(<Statistic animation valueFrom={-1e308} value={1e308} precision={101}/>);
  expect(view.container.textContent).toBe("1e+308");
  expect(warn).toHaveBeenCalled();
});
