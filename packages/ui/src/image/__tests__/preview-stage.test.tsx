import { createRef, type ComponentPropsWithoutRef } from "react";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { PreviewStage, type StageControls } from "../PreviewStage";
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});
type Props = Partial<ComponentPropsWithoutRef<typeof PreviewStage>>;
function setup(initial: Props = {}) {
  const ref = createRef<StageControls>();
  function scene(props: Props) {
    return (
      <PreviewStage ref={ref} open desktop isTopLayer={() => true} {...props}>
        {(state) => (
          <>
            <img alt="Preview" data-image-preview-image="" />
            <input aria-label="Caption" />
            <output>
              {[
                state.scale,
                state.rotate,
                state.translateX,
                state.translateY,
                state.moving,
              ].join("/")}
            </output>
          </>
        )}
      </PreviewStage>
    );
  }
  const view = render(scene(initial));
  const image = view.getByRole("img");
  const stage = image.parentElement!;
  function pointer(type: string, x: number, y: number, id = 1) {
    const event = new MouseEvent(type, {
      bubbles: true,
      button: 0,
      clientX: x,
      clientY: y,
    });
    Object.defineProperties(event, {
      pointerId: { value: id },
      pointerType: { value: "touch" },
    });
    fireEvent(image, event);
  }
  return {
    ref,
    stage,
    image,
    pointer,
    state: () => view.getByRole("status").textContent,
    change: (p: Props) => view.rerender(scene({ ...initial, ...p })),
  };
}
it("clamps scale, rotates, and resets transforms when the image changes or closes", () => {
  const s = setup({ minScale: 0.75, maxScale: 2 });
  act(() => {
    s.ref.current!.zoomTo(Infinity);
    s.ref.current!.rotateLeft();
    s.ref.current!.zoomTo(4);
  });
  expect(s.state()).toBe("2/-90/0/0/false");
  s.pointer("pointerdown", 10, 10);
  s.pointer("pointermove", 40, 32);
  s.pointer("pointerup", 40, 32);
  expect(s.state()).toBe("2/-90/30/22/false");
  s.change({ maxScale: 0.8 });
  expect(s.state()).toBe("0.8/-90/0/0/false");
  s.change({ src: "b", defaultScale: 1.3 });
  expect(s.state()).toBe("1.3/0/0/0/false");
  s.change({ src: "b", open: false });
  expect(s.state()).toBe("1/0/0/0/false");
});
it("assigns arrows to the top layer, respects text inputs and RTL, and consumes desktop wheels", () => {
  const next = vi.fn(),
    s = setup({ rtl: true, onNext: next });
  fireEvent.keyDown(document, { key: "ArrowLeft" });
  expect(next).toHaveBeenCalledTimes(1);
  fireEvent.keyDown(s.stage.querySelector("input")!, { key: "ArrowLeft" });
  s.change({ isTopLayer: () => false });
  fireEvent.keyDown(document, { key: "ArrowLeft" });
  expect(next).toHaveBeenCalledTimes(1);
  expect(fireEvent.wheel(s.stage, { deltaY: -1, cancelable: true })).toBe(
    false,
  );
  expect(s.state()).toBe("1.5/0/0/0/false");
  s.change({ desktop: false });
  expect(fireEvent.wheel(s.stage, { deltaY: -1, cancelable: true })).toBe(true);
});
it("distinguishes swipes, stationary long presses, double taps, and cancelled drags", () => {
  vi.useFakeTimers();
  const onNext = vi.fn(),
    onLongPress = vi.fn(),
    onClose = vi.fn();
  const s = setup({ rtl: true, onNext, onLongPress, onClose });
  s.pointer("pointerdown", 0, 0);
  s.pointer("pointermove", 50, 2);
  act(() => vi.advanceTimersByTime(550));
  expect(onLongPress).not.toHaveBeenCalled();
  s.pointer("pointerup", 50, 2);
  fireEvent.click(s.stage);
  expect(onNext).toHaveBeenCalledOnce();
  expect(onClose).not.toHaveBeenCalled();
  s.pointer("pointerdown", 2, 2);
  act(() => vi.advanceTimersByTime(500));
  s.pointer("pointerup", 2, 2);
  expect(onLongPress).toHaveBeenCalledOnce();
  s.pointer("pointerdown", 2, 2);
  s.pointer("pointerup", 2, 2);
  expect(s.state()).toBe("1.5/0/0/0/false");
  s.pointer("pointerdown", 2, 2);
  s.pointer("pointermove", 30, 40);
  s.pointer("pointercancel", 30, 40);
  expect(s.state()).toBe("1.5/0/0/0/false");
  s.pointer("pointerdown", 0, 0);
  s.change({ src: "replacement" });
  act(() => vi.advanceTimersByTime(550));
  expect(onLongPress).toHaveBeenCalledOnce();
});

it("keeps one long press when capturing a pointer starts another gesture synchronously", () => {
  vi.useFakeTimers();
  const onLongPress = vi.fn();
  const s = setup({ onLongPress });
  s.stage.setPointerCapture = vi.fn().mockImplementationOnce(() => s.pointer("pointerdown", 0, 0, 2));
  const before = vi.getTimerCount();
  s.pointer("pointerdown", 0, 0, 1);
  expect(vi.getTimerCount()).toBe(before + 1);
  act(() => vi.advanceTimersByTime(500));
  expect(onLongPress).toHaveBeenCalledOnce();
});

it("discards a pending tap after an intervening background double click", () => {
  const s = setup();
  s.pointer("pointerdown", 4, 4);
  s.pointer("pointerup", 4, 4);
  fireEvent.doubleClick(s.stage);
  s.pointer("pointerdown", 4, 4);
  s.pointer("pointerup", 4, 4);
  expect(s.state()).toBe("1/0/0/0/false");
  s.pointer("pointerdown", 4, 4);
  s.pointer("pointerup", 4, 4);
  expect(s.state()).toBe("1.5/0/0/0/false");
});
