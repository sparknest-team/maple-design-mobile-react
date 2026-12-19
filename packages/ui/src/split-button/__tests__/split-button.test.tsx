import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { MenuOption } from "../../menu";
import { SplitButton, type SplitButtonInstance } from "../index";

afterEach(cleanup);
it("submits the primary action through its external form while keeping the menu independent", () => {
  const submit = vi.fn(), clicked = vi.fn(), opened = vi.fn();
  const tree = (loading: boolean) => <>
    <form id="export-form" onSubmit={event => {
      event.preventDefault();
      const submitter = (event.nativeEvent as SubmitEvent).submitter;
      submit(submitter, Array.from(new FormData(event.currentTarget, submitter)));
    }}>
      <input name="format" defaultValue="PDF" />
    </form>
    <SplitButton buttonProps={{
      form: "export-form", htmlType: "submit", name: "action", value: "export", loading,
    }} triggerButtonProps={{ "aria-label": "More exports" }}
      content={<MenuOption value="pdf">PDF</MenuOption>}
      onClick={clicked} onOpenChange={opened}>Export</SplitButton>
  </>;
  const view = render(tree(true));
  const primary = screen.getByRole("button", { name: "Export" });
  const secondary = screen.getByRole("button", { name: "More exports" });
  fireEvent.click(primary);
  expect(submit).not.toHaveBeenCalled();
  expect(clicked).not.toHaveBeenCalled();

  fireEvent.click(secondary);
  expect(opened).toHaveBeenCalledExactlyOnceWith(true);
  expect(submit).not.toHaveBeenCalled();

  view.rerender(tree(false));
  fireEvent.click(primary);
  expect(clicked).toHaveBeenCalledOnce();
  expect(submit.mock.calls).toEqual([[primary, [["format", "PDF"], ["action", "export"]]]]);
});

it("closes an open menu when the secondary button is disabled", async () => {
  const changed = vi.fn();
  const tree = (locked: boolean) => <SplitButton onOpenChange={changed}
    triggerButtonProps={{ disabled: locked, "aria-label": "More exports" }}
    content={<MenuOption value="pdf">PDF</MenuOption>}>Export</SplitButton>;
  const view = render(tree(false));
  const trigger = screen.getByRole("button", { name: "More exports" });
  fireEvent.click(trigger);
  expect(await screen.findByRole("menuitem", { name: "PDF" })).toBeTruthy();

  view.rerender(tree(true));
  expect(changed.mock.calls).toEqual([[true], [false]]);
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  view.rerender(tree(false));
  expect(screen.queryByRole("menuitem", { name: "PDF" })).toBeNull();
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(changed).toHaveBeenCalledTimes(2);
});

it("routes primary and secondary actions independently and restores trigger focus", async () => {
  const click = vi.fn(), native = vi.fn(), select = vi.fn(), changed = vi.fn();
  render(<SplitButton buttonProps={{onClick: native}} onClick={click} onOpenChange={changed}
    triggerButtonProps={{"aria-label":"More exports"}} content={<MenuOption value="pdf">PDF</MenuOption>}
    onSelect={select}>Export</SplitButton>);
  fireEvent.click(screen.getByRole("button", {name: "Export"}));
  expect(native).toHaveBeenCalledTimes(1);
  expect(click).toHaveBeenCalledTimes(1);
  const trigger = screen.getByRole("button", {name: "More exports"});
  fireEvent.keyDown(trigger, {key:"ArrowDown"});
  const option = await screen.findByRole("menuitem", {name: "PDF"});
  await waitFor(() => expect(document.activeElement).toBe(option));
  fireEvent.click(option);
  expect(select).toHaveBeenCalledWith("pdf", expect.objectContaining({value:"pdf"}), expect.anything());
  expect(changed.mock.calls).toEqual([[true],[false]]);
  expect(click).toHaveBeenCalledTimes(1);
  expect(document.activeElement).toBe(trigger);
});

it("honors controlled state, independently disabled actions and a labelledby trigger", () => {
  const ref = createRef<SplitButtonInstance>(), changed = vi.fn();
  const tree = (open: boolean, locked: boolean) => <><span id="more">Other exports</span>
    <SplitButton ref={ref} open={open} onOpenChange={changed} buttonProps={{disabled:true}}
      triggerButtonProps={{disabled:locked, "aria-labelledby":"more"}}
      icon={expanded => expanded ? "−" : "+"}>Export</SplitButton></>;
  const view = render(tree(false, true));
  const trigger = screen.getByRole("button", {name: "Other exports"});
  expect(trigger.hasAttribute("aria-label")).toBe(false);
  expect(screen.getByRole("button", {name: "Export"}).hasAttribute("disabled")).toBe(true);
  const openMenu = ref.current!.open;
  act(() => openMenu());
  expect(changed).not.toHaveBeenCalled();
  view.rerender(tree(false, false));
  act(() => openMenu());
  expect(changed).toHaveBeenCalledExactlyOnceWith(true);
  view.rerender(tree(false, true));
  act(() => openMenu());
  expect(changed).toHaveBeenCalledOnce();
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  view.rerender(tree(true, false));
  expect(trigger.textContent).toBe("−");
  act(() => { ref.current!.resize(); ref.current!.close(); });
  expect(changed).toHaveBeenLastCalledWith(false);
});

it.each(["default", "standard", "tonal", "outline", "text"] as const)("passes the %s variant and shape to both buttons", variant => {
  const view = render(<SplitButton variant={variant} shape="pill">Export</SplitButton>);
  const group = view.container.querySelector(".mp-split-button")!;
  expect(group.classList.contains("mp-button-group--shape-pill")).toBe(true);
  const buttons = screen.getAllByRole("button");
  expect(buttons).toHaveLength(2);
  for (const button of buttons) {
    expect(button.classList.contains("mp-button--variant-" + variant)).toBe(true);
    expect(button.classList.contains("mp-button--shape-pill")).toBe(true);
  }
  expect(buttons[1].querySelector("svg.mp-svg-icon")?.getAttribute("aria-hidden")).toBe("true");
  view.rerender(<SplitButton variant={variant} icon={<span>+</span>}>Export</SplitButton>);
  expect(buttons[1].querySelector("svg")).toBeNull();
});

it("keeps disabled outline/standard borders neutral and yields partial-disabled seams to enabled buttons", async () => {
  const [{ readFile }, path, { createRequire }] = await Promise.all([
    import("node:fs/promises"),
    import("node:path"),
    import("node:module"),
  ]);
  const less = createRequire(import.meta.url)("less") as {
    render(input: string, options?: { filename?: string }): Promise<{ css: string }>;
  };
  const buttonLess = path.resolve(import.meta.dirname, "../../button/style/index.less");
  const { css: buttonCss } = await less.render(await readFile(buttonLess, "utf8"), { filename: buttonLess });
  expect(buttonCss).toMatch(/\.mp-button--status-default\s*\{[^}]*--mp-internal-button-outline-border-color:\s*var\(--mp-button-outline-border-color\)/);
  expect(buttonCss).toMatch(/\.mp-button--status-default\s*\{[^}]*--mp-internal-button-disabled-standard-border-color:\s*var\(--mp-sys-color-border-default\)/);
  expect(buttonCss).not.toContain(".mp-button--status-default:not(.mp-button--disabled)");
  expect(buttonCss).toMatch(/\.mp-button--variant-outline\s*\{[^}]*border-color:\s*var\(--mp-internal-button-outline-border-color\)/);
  expect(buttonCss).toMatch(/\.mp-button--variant-standard\s*\{[^}]*border-color:\s*var\(--mp-internal-button-standard-border-color\)/);
  expect(buttonCss).toContain(".mp-button__border");
  expect(buttonCss).toContain(".mp-button__border-state");
  expect(buttonCss).toContain("margin-left: calc(-1 * var(--mp-internal-button-border-width));");
  expect(buttonCss).toContain("border-right-color: transparent;");
});
