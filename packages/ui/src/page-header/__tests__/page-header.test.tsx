import { createPortal } from "react-dom";
import { LocaleProvider } from "../../locale-provider";
import { createRef } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { PageHeader } from "../index";

afterEach(cleanup);
it("keeps wrapper attributes and omits the heading when only surrounding regions exist", () => {
  const ref = createRef<HTMLDivElement>();
  const view = render(<PageHeader ref={ref} id="project" aria-label="Details"
    header="Before" footer="After">Content</PageHeader>);
  expect(screen.getByLabelText("Details")).toBe(ref.current);
  expect(ref.current?.id).toBe("project");
  expect(view.container.querySelector("header")).toBeNull();
  expect(ref.current?.textContent).toBe("BeforeContentAfter");
  view.rerender(<PageHeader header="Before" avatar="Avatar" title={<strong>Project</strong>}
    subtitle="Plan" extra={0} footer="After">Content</PageHeader>);
  expect(view.container.querySelector("header")?.textContent).toBe("AvatarProjectPlan0");
  expect(view.container.querySelector("strong")?.textContent).toBe("Project");
});

it("labels the native back button independently and emits the originating click", () => {
  const back = vi.fn();
  const view = render(<PageHeader showBack back={<i aria-hidden="true" />} onBack={back} />);
  const button = screen.getByRole("button");
  expect(button.getAttribute("aria-label")).toBeTruthy();
  expect(button.getAttribute("type")).toBe("button");
  view.rerender(<PageHeader showBack backButtonAriaLabel="Back to projects" onBack={back} />);
  fireEvent.click(screen.getByRole("button", {name: "Back to projects"}));
  expect(back.mock.calls[0][0].target).toBe(button);
  expect(button.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
});

it("updates the built-in button name when the current locale message changes", () => {
  const tree = (label: string) => <LocaleProvider locale="en-US" messages={{"en-US": {"common.back": label}}}><PageHeader showBack /></LocaleProvider>;
  const view = render(tree("Previous page"));
  const button = screen.getByRole("button", {name: "Previous page"});
  view.rerender(tree("返回上一页"));
  expect(screen.getByRole("button", {name: "返回上一页"})).toBe(button);
});

it("does not invoke back from custom content portalled outside the native button", () => {
  const back = vi.fn(), external = vi.fn();
  render(<PageHeader showBack backButtonAriaLabel="Return to projects" onBack={back}
    back={<><span>Return icon</span>{createPortal(<button onClick={external}>External action</button>, document.body)}</>} />);
  fireEvent.click(screen.getByRole("button", {name: "External action"}));
  expect(external).toHaveBeenCalledTimes(1);
  expect(back).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("Return icon"));
  expect(back).toHaveBeenCalledTimes(1);
});
