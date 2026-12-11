import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useSwipeClose } from "../use-swipe-close";
afterEach(cleanup);
function Sheet({
  enabled = true,
  threshold = 40,
  close,
}: {
  enabled?: boolean;
  threshold?: number;
  close: (event: PointerEvent) => void;
}) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const { dragging, offset } = useSwipeClose(node, enabled, threshold, close);
  return (
    <div
      ref={setNode}
      data-modal-focus-root=""
      data-testid="sheet"
      data-offset={offset}
      data-dragging={dragging}
    >
      <header data-popup-swipe-handle="">
        <span>Header</span>
        <button>Action</button>
      </header>
      <div data-modal-focus-root="">
        <header data-popup-swipe-handle="">Nested</header>
      </div>
      <p>Body</p>
    </div>
  );
}
function pointer(target: Element, type: string, x: number, y: number, id = 1) {
  const e = new MouseEvent(type, {
    clientX: x,
    clientY: y,
    button: 0,
    bubbles: true,
    cancelable: true,
  });
  Object.defineProperty(e, "pointerId", { value: id });
  fireEvent(target, e);
  return e;
}
it("scales distances independently and checks the last movement before dismissal", () => {
  const close = vi.fn();
  render(<Sheet threshold={NaN} close={close} />);
  const sheet = screen.getByTestId("sheet"),
    handle = screen.getByText("Header");
  Object.defineProperties(sheet, {
    offsetWidth: { value: 100 },
    offsetHeight: { value: 200 },
  });
  vi.spyOn(sheet, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 200, 100),
  );
  pointer(handle, "pointerdown", 0, 0);
  expect(pointer(sheet, "pointermove", 12, 20).defaultPrevented).toBe(true);
  expect(sheet.dataset.offset).toBe("40");
  const e = pointer(sheet, "pointerup", 12, 20);
  expect(close).toHaveBeenCalledWith(e);
  pointer(handle, "pointerdown", 0, 0);
  pointer(sheet, "pointermove", 0, 32);
  pointer(sheet, "pointermove", 0, 28);
  pointer(sheet, "pointerup", 0, 28);
  expect(close).toHaveBeenCalledTimes(1);
  expect(sheet.dataset.offset).toBe("0");
});
it("ignores controls, nested sheets and foreign pointers; horizontal movement cancels", () => {
  const close = vi.fn();
  render(<Sheet close={close} />);
  const sheet = screen.getByTestId("sheet");
  for (const text of ["Nested", "Action", "Body"]) {
    pointer(screen.getByText(text), "pointerdown", 0, 0);
    expect(sheet.dataset.dragging).toBe("false");
  }
  pointer(screen.getByText("Header"), "pointerdown", 0, 0);
  pointer(sheet, "pointermove", 0, 100, 2);
  pointer(sheet, "pointerup", 0, 100, 2);
  expect(sheet.dataset.dragging).toBe("true");
  pointer(sheet, "pointermove", 15, 2);
  expect(sheet.dataset.dragging).toBe("false");
  pointer(sheet, "pointerup", 15, 80);
  expect(close).not.toHaveBeenCalled();
});
it("releases capture on disable, lost capture, and unmount without closing", () => {
  const close = vi.fn(),
    v = render(<Sheet close={close} />);
  const sheet = screen.getByTestId("sheet"),
    header = screen.getByText("Header");
  sheet.hasPointerCapture = () => true;
  sheet.releasePointerCapture = vi.fn();
  pointer(header, "pointerdown", 0, 0);
  v.rerender(<Sheet enabled={false} close={close} />);
  expect(sheet.releasePointerCapture).toHaveBeenCalledTimes(1);
  v.rerender(<Sheet close={close} />);
  pointer(header, "pointerdown", 0, 0);
  pointer(sheet, "lostpointercapture", 0, 0);
  pointer(sheet, "pointerup", 0, 60);
  pointer(header, "pointerdown", 0, 0);
  v.unmount();
  expect(sheet.releasePointerCapture).toHaveBeenCalledTimes(3);
  expect(close).not.toHaveBeenCalled();
});

it("tracks an uncaptured swipe in its document and drops later events after release or window blur", () => {
  const close = vi.fn();
  render(<Sheet close={close} />);
  const sheet = screen.getByTestId("sheet");
  const header = screen.getByText("Header");
  sheet.setPointerCapture = () => { throw new DOMException("Pointer unavailable", "NotFoundError"); };

  pointer(header, "pointerdown", 0, 10);
  pointer(document.body, "pointermove", 0, 65);
  expect(sheet.dataset.offset).toBe("55");
  const release = pointer(document.body, "pointerup", 0, 65);
  expect(close).toHaveBeenCalledExactlyOnceWith(release);

  pointer(header, "pointerdown", 0, 10);
  pointer(document.body, "pointermove", 0, 65);
  fireEvent.blur(window);
  pointer(document.body, "pointerup", 0, 65);
  expect(close).toHaveBeenCalledOnce();
  expect(sheet.dataset.dragging).toBe("false");
});
