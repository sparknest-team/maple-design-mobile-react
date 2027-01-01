import { createPortal } from "react-dom";
import { afterEach, expect, it, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { Loading, LoadingOverlay } from "../index";

afterEach(cleanup);
it("announces the standalone loading state and respects radius and explicit tips", () => {
  const view = render(<Loading size={20} radius="1.25em" />);
  const status = screen.getByRole("status");
  expect(status.getAttribute("aria-live")).toBe("polite");
  expect(status.getAttribute("aria-atomic")).toBe("true");
  expect(status.textContent).toContain("加载中");
  expect(status.querySelector<HTMLElement>(".mp-loading__circle-block")?.style.width).toBe("2.5em");
  view.rerender(<Loading hideIcon tip="Saving" />);
  expect(status.textContent).toBe("Saving");
  expect(status.querySelector("svg")).toBeNull();
});
it("preserves child content and exposes busy only while its overlay is visible", () => {
  const view = render(<Loading><input defaultValue="draft" /></Loading>);
  const field = screen.getByRole("textbox");
  expect(screen.queryByRole("status")).toBeNull();
  view.rerender(<Loading loading type="rect" size={32}><input defaultValue="draft" /></Loading>);
  expect(screen.getByRole("textbox")).toBe(field);
  expect(field.closest("[aria-busy=true]")).toBeTruthy();
  expect(view.container.querySelectorAll(".mp-loading__rect-item")).toHaveLength(8);
  view.rerender(<Loading><input defaultValue="draft" /></Loading>);
  expect(field.closest("[aria-busy]")).toBeNull();
  expect(view.container.querySelector(".mp-loading__content-overlay")).toBeNull();
});

it("moves an overlay between its host and document, preserves nodes and balances shared locks", () => {
  const host = document.createElement("div");
  host.style.position = "static";
  host.setAttribute("aria-busy", "false");
  const existing = document.createElement("span");
  host.append(existing);
  document.body.append(host);
  const click = vi.fn();
  try {
    const tree = (fullscreen: boolean, second = false) => <div onClick={click}>
      <LoadingOverlay host={host} loading fullscreen={fullscreen} tip="Wait" background="red" />
      {second && <LoadingOverlay host={host} loading fullscreen tip="Also pending" />}
    </div>;
    const view = render(tree(false));
    expect(host.contains(screen.getByText("Wait"))).toBe(true);
    expect(host.classList.contains("mp-loading-parent--relative")).toBe(true);
    fireEvent.click(screen.getByText("Wait"));
    expect(click).not.toHaveBeenCalled();
    view.rerender(tree(true, true));
    expect(host.contains(screen.getByText("Wait"))).toBe(false);
    expect(host.classList.contains("mp-loading-parent--relative")).toBe(false);
    expect(document.body.classList.contains("mp-loading-parent--hidden")).toBe(true);
    view.rerender(tree(true));
    expect(document.body.classList.contains("mp-loading-parent--hidden")).toBe(true);
    view.unmount();
    expect(host.getAttribute("aria-busy")).toBe("false");
    expect(document.body.classList.contains("mp-loading-parent--hidden")).toBe(false);
    expect(host.firstChild).toBe(existing);
  } finally {host.remove();}
});

it("replaces the animation when its type changes while keeping wrapped content mounted", () => {
  const sample = (type: "wave" | "cube") => <Loading loading type={type}><input defaultValue="draft" /></Loading>;
  const view = render(sample("wave"));
  const wave = view.container.querySelector(".mp-loading__wave")!;
  const input = screen.getByRole("textbox");
  view.rerender(sample("cube"));
  expect(wave.isConnected).toBe(false);
  expect(view.container.querySelectorAll(".mp-loading__cube-item")).toHaveLength(4);
  expect(screen.getByRole("textbox")).toBe(input);
});

it("allows clicks on portaled tip content outside the overlay while blocking the overlay itself", () => {
  const host = document.createElement("article");
  document.body.append(host);
  const open = vi.fn();
  try {
    render(<LoadingOverlay host={host} loading tip={<span>Refreshing
      {createPortal(<button onClick={open}>View details</button>, document.body)}
    </span>} />);
    expect(fireEvent.click(screen.getByRole("button", { name: "View details" }))).toBe(true);
    expect(open).toHaveBeenCalledOnce();
    expect(fireEvent.click(screen.getByText("Refreshing"))).toBe(false);
  } finally {
    host.remove();
  }
});

it("locks documentElement during fullscreen loading when page scrolling lives on html", () => {
  const root = document.documentElement;
  const rootStyle = root.style.cssText;
  const host = document.createElement("div");
  document.body.append(host);
  root.style.cssText = "overflow-x: hidden; overflow-y: auto;";
  try {
    const view = render(
      <>
        <LoadingOverlay host={host} loading fullscreen tip="First" />
        <LoadingOverlay host={host} loading fullscreen tip="Second" />
      </>,
    );
    expect(root.style.overflow).toBe("hidden");
    expect(document.body.classList.contains("mp-loading-parent--hidden")).toBe(true);
    view.rerender(<LoadingOverlay host={host} loading fullscreen tip="First" />);
    expect(root.style.overflow).toBe("hidden");
    view.unmount();
    expect(root.style.overflowX).toBe("hidden");
    expect(root.style.overflowY).toBe("auto");
    expect(document.body.classList.contains("mp-loading-parent--hidden")).toBe(false);
  } finally {
    host.remove();
    root.style.cssText = rootStyle;
  }
});
