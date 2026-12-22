import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Card } from "../index";
afterEach(cleanup);

it("transfers the floating layer and its document listeners even when its React tree does not render", async () => {
  const frame = document.createElement("iframe");
  const host = document.createElement("div");
  document.body.append(frame,host);
  const other = frame.contentDocument!;
  const moved = vi.fn();
  const stays = vi.fn();
  const first = render(<Card floating floatingDuration={0} onFloatingChange={stays}/>);
  const second = render(<Card floating floatingDuration={0} onFloatingChange={moved}/>,{container:host});
  try {
    other.body.append(host);
    await waitFor(() => expect(other.documentElement.style.overflow).toBe("hidden"));
    expect(document.documentElement.style.overflow).toBe("hidden");
    fireEvent.keyDown(document,{key:"Escape"});
    expect(stays).toHaveBeenCalledOnce();
    expect(moved).not.toHaveBeenCalled();
    fireEvent.keyDown(other,{key:"Escape"});
    expect(moved).toHaveBeenCalledOnce();
    host.remove();
    await waitFor(() => expect(other.documentElement.style.overflow).toBe(""));
    fireEvent.keyDown(other,{key:"Escape"});
    expect(moved).toHaveBeenCalledOnce();
    const shadowHost = document.createElement("div");
    other.body.append(shadowHost);
    shadowHost.attachShadow({mode:"open"}).append(host);
    await waitFor(() => expect(other.documentElement.style.overflow).toBe("hidden"));
    first.unmount();
    expect(document.documentElement.style.overflow).toBe("");
    second.unmount();
    expect(other.documentElement.style.overflow).toBe("");
  } finally {
    first.unmount(); second.unmount(); host.remove(); frame.remove();
  }
});

it.each([false, true])("handles Escape on the first event after document adoption (detached first: %s)", async detach => {
  const frame = document.createElement("iframe");
  const host = document.createElement("div");
  document.body.append(frame, host);
  const other = frame.contentDocument!;
  const close = vi.fn();
  const preventEscape = (event: KeyboardEvent) => { event.preventDefault(); };
  const view = render(<Card floating floatingDuration={0} onFloatingChange={close}>
    <input aria-label="Draft" />
  </Card>, {container: host});
  const draft = view.getByRole("textbox", {name: "Draft"});
  try {
    expect(document.documentElement.style.overflow).toBe("hidden");
    if (detach) host.remove();
    const originOverflow = detach ? "" : "hidden";
    await waitFor(() => expect(document.documentElement.style.overflow).toBe(originOverflow));
    other.body.append(host);
    draft.addEventListener("keydown", preventEscape, {once: true});
    const escape = () => new other.defaultView!.KeyboardEvent("keydown", {
      key: "Escape", bubbles: true, cancelable: true, composed: true,
    });
    act(() => { draft.dispatchEvent(escape()); });
    expect(close).not.toHaveBeenCalled();
    const event = escape();
    act(() => { draft.dispatchEvent(event); });
    expect(close).toHaveBeenCalledExactlyOnceWith(false);
    expect(event.defaultPrevented).toBe(true);
    expect(other.documentElement.style.overflow).toBe("hidden");
    expect(document.documentElement.style.overflow).toBe("");
  } finally {
    view.unmount();
    host.remove();
    frame.remove();
  }
});
