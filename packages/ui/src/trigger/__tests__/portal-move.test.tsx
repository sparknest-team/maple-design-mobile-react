import { useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Trigger } from "../index";
import { placePopupHost } from "../popup-host";

afterEach(cleanup);
function Draft() {
  const [count, setCount] = useState(0);
  return <><input aria-label="Note" /><button onClick={() => setCount(count + 1)}>Changes {count}</button></>;
}

it("retains DOM identity, selection, focus and React state across container and inline moves", () => {
  const tree = (target: string | false) => <><div id="a"/><div id="b"/>
    <Trigger open popupContainer={target} content={<Draft/>}><button>Reference</button></Trigger></>;
  const view = render(tree("#a"));
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.click(screen.getByText("Changes 0"));
  fireEvent.change(input, {target:{value:"Work in progress"}});
  input.focus();
  input.setSelectionRange(2, 6, "backward");
  for (const target of ["#b", false, "#a"] as const) {
    view.rerender(tree(target));
    expect(screen.getByRole("textbox")).toBe(input);
    expect(view.container.contains(input)).toBe(true);
    expect(input.closest("#a,#b")).toBe(target ? document.querySelector(target) : null);
    expect(document.activeElement).toBe(input);
    expect([input.selectionStart,input.selectionEnd,input.selectionDirection]).toEqual([2,6,"backward"]);
    expect(input.value).toBe("Work in progress");
    expect(screen.getByText("Changes 1")).toBeTruthy();
  }
  fireEvent.click(screen.getByText("Changes 1"));
  expect(screen.getByText("Changes 2")).toBeTruthy();
});

it("keeps a focus popup open during a fallback move and dismisses on genuine blur", () => {
  const change = vi.fn();
  const tree = (target: string) => <><input aria-label="Outside" /><div id="a"/><div id="b"/>
    <Trigger defaultOpen trigger="focus" popupContainer={target} onOpenChange={change} content={<Draft/>}>
      <button type="button">Reference</button>
    </Trigger></>;
  const view = render(tree("#a"));
  const input = screen.getByRole<HTMLInputElement>("textbox", {name:"Note"});
  const receiver = view.container.querySelector("#b")!;
  const nativeInsert = receiver.insertBefore.bind(receiver);
  Object.defineProperty(receiver, "moveBefore", {value: undefined});
  const insert = vi.spyOn(receiver, "insertBefore").mockImplementation((node, before) => {
    input.dispatchEvent(new FocusEvent("focusout", {bubbles:true, composed:true}));
    return nativeInsert(node, before);
  });
  act(() => input.focus());
  view.rerender(tree("#b"));
  expect(insert).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  expect(screen.getByRole("textbox", {name:"Note"})).toBe(input);
  expect(document.activeElement).toBe(input);

  act(() => screen.getByRole("textbox", {name:"Outside"}).focus());
  expect(change).toHaveBeenCalledExactlyOnceWith(false);
  expect(screen.queryByRole("textbox", {name:"Note"})).toBeNull();
});

it("keeps another control's focus when an open panel moves", () => {
  const tree = (target: string) => <><input aria-label="Other" /><div id="a"/><div id="b"/>
    <Trigger open popupContainer={target} content={<Draft/>}><button>Open</button></Trigger></>;
  const view = render(tree("#a"));
  const other = screen.getByLabelText("Other");
  other.focus();
  view.rerender(tree("#b"));
  expect(document.activeElement).toBe(other);
});

it("restores a focused native input inside open shadow DOM after a fallback move", () => {
  const parent = document.createElement("div"), host = document.createElement("div");
  document.body.append(parent, host);
  try {
    const shadowHost = document.createElement("section");
    host.append(shadowHost);
    const shadow = shadowHost.attachShadow({mode:"open"});
    const input = document.createElement("input");
    shadow.append(input);
    input.focus();
    Object.defineProperty(parent, "moveBefore", {value: undefined});
    placePopupHost(host, parent, null, true);
    expect(shadow.activeElement).toBe(input);
  } finally { host.remove(); parent.remove(); }
});

it("mounts autofocus controls in the connected destination even on first open", () => {
  const view = render(<Trigger trigger="click" content={<input aria-label="Recipient" autoFocus/>}><button>Open</button></Trigger>);
  fireEvent.click(screen.getByText("Open"));
  const input = screen.getByLabelText("Recipient");
  expect(document.activeElement).toBe(input);
  const host = input.closest(".mp-trigger")!.parentElement!;
  view.unmount();
  expect(host.isConnected).toBe(false);
});

it.each([true, false])("moves the same input across frames with top-level window focus %s", (active) => {
  const windowFocus = vi.spyOn(document, "hasFocus").mockReturnValue(active);
  const frame = document.createElement("iframe");
  document.body.append(frame);
  try {
    const remote = frame.contentDocument!;
    const tree = (target: HTMLElement) => <Trigger open popupContainer={target} content={<Draft/>}><button>Open</button></Trigger>;
    const view = render(tree(document.body));
    const input = screen.getByRole("textbox") as HTMLInputElement;
    input.focus();
    view.rerender(tree(remote.body));
    expect(input.ownerDocument).toBe(remote);
    expect(remote.activeElement === input).toBe(active);
    view.rerender(tree(document.body));
    expect(screen.getByRole("textbox")).toBe(input);
    expect(document.activeElement === input).toBe(active);
    view.unmount();
  } finally { windowFocus.mockRestore(); frame.remove(); }
});

it("renders inline beside a reference mounted directly in an open shadow root", () => {
  const element = document.createElement("section");
  document.body.append(element);
  try {
    const shadow = element.attachShadow({mode:"open"});
    const view = render(<Trigger open popupContainer={false} content={<Draft/>}><button>Show</button></Trigger>, {container: shadow});
    expect(shadow.querySelector("input")).toBeTruthy();
    expect(document.body.querySelector("input")).toBeNull();
    view.unmount();
  } finally { element.remove(); }
});
