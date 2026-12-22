import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { useState } from "react";
import { flushSync } from "react-dom";
import { afterEach, expect, it, vi } from "vitest";
import service, { ActionSheet, _ActionSheetComponent, type ActionSheetItem } from "../index";
afterEach(async () => {
  cleanup();
  await act(async () => {
    service.close();
  });
  service.resetDefaultOptions();
});
it("exposes the declarative component and service options on ActionSheet", async () => {
  expect(ActionSheet.Component).toBe(_ActionSheetComponent);
  expect(ActionSheet.Component).toBe(service.Component);
  const view = render(<ActionSheet.Component open title="Local" />);
  expect(view.getByRole("dialog", { name: "Local" })).toBeTruthy();
  view.unmount();

  expect(ActionSheet.setDefaultOptions).toBe(service.setDefaultOptions);
  expect(ActionSheet.resetDefaultOptions).toBe(service.resetDefaultOptions);
  ActionSheet.setDefaultOptions({ title: "Shared title" });
  let result!: ReturnType<typeof service>;
  await act(async () => { result = service(); });
  expect(screen.getByRole("dialog", { name: "Shared title" })).toBeTruthy();
  ActionSheet.resetDefaultOptions();
  await act(async () => { ActionSheet.close(); });
  expect(await result).toBe("close");
  await act(async () => { result = ActionSheet.open(); });
  expect(screen.getByRole("dialog").getAttribute("aria-label")).not.toBe("Shared title");
  expect(screen.queryByText("Shared title")).toBeNull();
  await act(async () => { service.close(); });
  expect(await result).toBe("close");
});
it("uses the title for the dialog and native buttons for actions, including disabled choices", () => {
  const select = vi.fn(),
    change = vi.fn();
  const actions = [{ name: "Save" }, { name: "Remove", disabled: true }];
  const { rerender } = render(
    <ActionSheet
      title={<strong>Choose</strong>}
      open
      actions={actions}
      onSelect={select}
      onOpenChange={change}
    />,
  );
  expect(screen.getByRole("dialog", { name: "Choose" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Remove" }));
  expect(select).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(select).toHaveBeenCalledWith(actions[0]);
  expect(change).toHaveBeenCalledWith(false);
  expect(screen.getByRole("dialog")).toBeTruthy();
  rerender(
    <ActionSheet aria-label="More" open={undefined} actions={actions} />,
  );
  expect(
    screen
      .getByRole("dialog", { name: "More" })
      .hasAttribute("aria-labelledby"),
  ).toBe(false);
  fireEvent.click(screen.getByText("Save"));
  return waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});
it("retains a vetoed service and discards queued close requests for a replaced instance", async () => {
  const guard = vi.fn(() => false);
  let first!: ReturnType<typeof service>, next!: ReturnType<typeof service>;
  await act(async () => {
    first = service({ title: "Old", beforeClose: guard });
  });
  await act(async () => {
    service.close();
  });
  expect(guard).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("dialog", { name: "Old" })).toBeTruthy();
  const choice: ActionSheetItem = { name: "Email" };
  await act(async () => {
    service.close();
    next = service({ title: "New", actions: [choice] });
  });
  expect(await first).toBe("close");
  fireEvent.click(screen.getByRole("button", { name: "Email" }));
  expect(await next).toBe(choice);
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});
it("honors service defaults, reports model guard failures, and closes on retry", async () => {
  const error = new Error("busy"),
    onCloseError = vi.fn();
  const guard = vi.fn().mockRejectedValueOnce(error).mockReturnValue(true);
  service.setDefaultOptions({
    title: "Options",
    beforeClose: guard,
    onCloseError,
  });
  let result!: ReturnType<typeof service>;
  await act(async () => {
    result = service();
    service.close();
  });
  await waitFor(() =>
    expect(onCloseError).toHaveBeenCalledWith(error, "model"),
  );
  expect(screen.getByRole("dialog", { name: "Options" })).toBeTruthy();
  await act(async () => {
    service.close();
  });
  expect(await result).toBe("close");
});

it("keeps keyboard focus on the same action when another option is inserted before it", () => {
  const select = vi.fn();
  const draw = (actions: ActionSheetItem[]) => <ActionSheet open actions={actions} closeOnClickAction={false} onSelect={select} />;
  const view = render(draw([{name:"Save"}, {name:"Archive"}]));
  const focused = screen.getByRole("button", {name:"Archive"});
  focused.focus();
  const archive = {name:"Archive", color:"red"};
  view.rerender(draw([{name:"Preview"}, {name:"Save"}, archive]));
  expect(document.activeElement).toBe(focused);
  expect(screen.getByRole("button", {name:"Archive"})).toBe(focused);
  fireEvent.click(focused);
  expect(select.mock.calls[0][0]).toBe(archive);
});

it("ignores a retained action during exit and accepts selections again after reopening", () => {
  const select = vi.fn();
  const change = vi.fn();
  const action = { name: "Send" };
  const draw = (open: boolean) => (
    <ActionSheet open={open} actions={[action]} onSelect={select} onOpenChange={change} />
  );
  const view = render(draw(true));
  const previous = screen.getByRole("button", { name: "Send" });
  view.rerender(draw(false));
  expect(previous.isConnected).toBe(true);
  fireEvent.click(previous);
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();

  view.rerender(draw(true));
  fireEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(select).toHaveBeenCalledExactlyOnceWith(action);
  expect(change).toHaveBeenCalledExactlyOnceWith(false);
});

it("does not request close after the selection callback unmounts the sheet", () => {
  const change = vi.fn();
  const select = vi.fn();
  const action = { name: "Send" };

  function Owner() {
    const [mounted, setMounted] = useState(true);
    if (!mounted) return <p>Removed</p>;
    return (
      <ActionSheet
        open
        actions={[action]}
        onOpenChange={change}
        onSelect={(choice) => {
          select(choice);
          flushSync(() => setMounted(false));
        }}
      />
    );
  }

  render(<Owner />);
  fireEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(select).toHaveBeenCalledExactlyOnceWith(action);
  expect(screen.getByText("Removed")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
});

it("keeps a reopened sheet visible when onSelect closes and reopens the same instance", () => {
  const change = vi.fn();
  const select = vi.fn();
  const action = { name: "Send" };
  function Owner() {
    const [open, setOpen] = useState(true);
    return <ActionSheet open={open} actions={[action]}
      onOpenChange={(next) => {
        change(next);
        setOpen(next);
      }}
      onSelect={(choice) => {
        select(choice);
        if (select.mock.calls.length === 1) {
          flushSync(() => setOpen(false));
          flushSync(() => setOpen(true));
        }
      }} />;
  }

  render(<Owner />);
  fireEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(select).toHaveBeenCalledExactlyOnceWith(action);
  expect(change).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(select).toHaveBeenCalledTimes(2);
  expect(change).toHaveBeenCalledExactlyOnceWith(false);
});

it("preserves the replacement sheet opened by a selection callback", async () => {
  const firstAction = {name: "Email"}, secondAction = {name: "Send"};
  const before = new Set(document.body.children);
  const previousOverflow = document.documentElement.style.overflow;
  let first!: ReturnType<typeof service>, next!: ReturnType<typeof service>;
  const replace = vi.fn(() => {
    next = service({title: "Recipients", actions: [secondAction]});
  });
  await act(async () => {
    first = service({title: "Share", actions: [firstAction], onSelect: replace});
  });
  fireEvent.click(screen.getByRole("button", {name: "Email"}));
  expect(await first).toBe(firstAction);
  expect(replace).toHaveBeenCalledTimes(1);
  const send = await screen.findByRole("button", {name: "Send"});
  await waitFor(() => expect(screen.getAllByRole("dialog")).toHaveLength(1));
  expect(screen.getByRole("dialog", {name: "Recipients"}).contains(send)).toBe(true);
  fireEvent.click(send);
  expect(await next).toBe(secondAction);
  await waitFor(() => {
    expect([...document.body.children].filter(node => !before.has(node))).toEqual([]);
    expect(document.documentElement.style.overflow).toBe(previousOverflow);
  });
});

it("resolves with the first action while keeping a persistent service open for further choices", async () => {
  const choices = [{name: "Copy"}, {name: "Email"}], select = vi.fn();
  let result!: ReturnType<typeof service>;
  await act(async () => {
    result = service({title: "Share", actions: choices, closeOnClickAction: false, onSelect: select});
  });
  fireEvent.click(screen.getByRole("button", {name: "Copy"}));
  expect(await result).toBe(choices[0]);
  fireEvent.click(screen.getByRole("button", {name: "Email"}));
  expect(select.mock.calls.map(([action]) => action)).toEqual(choices);
  expect(screen.getByRole("dialog", {name: "Share"})).toBeTruthy();
  await act(async () => service.close());
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(await result).toBe(choices[0]);
});

it("settles a selection while the model guard can veto closing and allow a later retry", async () => {
  const action = {name: "Email"};
  const select = vi.fn(), closed = vi.fn();
  const guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  let result!: ReturnType<typeof service>;
  await act(async () => {
    result = service({ title: "Send report", actions: [action], beforeClose: guard,
      onSelect: select, onClosed: closed });
  });
  const choice = screen.getByRole("button", {name: "Email"});
  await act(async () => fireEvent.click(choice));
  expect(await result).toBe(action);
  expect(select).toHaveBeenCalledExactlyOnceWith(action);
  expect(guard.mock.calls[0][0]).toEqual({reason: "model"});
  expect(screen.getByRole("dialog", {name: "Send report"})).toBeTruthy();
  expect(closed).not.toHaveBeenCalled();

  await act(async () => service.close());
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(guard).toHaveBeenCalledTimes(2);
  expect(closed).toHaveBeenCalledOnce();
  expect(await result).toBe(action);
});
