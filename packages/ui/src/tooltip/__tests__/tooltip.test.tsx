import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Tooltip } from "../index";

afterEach(() => { cleanup(); vi.useRealTimers(); });

it("adds a description on focus and keeps the trigger's original description on Escape", () => {
  render(<Tooltip content="Saves this draft"><button aria-describedby="shortcut">Save</button></Tooltip>);
  const button = screen.getByRole("button");
  act(() => button.focus());
  const tip = screen.getByRole("tooltip");
  expect(button.getAttribute("aria-describedby")).toBe("shortcut " + tip.id);
  expect(button.hasAttribute("aria-expanded")).toBe(false);
  fireEvent.keyDown(button, { key: "Escape" });
  expect(button.getAttribute("aria-describedby")).toBe("shortcut");
  expect(tip.isConnected).toBe(false);
});

it("handles delayed hover and cancels dismissal when the pointer enters the portal", () => {
  vi.useFakeTimers();
  render(<Tooltip content="Details" mouseEnterDelay={40} mouseLeaveDelay={60}><button>Info</button></Tooltip>);
  const button = screen.getByRole("button");
  fireEvent.mouseEnter(button);
  expect(screen.queryByRole("tooltip")).toBeNull();
  act(() => vi.advanceTimersByTime(40));
  const tip = screen.getByRole("tooltip");
  fireEvent.mouseLeave(button);
  fireEvent.mouseEnter(tip);
  act(() => vi.advanceTimersByTime(70));
  expect(tip.isConnected).toBe(true);
  fireEvent.mouseLeave(tip);
  act(() => vi.advanceTimersByTime(60));
  expect(tip.isConnected).toBe(false);
});

it("checks nested fragments for content and accepts numeric zero", () => {
  const tree = (content: React.ReactNode) => <Tooltip open content={content} status="warning" size="xs"
    color="navy" textColor="white"><button aria-describedby="existing">Hint</button></Tooltip>;
  const view = render(tree(<><>{false}{" "}</></>));
  expect(screen.queryByRole("tooltip")).toBeNull();
  expect(screen.getByRole("button").getAttribute("aria-describedby")).toBe("existing");
  view.rerender(tree(0));
  const tip = screen.getByRole("tooltip");
  expect(tip.textContent).toBe("0");
  expect(tip.className).toContain("--size-xs");
  expect(tip.className).toContain("--status-warning");
  expect(tip.style.backgroundColor).toBe("navy");
  expect(tip.style.color).toBe("white");
});

it("merges description IDs on the server and restores the latest authored value on close", () => {
  const tree = (open: boolean, description: string) => <Tooltip open={open} content="Details" popupContainer={false}
    renderReference={({ bindReference }) => <button {...bindReference({ "aria-describedby": description })}>Item</button>}/>;
  const original = "help\tshared shared group\u00a0name";
  const server = document.createElement("div");
  server.innerHTML = renderToString(tree(true, original));
  const serverId = server.querySelector('[role="tooltip"]')!.id;
  expect(server.querySelector("button")!.getAttribute("aria-describedby")).toBe("help shared group\u00a0name " + serverId);

  const view = render(tree(true, original));
  const button = screen.getByRole("button");
  const id = screen.getByRole("tooltip").id;
  expect(button.getAttribute("aria-describedby")).toBe("help shared group\u00a0name " + id);
  const updated = "new  new " + id;
  view.rerender(tree(true, updated));
  expect(button.getAttribute("aria-describedby")).toBe("new " + id);
  view.rerender(tree(false, updated));
  expect(button.getAttribute("aria-describedby")).toBe(updated);
  view.rerender(tree(false, ""));
  expect(button.getAttribute("aria-describedby")).toBe("");
});

it("renders numeric arrow lengths and custom properties, then clears removed overrides", () => {
  const tree = (custom: boolean) => <Tooltip open content="Details" popupContainer={false}
    arrowClass="contract-arrow" arrowStyle={custom ? { width: 14, opacity: 0.5, left: 7, ...{"--arrow-tone": "teal"} } : undefined}>
    <button>Details</button>
  </Tooltip>;
  const view = render(tree(true));
  const arrow = view.container.querySelector<HTMLElement>(".contract-arrow")!;
  expect(arrow.style.width).toBe("14px");
  expect(arrow.style.opacity).toBe("0.5");
  expect(arrow.style.left).toBe("7px");
  expect(arrow.style.getPropertyValue("--arrow-tone")).toBe("teal");
  view.rerender(tree(false));
  expect(arrow.style.width).toBe("");
  expect(arrow.style.opacity).toBe("");
  expect(arrow.style.getPropertyValue("--arrow-tone")).toBe("");
  expect(arrow.style.left).not.toBe("7px");
});

it("repositions a restored panel when an open tooltip temporarily loses its content", () => {
  const tree = (content: string) => <Tooltip open content={content} placement="bottom" autoFitPosition={false}
    popupContainer={false}><button>Details</button></Tooltip>;
  const view = render(tree("First"));
  const button = screen.getByRole("button");
  vi.spyOn(button, "getBoundingClientRect").mockReturnValue(new DOMRect(40, 60, 80, 20));
  view.rerender(tree(""));
  expect(screen.queryByRole("tooltip")).toBeNull();
  view.rerender(tree("Restored"));
  const restored = screen.getByRole("tooltip");
  expect(button.getAttribute("aria-describedby")).toBe(restored.id);
  const popup = restored.closest<HTMLElement>("[data-placement]")!;
  expect(popup.style.top).toBe("90px");
});

it("cancels pending hover requests when the controlled state changes", () => {
  vi.useFakeTimers();
  const request = vi.fn();
  const draw = (open: boolean) => <Tooltip content="Details" trigger="hover"
    open={open} mouseEnterDelay={80} onOpenChange={request}><button>Info</button></Tooltip>;
  const view = render(draw(false));
  fireEvent.mouseEnter(screen.getByRole("button"));
  view.rerender(draw(true));
  view.rerender(draw(false));
  act(() => vi.advanceTimersByTime(100));
  expect(request).not.toHaveBeenCalled();
  expect(screen.queryByRole("tooltip")).toBeNull();
});

it("sends a delayed hover request to the latest committed listener", () => {
  vi.useFakeTimers();
  const first = vi.fn(), latest = vi.fn();
  const draw = (request: (open: boolean) => void) => <Tooltip content="Details" trigger="hover"
    open={false} mouseEnterDelay={80} onOpenChange={request}><button>Info</button></Tooltip>;
  const view = render(draw(first));
  fireEvent.mouseEnter(screen.getByRole("button"));
  act(() => vi.advanceTimersByTime(40));
  view.rerender(draw(latest));
  act(() => vi.advanceTimersByTime(40));
  expect(first).not.toHaveBeenCalled();
  expect(latest).toHaveBeenCalledExactlyOnceWith(true);
});
