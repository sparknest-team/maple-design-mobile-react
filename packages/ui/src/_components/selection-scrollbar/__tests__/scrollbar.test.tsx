import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Scrollbar } from "../Scrollbar";

afterEach(cleanup);

function pointer(target: Element | Window, type: string, y: number, options: {
  id?: number;
  button?: number;
  primary?: boolean;
} = {}) {
  const event = new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    clientY: y,
    button: options.button,
  });
  Object.defineProperties(event, {
    pointerId: { value: options.id ?? 1 },
    isPrimary: { value: options.primary ?? true },
  });
  fireEvent(target, event);
}

it("steps one thumb on track click and ends a drag when its pointer is cancelled or the window blurs", () => {
  render(<Scrollbar role="region" />);
  const viewport = screen.getByRole("region");
  Object.defineProperties(viewport, {
    clientHeight: { value: 100 },
    scrollHeight: { value: 500 },
  });
  fireEvent.scroll(viewport);
  const track = viewport.parentElement!.querySelector(".mp-scrollbar-track-direction-vertical")!;
  const thumb = track.firstElementChild!;
  pointer(track, "pointerdown", 95, { button: 2 });
  pointer(track, "pointerdown", 95, { primary: false });
  expect(viewport.scrollTop).toBe(0);
  pointer(track, "pointerdown", 95);
  expect(viewport.scrollTop).toBe(100);
  pointer(thumb, "pointerdown", 5, { primary: false });
  pointer(window, "pointermove", 65);
  expect(viewport.scrollTop).toBe(100);
  pointer(thumb, "pointerdown", 5);
  pointer(window, "pointermove", 65, { id: 2 });
  expect(viewport.scrollTop).toBe(100);
  pointer(window, "pointermove", 65);
  expect(viewport.scrollTop).toBe(300);
  pointer(window, "pointercancel", 65);
  pointer(window, "pointermove", 80);
  expect(viewport.scrollTop).toBe(300);
  pointer(thumb, "pointerdown", 5);
  pointer(window, "pointermove", 15);
  expect(viewport.scrollTop).toBe(50);
  fireEvent(window, new Event("blur"));
  pointer(window, "pointermove", 80);
  expect(viewport.scrollTop).toBe(50);
});

it("keeps an equivalent measurement but retires drags when the geometry changes or the track disappears", () => {
  const view = render(<Scrollbar role="region" />);
  const viewport = screen.getByRole("region");
  let contentHeight = 200;
  Object.defineProperties(viewport, {
    clientHeight: { value: 100 },
    scrollHeight: { get: () => contentHeight },
  });
  fireEvent.scroll(viewport);
  const thumb = viewport.parentElement!.querySelector(".mp-scrollbar-thumb")!;
  pointer(thumb, "pointerdown", 5);
  fireEvent.scroll(viewport);
  expect(thumb.classList.contains("mp-scrollbar-thumb-dragging")).toBe(true);
  pointer(window, "pointermove", 30);
  expect(viewport.scrollTop).toBe(50);
  contentHeight = 400;
  fireEvent.scroll(viewport);
  expect(thumb.classList.contains("mp-scrollbar-thumb-dragging")).toBe(false);
  pointer(window, "pointermove", 70);
  expect(viewport.scrollTop).toBe(50);
  pointer(thumb, "pointerdown", 5);
  pointer(window, "pointermove", 20);
  const lastPosition = viewport.scrollTop;
  view.rerender(<Scrollbar role="region" hide />);
  view.rerender(<Scrollbar role="region" />);
  pointer(window, "pointermove", 70);
  expect(viewport.scrollTop).toBe(lastPosition);
  const restoredThumb = viewport.parentElement!.querySelector(".mp-scrollbar-thumb")!;
  pointer(restoredThumb, "pointerdown", 5);
  view.unmount();
  pointer(window, "pointermove", 80);
  expect(viewport.scrollTop).toBe(lastPosition);
});
