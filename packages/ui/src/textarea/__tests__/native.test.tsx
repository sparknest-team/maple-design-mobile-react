import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { NativeTextarea } from "../NativeTextarea";
import { getTextareaAutoSizeStyle } from "../sizing";

it("measures multiline content and restores native resizing when autoSize is disabled", () => {
  const { rerender } = render(<NativeTextarea readOnly value={"a\nb\n"} rows="3" autoSize={{ minRows: 2, maxRows: 5 }} style={{ lineHeight: "20px" }}/>);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  expect(field.rows).toBe(3);
  expect(field.previousElementSibling?.textContent).toBe("a\nb\n\n");
  expect(field.style.resize).toBe("none");
  expect(parseFloat(field.style.height)).toBeGreaterThanOrEqual(40);
  rerender(<NativeTextarea readOnly value="" rows={-2} />);
  expect(field.hasAttribute("rows")).toBe(false);
  expect(field.style.height).toBe("");
  expect(field.style.resize).toBe("none");
  expect(field.previousElementSibling).toBeNull();
});

it("caps content-box height without counting padding and borders twice", () => {
  const style = { "box-sizing": "content-box", "line-height": "18px", "padding-top": "5px", "padding-bottom": "7px", "border-top-width": "1px", "border-bottom-width": "1px" };
  expect(getTextareaAutoSizeStyle(style, 50)).toMatchObject({ height: "36px", overflow: "hidden" });
  expect(getTextareaAutoSizeStyle(style, 100, { maxRows: 3 })).toMatchObject({ height: "54px", overflow: "auto" });
});

it("keeps a resize observer across edits and ignores a retired measurement", () => {
  const callbacks: ResizeObserverCallback[] = [];
  const disconnect = vi.fn();
  vi.stubGlobal("ResizeObserver", class {
    constructor(callback: ResizeObserverCallback) { callbacks.push(callback); }
    observe() {}
    disconnect = disconnect;
  });
  const field = (value: string, autoSize: boolean | { minRows: number }) =>
    <NativeTextarea readOnly value={value} autoSize={autoSize} style={{height: autoSize ? "72px" : "64px", boxSizing: "content-box", lineHeight: "20px"}}/>;
  const view = render(field("first", {minRows: 2}));
  try {
    const textarea = view.container.querySelector("textarea")!;
    expect(textarea.style.height).toBe("40px");
    view.rerender(field("second", {minRows: 2}));
    expect(callbacks).toHaveLength(1);
    view.rerender(field("second", false));
    expect(disconnect).toHaveBeenCalledOnce();
    expect(textarea.style.height).toBe("64px");
    callbacks[0]!([], {} as ResizeObserver);
    expect(textarea.style.height).toBe("64px");
    view.rerender(field("third", {minRows: 3}));
    expect(textarea.style.height).toBe("60px");
    callbacks[0]!([], {} as ResizeObserver);
    expect(textarea.style.height).toBe("60px");
  } finally {
    view.unmount();
    vi.unstubAllGlobals();
  }
});
