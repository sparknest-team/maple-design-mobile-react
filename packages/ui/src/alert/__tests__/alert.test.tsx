import { cleanup, fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import { StrictMode, createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { Alert } from "../index";

afterEach(cleanup);

function endOpacity(element: HTMLElement) {
  const event = new Event("transitionend", { bubbles: true });
  Object.defineProperty(event, "propertyName", { value: "opacity" });
  fireEvent(element, event);
}

it("completes dismissal on the alert's own opacity transition", async () => {
  const onClose = vi.fn();
  const onClosed = vi.fn();
  const ref = createRef<HTMLDivElement>();
  render(
    <StrictMode>
      <Alert
        ref={ref}
        title="Sync failed"
        closable
        onClose={onClose}
        onClosed={onClosed}
        style={{ transitionProperty: "opacity", transitionDuration: "30s" }}
      >
        <span>Try again</span>
      </Alert>
      <Alert closable title="Other alert" />
    </StrictMode>,
  );
  const [alert, other] = screen.getAllByRole("alert");
  const close = within(alert).getByRole("button", { name: "关闭" });
  expect(ref.current).toBe(alert);
  fireEvent.keyDown(close, { key: "Enter" });
  fireEvent.click(close);
  expect(onClose).toHaveBeenCalledTimes(1);
  expect(onClose.mock.calls[0][0].nativeEvent).toBeInstanceOf(MouseEvent);
  await waitFor(() => expect(alert.className).toContain("-leave-leave-to"));

  endOpacity(within(alert).getByText("Try again"));
  expect(onClosed).not.toHaveBeenCalled();
  expect(alert.isConnected).toBe(true);
  endOpacity(alert);

  expect(onClosed).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("alert")).toBe(other);
  expect(ref.current).toBeNull();
});

it("completes a close without motion and can show a fresh alert", async () => {
  const onClose = vi.fn();
  const onClosed = vi.fn();
  const draw = (key: string) => (
    <Alert key={key} closable onClose={onClose} onClosed={onClosed} title="Ready" />
  );
  const view = render(draw("first"));
  fireEvent.keyDown(screen.getByRole("button"), { key: " " });
  await waitFor(() => expect(onClosed).toHaveBeenCalledTimes(1));
  expect(screen.queryByRole("alert")).toBeNull();

  view.rerender(draw("second"));
  fireEvent.click(screen.getByRole("button"));
  await waitFor(() => expect(onClosed).toHaveBeenCalledTimes(2));
  expect(onClose).toHaveBeenCalledTimes(2);
});

it("waits for a longer animation even when the root opacity transition ends", () => {
  const onClosed = vi.fn();
  render(<Alert closable onClosed={onClosed} style={{
    transitionProperty: "opacity", transitionDuration: "10s",
    animationName: "dismiss", animationDuration: "20s",
  }} />);
  const alert = screen.getByRole("alert");
  fireEvent.click(within(alert).getByRole("button"));
  endOpacity(alert);
  expect(onClosed).not.toHaveBeenCalled();

  const event = new Event("animationend", { bubbles: true });
  Object.defineProperty(event, "animationName", { value: "dismiss" });
  fireEvent(alert, event);
  expect(onClosed).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("alert")).toBeNull();
});
