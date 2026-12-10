import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Context, { _ContextComponent, useUIContext } from "..";
import { usePopupZIndex } from "../z-index";
import { Button } from "../../button";
import { Paper } from "../../paper";
import { Trigger } from "../../trigger";
const initial = { ...Context };
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  Object.assign(Context, initial);
});
it("keeps server markup deterministic and allocates once per client opening even in StrictMode", () => {
  function Layer({ open }: { open: boolean }) {
    return <output>{usePopupZIndex(open)}</output>;
  }
  Context.zIndex = 8700;
  expect(renderToString(<Layer open />)).toContain("2000");
  expect(Context.zIndex).toBe(8700);
  const view = (open: boolean) => (
    <StrictMode>
      <Layer open={open} />
    </StrictMode>
  );
  const { rerender } = render(view(true));
  expect(screen.getByRole("status").textContent).toBe("8701");
  expect(Context.zIndex).toBe(8701);
  rerender(view(false));
  _ContextComponent.zIndex = 9200;
  rerender(view(true));
  expect(screen.getByRole("status").textContent).toBe("9201");
});
it("applies a new global level when the actual trigger opens", () => {
  Context.zIndex = 7400;
  render(
    <Trigger trigger="click" content={<span>panel</span>}>
      <button>open</button>
    </Trigger>,
  );
  fireEvent.click(screen.getByText("open"));
  expect(
    screen.getByText("panel").closest<HTMLElement>('[style*="z-index"]')?.style
      .zIndex,
  ).toBe("7401");
});
it("suppresses new waves immediately without clearing existing waves or disabling clicks", () => {
  vi.useFakeTimers();
  vi.stubGlobal("PointerEvent", MouseEvent);
  let clicks = 0;
  const { container } = render(
    <>
      <Button onClick={() => clicks++}>run</Button>
      <Paper ripple>paper</Paper>
    </>,
  );
  const button = screen.getByText("run").closest("button")!,
    paper = screen.getByText("paper");
  const down = (node: HTMLElement) =>
    fireEvent.mouseDown(node, { button: 0 });
  down(button);
  fireEvent.mouseDown(paper, { button: 0 });
  act(() => vi.advanceTimersByTime(31));
  const waves = () =>
    container.querySelectorAll(
      '.mp-ripple',
    ).length;
  expect(waves()).toBe(2);
  Context.enableRipple = false;
  down(button);
  fireEvent.mouseDown(paper, { button: 0 });
  act(() => vi.advanceTimersByTime(31));
  fireEvent.click(button);
  expect(waves()).toBe(2);
  expect(clicks).toBe(1);
  Context.enableRipple = true;
  fireEvent.mouseDown(paper, { button: 0 });
  act(() => vi.advanceTimersByTime(31));
  expect(waves()).toBe(3);
});

it("subscribes React readers to external writes while keeping server defaults", () => {
  function Preference() {
    const { enableRipple } = useUIContext();
    return <output>{String(enableRipple)}</output>;
  }
  Context.enableRipple = false;
  expect(renderToString(<Preference />)).toContain("true");
  render(<Preference />);
  expect(screen.getByRole("status").textContent).toBe("false");
  act(() => {
    Context.enableRipple = true;
  });
  expect(screen.getByRole("status").textContent).toBe("true");
});
