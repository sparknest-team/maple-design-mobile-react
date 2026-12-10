import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Textarea } from "../../textarea";
import { Input } from "../index";

afterEach(cleanup);

for (const [name, Field] of [["Input", Input], ["Textarea", Textarea]] as const) {
  it(name + " counts the accepted text only when a counter or error state needs it", () => {
    const length = vi.fn((value: string) => Array.from(value).length);
    const limit = { length: 0, errorOnly: false };
    const field = (showWordLimit: boolean) => <Field editMode="direct" value="🍁ab"
      maxLength={limit} showWordLimit={showWordLimit} wordLength={length} />;
    const view = render(field(true));
    const input = screen.getByRole("textbox");
    expect(length).not.toHaveBeenCalled();
    limit.length = 2;
    view.rerender(field(false));
    expect(length).not.toHaveBeenCalled();
    limit.errorOnly = true;
    view.rerender(field(false));
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(length.mock.calls).toEqual([["🍁ab"]]);
    view.rerender(field(true));
    expect(screen.getByText("3/2")).toBeTruthy();
    fireEvent.focus(input);
    fireEvent.compositionStart(input);
    fireEvent.change(input, { target: { value: "🍁中" } });
    expect(screen.getByText("3/2")).toBeTruthy();
    expect(length.mock.calls).toEqual([["🍁ab"]]);
    limit.length = 3;
    view.rerender(field(true));
    expect(screen.getByText("3/3")).toBeTruthy();
    expect(input.hasAttribute("aria-invalid")).toBe(false);
  });

  it(name + " applies a custom slice on input with the counter hidden", () => {
    const length = (value: string) => Array.from(value).length;
    const slice = vi.fn((value: string, max: number) => Array.from(value).slice(0, max).join(""));
    render(<Field editMode="direct" maxLength={2} wordLength={length} wordSlice={slice} />);
    const input = screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox");
    fireEvent.change(input, { target: { value: "🍁ab" } });
    expect(slice.mock.calls).toEqual([["🍁ab", 2]]);
    expect(input.value).toBe("🍁a");
    expect(screen.queryByText("2/2")).toBeNull();
  });
}
