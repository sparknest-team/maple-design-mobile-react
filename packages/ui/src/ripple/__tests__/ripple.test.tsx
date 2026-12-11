import { StrictMode } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Ripple, useRippleRef } from "..";
import { Checkbox } from "../../checkbox";
import { Radio } from "../../radio";
import { Rate } from "../../rate";
import Context from "../../context";
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  Context.enableRipple = true;
  vi.useRealTimers();
});
const view = (disabled = false, color = "red") => (
  <StrictMode>
    <Ripple disabled={disabled} color={color}>
      {(ref) => <button ref={ref}>host</button>}
    </Ripple>
  </StrictMode>
);
const wave = (node: HTMLElement) =>
  node.querySelector<HTMLElement>("[aria-hidden=true]");
it("tracks pointer position in local CSS pixels, uses current color and restores only owned styles", () => {
  const { rerender } = render(view());
  const host = screen.getByRole("button");
  host.style.position = "static";
  host.style.overflowX = "visible";
  vi.spyOn(host, "getBoundingClientRect").mockReturnValue(
    new DOMRect(10, 20, 200, 100),
  );
  Object.defineProperties(host, {
    clientWidth: { value: 60 },
    clientHeight: { value: 80 },
    offsetWidth: { value: 100 },
    offsetHeight: { value: 50 },
  });
  fireEvent.mouseDown(host, { button: 0, clientX: 50, clientY: 60 });
  wait(31);
  const first = wave(host)!;
  expect(first.style.transform).toContain("-30px, -30px");
  expect(first.style.backgroundColor).toBe("red");
  expect(host.style.position).toBe("relative");
  rerender(view(false, "blue"));
  host.style.overflowX = "scroll";
  fireEvent.mouseUp(document);
  wait(800);
  expect(wave(host)).toBeNull();
  expect(host.style.overflowX).toBe("scroll");
  expect(host.style.position).toBe("static");
  fireEvent.mouseDown(host);
  wait(31);
  expect(wave(host)?.style.backgroundColor).toBe("blue");
});
it("ignores right mouse and repeated keys, releases only the active key, and clears a disabled host", () => {
  const { rerender } = render(view());
  const host = screen.getByRole("button");
  fireEvent.mouseDown(host, { button: 2 });
  wait(40);
  expect(wave(host)).toBeNull();
  fireEvent.keyDown(host, { key: "Enter" });
  fireEvent.keyDown(host, { key: "Enter", repeat: true });
  wait(80);
  expect(host.querySelectorAll("[aria-hidden]").length).toBe(1);
  fireEvent.keyUp(host, { key: " " });
  wait(700);
  expect(wave(host)).toBeTruthy();
  fireEvent.keyUp(host, { key: "Enter" });
  wait(700);
  expect(wave(host)).toBeNull();
  fireEvent.keyDown(host, { key: " " });
  rerender(view(true));
  wait(60);
  expect(wave(host)).toBeNull();
  expect(host.hasAttribute("disabled")).toBe(false);
});
it("blocks scheduled creation after a global update and allows existing waves to finish", () => {
  render(view());
  const host = screen.getByRole("button");
  fireEvent.mouseDown(host);
  Context.enableRipple = false;
  wait(40);
  expect(wave(host)).toBeNull();
  Context.enableRipple = true;
  fireEvent.mouseDown(host);
  wait(31);
  Context.enableRipple = false;
  wait(25);
  expect(wave(host)?.style.opacity).toBe("0.25");
  fireEvent.mouseUp(document);
  wait(700);
  expect(wave(host)).toBeNull();
});
it("deduplicates synthetic mouse activation after touch and removes pending work on ref replacement", () => {
  function Host({ swap }: { swap: boolean }) {
    const ref = useRippleRef();
    return swap ? (
      <span ref={ref}>replacement</span>
    ) : (
      <button ref={ref}>host</button>
    );
  }
  const { rerender, unmount } = render(<Host swap={false} />);
  const el = screen.getByRole("button");
  fireEvent.touchStart(el, { touches: [{ clientX: 2, clientY: 3 }] });
  fireEvent.touchEnd(document);
  fireEvent.mouseDown(el);
  wait(75);
  expect(el.querySelectorAll("[aria-hidden]").length).toBe(1);
  rerender(<Host swap />);
  expect(wave(el)).toBeNull();
  expect(el.style.overflowX).toBe("");
  const next = screen.getByText("replacement");
  fireEvent.mouseDown(next);
  unmount();
  wait(1000);
  expect(wave(next)).toBeNull();
});
it("shares document release listeners and removes them as the last enabled host disappears", () => {
  const add = vi.spyOn(document, "addEventListener"),
    remove = vi.spyOn(document, "removeEventListener");
  function Pair({ enabled }: { enabled: number }) {
    return (
      <>
        {[0, 1].map((i) => (
          <Ripple key={i} disabled={i >= enabled}>
            {(ref) => <button ref={ref}>{i}</button>}
          </Ripple>
        ))}
      </>
    );
  }
  const { rerender } = render(<Pair enabled={0} />);
  const calls = (records: readonly (readonly unknown[])[]) =>
    records.filter((args) => args[0] === "mouseup").length;
  expect(calls(add.mock.calls)).toBe(0);
  rerender(<Pair enabled={2} />);
  expect(calls(add.mock.calls)).toBe(1);
  rerender(<Pair enabled={1} />);
  expect(calls(remove.mock.calls)).toBe(0);
  rerender(<Pair enabled={0} />);
  expect(calls(remove.mock.calls)).toBe(1);
});
it.each([0, 60])(
  "cancels work after host adoption at %i ms and binds subsequent gestures to the new document",
  async (elapsed) => {
    const frame = document.createElement("iframe");
    document.body.appendChild(frame);
    const other = frame.contentDocument!;
    const { container, unmount } = render(view());
    const host = screen.getByRole("button");
    try {
      fireEvent.mouseDown(host);
      wait(elapsed);
      other.body.append(host);
      other.dispatchEvent(new Event("mouseup"));
      await act(async () => {
        await Promise.resolve();
      });
      wait(800);
      expect(wave(host)).toBeNull();
      fireEvent.mouseDown(host);
      wait(60);
      expect(wave(host)).toBeTruthy();
      fireEvent.mouseUp(document);
      wait(800);
      expect(wave(host)).toBeTruthy();
      other.dispatchEvent(new Event("mouseup"));
      wait(800);
      expect(wave(host)).toBeNull();
    } finally {
      container.append(host);
      unmount();
      frame.remove();
    }
  },
);

it("uses the same gesture lifecycle in Checkbox, Radio and Rate", () => {
  const view = (enabled: boolean) => (
    <>
      <Checkbox ripple={enabled} />
      <Radio ripple={enabled} />
      <Rate count={1} ripple={enabled} />
    </>
  );
  const { container, rerender } = render(view(true));
  const hosts = [
    ...container.querySelectorAll<HTMLElement>(
      ".mp-checkbox__control, .mp-radio__control, .mp-rate__content",
    ),
  ];
  expect(hosts.length).toBe(3);
  for (const host of hosts) fireEvent.mouseDown(host);
  wait(60);
  for (const host of hosts)
    expect(host.querySelector(":scope > .mp-ripple")).toBeTruthy();
  rerender(view(false));
  for (const host of hosts)
    expect(host.querySelector(":scope > .mp-ripple")).toBeNull();
});
