import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, act } from "@testing-library/react";
import { Popover } from "../index";

afterEach(cleanup);

it("keeps portaled child interactions inside the parent and dismisses only the child on a parent click", () => {
  render(<Popover defaultOpen title="Outer" content={<>
    <button>Outer action</button>
    <Popover defaultOpen title="Inner" content={<button>Inner action</button>}><button>Open inner</button></Popover>
  </>}><button>Open outer</button></Popover>);
  const outer = screen.getByRole("group", {name:"Outer"});
  const innerAction = screen.getByRole("button", {name:"Inner action"});
  expect(outer.contains(innerAction)).toBe(false);
  fireEvent.click(innerAction);
  expect(screen.getAllByRole("group")).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", {name:"Outer action"}));
  expect(screen.queryByRole("group", {name:"Inner"})).toBeNull();
  expect(outer.hidden).toBe(false);
});

it("dispatches Escape to the deepest open popup and restores each reference in turn", () => {
  render(<Popover defaultOpen title="Outer" content={
    <Popover defaultOpen title="Inner" content={<input aria-label="Draft" />}><button>Open inner</button></Popover>
  }><button>Open outer</button></Popover>);
  const draft = screen.getByRole("textbox");
  draft.focus();
  fireEvent.keyDown(draft, {key:"Escape", isComposing:true});
  expect(screen.getAllByRole("group")).toHaveLength(2);
  fireEvent.keyDown(draft, {key:"Escape"});
  expect(screen.queryByRole("group", {name:"Inner"})).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole("button", {name:"Open inner"}));
  fireEvent.keyDown(window, {key:"Escape"});
  expect(screen.queryByRole("group")).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole("button", {name:"Open outer"}));
});

it("keeps focus in a controlled popup when the owner rejects closure", async () => {
  const change = vi.fn();
  render(<Popover open onOpenChange={change} content={<input aria-label="Draft" />}><button>Reference</button></Popover>);
  const draft = screen.getByRole("textbox");
  draft.focus();
  await act(async () => { fireEvent.keyDown(draft, {key:"Escape"}); });
  expect(change.mock.calls).toEqual([[false]]);
  expect(document.activeElement).toBe(draft);
});

it("does not reopen a focus-triggered popup while restoring its reference", () => {
  const change = vi.fn();
  render(<Popover trigger="focus" onOpenChange={change} content={<input aria-label="Draft" />}><button>Reference</button></Popover>);
  const button = screen.getByRole("button");
  act(() => button.focus());
  const draft = screen.getByRole("textbox");
  act(() => draft.focus());
  fireEvent.keyDown(draft, {key:"Escape"});
  expect(screen.queryByRole("textbox")).toBeNull();
  expect(document.activeElement).toBe(button);
  expect(change.mock.calls).toEqual([[true],[false]]);
});
