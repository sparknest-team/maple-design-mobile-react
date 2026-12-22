import { hydrateRoot, type Root } from "react-dom/client";
import { createRef, useState } from "react";
import {
  act,
  cleanup,
  createEvent,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { Overlay, type OverlayInstance } from "..";
import { Context } from "../../context";
import { Card } from "../../card";
import { Trigger } from "../../trigger";
const base = "mp-overlay",
  defaultZ = Context.zIndex;
afterEach(() => {
  cleanup();
  Context.zIndex = defaultZ;
  vi.restoreAllMocks();
});
it.each([false, true])("uses a native backdrop event and honors immediate visibility (controlled=%s)", controlled => {
  const click = vi.fn(), key = vi.fn(), change = vi.fn();
  render(<Overlay defaultOpen open={controlled ? true : undefined} overlayClosable escToClose
    onClick={click} onKeyEscape={key} onOpenChange={change} />);
  const backdrop = screen.getByRole("presentation");
  const mouse = new MouseEvent("click", { bubbles: true, cancelable: true });
  const escape = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
  act(() => {
    backdrop.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    backdrop.dispatchEvent(mouse);
    document.dispatchEvent(escape);
  });
  expect(click.mock.calls[0][0]).toBe(mouse);
  expect(change.mock.calls).toEqual(controlled ? [[false], [false]] : [[false]]);
  expect(key.mock.calls).toEqual(controlled ? [[escape]] : []);
  expect(escape.defaultPrevented).toBe(controlled);
});

it("requires a backdrop pointer start, keeps controlled state, and separates dismiss requests from lifecycle", async () => {
  const change = vi.fn(),
    click = vi.fn(),
    open = vi.fn(),
    closed = vi.fn(),
    opened = vi.fn();
  const view = (active: boolean) => (
    <Overlay
      open={active}
      onOpen={open}
      onOpened={opened}
      onClosed={closed}
      onOpenChange={change}
      onClick={click}
    >
      contents
    </Overlay>
  );
  const { rerender } = render(view(true));
  await waitFor(() => expect(opened).toHaveBeenCalledOnce());
  const backdrop = screen.getByRole("presentation");
  fireEvent.click(backdrop);
  fireEvent.pointerDown(screen.getByText("contents"));
  fireEvent.click(backdrop);
  expect(change).not.toHaveBeenCalled();
  fireEvent.pointerDown(backdrop);
  fireEvent.click(backdrop);
  expect(change.mock.calls).toEqual([[false]]);
  expect(click).toHaveBeenCalledOnce();
  expect(screen.getByText("contents")).toBeTruthy();
  rerender(view(false));
  await waitFor(() => expect(closed).toHaveBeenCalledOnce());
  expect(screen.queryByText("contents")).toBeNull();
  expect(open).toHaveBeenCalledOnce();
});
it("selects the highest sibling layer and leaves consumed or composing Escape events alone", () => {
  const low = vi.fn(),
    high = vi.fn(),
    ref = createRef<OverlayInstance>();
  render(
    <>
      <Overlay open zIndex={300} onOpenChange={high} ref={ref}>
        high
      </Overlay>
      <Overlay open zIndex={100} onOpenChange={low}>
        low
      </Overlay>
    </>,
  );
  expect(ref.current?.isTopLayer()).toBe(true);
  fireEvent.keyDown(document, { key: "Escape", isComposing: true });
  const event = createEvent.keyDown(document, {
    key: "Escape",
    cancelable: true,
  });
  event.preventDefault();
  fireEvent(document, event);
  expect(high).not.toHaveBeenCalled();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(high.mock.calls).toEqual([[false]]);
  expect(low).not.toHaveBeenCalled();
});
it("keeps nested Escape with a child trigger before dismissing the overlay", async () => {
  const close = vi.fn();
  render(
    <Overlay defaultOpen onOpenChange={close}>
      <Trigger trigger="click" content={<span>details</span>}>
        <button>trigger</button>
      </Trigger>
    </Overlay>,
  );
  fireEvent.click(screen.getByText("trigger"));
  expect(screen.getByText("details")).toBeTruthy();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(close).not.toHaveBeenCalled();
  await waitFor(() => expect(screen.queryByText("details")).toBeNull());
  fireEvent.keyDown(document, { key: "Escape" });
  expect(close.mock.calls).toEqual([[false]]);
});
it("moves a live portal without losing input state and transfers the shared scroll lock", async () => {
  const a = document.createElement("section"),
    b = document.createElement("section");
  document.body.append(a, b);
  a.style.setProperty("overflow-x", "scroll", "important");
  const view = (target: HTMLElement, both: boolean) => (
    <>
      <Overlay open popupContainer={target}>
        <input defaultValue="draft" />
      </Overlay>
      {both && (
        <Overlay open popupContainer={a}>
          second
        </Overlay>
      )}
    </>
  );
  try {
    const { rerender, unmount } = render(view(a, true));
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "edited" } });
    expect(a.style.overflow).toBe("hidden");
    rerender(view(b, true));
    expect(b.contains(input)).toBe(true);
    expect((input as HTMLInputElement).value).toBe("edited");
    expect(a.style.overflow).toBe("hidden");
    rerender(view(b, false));
    expect(a.style.overflowX).toBe("scroll");
    expect(a.style.getPropertyPriority("overflow-x")).toBe("important");
    unmount();
    expect(b.style.overflow).toBe("");
  } finally {
    a.remove();
    b.remove();
  }
});
it("retains drafts while hidden, keeps portals out of server HTML and uses a stable inline SSR level", async () => {
  Context.zIndex = 4700;
  expect(
    renderToString(<Overlay defaultOpen>client only</Overlay>),
  ).not.toContain("client only");
  const html = renderToString(
    <Overlay defaultOpen popupContainer={false}>
      inline
    </Overlay>,
  );
  expect(html).toContain("inline");
  expect(html).toContain("z-index:2000");
  expect(Context.zIndex).toBe(4700);
  function Demo() {
    const [open, setOpen] = useState(true);
    return (
      <>
        <button onClick={() => setOpen(true)}>show</button>
        <Overlay
          open={open}
          onOpenChange={setOpen}
          unmountOnClose={false}
          popupContainer={false}
        >
          <input aria-label="note" />
        </Overlay>
      </>
    );
  }
  render(<Demo />);
  const input = screen.getByRole("textbox");
  expect(input.closest<HTMLElement>("." + base)?.style.zIndex).toBe("4703");
  fireEvent.change(input, { target: { value: "draft" } });
  fireEvent.keyDown(document, { key: "Escape" });
  await waitFor(() =>
    expect(input.closest<HTMLElement>("." + base)?.style.display).toBe("none"),
  );
  fireEvent.click(screen.getByText("show"));
  expect(screen.getByRole("textbox")).toBe(input);
  expect((input as HTMLInputElement).value).toBe("draft");
  await act(async () => {});
});

it("routes Escape to the overlay above a floating Card and preserves the shared lock until the last layer closes", async () => {
  const closeCard = vi.fn(),
    closeOverlay = vi.fn();
  function Scene() {
    const [card, setCard] = useState(true),
      [overlay, setOverlay] = useState(false);
    return (
      <Card
        floating={card}
        floatingDuration={0}
        onFloatingChange={(next) => {
          closeCard(next);
          setCard(next);
        }}
        floatingContent={
          <>
            <button onClick={() => setOverlay(true)}>open note</button>
            <Overlay
              open={overlay}
              onOpenChange={(next) => {
                closeOverlay(next);
                setOverlay(next);
              }}
            >
              child layer
            </Overlay>
          </>
        }
      />
    );
  }
  render(<Scene />);
  fireEvent.click(screen.getByText("open note"));
  fireEvent.keyDown(document, { key: "Escape" });
  expect(closeOverlay.mock.calls).toEqual([[false]]);
  expect(closeCard).not.toHaveBeenCalled();
  await waitFor(() => expect(screen.queryByText("child layer")).toBeNull());
  expect(document.documentElement.style.overflow).toBe("hidden");
  fireEvent.keyDown(document, { key: "Escape" });
  expect(closeCard.mock.calls).toEqual([[false]]);
  expect(document.documentElement.style.overflow).toBe("");
});
it("transfers Escape ownership across documents, including inline layers inside a moved portal", async () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  const other = frame.contentDocument!;
  const change = vi.fn();
  const view = (target: HTMLElement) => (
    <Overlay open popupContainer={target}>
      <Overlay open popupContainer={false} onOpenChange={change}>
        nested frame
      </Overlay>
    </Overlay>
  );
  try {
    const { rerender } = render(view(document.body));
    rerender(view(other.body));
    await waitFor(() =>
      expect(other.body.textContent).toContain("nested frame"),
    );
    await act(async () => {
      await Promise.resolve();
    });
    fireEvent.keyDown(document, { key: "Escape" });
    expect(change).not.toHaveBeenCalled();
    fireEvent.keyDown(other, { key: "Escape" });
    expect(change.mock.calls).toEqual([[false]]);
    expect(document.documentElement.style.overflow).toBe("");
    expect(other.documentElement.style.overflow).toBe("hidden");
  } finally {
    cleanup();
    frame.remove();
  }
});

it("abandons superseded leave callbacks and finishes a close when the owner window suspends animation frames", async () => {
  const css = document.createElement("style");
  css.textContent =
    "." +
    base +
    "--fade-enter-active,." +
    base +
    "--fade-leave-active{transition-property:opacity;transition-duration:40ms}";
  document.head.append(css);
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(() => 1);
  vi.useFakeTimers();
  const closed = vi.fn(),
    opened = vi.fn();
  const view = (open: boolean) => (
    <Overlay open={open} onClosed={closed} onOpened={opened}>
      message
    </Overlay>
  );
  try {
    const { rerender } = render(view(true));
    rerender(view(false));
    expect(document.documentElement.style.overflow).toBe("hidden");
    rerender(view(true));
    await act(async () => {
      vi.advanceTimersByTime(200);
    });
    expect(opened).toHaveBeenCalledOnce();
    expect(closed).not.toHaveBeenCalled();
    rerender(view(false));
    await act(async () => {
      vi.advanceTimersByTime(200);
    });
    expect(closed).toHaveBeenCalledOnce();
    expect(document.documentElement.style.overflow).toBe("");
  } finally {
    css.remove();
    vi.useRealTimers();
  }
});

it("hydrates a server-rendered inline overlay without replacing an edited, focused input", async () => {
  const page = (
    <Overlay defaultOpen popupContainer={false}>
      <input aria-label="Delivery note" defaultValue="Draft" />
    </Overlay>
  );
  const host = document.createElement("div");
  document.body.append(host);
  host.innerHTML = renderToString(page);
  const input = host.querySelector("input")!;
  input.value = "Edited before hydration";
  input.focus();
  input.setSelectionRange(3, 9, "backward");
  const onRecoverableError = vi.fn();
  let root: Root | undefined;
  try {
    await act(async () => {
      root = hydrateRoot(host, page, { onRecoverableError });
    });
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(host.querySelector("input")).toBe(input);
    expect(input.value).toBe("Edited before hydration");
    expect(document.activeElement).toBe(input);
    expect([input.selectionStart, input.selectionEnd, input.selectionDirection]).toEqual([3, 9, "backward"]);
    expect(document.documentElement.style.overflow).toBe("hidden");
  } finally {
    await act(async () => root?.unmount());
    host.remove();
  }
  expect(document.documentElement.style.overflow).toBe("");
});
