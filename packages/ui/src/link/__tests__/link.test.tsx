import { createPortal } from "react-dom";
import { createRef } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Link, linkProps } from "../index";
afterEach(cleanup);

it("restores native link attributes and activation after loading or disabling", () => {
  const click = vi.fn((event: {preventDefault(): void}) => event.preventDefault());
  const ref = createRef<HTMLAnchorElement>();
  const tree = (loading: boolean, disabled: boolean) => <Link ref={ref} onClick={click} href="/guide" target="_blank"
    rel="noopener" tabIndex={3} loading={loading} disabled={disabled} icon={<span>Symbol</span>}>Guide</Link>;
  const view = render(tree(true,false));
  const link = screen.getByRole("link",{name:"Guide"});
  expect(ref.current).toBe(link);
  for (const [loading,disabled] of [[true,false],[false,true]]) {
    view.rerender(tree(loading,disabled));
    expect(link.hasAttribute("href") || link.hasAttribute("target") || link.hasAttribute("rel")).toBe(false);
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(link.getAttribute("aria-busy")).toBe(loading ? "true" : null);
    expect(link.tabIndex).toBe(-1);
    expect(fireEvent.click(link)).toBe(false);
    expect(click).not.toHaveBeenCalled();
    expect(!!screen.queryByText("Symbol")).toBe(!loading);
  }
  view.rerender(tree(false,false));
  expect(link.getAttribute("href")).toBe("/guide");
  expect(link.tabIndex).toBe(3);
  expect(link.getAttribute("rel")).toBe("noopener");
  expect(link.getAttribute("target")).toBe("_blank");
  fireEvent.click(link);
  expect(click).toHaveBeenCalledTimes(1);
});

it("keeps custom semantics without a destination and applies size, status and underline", () => {
  render(<Link disabled role="note" size="xl" status="danger" underline="always" hoverable>Unavailable</Link>);
  const anchor = screen.getByRole("note");
  expect(anchor.className).toContain("--size-xl");
  expect(anchor.className).toContain("--status-danger");
  expect(anchor.className).toContain("--underline-always");
  expect(anchor.className).not.toContain("--hoverless");
});

it("exposes and applies development checks for size, status and underline", () => {
  for (const size of ["xs","sm","md","lg","xl"]) expect(linkProps.size.validator(size)).toBe(true);
  for (const status of ["default","primary","secondary","tertiary","info","success","warning","danger"])
    expect(linkProps.status.validator(status)).toBe(true);
  for (const underline of ["always","hover","none"]) expect(linkProps.underline.validator(underline)).toBe(true);
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  try {
    render(<Link size={"invalid" as never} status={"invalid" as never} underline={"invalid" as never}>Guide</Link>);
    for (const key of ["size","status","underline"])
      expect(warn).toHaveBeenCalledWith(`[Link] Invalid ${key}: invalid`);
  } finally { warn.mockRestore(); }
});

it("applies configured navigation, icon and busy state with per-link overrides", () => {
  Link.setPropsDefaults({
    href: "/guide", target: "_blank", rel: "noopener", hoverable: true,
    icon: <span>Guide icon</span>, loading: true, disabled: true,
  });
  try {
    const view = render(<Link>Guide</Link>);
    const link = screen.getByRole("link", {name: "Guide"});
    expect(link.getAttribute("aria-busy")).toBe("true");
    expect(link.hasAttribute("href")).toBe(false);
    view.rerender(<Link loading={false}>Guide</Link>);
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(screen.getByText("Guide icon")).toBeTruthy();
    view.rerender(<Link loading={false} disabled={false}>Guide</Link>);
    expect(link.getAttribute("href")).toBe("/guide");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener");
    expect(link.className).not.toContain("--hoverless");
  } finally {
    Link.setPropsDefaults({href: undefined, target: undefined, rel: undefined, hoverable: undefined,
      icon: undefined, loading: undefined, disabled: undefined});
  }
});

it("leaves clicks in portalled descendants independent of the link and its blocked state", () => {
  const click = vi.fn();
  const container = document.createElement("div");
  document.body.appendChild(container);
  const draw = (disabled: boolean) => <Link href="/guide" disabled={disabled} onClick={click}>
    Guide
    {createPortal(<button type="button">External action</button>, container)}
  </Link>;
  const view = render(draw(false));
  try {
    const external = screen.getByRole("button", {name:"External action"});
    expect(fireEvent.click(external)).toBe(true);
    expect(click).not.toHaveBeenCalled();

    view.rerender(draw(true));
    expect(fireEvent.click(external)).toBe(true);
    expect(fireEvent.click(screen.getByRole("link", {name:"Guide"}))).toBe(false);
    expect(click).not.toHaveBeenCalled();
  } finally {
    view.unmount();
    container.remove();
  }
});
