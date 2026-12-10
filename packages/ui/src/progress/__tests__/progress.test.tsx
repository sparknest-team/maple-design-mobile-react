import { renderToString } from "react-dom/server";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Progress } from "../index";
afterEach(cleanup);

it("normalizes percentages and transitions between bounded steps and busy progress", () => {
  const view = render(<Progress aria-label="Upload" percent="2.5e1" steps={3.7}/>);
  const bar = screen.getByRole("progressbar", {name:"Upload"});
  expect(bar.getAttribute("aria-valuenow")).toBe("25");
  expect(bar.querySelectorAll('[class$="__step--active"]')).toHaveLength(1);
  view.rerender(<Progress percent="65%" steps={1002}/>);
  expect(bar.getAttribute("aria-valuenow")).toBe("0");
  expect(bar.querySelectorAll('[class$="__step"]')).toHaveLength(1000);
  view.rerender(<Progress indeterminate steps={1000} bufferColor="purple"/>);
  expect(bar.hasAttribute("aria-valuenow")).toBe(false);
  expect(bar.getAttribute("aria-busy")).toBe("true");
  expect(bar.querySelector('[class$="__buffer"]')).toBeTruthy();
  expect(bar.textContent).toBe("…");
});

it("isolates gradients and clamps the stroke width to the circle diameter", () => {
  const color = {"0%":"red", "100%":"blue"};
  const view = render(<><Progress mode="circle" size={20} strokeWidth={22} color={color} percent={150}/>
    <Progress mode="circle" color={color} size="xs"/></>);
  const bars = screen.getAllByRole("progressbar");
  const ids = [...view.container.querySelectorAll("linearGradient")].map(el => el.id);
  expect(new Set(ids).size).toBe(2);
  const circle = bars[0].querySelector<SVGCircleElement>('[class$="__circle-bar"]')!;
  expect(circle.style.stroke).toContain(ids[0]);
  expect(circle.getAttribute("stroke-width")).toBe("19.8");
  expect(bars[0].querySelector('[class$="__status-icon"]')).toBeTruthy();
  expect(bars[1].querySelector('[class$="__circle-text"]')).toBeNull();
});

it("runs text renderers only when the text is visible", () => {
  const text = vi.fn(({percent}) => percent + " files");
  const view = render(<Progress text={text} showText={false}/>);
  expect(text).not.toHaveBeenCalled();
  view.rerender(<Progress percent={40} text={text}/>);
  expect(screen.getByText("40 files")).toBeTruthy();
});

it("measures only mounted circles and reuses the probe across size and stroke changes", () => {
  expect(renderToString(<Progress mode="circle" />)).not.toContain("visibility:hidden");
  const view = render(<Progress mode="circle" size={64} strokeWidth="1em" />);
  const probe = view.container.querySelector<HTMLElement>('[style*="visibility: hidden"]')!;
  expect(probe.style.width).toBe("1em");
  view.rerender(<Progress mode="circle" size={100} strokeWidth="2em" />);
  expect(probe.isConnected).toBe(true);
  expect(probe.style.width).toBe("2em");
  view.rerender(<Progress mode="line" />);
  expect(probe.isConnected).toBe(false);
  view.rerender(<Progress mode="circle" />);
  const next = view.container.querySelector<HTMLElement>('[style*="visibility: hidden"]')!;
  expect(next).toBeTruthy();
  view.unmount();
  expect(next.isConnected).toBe(false);
});
