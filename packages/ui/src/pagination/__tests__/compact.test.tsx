import { useRef } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useCompact } from "../use-compact";
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
function Container({ breakpoint = 480, responsive = true }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <nav ref={ref} data-compact={useCompact(ref, responsive, breakpoint)} />
  );
}
it("uses the pagination container width, handles hidden containers and releases its observer", () => {
  let width = 480;
  let notify = () => {};
  const observe = vi.fn(),
    disconnect = vi.fn();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: () => void) {
        notify = callback;
      }
      observe = observe;
      disconnect = disconnect;
    },
  );
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    () => ({ ...new DOMRect(), width }),
  );
  const view = render(<Container />);
  const root = view.getByRole("navigation");
  expect(observe).toHaveBeenCalledWith(root);
  expect(root.dataset.compact).toBe("true");
  width = 0;
  act(notify);
  expect(root.dataset.compact).toBe("false");
  width = 300;
  act(notify);
  view.rerender(<Container breakpoint={200} />);
  expect(root.dataset.compact).toBe("false");
  view.rerender(<Container responsive={false} />);
  expect(disconnect).toHaveBeenCalledTimes(1);
});
