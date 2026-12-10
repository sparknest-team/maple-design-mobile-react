import { StrictMode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Popover } from "../index";

afterEach(() => { cleanup(); vi.useRealTimers(); });

it("reports only accepted transitions and cancels interrupted completions", () => {
  vi.useFakeTimers();
  const events: string[] = [];
  const tree = (open: boolean) => <StrictMode>
    <Popover open={open} unmountOnClose duration={{ enter: 30, leave: 60 }}
      onOpenChange={next => events.push(String(next))}
      onOpen={() => events.push("open")} onOpened={() => events.push("opened")}
      onClose={() => events.push("close")} onClosed={() => events.push("closed")}
      content={<input aria-label="Draft" />}>
      <button>Toggle</button>
    </Popover>
  </StrictMode>;
  const view = render(tree(true));
  const input = screen.getByRole("textbox");
  fireEvent.click(screen.getByRole("button"));
  expect(events).toEqual(["open", "false"]);
  view.rerender(tree(false));
  act(() => vi.advanceTimersByTime(35));
  expect(input.isConnected).toBe(true);
  view.rerender(tree(true));
  act(() => vi.advanceTimersByTime(60));
  expect(screen.getByRole("textbox")).toBe(input);
  expect(events).toEqual(["open", "false", "close", "open", "opened"]);
  view.rerender(tree(false));
  act(() => vi.advanceTimersByTime(60));
  expect(input.isConnected).toBe(false);
  expect(events.slice(-2)).toEqual(["close", "closed"]);
});

it("mounts retained content while initially closed and cancels notifications on unmount", () => {
  vi.useFakeTimers();
  const onOpened = vi.fn();
  const view = render(<Popover content={<input data-testid="draft" />} duration={50} onOpened={onOpened}><button>Toggle</button></Popover>);
  expect(screen.getByTestId("draft").isConnected).toBe(true);
  expect(screen.queryByRole("textbox")).toBeNull();
  fireEvent.click(screen.getByRole("button"));
  view.unmount();
  act(() => vi.runAllTimers());
  expect(onOpened).not.toHaveBeenCalled();
});

it("uses the explicit duration on the animation wrapper and cancels the interrupted phase", () => {
  vi.useFakeTimers();
  const opened = vi.fn(), closed = vi.fn();
  const tree = (open: boolean) => <Popover open={open} animationName="detail" duration={100}
    onOpened={opened} onClosed={closed} content={<span>Detail</span>}><button>Reference</button></Popover>;
  const view = render(tree(false));
  const panel = screen.getByText("Detail").closest("[hidden]")!;
  view.rerender(tree(true));
  act(() => vi.advanceTimersByTime(90));
  expect(panel.querySelector(".detail-enter-active")).toBeTruthy();
  view.rerender(tree(false));
  act(() => vi.advanceTimersByTime(99));
  expect(panel.querySelector(".detail-enter-active")).toBeNull();
  expect(panel.querySelector(".detail-leave-active")).toBeTruthy();
  expect(opened).not.toHaveBeenCalled();
  expect(closed).not.toHaveBeenCalled();
  act(() => vi.advanceTimersByTime(1));
  expect(closed).toHaveBeenCalledOnce();
  expect(panel.hasAttribute("hidden")).toBe(true);
});
