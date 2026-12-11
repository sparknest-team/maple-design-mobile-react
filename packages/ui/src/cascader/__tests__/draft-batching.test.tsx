import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader } from "../index";

afterEach(cleanup);

const options = [
  { value: "one", label: "First" },
  { value: "two", label: "Second" },
  { value: "locked", label: "Locked", disabled: true },
];

it("keeps consecutive popup selections and immediately confirms all selected paths", async () => {
  const change = vi.fn();
  const guard = vi.fn(() => true);
  render(<Cascader editMode="popup" defaultOpen pathMode multiple options={options}
    aria-label="Destination" beforeCommit={guard} onChange={change} />);
  const editor = screen.getByRole("dialog", { name: "Destination" });
  const first = within(editor).getByRole("menuitemcheckbox", { name: /^First/ });
  const second = within(editor).getByRole("menuitemcheckbox", { name: /^Second/ });

  await act(async () => {
    fireEvent.keyDown(first, { key: "Enter" });
    fireEvent.keyDown(second, { key: "Enter" });
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(within(editor).getByRole("button", { name: "确认" }));
  });

  expect(guard).toHaveBeenCalledExactlyOnceWith(
    { value: [["one"], ["two"]], previousValue: [] }, expect.any(Function), expect.any(Object),
  );
  expect(change).toHaveBeenCalledExactlyOnceWith([["one"], ["two"]]);
});

it("removes two selected paths in one popup batch and keeps the disabled path", async () => {
  const change = vi.fn();
  render(<Cascader editMode="popup" defaultOpen pathMode multiple options={options}
    aria-label="Destination" defaultValue={[["one"], ["two"], ["locked"]]} onChange={change} />);
  const editor = screen.getByRole("dialog", { name: "Destination" });
  fireEvent.click(within(editor).getByRole("button", { name: "已选 3 个" }));
  const selected = within(screen.getByRole("dialog", { name: "已选 3 个" }));
  const confirm = () => fireEvent.click(selected.getByRole("button", { name: "确认" }));
  const first = selected.getByRole("button", { name: /移除 First|Remove First/ });
  const second = selected.getByRole("button", { name: /移除 Second|Remove Second/ });
  const locked = selected.getByRole("button", { name: /移除 Locked|Remove Locked/ }) as HTMLButtonElement;
  expect(locked.disabled).toBe(true);

  await act(async () => {
    fireEvent.click(first);
    fireEvent.click(second);
    expect(change).not.toHaveBeenCalled();
    confirm();
  });
  expect(change).toHaveBeenCalledExactlyOnceWith([["locked"]]);
});

it("confirms silently after restoring the controlled selection to the original paths", async () => {
  const guard = vi.fn(() => true);
  const update = vi.fn(), change = vi.fn();
  render(<Cascader editMode="popup" defaultOpen pathMode multiple options={options}
    aria-label="Destination" value={[["one"]]} beforeCommit={guard} onValueChange={update} onChange={change} />);
  const editor = within(screen.getByRole("dialog", { name: "Destination" }));
  const first = editor.getByRole("menuitemcheckbox", { name: /^First/ });
  fireEvent.keyDown(first, { key: "Enter" });
  expect(first.getAttribute("aria-checked")).toBe("false");
  fireEvent.keyDown(first, { key: "Enter" });
  expect(first.getAttribute("aria-checked")).toBe("true");

  await act(async () => { fireEvent.click(editor.getByRole("button", { name: "确认" })); });
  expect(guard).not.toHaveBeenCalled();
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog", { name: "Destination" })).toBeNull();
  expect(screen.getByRole("button", { name: "Destination" }).textContent).toBe("First");
});

it("retires a pending confirmation when the owner replaces the saved paths", async () => {
  let resolve!: (allow: boolean) => void;
  const guard = vi.fn((_payload, _done, _context: { signal: AbortSignal }) => new Promise<boolean>(done => { resolve = done; }));
  const update = vi.fn(), changedOpen = vi.fn();
  const tree = (value: string[][]) => <Cascader editMode="popup" defaultOpen pathMode multiple options={options}
    aria-label="Destination" value={value} beforeCommit={guard} onValueChange={update} onOpenChange={changedOpen} />;
  const view = render(tree([["one"]]));
  function dialog() { return screen.getByRole("dialog", { name: "Destination" }); }
  fireEvent.keyDown(within(dialog()).getByRole("menuitemcheckbox", {name: /^Second/}), {key: "Enter"});
  fireEvent.click(within(dialog()).getByRole("button", {name: "确认"}));
  const signal = guard.mock.calls[0][2].signal;

  view.rerender(tree([["locked"]]));
  expect(signal.aborted).toBe(true);
  expect(changedOpen).toHaveBeenCalledExactlyOnceWith(false);
  await act(async () => resolve(true));
  expect(update).not.toHaveBeenCalled();
  const reference = screen.getByRole("button", { name: "Destination" });
  expect(reference.textContent).toBe("Locked");
  fireEvent.click(reference);
  expect(within(dialog()).getByRole("menuitemcheckbox", {name: /^Locked/}).getAttribute("aria-checked")).toBe("true");
  fireEvent.keyDown(dialog(), {key: "Escape"});
  expect(update).not.toHaveBeenCalled();
  expect(reference.textContent).toBe("Locked");
});
