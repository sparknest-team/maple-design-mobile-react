import { Activity, useState } from "react";
import { flushSync } from "react-dom";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import PullRefresh, { pullRefreshProps } from "..";
import EnglishList from "../example/demos/PullRefreshList.en-US";
import ChineseList from "../example/demos/PullRefreshList.zh-CN";
beforeEach(() => {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    width: 40,
    height: 40,
  } as DOMRect);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
function touch(
  root: Element,
  type: string,
  x = 0,
  y = 0,
  identifier = 1,
  otherTouches: Pick<Touch, "clientX" | "clientY" | "identifier">[] = [],
) {
  const event = new Event(type, { bubbles: true, cancelable: true });
  const point = { clientX: x, clientY: y, identifier };
  const ending = type === "touchend" || type === "touchcancel";
  Object.defineProperties(event, {
    touches: { value: ending ? otherTouches : [point, ...otherTouches] },
    changedTouches: { value: [point] },
  });
  fireEvent(root, event);
  return event;
}
function pull(root: Element) {
  touch(root, "touchstart");
  touch(root, "touchmove", 0, 20);
  touch(root, "touchmove", 0, 220);
}

it("cancels the queued refresh during Activity suspension and accepts a new gesture after restoring", async () => {
  const refresh = vi.fn(), valueChange = vi.fn();
  const tree = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <PullRefresh value={false} onValueChange={valueChange} onRefresh={refresh}>Activity content</PullRefresh>
  </Activity>;
  const view = render(tree("visible"));
  const root = screen.getByText("Activity content");
  await act(async () => {
    pull(root);
    touch(root, "touchend");
    flushSync(() => view.rerender(tree("hidden")));
  });
  expect(valueChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(refresh).not.toHaveBeenCalled();
  expect(document.body.classList.contains("mp-pull-refresh--lock")).toBe(false);
  view.rerender(tree("visible"));
  await act(async () => {
    pull(root);
    touch(root, "touchend");
  });
  expect(valueChange).toHaveBeenCalledTimes(2);
  expect(refresh).toHaveBeenCalledTimes(1);
});
const spin = () => document.querySelector(".mp-pull-refresh__icon--spin");
const success = () =>
  document.querySelector(".mp-pull-refresh__control--success");
it.each([
  { Demo: EnglishList, initial: "List item 1", updated: "New list item 1" },
  { Demo: ChineseList, initial: "列表项 1", updated: "新的列表项 1" },
])("cancels the list example's timer while hidden and supports pulling again ($initial)", async ({ Demo, initial, updated }) => {
  vi.useFakeTimers();
  const tree = (mode: "visible" | "hidden") => <Activity mode={mode}><Demo /></Activity>;
  const view = render(tree("visible"));
  const refresh = async () => {
    await act(async () => {
      const item = screen.getByText(initial);
      pull(item);
      touch(item, "touchend");
    });
    expect(spin()).toBeTruthy();
  };
  await refresh();
  view.rerender(tree("hidden"));
  await act(async () => { await vi.advanceTimersByTimeAsync(2000); });
  view.rerender(tree("visible"));
  expect(screen.getByText(initial)).toBeTruthy();
  expect(spin()).toBeNull();
  await refresh();
  await act(async () => { await vi.advanceTimersByTimeAsync(2000); });
  expect(screen.getByText(updated)).toBeTruthy();
});
it.each([{ value: true }, { defaultValue: true }])(
  "reflects initial loading without callbacks %o",
  (props) => {
    const change = vi.fn(),
      refresh = vi.fn();
    render(<PullRefresh {...props} onChange={change} onRefresh={refresh} />);
    expect(spin()).toBeTruthy();
    expect(
      (document.querySelector(".mp-pull-refresh__control") as HTMLElement).style
        .transform,
    ).toContain("30px");
    expect(change).not.toHaveBeenCalled();
    expect(refresh).not.toHaveBeenCalled();
  },
);
it("requests one refresh after the parent accepts loading and releases the shared scroll lock", async () => {
  const events: string[] = [];
  function Page() {
    const [value, set] = useState(false);
    return (
      <PullRefresh
        data-testid="root"
        value={value}
        onValueChange={(v) => {
          events.push(String(v));
          set(v);
        }}
        onChange={(v) => events.push(`change:${v}`)}
        onRefresh={() => events.push("refresh")}
      />
    );
  }
  render(<Page />);
  const root = screen.getByTestId("root");
  pull(root);
  await act(async () => touch(root, "touchcancel"));
  expect(events).toEqual([]);
  pull(root);
  expect(document.body.classList.contains("mp-pull-refresh--lock")).toBe(true);
  await act(async () => {
    touch(root, "touchend");
    touch(root, "touchend");
  });
  expect(events).toEqual(["true", "change:true", "refresh"]);
  expect(spin()).toBeTruthy();
  expect(document.body.classList.contains("mp-pull-refresh--lock")).toBe(false);
});
it.each(["touchend", "touchcancel"])("ignores %s from a different contact", async type => {
  const refresh = vi.fn();
  render(<PullRefresh data-testid="root" onRefresh={refresh} />);
  const root = screen.getByTestId("root");
  pull(root);
  const lock = "mp-pull-refresh--lock";
  await act(async () => touch(root, type, 0, 220, 2, [{ clientX: 0, clientY: 220, identifier: 1 }]));
  expect(document.body.classList.contains(lock)).toBe(true);
  expect(refresh).not.toHaveBeenCalled();
  await act(async () => touch(root, "touchend"));
  expect(document.body.classList.contains(lock)).toBe(false);
  expect(refresh).toHaveBeenCalledOnce();
});

it("cancels a ready pull when a multi-touch move is detected", async () => {
  const refresh = vi.fn();
  render(<PullRefresh data-testid="root" onRefresh={refresh} />);
  const root = screen.getByTestId("root");
  pull(root);
  const movement = touch(root, "touchmove", 0, 225, 1, [{ clientX: 20, clientY: 200, identifier: 2 }]);
  expect(movement.defaultPrevented).toBe(false);
  expect(document.body.classList.contains("mp-pull-refresh--lock")).toBe(false);
  await act(async () => touch(root, "touchend"));
  expect(refresh).not.toHaveBeenCalled();
});
it("leaves horizontal gestures and scrolled descendants alone", () => {
  const refresh = vi.fn();
  render(
    <PullRefresh onRefresh={refresh}>
      <div style={{ overflowY: "auto" }}>
        <b>Rows</b>
      </div>
    </PullRefresh>,
  );
  const el = screen.getByText("Rows");
  touch(el, "touchstart");
  expect(touch(el, "touchmove", 300, 30).defaultPrevented).toBe(false);
  touch(el, "touchend");
  el.parentElement!.scrollTop = 15;
  touch(el, "touchstart");
  expect(touch(el, "touchmove", 0, 300).defaultPrevented).toBe(false);
  touch(el, "touchend");
  expect(refresh).not.toHaveBeenCalled();
});
it("keeps independent lock owners and preserves external classes", () => {
  const scroller = document.createElement("div"),
    lock = "mp-pull-refresh--lock";
  const view = render(
    <>
      <PullRefresh target={scroller} data-testid="a" />
      <PullRefresh target={scroller} data-testid="b" />
    </>,
  );
  const a = screen.getByTestId("a"),
    b = screen.getByTestId("b");
  pull(a);
  pull(b);
  touch(a, "touchcancel");
  expect(scroller.classList.contains(lock)).toBe(true);
  touch(b, "touchcancel");
  expect(scroller.classList.contains(lock)).toBe(false);
  scroller.classList.add(lock);
  pull(b);
  view.unmount();
  expect(scroller.classList.contains(lock)).toBe(true);
});
it("cancels a gesture on target replacement or disable", async () => {
  const refresh = vi.fn(),
    one = document.createElement("div"),
    two = document.createElement("div");
  const page = (target: HTMLElement, disabled = false) => (
    <PullRefresh
      data-testid="root"
      target={target}
      disabled={disabled}
      onRefresh={refresh}
    />
  );
  const view = render(page(one)),
    root = screen.getByTestId("root");
  pull(root);
  view.rerender(page(two));
  expect(one.className).toBe("");
  touch(root, "touchend");
  pull(root);
  view.rerender(page(two, true));
  await act(async () => touch(root, "touchend"));
  expect(two.className).toBe("");
  expect(refresh).not.toHaveBeenCalled();
});
it("shows success for the specified duration and invalidates an old reset on a new load", () => {
  vi.useFakeTimers();
  const page = (value: boolean) => (
    <PullRefresh value={value} successDuration={80} animationDuration="30" />
  );
  const view = render(page(true));
  view.rerender(page(false));
  expect(success()).toBeTruthy();
  act(() => vi.advanceTimersByTime(80));
  expect((success() as HTMLElement).style.transform).toContain("-50px");
  view.rerender(page(true));
  act(() => vi.advanceTimersByTime(30));
  expect(spin()).toBeTruthy();
  view.rerender(page(false));
  act(() => vi.advanceTimersByTime(110));
  expect(success()).toBeNull();
  expect(spin()).toBeNull();
  expect(pullRefreshProps.animationDuration.validator("")).toBe(false);
  expect(pullRefreshProps.successDuration.validator("0")).toBe(true);
});
it("suppresses refresh if the value callback removes the component", async () => {
  const refresh = vi.fn();
  function Page() {
    const [show, set] = useState(true);
    return show ? (
      <PullRefresh
        data-testid="root"
        onChange={() => set(false)}
        onRefresh={refresh}
      />
    ) : null;
  }
  render(<Page />);
  const root = screen.getByTestId("root");
  pull(root);
  await act(async () => touch(root, "touchend"));
  expect(refresh).not.toHaveBeenCalled();
});
it.each([
  [159, false],
  [160, true],
] as const)(
  "uses the measured width for the release threshold at y=%i",
  async (y, expected) => {
    const refresh = vi.fn();
    render(<PullRefresh data-testid="root" onRefresh={refresh} />);
    const el = screen.getByTestId("root");
    touch(el, "touchstart");
    touch(el, "touchmove", 20, 20);
    touch(el, "touchmove", 0, 20);
    touch(el, "touchmove", 0, y);
    await act(async () => touch(el, "touchend"));
    expect(refresh).toHaveBeenCalledTimes(expected ? 1 : 0);
  },
);
it("repositions the loading indicator when its measured width changes", () => {
  let notify = () => {};
  const disconnect = vi.fn();
  class Observer {
    constructor(callback: () => void) {
      notify = callback;
    }
    observe() {}
    disconnect = disconnect;
  }
  vi.stubGlobal("ResizeObserver", Observer);
  const view = render(<PullRefresh value />);
  vi.mocked(HTMLElement.prototype.getBoundingClientRect).mockReturnValue({
    width: 80,
    height: 80,
  } as DOMRect);
  act(() => notify());
  expect(
    (document.querySelector(".mp-pull-refresh__control") as HTMLElement).style
      .transform,
  ).toContain("60px");
  view.unmount();
  expect(disconnect).toHaveBeenCalled();
});

it("allows a fresh pull when a controlled owner keeps loading false", async () => {
  const change = vi.fn(), refresh = vi.fn();
  render(<PullRefresh value={false} data-testid="root" onChange={change} onRefresh={refresh} />);
  const el = screen.getByTestId("root");
  pull(el);
  await act(async () => touch(el, "touchend"));
  expect(change).toHaveBeenCalledExactlyOnceWith(true);
  expect(refresh).toHaveBeenCalledOnce();
  expect(spin()).toBeNull();
  pull(el);
  await act(async () => touch(el, "touchend"));
  expect(change.mock.calls).toEqual([[true], [true]]);
  expect(refresh).toHaveBeenCalledTimes(2);
});


it("delivers the refresh after a controlled owner commits loading synchronously", async () => {
  const refresh = vi.fn();
  function Owner() {
    const [loading, setLoading] = useState(false);
    return <PullRefresh data-testid="root" value={loading}
      onValueChange={next => flushSync(() => setLoading(next))} onRefresh={refresh} />;
  }
  render(<Owner />);
  const el = screen.getByTestId("root");
  pull(el);
  await act(async () => touch(el, "touchend"));
  expect(refresh).toHaveBeenCalledOnce();
  expect(spin()).toBeTruthy();
});
