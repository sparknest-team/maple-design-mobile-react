import { createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Avatar, AvatarGroup } from "../index";
import { Popover } from "../../popover";
afterEach(cleanup);
it("inherits group size and shape across the overflow portal and restores keyboard focus", () => {
  const tree = (maxCount:number) => <Avatar.Group maxCount={maxCount} size={36} shape="square" offset={-8} zIndexAscend>
    <><Avatar>A</Avatar><Avatar shape="circle">B</Avatar></><Avatar>C</Avatar>
  </Avatar.Group>;
  const view = render(tree(1));
  expect(Avatar.Group).toBe(AvatarGroup);
  const summary = screen.getByRole("button", {name:"+2"});
  expect(summary.style.zIndex).toBe("2");
  expect(summary.style.width).toBe("36px");
  expect(screen.queryByRole("group")).toBeNull();
  fireEvent.keyDown(summary, {key:"Enter"});
  const group = screen.getByRole("group");
  expect(group.contains(screen.getByText("C"))).toBe(true);
  expect(screen.getByText("B").parentElement?.className).toContain("mp-avatar--square");
  expect(summary.getAttribute("aria-controls")).toBe(group.id);
  fireEvent.keyDown(group, {key:"Escape"});
  expect(screen.queryByRole("group")).toBeNull();
  expect(document.activeElement).toBe(summary);
  view.rerender(tree(0));
  expect(screen.queryByRole("button", {name:"+2"})).toBeNull();
  expect(view.container.querySelectorAll(".mp-avatar")).toHaveLength(3);
});
it("routes controlled visibility proposals and preserves content drafts while closed", () => {
  const change = vi.fn();
  const tree = (open:boolean) => <Popover title="Details" content={<input aria-label="Note" defaultValue="one" />}
    open={open} onOpenChange={change}><button>Open</button></Popover>;
  const view = render(tree(false));
  const trigger = screen.getByRole("button", {name:"Open"});
  fireEvent.click(trigger);
  expect(change.mock.calls).toEqual([[true]]);
  expect(screen.queryByRole("group")).toBeNull();
  view.rerender(tree(true));
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.change(input, {target:{value:"draft"}});
  fireEvent.click(document.body);
  expect(change.mock.calls).toEqual([[true],[false]]);
  view.rerender(tree(false));
  expect(screen.queryByRole("textbox")).toBeNull();
  view.rerender(tree(true));
  expect(screen.getByRole("textbox")).toBe(input);
  expect(input.value).toBe("draft");
});

it("keeps the overflow avatar as the reference while forwarding controlled popover options", () => {
  const ref = createRef<HTMLDivElement>();
  const onOpenChange = vi.fn();
  const container = document.createElement("div");
  document.body.appendChild(container);
  // A general Popover options object may include slots owned by AvatarGroup.
  const options = {
    title: "Reviewers", popupContainer: container, onOpenChange,
    renderReference: () => <button>Different reference</button>,
    content: "Different content",
  };
  const tree = (open: boolean) => <AvatarGroup ref={ref} maxCount={1}
    maxPopoverProps={{...options, open}}>
    <Avatar>A</Avatar><Avatar>B</Avatar>
  </AvatarGroup>;
  try {
    const view = render(tree(false));
    const summary = screen.getByRole("button", {name: "+1"});
    expect(ref.current?.contains(summary)).toBe(true);
    fireEvent.click(summary);
    expect(onOpenChange.mock.calls).toEqual([[true]]);
    expect(screen.queryByRole("group")).toBeNull();
    view.rerender(tree(true));
    const panel = screen.getByRole("group", {name: "Reviewers"});
    expect(container.contains(panel)).toBe(true);
    expect(panel.contains(screen.getByText("B"))).toBe(true);
    expect(summary.getAttribute("aria-controls")).toBe(panel.id);
    fireEvent.keyDown(panel, {key: "Escape"});
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
    view.rerender(tree(false));
    expect(screen.queryByRole("group")).toBeNull();
  } finally {
    container.remove();
  }
});
