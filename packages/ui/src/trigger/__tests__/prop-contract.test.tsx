import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Trigger, triggerProps } from "../index";
import { Popover, popoverProps } from "../../popover";
import { Tooltip, tooltipProps } from "../../tooltip";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  Tooltip.setPropsDefaults({ trigger: undefined, mouseEnterDelay: undefined });
});

it("configures Tooltip independently and keeps the wrapper defaults for undefined props", () => {
  expect(triggerProps.popupOffset.default).toBe(0);
  expect(popoverProps.unmountOnClose.default).toBe(false);
  expect(tooltipProps.trigger.default()).toEqual(["hover", "focus"]);
  expect(tooltipProps.trigger.default()).not.toBe(tooltipProps.trigger.default());
  const view = render(<Trigger trigger={undefined} unmountOnClose={undefined} content="Details"><button>Toggle</button></Trigger>);
  fireEvent.click(screen.getByRole("button"));
  expect(screen.queryByText("Details")).toBeNull();
  Tooltip.setPropsDefaults({ trigger: "click" });
  view.rerender(<Tooltip content="Details"><button>Toggle</button></Tooltip>);
  fireEvent.click(screen.getByRole("button"));
  expect(screen.getByRole("tooltip").textContent).toBe("Details");
});

it("applies nested class values and cancels custom transitions on reversal", () => {
  vi.useFakeTimers();
  const style = document.createElement("style");
  style.textContent = ".sample-enter-active, .sample-leave-active { transition-property: opacity; transition-duration: 80ms; transition-delay: 20ms; }";
  document.head.appendChild(style);
  try {
    const opened = vi.fn(), closed = vi.fn();
    const tree = (open: boolean) => <Popover open={open} animationName="sample" content="Details"
      openedClass={{ selected: open }} popupClass={["panel", ["raised"]]} arrowClass={{ marker: true }}
      contentClass={["body", { muted: false }]} onOpened={opened} onClosed={closed}><button>Toggle</button></Popover>;
    const view = render(tree(false));
    view.rerender(tree(true));
    const panel = document.querySelector<HTMLElement>(".panel.raised")!;
    const motion = panel.querySelector<HTMLElement>(".mp-trigger__popup-wrapper")!;
    expect(motion).toBeTruthy();
    expect(panel.classList.contains("sample-enter-to")).toBe(false);
    expect(motion.classList.contains("sample-enter-to")).toBe(true);
    expect(screen.getByRole("button").classList.contains("selected")).toBe(true);
    expect(panel.querySelector(".marker")).toBeTruthy();
    expect(panel.querySelector(".body")).toBeTruthy();
    view.rerender(tree(false));
    expect(motion.classList.contains("sample-enter-active")).toBe(false);
    expect(motion.classList.contains("sample-leave-active")).toBe(true);
    act(() => vi.advanceTimersByTime(99));
    expect(closed).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(closed).toHaveBeenCalledOnce();
    expect(opened).not.toHaveBeenCalled();
    expect(motion.classList.contains("sample-leave-to")).toBe(false);
  } finally {
    style.remove();
  }
});

it("centers the final popup box before reporting the completed opening", () => {
  vi.useFakeTimers();
  const style = document.createElement("style");
  style.textContent = ".scale-enter-active { transition-property: transform; transition-duration: 80ms; }";
  document.head.appendChild(style);
  const original = HTMLElement.prototype.getBoundingClientRect;
  const measure = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    if (this.tagName === "BUTTON") return DOMRect.fromRect({x: 100, y: 50, width: 40, height: 20});
    if (this.classList.contains("measured-panel")) {
      return DOMRect.fromRect({width: this.classList.contains("scale-enter-active") ? 80 : 100, height: 30});
    }
    return original.call(this);
  });
  try {
    const opened = vi.fn(() => document.querySelector<HTMLElement>(".measured-panel")?.style.left);
    render(<Popover content="Details" animationName="scale" popupClass="measured-panel"
      placement="bottom" autoFitPosition={false} onOpened={opened}><button>Toggle</button></Popover>);
    fireEvent.click(screen.getByRole("button"));
    act(() => vi.advanceTimersByTime(80));
    expect(opened).toHaveReturnedWith("70px");
  } finally {
    measure.mockRestore();
    style.remove();
  }
});

it("keeps the same content when reopening during leave and restores the latest pointer style", () => {
  vi.useFakeTimers();
  const phases: string[] = [];
  const tree = (open: boolean, pointerEvents: "auto" | "all") =>
    <Trigger open={open} animationName="custom" unmountOnClose duration={{ enter: 20, leave: 60 }}
      popupClass="positioned" popupStyle={{ pointerEvents, transform: "translateX(3px)" }}
      onOpen={() => phases.push("open")} onOpened={() => phases.push("opened")}
      onClose={() => phases.push("close")} onClosed={() => phases.push("closed")}
      content={<input aria-label="Draft"/>}><button>Anchor</button></Trigger>;
  const view = render(tree(true, "auto"));
  const panel = document.querySelector<HTMLElement>(".positioned")!;
  const input = screen.getByRole("textbox");
  expect(panel.style.pointerEvents).toBe("none");
  expect(panel.querySelector(".custom-enter-active")).toBeTruthy();
  act(() => vi.advanceTimersByTime(20));
  expect(panel.style.pointerEvents).toBe("auto");
  view.rerender(tree(false, "all"));
  expect(panel.style.pointerEvents).toBe("none");
  expect(panel.querySelector(".custom-leave-active")).toBeTruthy();
  act(() => vi.advanceTimersByTime(30));
  view.rerender(tree(true, "all"));
  expect(screen.getByRole("textbox")).toBe(input);
  act(() => vi.advanceTimersByTime(60));
  expect(panel.style.pointerEvents).toBe("all");
  expect(panel.style.transform).toBe("translateX(3px)");
  expect(phases).toEqual(["open", "opened", "close", "open", "opened"]);
  view.rerender(tree(false, "auto"));
  act(() => vi.advanceTimersByTime(60));
  expect(input.isConnected).toBe(false);
  expect(phases.at(-1)).toBe("closed");
});

it("waits for keyframes applied by the enter and leave destination classes", () => {
  vi.useFakeTimers();
  const style = document.createElement("style");
  style.textContent = [
    "@keyframes destination-fade { from { opacity: 0; } to { opacity: 1; } }",
    ".destination-enter-to { animation-name: destination-fade; animation-duration: 75ms; animation-delay: 25ms; }",
    ".destination-leave-to { animation-name: destination-fade; animation-duration: 60ms; animation-iteration-count: 2; }",
  ].join("\n");
  document.head.appendChild(style);
  const opened = vi.fn(), closed = vi.fn();
  const tree = (open: boolean) => <Trigger open={open} animationName="destination" unmountOnClose
    content="Animated details" onOpened={opened} onClosed={closed}><button>Toggle</button></Trigger>;
  try {
    const view = render(tree(true));
    const content = screen.getByText("Animated details");
    expect(content.closest(".destination-enter-to")).toBeTruthy();
    act(() => vi.advanceTimersByTime(99));
    expect(opened).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(opened).toHaveBeenCalledOnce();
    expect(content.closest(".destination-enter-to")).toBeNull();

    view.rerender(tree(false));
    expect(content.closest(".destination-leave-to")).toBeTruthy();
    act(() => vi.advanceTimersByTime(119));
    expect(content.isConnected).toBe(true);
    expect(closed).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(content.isConnected).toBe(false);
    expect(closed).toHaveBeenCalledOnce();
  } finally {
    style.remove();
  }
});
