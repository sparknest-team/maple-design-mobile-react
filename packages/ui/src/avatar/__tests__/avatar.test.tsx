import { createPortal } from "react-dom";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Avatar } from "../index";

afterEach(cleanup);

it("recovers an image that loaded before hydration and publishes the result once", async () => {
  const loaded = vi.fn();
  const failed = vi.fn();
  const tree = <Avatar imageUrl="profile.png" loading="pending.png" alt="Reviewer" onLoad={loaded} onError={failed} />;
  const container = document.createElement("div");
  container.innerHTML = renderToString(tree);
  document.body.append(container);
  const primary = container.querySelector<HTMLImageElement>('img[src="profile.png"]')!;
  Object.defineProperties(primary, {
    complete: { value: true },
    naturalWidth: { value: 64 },
  });
  let root: ReturnType<typeof hydrateRoot> | undefined;
  try {
    await act(async () => {
      root = hydrateRoot(container, tree);
    });
    expect(screen.getByRole("img", { name: "Reviewer" })).toBe(primary);
    expect(container.querySelector('img[src="pending.png"]')).toBeNull();
    fireEvent.load(primary);
    expect(loaded).toHaveBeenCalledOnce();
    expect(failed).not.toHaveBeenCalled();
  } finally {
    await act(async () => root?.unmount());
    container.remove();
  }
});
it("resets the image state when the source changes and ignores events from the removed image", () => {
  const loaded = vi.fn(), failed = vi.fn();
  const view = render(<Avatar imageUrl="first.png" loading="loading.png" alt="Ada" onError={failed} onLoad={loaded} />);
  const first = view.container.querySelector<HTMLImageElement>('img[src="first.png"]')!;
  expect(first.style.display).toBe("none");
  fireEvent.error(first);
  expect(failed).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("img", {name:"Ada"}).tagName).toBe("SPAN");
  view.rerender(<Avatar imageUrl="second.png" lazy alt="Ada" onLoad={loaded} onError={failed} />);
  const second = screen.getByRole("img", {name:"Ada"});
  expect(second.getAttribute("loading")).toBe("lazy");
  fireEvent.load(first);
  expect(loaded).not.toHaveBeenCalled();
  fireEvent.load(second);
  expect(loaded).toHaveBeenCalledTimes(1);
  expect(view.container.querySelector(".mp-avatar__image-icon")).toBeNull();
});
it("isolates portaled trigger actions from the avatar's native click and keyboard handlers", () => {
  const click = vi.fn();
  const keyDown = vi.fn();
  const apply = vi.fn();
  render(<Avatar triggerAriaLabel="Edit reviewer" onClick={click} onKeyDown={keyDown}
    triggerIcon={<><span aria-hidden>+</span>{createPortal(
      <button type="button" onClick={apply}>Apply initials</button>,
      document.body,
    )}</>}>AD</Avatar>);

  const action = screen.getByRole("button", {name: "Apply initials"});
  fireEvent.keyDown(action, {key: "Enter"});
  fireEvent.click(action);
  expect(apply).toHaveBeenCalledOnce();
  expect(click).not.toHaveBeenCalled();
  expect(keyDown).not.toHaveBeenCalled();

  const avatar = screen.getByRole("button", {name: "Edit reviewer"});
  fireEvent.keyDown(avatar, {key: "Enter"});
  expect(click).toHaveBeenCalledOnce();
  expect(keyDown).toHaveBeenCalledOnce();
});

it("gives a decorative trigger keyboard activation and leaves a nested native control in charge", async () => {
  const click = vi.fn();
  const view = render(<Avatar triggerAriaLabel="Edit" triggerIcon={<span>+</span>} onClick={click}>AD</Avatar>);
  const avatar = screen.getByRole("button", {name:"Edit"});
  fireEvent.keyDown(avatar, {key:" "});
  expect(click).toHaveBeenCalledTimes(1);
  view.rerender(<Avatar triggerIcon={<button>Choose photo</button>} onClick={click}>AD</Avatar>);
  await waitFor(() => expect(avatar.hasAttribute("role")).toBe(false));
  const child = screen.getByRole("button", {name:"Choose photo"});
  fireEvent.keyDown(child, {key:"Enter"});
  expect(click).toHaveBeenCalledTimes(1);
  fireEvent.click(child);
  expect(click).toHaveBeenCalledTimes(2);
});
it("fits long text and reclassifies a picture supplied as children", async () => {
  const view = render(<Avatar size="48" shape="square">Long initials</Avatar>);
  const text = screen.getByText("Long initials");
  const root = text.parentElement!;
  expect(root.style.fontSize).toBe("24px");
  Object.defineProperty(root, "offsetWidth", {value:48});
  Object.defineProperty(text, "scrollWidth", {value:88});
  fireEvent(window, new Event("resize"));
  expect(text.style.transform).toBe("scale(0.5)");
  view.rerender(<Avatar><picture><img alt="Profile" /></picture></Avatar>);
  await waitFor(() => expect(text.className).toBe("mp-avatar__image"));
  expect(text.style.transform).toBe("");
});

it("falls back for empty image slots and retries a previously failed URL after switching sources", () => {
  const failed = vi.fn();
  const loaded = vi.fn();
  const view = render(<Avatar imageUrl="a.png" alt="Ada" error="fallback.png"
    errorContent={<>{false}</>} onError={failed}>{false}</Avatar>);
  const main = () => view.container.querySelector<HTMLImageElement>('img[src="a.png"]')!;
  expect(view.container.querySelector("svg")).toBeTruthy();
  fireEvent.error(main());
  const fallback = screen.getByRole("img", {name: "Ada"});
  expect(fallback.getAttribute("src")).toBe("fallback.png");
  fireEvent.error(fallback);
  expect(failed).toHaveBeenCalledTimes(1);
  view.rerender(<Avatar imageUrl="b.png" errorContent={0} />);
  fireEvent.error(view.container.querySelector("img")!);
  expect(screen.getByText("0")).toBeTruthy();
  view.rerender(<Avatar imageUrl="a.png" loading="pending.png" onLoad={loaded} />);
  expect(view.container.querySelector('img[src="pending.png"]')).toBeTruthy();
  fireEvent.load(main());
  expect(loaded).toHaveBeenCalledTimes(1);
  expect(main().style.display).toBe("");
  expect(view.container.querySelector('img[src="pending.png"]')).toBeNull();
});

it("inherits the avatar color only for button triggers without an explicit color", () => {
  const icon = <span data-testid="edit-icon">+</span>;
  const tree = (type: "button" | "overlay", color?: string) =>
    <Avatar color="teal" triggerType={type} triggerIcon={icon} triggerIconStyle={{color}}>A</Avatar>;
  const view = render(tree("button"));
  const trigger = screen.getByTestId("edit-icon").parentElement!;
  expect(trigger.style.color).toBe("teal");
  view.rerender(tree("button", ""));
  expect(trigger.style.color).toBe("teal");
  view.rerender(tree("button", "purple"));
  expect(trigger.style.color).toBe("purple");
  view.rerender(tree("overlay"));
  expect(trigger.style.color).toBe("");
  view.rerender(tree("overlay", "purple"));
  expect(trigger.style.color).toBe("purple");
});

it("exposes one named image while a lazy source uses an image placeholder", () => {
  const view = render(<Avatar imageUrl="photo.png" loading="pending.png" alt="Reviewer" lazy />);
  const primary = view.container.querySelector<HTMLImageElement>('img[src="photo.png"]')!;
  const placeholder = screen.getByRole("img", {name:"Reviewer"});
  expect(placeholder.getAttribute("src")).toBe("pending.png");
  expect(primary.getAttribute("loading")).toBe("lazy");
  expect(primary.style.display).not.toBe("none");
  fireEvent.load(primary);
  expect(screen.getByRole("img", {name:"Reviewer"})).toBe(primary);
  expect(placeholder.isConnected).toBe(false);
});
