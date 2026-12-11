import { createPortal } from "react-dom";
import { Activity, createRef } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Icon, IconProvider } from "../index";
const icons = {
  IconOn: () => <b>on</b>,
  IconOff: () => <b>off</b>,
  IconInTransit: () => <b>moving</b>,
};
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
it("scopes named icons, prioritizes children and forwards the semantic target", () => {
  const ref = createRef<HTMLSpanElement>(),
    click = vi.fn();
  render(
    <>
      <IconProvider icons={icons}>
        <Icon
          ref={ref}
          role="img"
          aria-label="status"
          name="in-transit"
          size="24"
          rotate={90}
          spin
          onClick={click}
        />
        <Icon name="on">slot</Icon>
      </IconProvider>
      <Icon name="on" data-testid="outside" />
    </>,
  );
  const root = screen.getByRole("img", { name: "status" });
  expect(root).toBe(ref.current);
  expect(root.style.fontSize).toBe("24px");
  expect(root.textContent).toBe("moving");
  fireEvent.click(root);
  expect(click).toHaveBeenCalledOnce();
  expect(screen.getByText("slot")).toBeTruthy();
  expect(screen.getByTestId("outside").textContent).toBe("");
});
it("cancels superseded transitions and settles immediately when motion is reduced", () => {
  vi.useFakeTimers();
  let listener = () => {};
  const remove = vi.fn();
  const media = {
    matches: false,
    addEventListener: (_: string, fn: () => void) => {
      listener = fn;
    },
    removeEventListener: remove,
  };
  vi.stubGlobal("matchMedia", () => media);
  const view = (name: string) => (
    <IconProvider icons={icons}>
      <Icon
        name={name}
        transition="50"
        animationClass="changing"
        data-testid="icon"
      />
    </IconProvider>
  );
  const { rerender, unmount } = render(view("on"));
  const node = screen.getByTestId("icon");
  rerender(view("off"));
  expect(node.classList.contains("changing")).toBe(true);
  act(() => vi.advanceTimersByTime(25));
  rerender(view("in-transit"));
  act(() => vi.advanceTimersByTime(26));
  expect(node.textContent).toBe("on");
  act(() => vi.advanceTimersByTime(24));
  expect(node.textContent).toBe("moving");
  rerender(view("off"));
  act(() => {
    media.matches = true;
    listener();
  });
  expect(node.textContent).toBe("off");
  expect(node.classList.contains("changing")).toBe(false);
  unmount();
  expect(remove).toHaveBeenCalled();
});

it("reveals the current glyph immediately when resuming or replacing custom content", () => {
  vi.useFakeTimers();
  const draw = (mode: "visible" | "hidden", name: string, custom = false) => (
    <Activity mode={mode}>
      <IconProvider icons={icons}>
        <Icon name={name} data-testid="status" transition={80} animationClass="changing">
          {custom ? "Custom status" : undefined}
        </Icon>
      </IconProvider>
    </Activity>
  );
  const view = render(draw("visible", "on"));
  const node = screen.getByTestId("status");
  view.rerender(draw("visible", "off"));
  expect(node.classList.contains("changing")).toBe(true);
  view.rerender(draw("hidden", "off"));
  view.rerender(draw("visible", "in-transit"));
  expect(node.textContent).toBe("moving");
  expect(node.classList.contains("changing")).toBe(false);
  view.rerender(draw("visible", "on", true));
  view.rerender(draw("visible", "off"));
  expect(node.textContent).toBe("off");
  expect(node.classList.contains("changing")).toBe(false);
  act(() => vi.advanceTimersByTime(100));
  expect(node.textContent).toBe("off");
});

it("ignores a late motion notification from before an Activity was hidden", () => {
  vi.useFakeTimers();
  const observers: { matches: boolean; notify?: () => void }[] = [];
  vi.stubGlobal("matchMedia", () => {
    const observer = {
      matches: false,
      notify: undefined as (() => void) | undefined,
      addEventListener(_: string, callback: () => void) { this.notify = callback; },
      removeEventListener: vi.fn(),
    };
    observers.push(observer);
    return observer;
  });
  const draw = (mode: "visible" | "hidden", name: string) => (
    <Activity mode={mode}><IconProvider icons={icons}>
      <Icon name={name} transition={60} data-testid="status" />
    </IconProvider></Activity>
  );
  const view = render(draw("visible", "on"));
  view.rerender(draw("hidden", "on"));
  view.rerender(draw("visible", "on"));
  view.rerender(draw("visible", "off"));
  const first = observers[0]!;
  act(() => { first.matches = true; first.notify?.(); });
  expect(screen.getByTestId("status").textContent).toBe("on");
  act(() => vi.advanceTimersByTime(60));
  expect(screen.getByTestId("status").textContent).toBe("off");
});

it("restores the registered glyph when conditional custom content disappears", () => {
  vi.useFakeTimers();
  function draw(custom: boolean, name: string) {
    return <IconProvider icons={icons}>
      <Icon name={name} transition={80} data-testid="icon">
        <>{custom && <span>Custom status</span>}</>
      </Icon>
    </IconProvider>;
  }
  const view = render(draw(true, "on"));
  const root = screen.getByTestId("icon");
  expect(root.textContent).toBe("Custom status");
  view.rerender(draw(false, "in-transit"));
  expect(root.textContent).toBe("moving");
  act(() => vi.advanceTimersByTime(80));
  expect(root.textContent).toBe("moving");
});

it("accepts a whitespace-padded numeric size without changing CSS sizes", () => {
  const view = render(<Icon data-testid="icon" size=" 24 "/>);
  const root = screen.getByTestId("icon");
  expect(root.style.fontSize).toBe("24px");
  view.rerender(<Icon data-testid="icon" size="1.5rem"/>);
  expect(root.style.fontSize).toBe("1.5rem");
});

it("reports clicks on the glyph and leaves a portal's external click with that control", () => {
  const onIconClick = vi.fn(), onExternalClick = vi.fn();
  const external = document.body.appendChild(document.createElement("div"));
  try {
    render(<Icon onClick={onIconClick}>
      <svg data-testid="glyph"><path d="M0 0h4v4Z" /></svg>
      {createPortal(<button type="button" onClick={onExternalClick}>Outside the icon</button>, external)}
    </Icon>);

    fireEvent.click(screen.getByTestId("glyph").querySelector("path")!);
    expect(onIconClick).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Outside the icon" }));
    expect(onExternalClick).toHaveBeenCalledOnce();
    expect(onIconClick).toHaveBeenCalledOnce();
  } finally {
    external.remove();
  }
});
