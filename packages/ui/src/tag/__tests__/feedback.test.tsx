import { createPortal } from "react-dom";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Tag } from "../index";
import { Alert, alertProps, _AlertComponent } from "../../alert";

afterEach(cleanup);

it.each([false,true])("publishes current check proposals in a keyboard and click batch (controlled=%s)", controlled => {
  const events:Array<[string,boolean,string?]> = [];
  render(<Tag checkable value={controlled ? true : undefined}
    onValueChange={checked=>events.push(["value",checked])}
    onChange={checked=>events.push(["change",checked])}
    onCheck={(checked,event)=>events.push(["check",checked,event.type])}>Draft</Tag>);
  const tag=screen.getByRole("checkbox");
  act(()=>{
    fireEvent.click(tag);
    fireEvent.keyDown(tag,{key:" "});
  });
  const second=!controlled;
  expect(events).toEqual([
    ["value",false],["change",false],["check",false,"click"],
    ["value",second],["change",second],["check",second,"click"],
  ]);
  expect(tag.getAttribute("aria-checked")).toBe("true");
});

it("keeps controlled tags visible and separates close, keyboard check and nested actions", () => {
  const checked = vi.fn(), closed = vi.fn(), shown = vi.fn();
  render(<Tag show checkable closable value={false} onCheck={checked} onClose={closed} onShowChange={shown}>
    Draft <button>Details</button>
  </Tag>);
  const tag = screen.getByRole("checkbox");
  fireEvent.click(screen.getByRole("button", {name: "Details"}));
  expect(checked).not.toHaveBeenCalled();
  fireEvent.keyDown(tag, {key: " "});
  expect(checked.mock.calls.map(([value]) => value)).toEqual([true]);
  expect(tag.getAttribute("aria-checked")).toBe("false");
  fireEvent.keyDown(screen.getByRole("button", {name: "关闭"}), {key: "Enter"});
  expect(closed).toHaveBeenCalledTimes(1);
  expect(shown.mock.calls).toEqual([[false]]);
  expect(tag.isConnected).toBe(true);
  expect(checked).toHaveBeenCalledTimes(1);
});

it("checks, unchecks and closes an uncontrolled tag", async () => {
  render(<Tag checkable defaultValue={false} closable closeButtonAriaLabel="Remove draft">Draft</Tag>);
  const tag = screen.getByRole("checkbox");
  fireEvent.click(tag);
  expect(tag.getAttribute("aria-checked")).toBe("true");
  fireEvent.keyDown(tag, {key: "Enter"});
  expect(tag.getAttribute("aria-checked")).toBe("false");
  fireEvent.click(screen.getByRole("button", {name:"Remove draft"}));
  await waitFor(() => expect(screen.queryByRole("checkbox")).toBeNull());
});

it("restores focus when loading removes the tag close control and suppresses check", async () => {
  const change = vi.fn();
  const view = render(<Tag checkable closable onChange={change}>Draft</Tag>);
  screen.getByRole("button").focus();
  view.rerender(<Tag checkable closable loading onChange={change}>Draft</Tag>);
  const tag = screen.getByRole("checkbox");
  await waitFor(() => expect(document.activeElement).toBe(tag));
  expect(tag.getAttribute("aria-busy")).toBe("true");
  fireEvent.click(tag);
  expect(change).not.toHaveBeenCalled();
});

it("renders alert overrides and reports closed after removal exactly once", async () => {
  const events: string[] = [];
  render(<Alert status="default" message="fallback" closable icon={<span>Custom icon</span>}
    action={<button>Details</button>} title="Notice" onClose={() => events.push("close")}
    onClosed={() => events.push(screen.queryByRole("alert") ? "still visible" : "closed")}>New content</Alert>);
  expect(screen.getByText("Custom icon")).toBeTruthy();
  expect(screen.queryByText("fallback")).toBeNull();
  fireEvent.click(screen.getByRole("button", {name: "Details"}));
  expect(events).toEqual([]);
  const close = screen.getByRole("button", {name: "关闭"});
  fireEvent.keyDown(close, {key:" "});
  fireEvent.click(close);
  await waitFor(() => expect(events).toEqual(["close", "closed"]));
});

it("uses the information glyph for default status and supports configured defaults", () => {
  expect(_AlertComponent).toBe(Alert);
  expect(alertProps.showIcon.default).toBe(true);
  Alert.setPropsDefaults({ status: "default", closable: true });
  try {
    const view = render(<Alert message="Status" />);
    const alert = screen.getByRole("alert");
    expect(alert.querySelector('[class$="alert__icon"] svg')).toBeTruthy();
    expect(screen.getByRole("button").querySelector('svg')).toBeTruthy();
    view.rerender(<Alert showIcon={false} closable={false} />);
    expect(alert.querySelector("svg")).toBeNull();
  } finally {
    Alert.setPropsDefaults({ status: undefined, closable: undefined });
  }
});

it("waits for the root transition delay even when closing removes the close control", () => {
  vi.useFakeTimers();
  try {
    const closed = vi.fn();
    const style = { transitionProperty: "opacity", transitionDuration: "100ms", transitionDelay: "50ms" };
    const view = render(<Alert closable style={style} onClosed={closed} />);
    fireEvent.click(screen.getByRole("button"));
    view.rerender(<Alert closable={false} style={style} onClosed={closed} />);
    act(() => { vi.advanceTimersByTime(149); });
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(closed).not.toHaveBeenCalled();
    act(() => { vi.advanceTimersByTime(1); });
    expect(screen.queryByRole("alert")).toBeNull();
    expect(closed).toHaveBeenCalledTimes(1);
  } finally {
    vi.useRealTimers();
  }
});

it("cancels an outgoing fade if controlled visibility changes back", async () => {
  const style = { transitionProperty: "opacity", transitionDuration: "2s" };
  const view = render(<Tag show style={style}>Parcel</Tag>);
  const node = screen.getByText("Parcel");
  expect(node.className).not.toContain("fade-enter");
  view.rerender(<Tag show={false} style={style}>Parcel</Tag>);
  expect(node.className).toContain("fade-leave-active");
  view.rerender(<Tag show style={style}>Parcel</Tag>);
  expect(screen.getByText("Parcel")).toBe(node);
  expect(node.className).not.toContain("fade-leave-active");
  expect(node.className).toContain("fade-enter-active");
  view.rerender(<Tag show={false} style={{transitionProperty:"none"}}>Parcel</Tag>);
  await waitFor(() => expect(screen.queryByText("Parcel")).toBeNull());
});

it("leaves portalled close-icon content interactive without dismissing the alert", () => {
  const close = vi.fn(), action = vi.fn();
  render(<Alert closable onClose={close} closeIcon={<>
    <span>Dismiss</span>{createPortal(<button onClick={action}>More details</button>, document.body)}
  </>}/>);
  const details = screen.getByRole("button", { name: "More details" });
  expect(fireEvent.keyDown(details, { key: "Enter" })).toBe(true);
  fireEvent.click(details);
  expect(action).toHaveBeenCalledOnce();
  expect(close).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("Dismiss"));
  expect(close).toHaveBeenCalledOnce();
});

it("retains the alert until its finite leave animation completes", () => {
  vi.useFakeTimers();
  try {
    const closed = vi.fn();
    render(<Alert closable onClosed={closed} style={{ animationName: "notice-dismiss",
      animationDuration: "50ms", animationDelay: "20ms", animationIterationCount: 2 }} />);
    fireEvent.click(screen.getByRole("button"));
    act(() => vi.advanceTimersByTime(119));
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(closed).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(closed).toHaveBeenCalledOnce();
  } finally { vi.useRealTimers(); }
});

it("ignores clicks and key activation in portalled tag content", () => {
  const check = vi.fn(), close = vi.fn();
  render(<Tag checkable closable onCheck={check} onClose={close}
    closeIcon={createPortal(<span>External close icon</span>, document.body)}>
    {createPortal(<span>External content</span>, document.body)}
  </Tag>);
  fireEvent.click(screen.getByText("External content"));
  fireEvent.keyDown(screen.getByText("External close icon"), { key: "Enter" });
  fireEvent.click(screen.getByText("External close icon"));
  expect(check).not.toHaveBeenCalled();
  expect(close).not.toHaveBeenCalled();
});

it("removes conditional title and action layout while preserving numeric content", () => {
  const view = render(<Alert title={0} action={0} />);
  const alert = screen.getByRole("alert");
  const title = ".mp-alert__title";
  const action = ".mp-alert__action";
  expect(alert.querySelector(title)?.textContent).toBe("0");
  expect(alert.querySelector(action)?.textContent).toBe("0");
  view.rerender(<Alert title={false} action={false} />);
  expect(alert.classList.contains("mp-alert--with-title")).toBe(false);
  expect(alert.querySelector(title)).toBeNull();
  expect(alert.querySelector(action)).toBeNull();
});

it.each(["default", "standard", "text", "outline", "tonal"] as const)("renders tag surface variant %s, defaults to tonal, and supports control shapes", variant => {
  const view = render(<Tag>Default</Tag>);
  expect(view.getByText("Default").closest(".mp-tag")?.classList.contains("mp-tag--variant-tonal")).toBe(true);
  view.rerender(<Tag variant={variant} shape="pill">Label</Tag>);
  const tag = view.getByText("Label").closest(".mp-tag")!;
  expect(tag.classList.contains("mp-tag--variant-" + variant)).toBe(true);
  expect(tag.classList.contains("mp-tag--shape-pill")).toBe(true);
});
