import { createPortal } from "react-dom";
import { LocaleProvider } from "../../locale-provider";
import { Dialog } from "../../dialog";
import { Overlay } from "../../overlay";
import { Activity, createRef } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Popup, { type PopupInstance } from "../index";
afterEach(cleanup);

it.each([["Dialog", Dialog], ["Popup", Popup]] as const)(
  "%s keeps unchecked radio focus inside the layer in either Tab direction",
  async (name, Layer) => {
    const options = name === "Popup" ? {} : { closable: false, footer: false };
    const on = (leading: boolean) => {
      const radioGroup = <div key="group">
        <label><input type="radio" name="contact" />Email</label>
        <label><input type="radio" name="contact" />Phone</label>
        <label><input type="radio" name="contact" disabled />Unavailable</label>
      </div>;
      const action = <button key="action">Action</button>;
      return <Layer open {...options} aria-label="Contact options">
        {leading ? [radioGroup, action] : [action, radioGroup]}
      </Layer>;
    };
    const view = render(on(false));
    const panel = screen.getByRole("dialog", { name: "Contact options" });
    await waitFor(() => expect(document.activeElement).toBe(panel));
    const action = screen.getByRole("button", { name: "Action" });
    const email = screen.getByRole("radio", { name: "Email" });
    const phone = screen.getByRole("radio", { name: "Phone" });
    for (const control of [action, email, phone]) {
      Object.defineProperty(control, "getClientRects", { value: () => [new DOMRect(0, 0, 20, 20)] });
    }
    const tab = (focused: HTMLElement, shiftKey = false) =>
      fireEvent.keyDown(focused, { key: "Tab", shiftKey });
    action.focus();
    expect(tab(action, true)).toBe(false);
    expect(document.activeElement).toBe(phone);
    expect(tab(phone)).toBe(false);
    expect(document.activeElement).toBe(action);

    view.rerender(on(true));
    phone.focus();
    expect(tab(phone, true)).toBe(false);
    expect(document.activeElement).toBe(action);
    expect(tab(action)).toBe(false);
    expect(document.activeElement).toBe(email);
    expect(panel.querySelector("input:checked")).toBeNull();
  },
);

it("passes the same native backdrop event to the listener and the close guard", async () => {
  const onClickOverlay = vi.fn();
  const guard = vi.fn(() => false);
  render(<Popup defaultOpen onClickOverlay={onClickOverlay} beforeClose={guard} />);
  const overlay = screen.getByRole("presentation");
  const click = new MouseEvent("click", { bubbles: true, cancelable: true });
  await act(async () => {
    fireEvent.pointerDown(overlay);
    fireEvent(overlay, click);
  });
  expect(onClickOverlay.mock.calls[0][0]).toBe(click);
  expect(guard).toHaveBeenCalledExactlyOnceWith(
    { reason: "overlay" }, expect.any(Function), expect.objectContaining({ event: click }),
  );
});

it("stops handling backdrop and Escape events as soon as a local close is accepted", async () => {
  const ref = createRef<PopupInstance>();
  const onClickOverlay = vi.fn(), onKeyEscape = vi.fn();
  const onOpenChange = vi.fn();
  render(<Popup ref={ref} defaultOpen onClickOverlay={onClickOverlay}
    onKeyEscape={onKeyEscape} onOpenChange={onOpenChange} />);
  const overlay = screen.getByRole("presentation");
  const escape = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
  await act(async () => {
    const closing = ref.current!.close();
    fireEvent.pointerDown(overlay);
    fireEvent.click(overlay);
    fireEvent(document, escape);
    expect(await closing).toBe(true);
  });
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(onClickOverlay).not.toHaveBeenCalled();
  expect(onKeyEscape).not.toHaveBeenCalled();
  expect(escape.defaultPrevented).toBe(false);
});

it("opens in the selected container, names the dialog and waits for the close guard", async () => {
  const ref = createRef<PopupInstance>();
  const host = document.createElement("section");
  document.body.append(host);
  let finish!: () => void;
  const changed = vi.fn();
  const view = render(
    <Popup
      ref={ref}
      defaultOpen
      popupContainer={host}
      placement="bottom"
      unmountOnClose
      aria-label="Delivery"
      beforeClose={(_, done) => {
        finish = done;
      }}
      onOpenChange={changed}
    >
      {({ pending, close }) => (
        <button onClick={() => void close()}>
          {pending ? "Saving" : "Done"}
        </button>
      )}
    </Popup>,
  );
  try {
    const panel = screen.getByRole("dialog", { name: "Delivery" });
    expect(host.contains(panel)).toBe(true);
    await waitFor(() => expect(document.activeElement).toBe(panel));
    fireEvent.click(screen.getByText("Done"));
    expect(panel.getAttribute("aria-busy")).toBe("true");
    expect(ref.current?.pending).toBe(true);
    expect(screen.getByText("Saving")).toBeTruthy();
    await act(async () => finish());
    expect(changed).toHaveBeenCalledWith(false);
    expect(screen.queryByRole("dialog")).toBeNull();
  } finally {
    view.unmount();
    host.remove();
  }
});
it("dismisses only the upper dialog on Escape and its parent on route change", async () => {
  const inner = vi.fn(),
    outer = vi.fn();
  render(
    <Popup defaultOpen aria-label="Outer" onClose={outer} closeOnRouteChange>
      <Popup defaultOpen aria-label="Inner" onClose={inner} />
    </Popup>,
  );
  await waitFor(() =>
    expect(document.activeElement).toBe(
      screen.getByRole("dialog", { name: "Inner" }),
    ),
  );
  fireEvent.keyDown(document, { key: "Escape" });
  await waitFor(() => expect(inner).toHaveBeenCalledOnce());
  expect(outer).not.toHaveBeenCalled();
  fireEvent(window, new Event("popstate"));
  await waitFor(() => expect(outer).toHaveBeenCalledOnce());
});
it("requires a backdrop press on the active layer and supports a hidden retained dialog", async () => {
  const click = vi.fn();
  const { rerender } = render(
    <Popup defaultOpen onClickOverlay={click} overlayClosable={false} />,
  );
  const overlay = screen.getByRole("presentation");
  fireEvent.click(overlay);
  expect(click).not.toHaveBeenCalled();
  fireEvent.pointerDown(overlay);
  fireEvent.click(overlay);
  expect(click).toHaveBeenCalledOnce();
  expect(screen.getByRole("dialog")).toBeTruthy();
  rerender(<Popup open={false} overlay={false} />);
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(screen.getByRole("dialog", { hidden: true })).toBeTruthy();
  expect(screen.queryByRole("presentation", { hidden: true })).toBeNull();
});

it.each([["Popup", Popup, ".mp-popup"], ["Overlay", Overlay, ".mp-overlay"]] as const)(
  "%s tracks the source direction across shadow and portal boundaries",
  async (_, Layer, selector) => {
    const host = document.createElement("section");
    const mount = document.createElement("div");
    host.attachShadow({ mode: "open" }).append(mount);
    document.body.append(host);
    const ui = (dir?: "ltr") => <LocaleProvider dir="rtl">
      {createPortal(<Layer open dir={dir} />, mount)}
    </LocaleProvider>;
    const view = render(ui());
    try {
      const surface = document.body.querySelector<HTMLElement>(selector)!;
      expect(surface.dir).toBe("rtl");
      await act(async () => { host.dir = "ltr"; });
      expect(surface.dir).toBe("ltr");
      await act(async () => { host.dir = "rtl"; });
      expect(surface.dir).toBe("rtl");
      view.rerender(ui("ltr"));
      expect(surface.dir).toBe("ltr");
    } finally {
      view.unmount();
      host.remove();
    }
  },
);

it.each([["Popup", Popup], ["Dialog", Dialog]] as const)(
  "%s wraps Tab at the checked native radio rather than the last radio in the DOM",
  async (name, Layer) => {
    const dialogOptions = name === "Dialog" ? { closable: false, footer: false } : {};
    render(<Layer open {...dialogOptions} aria-label="Contact details">
      <button>First action</button>
      <label><input type="radio" name="contact" defaultChecked />Email</label>
      <label><input type="radio" name="contact" />Phone</label>
    </Layer>);
    const panel = screen.getByRole("dialog");
    const first = screen.getByRole("button", { name: "First action" });
    const checked = screen.getByRole("radio", { name: "Email" });
    const unchecked = screen.getByRole("radio", { name: "Phone" });
    for (const control of [first, checked, unchecked]) {
      Object.defineProperty(control, "getClientRects", { value: () => [new DOMRect(0, 0, 20, 20)] });
    }
    await waitFor(() => expect(document.activeElement).toBe(panel));
    checked.focus();
    expect(fireEvent.keyDown(checked, { key: "Tab" })).toBe(false);
    expect(document.activeElement).toBe(first);
    expect(fireEvent.keyDown(first, { key: "Tab", shiftKey: true })).toBe(false);
    expect(document.activeElement).toBe(checked);
  },
);

for (const [name, Layer] of [["Popup", Popup], ["Dialog", Dialog]] as const) {
  it(name + " preserves native Tab navigation between controls inside a shadow root", async () => {
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    const mount = document.createElement("div");
    shadow.append(mount);
    document.body.append(host);
    const view = render(<Layer open popupContainer={mount}>
      <button>First action</button><button>Second action</button><button>Third action</button>
    </Layer>);
    try {
      const panel = shadow.querySelector<HTMLElement>('[role="dialog"]')!;
      await waitFor(() => expect(shadow.activeElement).toBe(panel));
      const actions = Array.from(panel.querySelectorAll("button")).filter(button => button.tabIndex >= 0);
      for (const action of actions) {
        Object.defineProperty(action, "getClientRects", { value: () => [new DOMRect(0, 0, 20, 20)] });
      }
      const middle = actions.find(button => button.textContent === "Second action")!;
      const tab = (button: HTMLElement, shiftKey = false) => fireEvent.keyDown(button, {
        key: "Tab", shiftKey, composed: true, cancelable: true,
      });
      middle.focus();
      expect(tab(middle)).toBe(true);
      expect(tab(middle, true)).toBe(true);
      const first = actions[0], last = actions[actions.length - 1];
      last.focus();
      expect(tab(last)).toBe(false);
      expect(shadow.activeElement).toBe(first);
      expect(tab(first, true)).toBe(false);
      expect(shadow.activeElement).toBe(last);
    } finally {
      view.unmount();
      host.remove();
    }
  });

  it.each(["opener", "elsewhere", "inside"])(
    name + " respects focus ownership before notifying onOpened (%s)", async destination => {
      const style = document.createElement("style");
      style.textContent = ".mp-fade-enter-active {transition-property:opacity;transition-duration:180ms}" +
        ".mp-pop-center-enter-active {transition-property:transform;transition-duration:180ms}";
      document.head.append(style);
      const opened = vi.fn(() => document.activeElement);
      const tree = (open: boolean) => <>
        <button>Opener</button><button>Elsewhere</button>
        <Layer open={open} onOpened={opened} aria-label="Instructions"><button>Inside</button></Layer>
      </>;
      const view = render(tree(false));
      try {
        const opener = screen.getByText("Opener");
        opener.focus();
        view.rerender(tree(true));
        const panel = screen.getByRole("dialog");
        await waitFor(() => expect(document.activeElement).toBe(panel));
        const target = destination === "opener" ? opener : screen.getByText(destination === "inside" ? "Inside" : "Elsewhere");
        target.focus();
        expect(opened).not.toHaveBeenCalled();
        await waitFor(() => expect(opened).toHaveBeenCalledOnce());
        expect(opened.mock.results[0].value).toBe(destination === "opener" ? panel : target);
      } finally {
        view.unmount();
        style.remove();
      }
    },
  );
}

it("opens in a same-origin frame and returns focus to the parent opener after Escape", async () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  const foreign = frame.contentDocument!;
  const changed = vi.fn();
  const tree = (open: boolean) => <>
    <button>Open framed sheet</button>
    <Popup open={open} popupContainer={foreign.body} unmountOnClose onOpenChange={changed} />
  </>;
  const view = render(tree(false));
  try {
    const opener = screen.getByText("Open framed sheet");
    opener.focus();
    view.rerender(tree(true));
    await waitFor(() => expect(foreign.activeElement?.getAttribute("role")).toBe("dialog"));
    fireEvent.keyDown(foreign.activeElement!, {key:"Escape"});
    expect(changed.mock.calls).toEqual([[false]]);
    expect(foreign.activeElement?.getAttribute("role")).toBe("dialog");
    view.rerender(tree(false));
    await waitFor(() => expect(document.activeElement).toBe(opener));
  } finally {
    view.unmount();
    frame.remove();
  }
});

it("retires a close guard while hidden and rejects retained handles until the popup is visible again", async () => {
  const ref = createRef<PopupInstance>();
  const onOpenChange = vi.fn();
  const requests: Array<{ signal: AbortSignal; finish: () => void }> = [];
  const beforeClose = vi.fn<NonNullable<React.ComponentProps<typeof Popup>["beforeClose"]>>(
    (_, done, { signal }) => { requests.push({ signal, finish: done }); },
  );
  const view = render(<Activity mode="visible"><Popup ref={ref} defaultOpen beforeClose={beforeClose}
    onOpenChange={onOpenChange} aria-label="Settings" /></Activity>);
  const retained = ref.current!;
  let pending!: Promise<boolean>;
  act(() => { pending = retained.close(); });
  expect(beforeClose).toHaveBeenCalledOnce();
  view.rerender(<Activity mode="hidden"><Popup ref={ref} defaultOpen beforeClose={beforeClose}
    onOpenChange={onOpenChange} aria-label="Settings" /></Activity>);
  expect(requests[0].signal.aborted).toBe(true);
  expect(await pending).toBe(false);
  expect(await retained.close()).toBe(false);
  expect(beforeClose).toHaveBeenCalledOnce();
  expect(onOpenChange).not.toHaveBeenCalled();

  view.rerender(<Activity mode="visible"><Popup ref={ref} defaultOpen beforeClose={beforeClose}
    onOpenChange={onOpenChange} aria-label="Settings" /></Activity>);
  expect(ref.current?.pending).toBe(false);
  act(() => { pending = retained.close(); });
  expect(beforeClose).toHaveBeenCalledTimes(2);
  await act(async () => { requests[1].finish(); await pending; });
  expect(await pending).toBe(true);
  expect(onOpenChange.mock.calls).toEqual([[false]]);
});

it("reads current loading and guard status through the original popup instance", async () => {
  const ref = createRef<PopupInstance>();
  let allow!: () => void;
  const beforeClose = vi.fn<NonNullable<React.ComponentProps<typeof Popup>["beforeClose"]>>(
    (_, finish) => { allow = finish; },
  );
  const tree = (loading = false) => <Popup ref={ref} defaultOpen loading={loading} beforeClose={beforeClose} />;
  const view = render(tree());
  const saved = ref.current!;
  expect(saved.pending).toBe(false);

  view.rerender(tree(true));
  expect(saved.pending).toBe(true);
  expect(await saved.close()).toBe(false);
  expect(beforeClose).not.toHaveBeenCalled();

  view.rerender(tree());
  expect(saved.pending).toBe(false);
  let result!: Promise<boolean>;
  act(() => {
    result = saved.close();
    expect(saved.pending).toBe(true);
  });
  expect(ref.current).toBe(saved);
  await act(async () => { allow(); expect(await result).toBe(true); });
  expect(saved.pending).toBe(false);

  view.rerender(tree(true));
  expect(saved.pending).toBe(true);
  view.unmount();
  expect(saved.pending).toBe(false);
});

it("cannot use an unguarded retained handle to emit a close after unmount", async () => {
  const ref = createRef<PopupInstance>();
  const onOpenChange = vi.fn();
  const view = render(<Popup ref={ref} defaultOpen onOpenChange={onOpenChange} />);
  const retained = ref.current!;
  view.unmount();
  expect(await retained.requestClose()).toBe(false);
  expect(onOpenChange).not.toHaveBeenCalled();
});
