import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { FormDetails } from "../index";

afterEach(() => { cleanup(); vi.useRealTimers(); });
it("keeps supporting content available as errors leave, return and clear", () => {
  vi.useFakeTimers();
  const style = document.createElement("style");
  style.textContent = ".mp-form-details-leave-active,.mp-form-details__message-leave-active {transition-duration:0.2s}";
  document.head.appendChild(style);
  try {
    const tree = (error: string, extra = true) => <FormDetails errorMessage={error} extraMessage="Fallback">
      {extra ? <span role="status">Remaining</span> : null}
    </FormDetails>;
    const view = render(tree("First"));
    view.rerender(tree(""));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText("First").closest('[aria-hidden="true"]')).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Remaining");
    view.rerender(tree("Second"));
    act(() => vi.advanceTimersByTime(250));
    expect(screen.getByRole("alert").textContent).toBe("Second");
    view.rerender(tree("",false));
    expect(screen.getByText("Fallback")).toBeTruthy();
    view.rerender(<FormDetails/>);
    expect(screen.queryByRole("alert")).toBeNull();
    act(() => vi.advanceTimersByTime(250));
    expect(view.container.firstChild).toBeNull();
  } finally { style.remove(); }
});

it("removes cleared feedback immediately when the consumer disables its transition", () => {
  const style = document.createElement("style");
  style.textContent = ".mp-form-details-leave-active,.mp-form-details__message-leave-active {transition-property:none;transition-duration:2s}";
  document.head.append(style);
  try {
    const view = render(<FormDetails errorMessage="Enter a price"/>);
    view.rerender(<FormDetails/>);
    expect(view.container.firstChild).toBeNull();
  } finally { style.remove(); }
});

it("makes leaving controls inert and restores them if the transition is cancelled", () => {
  vi.useFakeTimers();
  const style = document.head.appendChild(document.createElement("style"));
  style.textContent = ".mp-form-details-leave-active,.mp-form-details__message-leave-active {transition-duration:0.2s}";
  try {
    const tree = (visible: boolean, error = "") => <FormDetails errorMessage={error}>
      {visible ? <button type="button">Review field</button> : null}
    </FormDetails>;
    const view = render(tree(true, "Required"));
    const control = screen.getByRole("button", { name: "Review field" });
    expect(control.closest("[inert]")).toBeNull();

    view.rerender(tree(false, "Required"));
    expect(control.isConnected).toBe(true);
    expect(control.closest("[inert]")).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toBe("Required");

    view.rerender(tree(true));
    expect(screen.getByRole("button", { name: "Review field" })).toBe(control);
    expect(control.closest("[inert]")).toBeNull();
    view.rerender(tree(false));
    expect(view.container.firstElementChild?.hasAttribute("inert")).toBe(true);
    act(() => vi.advanceTimersByTime(250));
    expect(control.isConnected).toBe(false);
  } finally { style.remove(); }
});

function dispatchTransition(element: HTMLElement, type: "transitionend" | "transitioncancel", property: string, pseudoElement = "") {
  const event = new Event(type, { bubbles: true });
  Object.defineProperties(event, { propertyName: { value: property }, pseudoElement: { value: pseudoElement } });
  fireEvent(element, event);
}

it("removes a leaving error on its own longest transition and keeps the extra content", () => {
  const style = document.head.appendChild(document.createElement("style"));
  style.textContent = ".mp-form-details__message-leave-active {transition-property:color,opacity;transition-duration:1s,30s}";
  try {
    const view = render(<FormDetails errorMessage="Enter a price" extraMessage="Subtotal remains available" />);
    const error = screen.getByRole("alert");
    view.rerender(<FormDetails extraMessage="Subtotal remains available" />);
    expect(screen.queryByRole("alert")).toBeNull();

    dispatchTransition(error, "transitionend", "color");
    dispatchTransition(error, "transitionend", "opacity", "::before");
    expect(error.isConnected).toBe(true);

    dispatchTransition(error, "transitionend", "opacity");
    expect(error.isConnected).toBe(false);
    expect(screen.getByText("Subtotal remains available").isConnected).toBe(true);
  } finally {
    style.remove();
  }
});

it("removes the empty root when its running transition is disabled", () => {
  const style = document.head.appendChild(document.createElement("style"));
  style.textContent = ".mp-form-details-leave-active {transition-property:opacity;transition-duration:30s}";
  try {
    const view = render(<FormDetails extraMessage="Delivery instructions" />);
    const root = view.container.firstElementChild as HTMLDivElement;
    view.rerender(<FormDetails />);
    expect(root.isConnected).toBe(true);
    expect(root.hasAttribute("inert")).toBe(true);

    style.textContent = ".mp-form-details-leave-active {transition-property:none}";
    dispatchTransition(root, "transitioncancel", "opacity");
    expect(root.isConnected).toBe(false);
  } finally {
    style.remove();
  }
});
