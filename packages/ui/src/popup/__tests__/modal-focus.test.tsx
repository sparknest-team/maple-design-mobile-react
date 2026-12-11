import { useState, useRef } from "react";
import { createPortal } from "react-dom";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import {
  ModalScrollBranches,
  useModalFocus,
  useModalScrollBranch,
} from "../../utils/modal-focus";

afterEach(cleanup);
function Branch() {
  const ref = useRef<HTMLDivElement>(null);
  useModalScrollBranch(ref);
  return createPortal(
    <div ref={ref} style={{ overflowY: "auto" }} data-testid="branch" />,
    document.body,
  );
}
function Sheet({ open, top = true }: { open: boolean; top?: boolean }) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const branches = useModalFocus(node, open, {
    open,
    lockScroll: true,
    isTop: () => top,
    isTopForScroll: () => top,
  });
  return (
    <>
      <button>Opener</button>
      <button>Elsewhere</button>
      {open && (
        <div ref={setNode} role="dialog" tabIndex={-1}>
          <button>Natural</button>
          <button tabIndex={2}>Second</button>
          <button tabIndex={1}>First</button>
          <button disabled>Disabled</button>
          <ModalScrollBranches.Provider value={branches}>
            <Branch />
          </ModalScrollBranches.Provider>
        </div>
      )}
    </>
  );
}
it("cycles in tabindex order and restores the opener when closed", async () => {
  const { rerender } = render(<Sheet open={false} />);
  const opener = screen.getByText("Opener");
  opener.focus();
  rerender(<Sheet open />);
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByRole("dialog")),
  );
  for (const action of screen.getByRole("dialog").querySelectorAll("button")) {
    Object.defineProperty(action, "getClientRects", { value: () => [new DOMRect(0, 0, 20, 20)] });
  }
  fireEvent.keyDown(document.activeElement!, { key: "Tab" });
  expect(document.activeElement).toBe(screen.getByText("First"));
  fireEvent.keyDown(document.activeElement!, { key: "Tab", shiftKey: true });
  expect(document.activeElement).toBe(screen.getByText("Natural"));
  rerender(<Sheet open={false} />);
  expect(document.activeElement).toBe(opener);
});
it("respects higher layers and preserves focus moved outside", async () => {
  const { rerender } = render(<Sheet open={false} />);
  screen.getByText("Opener").focus();
  rerender(<Sheet open top={false} />);
  await Promise.resolve();
  expect(fireEvent.keyDown(document, { key: "Tab" })).toBe(true);
  expect(document.activeElement).toBe(screen.getByText("Opener"));
  screen.getByText("Elsewhere").focus();
  rerender(<Sheet open={false} />);
  expect(document.activeElement).toBe(screen.getByText("Elsewhere"));
});
it("allows scrolling in a portaled child until its edge and contains background touches", () => {
  render(<Sheet open />);
  const branch = screen.getByTestId("branch");
  Object.defineProperties(branch, {
    scrollHeight: { value: 200 },
    clientHeight: { value: 80 },
  });
  const swipe = (node: Element) => {
    fireEvent.touchStart(node, { touches: [{ clientX: 0, clientY: 50 }] });
    return fireEvent.touchMove(node, {
      cancelable: true,
      touches: [{ clientX: 0, clientY: 20 }],
    });
  };
  expect(swipe(branch)).toBe(true);
  branch.scrollTop = 120;
  expect(swipe(branch)).toBe(false);
  expect(swipe(document.body)).toBe(false);
});
