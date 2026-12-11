import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { createRef } from "react";
import { Trigger, type TriggerInstance } from "../index";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function observeSizes() {
  const observations: ResizeProbe[] = [];
  class ResizeProbe {
    targets = new Map<Element, ResizeObserverOptions | undefined>();
    disconnect = vi.fn();

    constructor(private readonly callback: (entries: Pick<ResizeObserverEntry, "target">[]) => void) {
      observations.push(this);
    }

    observe(target: Element, options?: ResizeObserverOptions) {
      this.targets.set(target, options);
    }

    notify(...targets: Element[]) {
      act(() => this.callback(targets.map(target => ({ target }))));
    }
  }
  vi.stubGlobal("ResizeObserver", ResizeProbe);
  return observations;
}

it("positions before notifying the latest resize callback for the current reference only", () => {
  const observers = observeSizes();
  const ref = createRef<TriggerInstance>();
  const first = document.createElement("button");
  const second = document.createElement("button");
  const previous = vi.fn(), widths: string[] = [];
  const renderTrigger = (reference: HTMLElement, onResize: () => void, open = true) => (
    <Trigger ref={ref} open={open} reference={reference} autoFitPopupWidth autoFitPosition={false}
      placement="bottom-start" content="Popup" onResize={onResize} />
  );
  document.body.append(first, second);
  try {
    let width = 100;
    vi.spyOn(first, "getBoundingClientRect").mockImplementation(() => new DOMRect(5, 5, width, 20));
    vi.spyOn(second, "getBoundingClientRect").mockReturnValue(new DOMRect(5, 5, 140, 20));
    const view = render(renderTrigger(first, previous));
    const popup = screen.getByText("Popup").closest<HTMLElement>("[data-placement]")!;
    const current = vi.fn(() => { widths.push(popup.style.width); });
    const observer = observers.filter(observation => observation.targets.has(first)).at(-1)!;
    view.rerender(renderTrigger(first, current));
    expect(observer.disconnect).not.toHaveBeenCalled();
    expect(observer.targets.get(first)).toEqual({ box: "border-box" });
    expect(observer.targets.has(popup)).toBe(true);

    width = 118;
    observer.notify(popup);
    expect(popup.style.width).toBe("118px");
    expect(current).not.toHaveBeenCalled();
    width = 128;
    observer.notify(first, popup);
    expect(current.mock.calls).toEqual([[]]);
    expect(widths).toEqual(["128px"]);
    expect(previous).not.toHaveBeenCalled();

    act(() => ref.current!.resize());
    act(() => { window.dispatchEvent(new Event("resize")); });
    expect(current).toHaveBeenCalledTimes(1);

    view.rerender(renderTrigger(second, current));
    expect(observer.disconnect).toHaveBeenCalledOnce();
    observer.notify(first);
    expect(current).toHaveBeenCalledTimes(1);
    const latest = observers.filter(observation => observation.targets.has(second)).at(-1)!;
    latest.notify(second);
    expect(widths).toEqual(["128px", "140px"]);

    view.rerender(renderTrigger(second, current, false));
    latest.notify(second);
    expect(current).toHaveBeenCalledTimes(2);
  } finally {
    first.remove();
    second.remove();
  }
});

it("observes only the popup when reference tracking is turned off", () => {
  const observers = observeSizes();
  const notify = vi.fn();
  render(<Trigger open autoFixPosition={false} content="Popup" onResize={notify}><button>Anchor</button></Trigger>);
  const popup = screen.getByText("Popup").closest("[data-placement]")!;
  const anchor = screen.getByRole("button", { name: "Anchor" });
  const observer = observers.filter(observation => observation.targets.has(popup)).at(-1)!;
  expect(observer.targets.has(anchor)).toBe(false);
  observer.notify(popup);
  expect(notify).not.toHaveBeenCalled();
});
