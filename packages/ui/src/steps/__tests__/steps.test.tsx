import { createPortal } from "react-dom";
import { LocaleProvider } from "../../locale-provider";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, render, fireEvent } from "@testing-library/react";
import { Steps, Step, type StepProps } from "..";
afterEach(cleanup);
it("keeps a single tab stop and navigates RTL without selecting until activation", () => {
  const change = vi.fn();
  const view = render(
    <Steps dir="rtl" value={0} changeable onChange={change}>
      <Step title="First" />
      <Step disabled title="Locked" />
      <Step title="Last" />
    </Steps>,
  );
  const [first, locked, last] = view.getAllByRole("button");
  first.focus();
  fireEvent.keyDown(first, { key: "ArrowLeft" });
  expect(document.activeElement).toBe(last);
  expect(last.tabIndex).toBe(0);
  expect(locked.tabIndex).toBe(-1);
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(last, { key: "Enter" });
  expect(change.mock.calls[0].slice(0, 2)).toEqual([2, 0]);
  expect(first.getAttribute("aria-current")).toBe("step");
  fireEvent.click(locked);
  expect(change).toHaveBeenCalledTimes(1);
});
it("numbers wrapped steps across fragments and decorations and exposes status to renderers", () => {
  const Wrapped = (props: StepProps) => <Step {...props} />;
  const view = render(
    <Steps defaultValue={1} type="dot" orientation="vertical" errorIcon="!">
      <>
        <Step title="Received" />
        <span>Decoration</span>
      </>
      <Wrapped
        status="error"
        title={({ index, status }) => index + " " + status}
      />
    </Steps>,
  );
  const [first, last] = view.getAllByRole("listitem");
  expect(first.className).toContain("-next-error");
  expect(last.textContent).toBe("1 error");
  expect(last.getAttribute("aria-current")).toBe("step");
  expect(first.querySelector('[class$="-tail"]')).toBeTruthy();
});
it.each([false, true])("uses the active step for consecutive activations (controlled=%s)", controlled => {
  const changed = vi.fn();
  const view = render(<Steps changeable value={controlled ? 0 : undefined}
    onChange={changed}>
    <Step title="First" /><Step title="Second" /><Step title="Third" />
  </Steps>);
  const [first, second, third] = view.getAllByRole("button");
  act(() => {
    fireEvent.click(second);
    fireEvent.keyDown(second, {key:"Enter"});
    fireEvent.keyDown(third, {key:" "});
    fireEvent.click(first);
  });
  expect(changed.mock.calls.map(([next, previous]) => [next, previous]))
    .toEqual(controlled ? [[1,0],[1,0],[2,0]] : [[1,0],[2,1],[0,2]]);
  expect(first.getAttribute("aria-current")).toBe("step");
});

it("keeps uncontrolled activation and label rendering when switching display modes", () => {
  const draw = (type: "arrow" | "navigation") => (
    <Steps type={type} orientation="vertical" changeable>
      <Step>A</Step>
      <Step>B</Step>
    </Steps>
  );
  const view = render(draw("arrow"));
  fireEvent.click(view.getByText("B"));
  view.rerender(draw("navigation"));
  expect(view.getByText("B").closest('[aria-current="step"]')).toBeTruthy();
  expect(view.getByRole("group").className).toContain("-horizontal");
});

it("uses configured Step defaults when the parent calculates tab stops and error connectors", () => {
  Step.setPropsDefaults({disabled: true, status: "error"});
  try {
    const view = render(<Steps changeable>
      <Steps.Step title="Locked" status="finish" />
      <Step title="Available" disabled={false} />
    </Steps>);
    const [locked, available] = view.getAllByRole("button");
    expect(locked.tabIndex).toBe(-1);
    expect(locked.getAttribute("aria-disabled")).toBe("true");
    expect(locked.className).toContain("-next-error");
    expect(available.tabIndex).toBe(0);
    fireEvent.click(available);
    expect(available.getAttribute("aria-current")).toBe("step");
  } finally {
    Steps.Step.setPropsDefaults({disabled: undefined, status: undefined});
  }
});

it("follows provider direction across a portal until an explicit DOM direction overrides it", () => {
  const changed = vi.fn();
  const tree = (dir: "rtl" | "ltr", local?: "rtl" | "ltr") => <LocaleProvider dir={dir}>
    {createPortal(<Steps changeable onChange={changed} dir={local}>
      <Step title="First" /><Step disabled title="Locked" /><Step title="Last" />
    </Steps>, document.body)}
  </LocaleProvider>;
  const view = render(tree("rtl"));
  const [first, , last] = view.getAllByRole("button");
  first.focus();
  fireEvent.keyDown(first, { key: "ArrowLeft" });
  expect(document.activeElement).toBe(last);
  view.rerender(tree("ltr"));
  fireEvent.keyDown(last, { key: "ArrowLeft" });
  expect(document.activeElement).toBe(first);
  view.rerender(tree("ltr", "rtl"));
  fireEvent.keyDown(first, { key: "ArrowLeft" });
  expect(document.activeElement).toBe(last);
  expect(changed).not.toHaveBeenCalled();
});

it("publishes the proposed value with the change event without changing an unaccepted model", () => {
  const events: unknown[][] = [];
  const view = render(<Steps changeable value={0}
    onChange={(next, previous, event) => events.push(["change", next, previous, event.type])}>
    <Step title="First" /><Step title="Second" />
  </Steps>);
  const [first,second] = view.getAllByRole("button");
  expect(events).toEqual([]);
  fireEvent.keyDown(second, {key:"Enter"});
  expect(events).toEqual([["change",1,0,"keydown"]]);
  expect(first.getAttribute("aria-current")).toBe("step");
  expect(second.hasAttribute("aria-current")).toBe(false);
  fireEvent.click(first);
  expect(events).toHaveLength(1);
});

it("keeps portalled step content independent of tab stops and step selection", () => {
  const change = vi.fn();
  const container = document.createElement("div");
  document.body.appendChild(container);
  const view = render(<Steps changeable onChange={change}>
    <Step title="First" />
    <Step title="Second" description={createPortal(<button type="button">Outside task</button>, container)} />
  </Steps>);
  try {
    const [first,second] = view.getAllByRole("button").filter(node=>node.hasAttribute("data-step-index"));
    const outside = view.getByRole("button",{name:"Outside task"});
    outside.focus();
    fireEvent.click(outside);
    expect(first.tabIndex).toBe(0);
    expect(second.tabIndex).toBe(-1);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(second);
    expect(change).toHaveBeenCalledOnce();
  } finally {
    view.unmount();
    container.remove();
  }
});

it("defaults horizontal contentPlacement to bottom on mobile while keeping vertical and arrow horizontal-labelled", () => {
  const view = render(<Steps><Step title="A" /><Step title="B" /></Steps>);
  expect(view.getByRole("list").classList.contains("mp-steps-label-vertical")).toBe(true);
  view.rerender(<Steps orientation="vertical"><Step title="A" /><Step title="B" /></Steps>);
  expect(view.getByRole("list").classList.contains("mp-steps-label-horizontal")).toBe(true);
  view.rerender(<Steps type="arrow"><Step title="A" /><Step title="B" /></Steps>);
  expect(view.getByRole("list").classList.contains("mp-steps-label-horizontal")).toBe(true);
});

it("renders 1-based visual marks for 0-based step indices and treats value=-1 as all waiting", () => {
  const view = render(<Steps value={-1}><Step title="A" /><Step title="B" /></Steps>);
  const items = view.getAllByRole("listitem");
  expect(items.map(el => el.getAttribute("data-step-index"))).toEqual(["0", "1"]);
  expect(items.map(el => el.querySelector(".mp-steps-icon")?.textContent)).toEqual(["1", "2"]);
  expect(items.every(el => el.classList.contains("mp-steps-item-wait"))).toBe(true);
});
