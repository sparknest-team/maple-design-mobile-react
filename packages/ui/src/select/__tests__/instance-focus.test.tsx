import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Select, { type SelectInstance } from "..";

afterEach(cleanup);

it("focuses and blurs a closed editor reference without opening it and follows the live field", async () => {
  const ref = createRef<SelectInstance>();
  const onOpenChange = vi.fn();
  const loader = vi.fn(async () => ["Harbor", "Pier"]);
  const props = { ref, options: loader, filterable: true as const, onOpenChange, "aria-label": "Route" };
  const view = render(<Select {...props} editMode="direct" />);
  const api = ref.current!;
  const { focus, blur, refresh } = api;
  const direct = screen.getByRole("combobox", { name: "Route" });
  act(() => focus());
  expect(document.activeElement).toBe(direct);
  act(() => blur());
  expect(document.activeElement).not.toBe(direct);

  view.rerender(<Select {...props} editMode="popup" />);
  expect(ref.current).toBe(api);
  const reference = screen.getByRole("button", { name: "Route" });
  act(() => focus());
  expect(document.activeElement).toBe(reference);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(onOpenChange).not.toHaveBeenCalled();
  act(() => blur());
  expect(document.activeElement).not.toBe(reference);

  fireEvent.click(reference);
  const dialog = await screen.findByRole("dialog");
  const input = within(dialog).getByRole("combobox");
  act(() => focus());
  expect(document.activeElement).toBe(input);
  act(() => blur());
  expect(document.activeElement).not.toBe(input);
  await act(async () => { await refresh(); });
  expect(loader).toHaveBeenCalled();
  expect(onOpenChange.mock.calls).toEqual([[true]]);
});
