import { describe, onTestFinished, expect, it, vi } from "vitest";
import { act, fireEvent, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NoticeBar } from "..";
import { LocaleProvider } from "../../locale-provider";

describe("NoticeBar", () => {
  it("uses the nearest close label and hides the notice on keyboard activation", async () => {
    NoticeBar.setPropsDefaults({closable:true, variant:"standard"});
    onTestFinished(() => NoticeBar.setPropsDefaults({closable:undefined, variant:undefined}));
    const onClose = vi.fn();
    const view = render(
      <LocaleProvider
        locale="en-US"
        messages={{ "en-US": { "common.close": "Dismiss notice" } }}
      >
        <NoticeBar
          status="success"
          text="Saved"
          onClose={onClose}
        />
      </LocaleProvider>,
    );
    const root = view.getByRole("status");
    expect(root.getAttribute("aria-live")).toBe("polite");
    expect(root.classList.contains("mp-notice-bar--success")).toBe(true);
    expect(root.classList.contains("mp-notice-bar--variant-standard")).toBe(true);
    const close = view.getByRole("button", { name: "Dismiss notice" });
    close.focus();
    await userEvent.keyboard("{Enter}");
    expect(view.queryByRole("status")).toBeNull();
    expect(onClose).toHaveBeenCalledTimes(1);
  });
  it("measures scrolling distance, respects pause, and only replays its own animation", () => {
    let width = 360;
    const size = vi
      .spyOn(HTMLElement.prototype, "offsetWidth", "get")
      .mockImplementation(() => width);
    try {
      const onReplay = vi.fn();
      const view = render(
        <NoticeBar
          text="Fallback"
          scrollable
          speed="60"
          delay="invalid"
          paused
          action="Details"
          onReplay={onReplay}
        >
          <b>Message</b>
        </NoticeBar>,
      );
      const text = view.getByText("Message").parentElement!;
      expect(view.getByRole("status").getAttribute("aria-live")).toBe("off");
      expect(text.style.animationDuration).toBe("6s");
      expect(text.style.animationDelay).toBe("0s");
      expect(text.style.animationPlayState).toBe("paused");
      width = 600;
      act(() => window.dispatchEvent(new Event("resize")));
      expect(text.style.animationDuration).toBe("10s");
      fireEvent.animationIteration(view.getByText("Message"));
      fireEvent.animationIteration(text);
      expect(onReplay).toHaveBeenCalledTimes(1);
      expect(view.queryByRole("button")).toBeNull();
    } finally {
      size.mockRestore();
    }
  });
});

it("uses numeric prefixes for motion values and clamps invalid speed", () => {
  const size = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(360);
  try {
    const view = render(<NoticeBar text="Route updated" scrollable speed="60 px/s" delay="-0.25s" />);
    const text = view.getByText("Route updated");
    expect(text.style.animationDuration).toBe("6s");
    expect(text.style.animationDelay).toBe("-0.25s");
    view.rerender(<NoticeBar text="Route updated" scrollable speed="0.5 px/s" delay="Infinity" />);
    expect(text.style.animationDuration).toBe("360s");
    expect(text.style.animationDelay).toBe("0s");
  } finally {
    size.mockRestore();
  }
});

it("ignores a resize callback queued for an obsolete speed", () => {
  const observers: Array<{ notify: () => void; disconnect: ReturnType<typeof vi.fn> }> = [];
  class Observer {
    disconnect = vi.fn();
    observe = vi.fn();
    constructor(callback: () => void) {
      observers.push({ notify: callback, disconnect: this.disconnect });
    }
  }
  vi.stubGlobal("ResizeObserver", Observer);
  let width = 360;
  const size = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(() => width);
  try {
    const view = render(<NoticeBar text="Notice" scrollable speed={60} />);
    try {
      const text = view.getByText("Notice");
      expect(text.style.animationDuration).toBe("6s");
      view.rerender(<NoticeBar text="Notice" scrollable speed={120} />);
      expect(text.style.animationDuration).toBe("3s");
      expect(observers[0]!.disconnect).toHaveBeenCalledOnce();
      width = 600;
      act(() => observers[0]!.notify());
      expect(text.style.animationDuration).toBe("3s");
      act(() => observers[1]!.notify());
      expect(text.style.animationDuration).toBe("5s");
    } finally { view.unmount(); }
  } finally {
    size.mockRestore();
    vi.unstubAllGlobals();
  }
});

it("remeasures layout changes after render when ResizeObserver is unavailable", () => {
  vi.stubGlobal("ResizeObserver", undefined);
  const size = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get")
    .mockImplementation(function (this: HTMLElement) { return this.closest(".expanded") ? 600 : 360; });
  try {
    const view = render(<NoticeBar text="Notice" scrollable speed={60} />);
    try {
      const text = view.getByText("Notice");
      expect(text.style.animationDuration).toBe("6s");
      view.rerender(<NoticeBar text="Notice" scrollable speed={60} className="expanded" />);
      expect(text.style.animationDuration).toBe("10s");
    } finally { view.unmount(); }
  } finally {
    size.mockRestore();
    vi.unstubAllGlobals();
  }
});
