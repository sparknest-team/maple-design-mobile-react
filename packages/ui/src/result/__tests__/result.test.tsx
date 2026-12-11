import { createRef } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Result, resultStatuses } from "../index";
afterEach(cleanup);

it("renders all nine graphics, uses the image size and keeps decorative SVGs out of the accessibility tree", () => {
  const ref = createRef<HTMLDivElement>();
  const view = render(<Result ref={ref}/>);
  for (const status of resultStatuses) {
    view.rerender(<Result status={status} ref={ref} imageSize="96" title="Status" animation={false}/>);
    const svg = ref.current!.querySelector("svg")!;
    expect(svg.closest('[aria-hidden="true"]')).toBeTruthy();
    expect(svg.parentElement!.className).toContain("__" + status);
    expect(svg.parentElement!.className).not.toContain("--animated");
    expect(svg.parentElement!.getAttribute("style")).toContain("96px");
  }
});

it("scopes SVG references per instance, including when the illustration changes", () => {
  const view = render(<><Result status="500"/><Result status="500"/><Result status="403"/></>);
  const ids = Array.from(view.container.querySelectorAll("svg [id]"), node => node.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const svg of view.container.querySelectorAll("svg")) {
    const definitions = new Set([...svg.querySelectorAll("[id]")].map(node => node.id));
    const references: string[] = [];
    for (const node of svg.querySelectorAll("[clip-path],[style]")) {
      const reference = /url\(["']?#([^"')]+)/.exec((node.getAttribute("clip-path") ?? "") + (node.getAttribute("style") ?? ""));
      if (reference) references.push(reference[1]);
    }
    expect(references.length).toBeGreaterThan(0);
    expect(references.every(id => definitions.has(id))).toBe(true);
  }
});

it("gives custom icons their normalized size and preserves interactive slot content", () => {
  const click = vi.fn();
  render(<Result imageSize="3rem" icon={({size}) => <span role="img" aria-label={size}/>}
    title={<h2>Updated</h2>} subtitle="Complete" extra={<button onClick={click}>Continue</button>}>Receipt</Result>);
  expect(screen.getByRole("img",{name:"3rem"}).closest('[aria-hidden="true"]')).toBeNull();
  expect(screen.getByRole("heading",{name:"Updated"})).toBeTruthy();
  expect(screen.getByText("Receipt")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Continue"}));
  expect(click).toHaveBeenCalledTimes(1);
});
