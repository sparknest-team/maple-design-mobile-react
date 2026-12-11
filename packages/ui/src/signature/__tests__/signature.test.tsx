import { Activity, createRef } from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Signature, { type SignatureInstance, type SignatureProps } from "..";
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
function setup(props: SignatureProps = {}, inActivity = false) {
  let width = 100,
    ink = false,
    clock = 0;
  const ctx = {
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(() => {
      ink = true;
    }),
    arc: vi.fn(),
    fill: vi.fn(() => {
      ink = true;
    }),
    closePath: vi.fn(),
    clearRect: vi.fn(() => {
      ink = false;
    }),
    setTransform: vi.fn(),
    drawImage: vi.fn(),
    fillRect: vi.fn(),
    getImageData: () => ({
      data: new Uint8ClampedArray([0, 0, 0, ink ? 255 : 0]),
    }),
    lineWidth: 0,
    fillStyle: "",
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D,
  );
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockImplementation(
    (type) => "data:" + type,
  );
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(
    () => width,
  );
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(50);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    left: 10,
    top: 5,
    width: 200,
    height: 100,
  } as DOMRect);
  const ref = createRef<SignatureInstance>();
  const activity = (mode: "visible" | "hidden") => (
    <Activity mode={mode}><Signature ref={ref} {...props} /></Activity>
  );
  const view = render(inActivity ? activity("visible") : <Signature ref={ref} {...props} />);
  const canvas = view.container.querySelector("canvas")!;
  function touch(
    type: string,
    contacts: number[],
    changed = contacts,
    x = 20,
    y = 15,
    time = ++clock,
  ) {
    const points = (ids: number[]) =>
      ids.map((identifier) => ({ identifier, clientX: x, clientY: y }));
    const event = new Event(type, { cancelable: true, bubbles: true });
    Object.defineProperties(event, {
      touches: { value: points(contacts) },
      changedTouches: { value: points(changed) },
      timeStamp: { value: time },
    });
    fireEvent(canvas, event);
    return event;
  }
  return {
    ctx,
    ref,
    view,
    canvas,
    touch,
    setActivity: (mode: "visible" | "hidden") => view.rerender(activity(mode)),
    resize: (next: number) => {
      width = next;
      fireEvent(window, new Event("resize"));
    },
  };
}
it("scales coordinates, ignores unrelated contacts and honors a fractional pen width", () => {
  const onSigning = vi.fn(),
    onEnd = vi.fn();
  const { ctx, touch } = setup({ lineWidth: "0.5", onSigning, onEnd });
  touch("touchstart", [1]);
  expect(ctx.moveTo).toHaveBeenCalledWith(5, 5);
  expect(touch("touchmove", [2, 1], [2]).defaultPrevented).toBe(false);
  touch("touchend", [1], [2]);
  touch("touchmove", [2, 1], [1], 40, 35);
  touch("touchend", [], [1]);
  expect(ctx.lineTo).toHaveBeenCalledWith(15, 15);
  expect(ctx.lineWidth).toBe(0.5);
  expect(onSigning).toHaveBeenCalledTimes(1);
  expect(onEnd).toHaveBeenCalledTimes(1);
  expect(ctx.arc).not.toHaveBeenCalled();
});
it("applies a reset requested through the saved handle while the pad is suspended", () => {
  const onEnd = vi.fn();
  const { ctx, ref, touch, setActivity, view } = setup({ onEnd }, true);
  const saved = ref.current!;
  touch("touchstart", [1]);
  touch("touchmove", [1], [1], 40, 35);
  expect(saved.confirm()).toBe("data:image/png");

  setActivity("hidden");
  saved.reset();
  expect(onEnd).toHaveBeenCalledOnce();
  setActivity("visible");
  expect(saved.confirm()).toBe("");
  expect(ctx.clearRect).toHaveBeenCalledOnce();

  touch("touchstart", [2]);
  touch("touchend", [], [2]);
  expect(saved.confirm()).toBe("data:image/png");
  view.unmount();
  saved.reset();
  expect(ctx.clearRect).toHaveBeenCalledOnce();
  expect(saved.confirm()).toBeUndefined();
});

it("ends the old stroke and preserves the canvas bitmap across Activity transitions", () => {
  const onEnd = vi.fn();
  const { canvas, ctx, ref, touch, setActivity } = setup({ onEnd }, true);
  const resizeWidth = vi.spyOn(canvas, "width", "set");
  const resizeHeight = vi.spyOn(canvas, "height", "set");
  touch("touchstart", [1]);
  touch("touchmove", [1], [1], 40, 35);

  setActivity("hidden");
  expect(onEnd).toHaveBeenCalledOnce();
  setActivity("visible");

  expect(resizeWidth).not.toHaveBeenCalled();
  expect(resizeHeight).not.toHaveBeenCalled();
  expect(ref.current?.confirm()).toBe("data:image/png");
  touch("touchmove", [1], [1], 50, 35);
  touch("touchend", [], [1]);
  expect(onEnd).toHaveBeenCalledOnce();
  expect(ctx.stroke).toHaveBeenCalledOnce();

  touch("touchstart", [2]);
  touch("touchmove", [2], [2], 50, 35);
  touch("touchend", [], [2]);
  expect(onEnd).toHaveBeenCalledTimes(2);
  expect(ctx.stroke).toHaveBeenCalledTimes(2);
});
it("draws a round dot for a tap and leaves a cancelled tap empty", () => {
  const { touch, ref, ctx } = setup({ lineWidth: -2 });
  touch("touchstart", [1]);
  touch("touchcancel", [], [1]);
  expect(ref.current!.confirm()).toBe("");
  touch("touchstart", [1]);
  touch("touchend", [], [1]);
  expect(ctx.arc).toHaveBeenCalledWith(5, 5, 1, 0, Math.PI * 2);
  expect(ref.current!.confirm()).toBe("data:image/png");
});
it("clears ink before end notification, ignores subsequent move and invalidates an unmounted instance", () => {
  let seen: string | undefined;
  const onEnd = vi.fn(() => {
    seen = ref.current?.confirm();
  });
  const { touch, ref, view } = setup({ onEnd });
  const instance = ref.current!;
  touch("touchstart", [1]);
  touch("touchmove", [1], [1], 40, 35);
  instance.reset();
  instance.reset();
  expect(seen).toBe("");
  expect(onEnd).toHaveBeenCalledTimes(1);
  expect(touch("touchmove", [1], [1], 50, 35).defaultPrevented).toBe(false);
  view.unmount();
  expect(instance.confirm()).toBeUndefined();
});
it("rejects stale events after a touch identifier is reused", () => {
  const onEnd = vi.fn(),
    { touch, ctx } = setup({ onEnd });
  touch("touchstart", [5], [5], 20, 15, 10);
  touch("touchcancel", [], [5], 20, 15, 20);
  touch("touchstart", [5], [5], 20, 15, 40);
  touch("touchmove", [5], [5], 40, 30, 31);
  touch("touchend", [], [5], 20, 15, 32);
  expect(ctx.stroke).not.toHaveBeenCalled();
  expect(onEnd).toHaveBeenCalledTimes(1);
  touch("touchend", [], [5], 20, 15, 50);
  expect(onEnd).toHaveBeenCalledTimes(2);
});

it("keeps the stroke active when a terminal event names only a different contact", () => {
  const onEnd = vi.fn();
  const { ctx, touch } = setup({ onEnd });
  touch("touchstart", [1]);
  expect(touch("touchcancel", [], [2]).defaultPrevented).toBe(false);
  expect(touch("touchend", [], [2]).defaultPrevented).toBe(false);
  expect(onEnd).not.toHaveBeenCalled();
  expect(ctx.arc).not.toHaveBeenCalled();
  touch("touchmove", [1], [1], 40, 35);
  touch("touchend", [], [1]);
  expect(ctx.stroke).toHaveBeenCalledOnce();
  expect(onEnd).toHaveBeenCalledOnce();
});
it("preserves pixels while hidden, rescales to the current DPR and ends drawing before resize", () => {
  vi.stubGlobal("devicePixelRatio", 2);
  const onEnd = vi.fn(),
    { canvas, touch, ctx, resize } = setup({ onEnd });
  expect([canvas.width, canvas.height]).toEqual([200, 100]);
  touch("touchstart", [1]);
  resize(0);
  expect(canvas.width).toBe(200);
  expect(onEnd).toHaveBeenCalledTimes(1);
  resize(80);
  expect(canvas.width).toBe(160);
  expect(ctx.drawImage).toHaveBeenCalledTimes(2);
  expect(ctx.setTransform).toHaveBeenLastCalledWith(2, 0, 0, 2, 0, 0);
});
it("composites JPEG onto a white export canvas while PNG uses the original", () => {
  const { touch, ctx, ref, view, canvas } = setup();
  touch("touchstart", [1]);
  touch("touchend", [], [1]);
  expect(ref.current!.confirm()).toBe("data:image/png");
  expect(ctx.fillRect).not.toHaveBeenCalled();
  view.rerender(<Signature ref={ref} dataUrlType="jpg" />);
  expect(ref.current!.confirm()).toBe("data:image/jpeg");
  expect(ctx.fillStyle).toBe("#fff");
  expect(ctx.drawImage).toHaveBeenCalledWith(canvas, 0, 0);
});
it.each(["blur", "hidden", "unmount"])(
  "balances the stroke exactly once on %s",
  (reason) => {
    const onEnd = vi.fn(),
      { touch, view, ctx } = setup({ onEnd });
    touch("touchstart", [1]);
    if (reason === "blur") fireEvent(window, new Event("blur"));
    if (reason === "hidden") {
      vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
      fireEvent(document, new Event("visibilitychange"));
    }
    view.unmount();
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(ctx.fill).not.toHaveBeenCalled();
  },
);
