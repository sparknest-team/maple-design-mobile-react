import { afterEach, beforeEach, expect, it, vi } from "vitest";
import LoadingBar from "..";
import { Context } from "../../context";
const bar = () => document.querySelector<HTMLElement>(".mp-loading-bar");
beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  LoadingBar.resetDefaultOptions();
  LoadingBar.finish();
  vi.advanceTimersByTime(20000);
  vi.restoreAllMocks();
  vi.useRealTimers();
});
it("replaces live options, tracks the shared z-index and removes the finished element", () => {
  LoadingBar.finish();
  expect(vi.getTimerCount()).toBe(0);
  LoadingBar.setDefaultOptions({ height: "3", top: "1em", color: "red" });
  LoadingBar.start();
  const first = bar()!;
  expect(first.style.height).toBe("3px");
  expect(first.style.top).toBe("1em");
  expect(first.style.opacity).toBe("0");
  const original = Context.zIndex;
  try {
    Context.zIndex = 4900;
    expect(first.style.zIndex).toBe("4910");
  } finally {
    Context.zIndex = original;
  }
  LoadingBar.setDefaultOptions({ color: "blue", finishDelay: 100 });
  expect(first.style.height).toBe("");
  expect(first.style.backgroundColor).toBe("blue");
  vi.advanceTimersByTime(200);
  expect(first.style.opacity).toBe("1");
  LoadingBar.finish();
  LoadingBar.finish();
  vi.advanceTimersByTime(99);
  expect(first.style.width).not.toBe("100%");
  vi.advanceTimersByTime(1);
  expect(first.style.width).toBe("100%");
  vi.advanceTimersByTime(549);
  expect(bar()).toBe(first);
  vi.advanceTimersByTime(1);
  expect(bar()).toBeNull();
  expect(vi.getTimerCount()).toBe(0);
});
it("restarts an error in place and ignores timers from the previous generation", () => {
  LoadingBar.error();
  const first = bar()!;
  expect(first.className).toContain("--error");
  vi.advanceTimersByTime(300);
  expect(first.style.width).toBe("100%");
  LoadingBar.start();
  vi.advanceTimersByTime(800);
  expect(bar()).toBe(first);
  expect(first.className).not.toContain("--error");
  expect(first.style.opacity).toBe("1");
  expect(first.style.width).not.toBe("100%");
});

it("consumes each progress callback once and rejects callbacks from an earlier run", () => {
  vi.spyOn(Math, "random").mockReturnValue(1);
  const callbacks: (() => void)[] = [];
  const schedule = window.setTimeout.bind(window);
  vi.spyOn(window, "setTimeout").mockImplementation((callback, delay, ...args) => {
    if (delay === 200 && typeof callback === "function") callbacks.push(callback as () => void);
    return schedule(callback, delay, ...args) as unknown as ReturnType<typeof window.setTimeout>;
  });
  LoadingBar.start();
  const staleProgress = callbacks[1];
  LoadingBar.start();
  const currentProgress = callbacks[3];
  const element = bar()!;
  staleProgress();
  expect(element.style.width).toBe("0%");
  currentProgress();
  expect(element.style.width).toBe("5%");
  const timers = vi.getTimerCount();
  currentProgress();
  expect(element.style.width).toBe("5%");
  expect(vi.getTimerCount()).toBe(timers);
});

it("does not extend closing when finish is repeated during fade out", () => {
  LoadingBar.start();
  LoadingBar.finish();
  vi.advanceTimersByTime(300);
  const element = bar()!;
  expect(element.style.opacity).toBe("0");
  LoadingBar.finish();
  vi.advanceTimersByTime(249);
  expect(bar()).toBe(element);
  vi.advanceTimersByTime(1);
  expect(bar()).toBeNull();
  expect(vi.getTimerCount()).toBe(0);
});
it("uses resolved width and opacity durations and releases ownership before removal", () => {
  const style = {
    transitionProperty: "width, opacity",
    transitionDuration: "600ms, .8s",
    transitionDelay: "100ms, 200ms",
  } as CSSStyleDeclaration;
  vi.spyOn(window, "getComputedStyle").mockReturnValue(style);
  LoadingBar.start();
  vi.advanceTimersByTime(200);
  const first = bar()!;
  const remove = first.remove.bind(first);
  vi.spyOn(first, "remove").mockImplementation(() => {
    remove();
    LoadingBar.start();
  });
  LoadingBar.finish();
  vi.advanceTimersByTime(699);
  expect(first.style.opacity).toBe("1");
  vi.advanceTimersByTime(1);
  expect(first.style.opacity).toBe("0");
  vi.advanceTimersByTime(999);
  expect(bar()).toBe(first);
  vi.advanceTimersByTime(1);
  expect(bar()).not.toBeNull();
  expect(bar()).not.toBe(first);
});
