import { Activity } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ProgressGroup } from "../index";

const items = [{label:"Alpha",value:70}, {label:"Beta",value:50,slot:"beta"}, {label:"Gamma",value:10}];
afterEach(() => {cleanup(); vi.useRealTimers();});

it.each(["focus", "hover"])("clears stale tooltip %s when switching line and circle geometry", interaction => {
  vi.useFakeTimers();
  const view = render(<ProgressGroup items={items} mode="line" />);
  const activate = interaction === "focus" ? fireEvent.focus : fireEvent.mouseEnter;
  const oldSegment = screen.getByRole("progressbar", {name:"Alpha"});
  activate(oldSegment);
  expect(screen.getByRole("tooltip").id).toBe(oldSegment.getAttribute("aria-describedby"));
  if (interaction === "hover") fireEvent.mouseLeave(oldSegment);

  view.rerender(<ProgressGroup items={items} mode="circle" />);
  const segment = screen.getByRole("progressbar", {name:"Beta"});
  expect(oldSegment.isConnected).toBe(false);
  expect(screen.queryByRole("tooltip")).toBeNull();
  expect(screen.getAllByRole("progressbar").every(el => !el.hasAttribute("aria-describedby"))).toBe(true);
  activate(segment);
  act(() => vi.advanceTimersByTime(300));
  expect(screen.getByRole("tooltip").id).toBe(segment.getAttribute("aria-describedby"));
  expect(screen.getByRole("tooltip").textContent).toBe("Beta: 50 (50%)");
});

it.each(["line", "circle"] as const)("preserves logical values while clipping the %s drawing", mode => {
  render(<ProgressGroup mode={mode} aria-label="Capacity" items={items} renderText={({value,percent}) => value + " / " + percent}
    slots={{"beta-trailing":({percent}) => percent + " units"}}/>);
  expect(screen.getByRole("group",{name:"Capacity"})).toBeTruthy();
  expect(screen.getByText("130 / 100")).toBeTruthy();
  expect(screen.getByText("50 units")).toBeTruthy();
  const [,second,third] = screen.getAllByRole("progressbar");
  expect(second.getAttribute("aria-valuenow")).toBe("50");
  expect(third.hasAttribute("tabindex")).toBe(false);
  const length = mode === "circle" ? second.getAttribute("stroke-dasharray") : second.style.width;
  expect(length).toBe(mode === "circle" ? "30 70" : "30%");
});

it.each(["line", "circle"] as const)("keeps a %s tooltip open under the pointer, restores focus and handles document Escape", mode => {
  vi.useFakeTimers();
  const view = render(<ProgressGroup items={items} mode={mode} orientation="vertical"/>);
  const [first,second] = screen.getAllByRole("progressbar");
  fireEvent.focus(second);
  fireEvent.mouseEnter(first);
  fireEvent.mouseLeave(first);
  fireEvent.mouseEnter(screen.getByRole("tooltip"));
  act(() => vi.advanceTimersByTime(500));
  expect(screen.getByRole("tooltip").textContent).toContain("Alpha");
  fireEvent.mouseLeave(screen.getByRole("tooltip"));
  act(() => vi.advanceTimersByTime(250));
  expect(screen.getByRole("tooltip").id).toBe(second.getAttribute("aria-describedby"));
  expect(screen.getByRole("tooltip").textContent).toBe("Beta: 50 (50%)");
  fireEvent.keyDown(document,{key:"Escape"});
  expect(screen.queryByRole("tooltip")).toBeNull();
  fireEvent.mouseEnter(first);
  view.rerender(<ProgressGroup items={[]} mode={mode}/>);
  expect(screen.queryByRole("tooltip")).toBeNull();
});

it("exposes visible geometry to tooltip renderers and logical values to legend renderers", () => {
  const onKeyDown = vi.fn();
  render(<div onKeyDown={event => event.stopPropagation()}>
    <ProgressGroup items={items} onKeyDown={onKeyDown}
      renderTooltip={({item}) => item.offset + " / " + item.displayPercent + " / " + item.percent}
      slots={{beta: ({item}) => ("displayPercent" in item ? "clipped" : "logical") + " " + item.percent}} />
  </div>);
  expect(screen.getByText("logical 50")).toBeTruthy();
  const second = screen.getAllByRole("progressbar")[1];
  fireEvent.focus(second);
  expect(screen.getByRole("tooltip").textContent).toBe("70 / 30 / 50");
  fireEvent.keyDown(second, {key: "Escape"});
  expect(onKeyDown).toHaveBeenCalledOnce();
  expect(screen.queryByRole("tooltip")).toBeNull();
});

it.each(["hover", "focus"])("starts with a fresh tooltip after Activity hides a %s interaction", reason => {
  const group = (mode: "visible" | "hidden") => <Activity mode={mode}><ProgressGroup items={items} /></Activity>;
  const view = render(group("visible"));
  const activate = reason === "hover" ? fireEvent.mouseEnter : fireEvent.focus;
  const segment = screen.getByRole("progressbar", {name:"Alpha"});
  activate(segment);
  expect(screen.getByRole("tooltip").textContent).toBe("Alpha: 70 (70%)");
  if (reason === "hover") fireEvent.mouseLeave(segment);

  view.rerender(group("hidden"));
  view.rerender(group("visible"));
  expect(screen.getByRole("progressbar", {name:"Alpha"})).toBe(segment);
  expect(screen.queryByRole("tooltip")).toBeNull();
  expect(segment.hasAttribute("aria-describedby")).toBe(false);
  activate(segment);
  expect(screen.getByRole("tooltip").id).toBe(segment.getAttribute("aria-describedby"));
});
