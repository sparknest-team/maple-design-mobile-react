import { StrictMode, createRef } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Hover, HoverOverlay, useHoverOverlay } from "..";
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it("preserves inline priority, custom properties and unrelated style through hover changes", () => {
  const view = (tone: string, padding: number) => (
    <Hover value={{ color: tone, "--mark": "hot", backgroundImage: "none" }}>
      {(ref) => (
        <div ref={ref} style={{ padding }}>
          parcel
        </div>
      )}
    </Hover>
  );
  const { rerender } = render(view("blue", 3));
  const host = screen.getByText("parcel");
  host.style.setProperty("color", "red", "important");
  host.style.setProperty("--mark", "cold");
  host.style.backgroundImage = 'url("data:image/svg+xml;base64,AAAA")';
  fireEvent.mouseEnter(host);
  expect(host.style.color).toBe("blue");
  rerender(view("teal", 7));
  expect(host.style.color).toBe("teal");
  fireEvent.mouseLeave(host);
  expect(host.style.getPropertyPriority("color")).toBe("important");
  expect(host.style.color).toBe("red");
  expect(host.style.getPropertyValue("--mark")).toBe("cold");
  expect(host.style.backgroundImage).toContain("AAAA");
  expect(host.style.padding).toBe("7px");
});
it("reads the latest React baseline, including a new base color equal to the hover override", () => {
  const view = (color: string) => (
    <Hover value={{ color: "blue" }}>
      {(ref) => (
        <div ref={ref} style={{ color }}>
          host
        </div>
      )}
    </Hover>
  );
  const { rerender } = render(view("red"));
  const host = screen.getByText("host");
  fireEvent.mouseEnter(host);
  rerender(view("blue"));
  fireEvent.mouseLeave(host);
  expect(host.style.color).toBe("blue");
});
it("routes hover changes once to the current callback, with independent focus and no wrapper", () => {
  const log = vi.fn(),
    ref = createRef<HTMLSpanElement>();
  function Demo() {
    const { hovering, handleHovering } = useHoverOverlay();
    return (
      <Hover
        value={(v) => {
          log(v);
          handleHovering(v);
        }}
      >
        {(target) => (
          <button ref={target}>
            test
            <Hover.Overlay ref={ref} hovering={hovering} focusing />
          </button>
        )}
      </Hover>
    );
  }
  const { container, unmount } = render(
    <StrictMode>
      <Demo />
    </StrictMode>,
  );
  const host = screen.getByRole("button");
  expect(container.firstElementChild).toBe(host);
  fireEvent.mouseEnter(host);
  fireEvent.mouseEnter(host);
  expect(ref.current?.className).toContain("--hovering");
  fireEvent.mouseLeave(host);
  expect(ref.current?.className).toContain("--focusing");
  expect(ref.current?.className).not.toContain("--hovering");
  unmount();
  fireEvent.mouseEnter(host);
  expect(log.mock.calls).toEqual([[true], [false]]);
});
it("rebinds when device eligibility or host changes and restores a hovered host on detach", () => {
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue("iPhone");
  const view = (device: "mobile" | "desktop", swap = false) => (
    <Hover device={device} value={{ color: "blue" }}>
      {(ref) => (swap ? <b ref={ref}>new</b> : <span ref={ref}>old</span>)}
    </Hover>
  );
  const { rerender } = render(view("desktop"));
  const old = screen.getByText("old");
  fireEvent.mouseEnter(old);
  expect(old.style.color).toBe("");
  rerender(view("mobile"));
  fireEvent.mouseEnter(old);
  expect(old.style.color).toBe("blue");
  rerender(view("desktop"));
  expect(old.style.color).toBe("");
  rerender(view("mobile"));
  fireEvent.mouseEnter(old);
  rerender(view("mobile", true));
  expect(old.style.color).toBe("");
  fireEvent.mouseEnter(old);
  expect(old.style.color).toBe("");
  const next = screen.getByText("new");
  fireEvent.mouseEnter(next);
  expect(next.style.color).toBe("blue");
});

it("applies Maple overlay defaults while preserving explicit false", () => {
  HoverOverlay.setPropsDefaults({ hovering: true, focusing: true });
  try {
    const { container } = render(<HoverOverlay focusing={false} />);
    expect(container.firstElementChild?.className).toContain("--hovering");
    expect(container.firstElementChild?.className).not.toContain("--focusing");
  } finally {
    HoverOverlay.setPropsDefaults({ hovering: undefined, focusing: undefined });
  }
});

it("clears callback hover when the owning device becomes ineligible", () => {
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue("iPhone");
  const report = vi.fn();
  const draw = (device: "desktop" | "mobile") => <Hover device={device} value={report}>
    {ref => <button ref={ref}>Details</button>}
  </Hover>;
  const view = render(draw("mobile"));
  const host = screen.getByRole("button", {name:"Details"});
  fireEvent.mouseEnter(host);
  expect(report.mock.calls).toEqual([[true]]);
  view.rerender(draw("desktop"));
  fireEvent.mouseLeave(host);
  fireEvent.mouseEnter(host);
  expect(report.mock.calls).toEqual([[true], [false]]);

  view.rerender(draw("mobile"));
  fireEvent.mouseEnter(host);
  fireEvent.mouseLeave(host);
  expect(report.mock.calls).toEqual([[true], [false], [true], [false]]);
});

it("ends an active callback exactly once when its host is replaced or removed", () => {
  const report = vi.fn();
  const draw = (replace: boolean) => <Hover value={report}>
    {ref => replace ? <button ref={ref}>New control</button> : <a href="#info" ref={ref}>Old control</a>}
  </Hover>;
  const view = render(<StrictMode>{draw(false)}</StrictMode>);
  const old = screen.getByRole("link", {name:"Old control"});
  fireEvent.mouseEnter(old);
  view.rerender(<StrictMode>{draw(true)}</StrictMode>);
  fireEvent.mouseLeave(old);
  expect(report.mock.calls).toEqual([[true], [false]]);

  const next = screen.getByRole("button", {name:"New control"});
  fireEvent.mouseEnter(next);
  view.unmount();
  fireEvent.mouseLeave(next);
  expect(report.mock.calls).toEqual([[true], [false], [true], [false]]);
});

it("restores the original longhands and priority after overlapping hover shorthand overrides", () => {
  render(<Hover value={{padding:"8px", paddingLeft:"12px"}}>
    {ref => <div ref={ref}>Spacing preview</div>}
  </Hover>);
  const host = screen.getByText("Spacing preview");
  host.style.setProperty("padding-left", "4px", "important");
  host.style.setProperty("padding-top", "2px");
  fireEvent.mouseEnter(host);
  expect(host.style.paddingLeft).toBe("12px");
  expect(host.style.paddingRight).toBe("8px");
  host.style.color = "green";
  fireEvent.mouseLeave(host);
  expect(host.style.paddingTop).toBe("2px");
  expect(host.style.paddingLeft).toBe("4px");
  expect(host.style.getPropertyPriority("padding-left")).toBe("important");
  expect(host.style.paddingRight).toBe("");
  expect(host.style.color).toBe("green");
});

it("restores the new React shorthand baseline after updating while hovered", () => {
  const draw = (padding: string) => <Hover value={{padding:"8px", paddingLeft:"12px"}}>
    {ref => <div ref={ref} style={{padding}}>Spacing preview</div>}
  </Hover>;
  const view = render(draw("1px 2px 3px 4px"));
  const host = screen.getByText("Spacing preview");
  fireEvent.mouseEnter(host);
  view.rerender(draw("5px 6px 7px 9px"));
  expect(host.style.paddingLeft).toBe("12px");
  fireEvent.mouseLeave(host);
  expect(host.style.padding).toBe("5px 6px 7px 9px");
});
