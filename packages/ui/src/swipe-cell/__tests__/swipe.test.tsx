import { createRef } from "react";
import { createPortal } from "react-dom";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import SwipeCell, { type SwipeCellInstance } from "../index";
afterEach(cleanup);
it("clamps horizontal swipes, ignores vertical movement, and suppresses the release click", () => {
  SwipeCell.setPropsDefaults({rightWidth:80,name:"delivery"});
  onTestFinished(() => SwipeCell.setPropsDefaults({rightWidth:undefined,name:undefined}));
  vi.useFakeTimers();
  try {
    const open = vi.fn(),
      click = vi.fn();
    const { container } = render(
      <SwipeCell right="Pin" onOpen={open} onClick={click}>
        Delivery
      </SwipeCell>,
    );
    const host = container.firstElementChild!,
      wrapper = host.querySelector<HTMLElement>(".mp-swipe-cell__wrapper")!;
    const touch = (x: number, y: number) => ({
      touches: [{ identifier: 1, clientX: x, clientY: y }],
    });
    fireEvent.touchStart(host, touch(100, 0));
    fireEvent.touchMove(host, touch(90, 50));
    fireEvent.touchEnd(host, { changedTouches: touch(90, 50).touches });
    expect(open).not.toHaveBeenCalled();
    fireEvent.touchStart(host, touch(100, 0));
    fireEvent.touchMove(host, touch(-50, 2));
    expect(wrapper.style.transform).toContain("-80px");
    fireEvent.touchEnd(host, { changedTouches: touch(-50, 2).touches });
    fireEvent.click(host);
    expect(click).not.toHaveBeenCalled();
    expect(open.mock.calls).toEqual([[{ name: "delivery", position: "right" }]]);
    act(() => vi.runAllTimers());
    fireEvent.click(host);
    expect(click.mock.calls).toEqual([["cell"]]);
    expect(wrapper.style.transform).toContain("(0px");
  } finally {
    vi.useRealTimers();
  }
});

it.each(["open", "close"] as const)("keeps the click lock when the %s callback starts a new swipe", transition => {
  vi.useFakeTimers();
  onTestFinished(() => { vi.useRealTimers(); });
  const ref = createRef<SwipeCellInstance>();
  const opening = transition === "open";
  const click = vi.fn();
  const contact = (identifier: number, clientX: number) => ({ identifier, clientX, clientY: 0 });
  const touch = (identifier: number, clientX: number) => ({ touches: [contact(identifier, clientX)] });
  const nextPosition = opening ? 90 : 10;
  const onTransition = vi.fn(() => {
    fireEvent.touchStart(host, touch(2, 50));
    fireEvent.touchMove(host, touch(2, nextPosition));
  });
  const { container } = render(<SwipeCell ref={ref} right="Pin" rightWidth={80}
    onOpen={opening ? onTransition : undefined} onClose={opening ? undefined : onTransition} onClick={click}
  >Order</SwipeCell>);
  const host = container.firstElementChild!;
  const wrapper = host.querySelector<HTMLElement>(".mp-swipe-cell__wrapper")!;
  if (!opening) act(() => ref.current?.open("right"));
  const endPosition = opening ? 20 : 180;
  fireEvent.touchStart(host, touch(1, 100));
  fireEvent.touchMove(host, touch(1, endPosition));
  fireEvent.touchEnd(host, { changedTouches: [contact(1, endPosition)] });
  expect(onTransition).toHaveBeenCalledExactlyOnceWith({ name: "", position: opening ? "right" : "cell" });
  expect(wrapper.style.transform).toBe("translate3d(-40px, 0, 0)");

  act(() => vi.runOnlyPendingTimers());
  fireEvent.click(host);
  expect(click).not.toHaveBeenCalled();
  expect(wrapper.style.transform).toBe("translate3d(-40px, 0, 0)");

  fireEvent.touchCancel(host, { changedTouches: [contact(2, nextPosition)] });
  expect(wrapper.style.transform).toBe(opening ? "translate3d(-80px, 0, 0)" : "translate3d(0px, 0, 0)");
  expect(onTransition).toHaveBeenCalledTimes(1);
  fireEvent.click(host);
  expect(click).toHaveBeenCalledExactlyOnceWith("cell");
});

it.each(["touchEnd", "touchCancel"] as const)("ignores %s from a different contact", (ending) => {
  const opened = vi.fn();
  const {container} = render(<SwipeCell right="Pin" rightWidth={80} onOpen={opened}>Order</SwipeCell>);
  const host = container.firstElementChild!;
  const contact = (clientX: number, identifier = 1) => ({ identifier, clientX, clientY: 0 });
  fireEvent.touchStart(host, { touches: [contact(100)] });
  fireEvent.touchMove(host, { touches: [contact(20)] });
  fireEvent[ending](host, { touches: [contact(20)], changedTouches: [contact(50, 2)] });
  expect(opened).not.toHaveBeenCalled();
  expect(host.querySelector<HTMLElement>(".mp-swipe-cell__wrapper")?.style.transform).toContain("-80px");
  fireEvent.touchEnd(host, { touches: [], changedTouches: [contact(20)] });
  expect(opened).toHaveBeenCalledExactlyOnceWith({ name: "", position: "right" });
});

it("lets an action opened during focus restoration replace the old close command", async () => {
  const ref = createRef<SwipeCellInstance>();
  const opened = vi.fn(), closed = vi.fn();
  let reopen = false;
  render(<>
    <button onFocus={() => { if (reopen) ref.current?.open("right"); }}>Return</button>
    <SwipeCell ref={ref} leftWidth={60} rightWidth={80} left={<button>Archive</button>}
      right={<button>Pin</button>} onOpen={opened} onClose={closed} />
  </>);
  screen.getByRole("button", { name: "Return" }).focus();
  act(() => ref.current!.open("left"));
  screen.getByRole("button", { name: "Archive" }).focus();
  reopen = true;
  await act(async () => ref.current!.close());
  expect(opened.mock.calls).toEqual([[{ name: "", position: "left" }], [{ name: "", position: "right" }]]);
  expect(closed).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Pin" })).toBeTruthy();
});
it("invalidates an asynchronous close when another side opens", async () => {
  const ref = createRef<SwipeCellInstance>(),
    closed = vi.fn();
  let allow!: (v: boolean) => void;
  const { container } = render(
    <SwipeCell
      ref={ref}
      name="a"
      beforeClose={() =>
        new Promise((resolve) => {
          allow = resolve;
        })
      }
      leftWidth={60}
      rightWidth={70}
      left="Left"
      right="Right"
      onClose={closed}
    />,
  );
  act(() => ref.current!.open("left"));
  let result!: Promise<void>;
  act(() => {
    result = ref.current!.close();
  });
  expect(container.firstElementChild?.getAttribute("aria-busy")).toBe("true");
  act(() => ref.current!.open("right"));
  await act(async () => {
    allow(true);
    await result;
  });
  expect(closed).not.toHaveBeenCalled();
  expect(screen.getByText("Right").hasAttribute("inert")).toBe(false);
  expect(screen.getByText("Left").hasAttribute("inert")).toBe(true);
});
it("restores focus after an action closes and reports a rejected guard without closing", async () => {
  const ref = createRef<SwipeCellInstance>(),
    error = new Error("retry"),
    onError = vi.fn(),
    closed = vi.fn();
  const guard = vi
    .fn()
    .mockRejectedValueOnce(error)
    .mockResolvedValueOnce(true);
  render(
    <>
      <button>Show</button>
      <SwipeCell
        ref={ref}
        rightWidth={70}
        right={<button>Pin</button>}
        beforeClose={guard}
        onGuardError={onError}
        onClose={closed}
      />
    </>,
  );
  screen.getByText("Show").focus();
  act(() => ref.current!.open("right"));
  const pin = screen.getByRole("button", { name: "Pin" });
  pin.focus();
  await act(async () => {
    fireEvent.click(pin);
  });
  expect(onError.mock.calls).toEqual([[error, "right"]]);
  expect(closed).not.toHaveBeenCalled();
  await act(async () => {
    fireEvent.click(pin);
  });
  expect(document.activeElement).toBe(screen.getByText("Show"));
  expect(closed.mock.calls).toEqual([[{ name: "", position: "right" }]]);
});
it("settles an outstanding close promise on unmount even when its guard never returns", async () => {
  const ref = createRef<SwipeCellInstance>(),
    closed = vi.fn();
  const { unmount } = render(
    <SwipeCell
      ref={ref}
      left="Pin"
      leftWidth={50}
      beforeClose={() => new Promise(() => {})}
      onClose={closed}
    />,
  );
  act(() => ref.current!.open("left"));
  let completion!: Promise<void>;
  act(() => {
    completion = ref.current!.close();
  });
  unmount();
  await completion;
  expect(closed).not.toHaveBeenCalled();
});

it("keeps external portals out of the native cell and action click paths", async () => {
  const ref = createRef<SwipeCellInstance>();
  const click = vi.fn(), close = vi.fn(), outside = vi.fn();
  render(<SwipeCell ref={ref} rightWidth={70} onClick={click} onClose={close}
    right={<>
      <button>Pin</button>
      {createPortal(<button onClick={outside}>External action</button>, document.body)}
    </>}>
      <button>Open order</button>
      {createPortal(<button onClick={outside}>External content</button>, document.body)}
    </SwipeCell>);
  act(() => ref.current!.open("right"));
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "External action" }));
    fireEvent.click(screen.getByRole("button", { name: "External content" }));
  });
  expect(outside).toHaveBeenCalledTimes(2);
  expect(click).not.toHaveBeenCalled();
  expect(close).not.toHaveBeenCalled();

  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Pin" })));
  expect(click).toHaveBeenCalledExactlyOnceWith("right");
  expect(close).toHaveBeenCalledExactlyOnceWith({ name: "", position: "right" });
});
