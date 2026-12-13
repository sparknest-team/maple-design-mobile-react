import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createPortal } from "react-dom";
import { Slider } from "../../slider";
import { Switch } from "../../switch";
import { Form } from "../index";
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it("applies responsive grid columns, item overrides and nested field IDs", () => {
  const view = render(<Form layout="horizontal" id="prefs" labelAlign="start" contentAlign="end"
    labelColProps={{span:6, md:4}} wrapperColProps={{span:18}} labelColStyle={{color:"red"}}>
    <Form.Item field="rows[0].value" label="First" contentClass="first-body"><input /></Form.Item>
    <Form.Item label="Second" labelColFlex="8rem" labelAlign="end" contentAlign="center" labelColStyle={{color:"blue"}}
      rowClass="second-row" required asteriskPosition="end"><input /></Form.Item>
    <Form.Item layout="vertical" label="Vertical"><input /></Form.Item>
  </Form>);
  const first = screen.getByText("First").parentElement!;
  expect(first.className).toContain("mp-col--span-6");
  expect(first.className).toContain("mp-col--span-md-4");
  expect(first.style.color).toBe("red");
  expect(first.style.justifyContent).toBe("flex-start");
  expect(view.container.querySelector("#prefs-rows_0_value")?.className).toContain("mp-col--span-18");
  expect(view.container.querySelector<HTMLElement>(".first-body")?.style.justifyContent).toBe("flex-end");
  const secondLabel = screen.getByText("Second");
  const second = secondLabel.parentElement!;
  expect(second.style.flex).toBe("0 0 8rem");
  expect(second.style.color).toBe("blue");
  expect(second.style.justifyContent).toBe("flex-end");
  const secondSymbol = secondLabel.querySelector("strong.mp-form-item__label-required-symbol");
  expect(secondSymbol?.querySelector("svg")).toBeTruthy();
  expect(secondLabel.lastElementChild).toBe(secondSymbol);
  expect(secondLabel.firstChild?.textContent).toBe("Second");
  expect(second.closest(".second-row")?.className).toContain("mp-row--nowrap");
  expect(screen.getByText("Vertical").parentElement!.className).not.toContain("mp-col--span-");
});

it("recomputes the common label width when items disappear or explicitly set their flex", () => {
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function(this: HTMLElement) {
    return this.tagName === "LABEL" ? (this.textContent ?? "").length * 10 : 0;
  });
  const tree = (mode: "auto" | "fixed" | "hidden") => <Form layout="horizontal" autoLabelWidth>
    <Form.Item label="Short"><input /></Form.Item>
    <Form.Item label="Long label" hideLabel={mode === "hidden"} labelColFlex={mode === "fixed" ? "6rem" : undefined}><input /></Form.Item>
  </Form>;
  const view = render(tree("auto"));
  const column = screen.getByText("Short").parentElement!;
  expect(column.style.flex).toBe("0 0 100px");
  view.rerender(tree("fixed"));
  expect(column.style.flex).toBe("0 0 50px");
  expect(screen.getByText("Long label").parentElement!.style.flex).toBe("0 0 6rem");
  view.rerender(tree("auto"));
  view.rerender(tree("hidden"));
  expect(column.style.flex).toBe("0 0 50px");
});

it("measures the tooltip button and keeps it independent of the native label and form submission", async () => {
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function(this: HTMLElement) {
    return this.tagName === "LABEL" ? 50 : this.tagName === "BUTTON" ? 18 : 0;
  });
  const submit = vi.fn();
  const rowClick = vi.fn();
  const tree = (hint?: string) => <Form layout="horizontal" autoLabelWidth onSubmit={submit}>
    <Form.Item label="Alerts" tooltip={hint} onClick={rowClick}><Switch /></Form.Item>
  </Form>;
  const view = render(tree("Notification details"));
  const trigger = screen.getByRole("button", {name:"Notification details"});
  const control = screen.getByRole("switch", {name:"Alerts"});
  const column = screen.getByText("Alerts").parentElement!;
  expect(column.style.flexBasis).toBe("68px");
  fireEvent.focus(trigger);
  const tip = await screen.findByRole("tooltip");
  expect(trigger.getAttribute("aria-describedby")).toBe(tip.id);
  fireEvent.keyDown(trigger, {key:"Escape"});
  await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  fireEvent.click(trigger);
  expect(control.getAttribute("aria-checked")).toBe("false");
  expect(rowClick).not.toHaveBeenCalled();
  expect(submit).not.toHaveBeenCalled();
  view.rerender(tree());
  expect(column.style.flexBasis).toBe("50px");
});

it("focuses the linked slider only for clicks in the native label path", () => {
  vi.useFakeTimers();
  const destination = document.createElement("aside");
  document.body.append(destination);
  try {
    const helpClick = vi.fn();
    render(<Form>
      <button type="button">Keep focus</button>
      <Form.Item htmlFor="delivery-distance" label={<>
        Delivery distance
        {createPortal(<span onClick={helpClick}>Mileage help</span>, destination)}
      </>}>
        <Slider id="delivery-distance" />
      </Form.Item>
    </Form>);
    const previous = screen.getByRole("button", {name:"Keep focus"});
    const slider = screen.getByRole("slider");
    const caption = screen.getByText("Delivery distance");

    act(() => previous.focus());
    fireEvent.click(screen.getByText("Mileage help"));
    act(() => vi.runOnlyPendingTimers());
    expect(helpClick).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(previous);

    fireEvent.click(caption);
    act(() => vi.runOnlyPendingTimers());
    expect(document.activeElement).toBe(slider);
  } finally {
    destination.remove();
    vi.useRealTimers();
  }
});

it("renders the required symbol markup and respects asteriskPosition, showColon, hideAsterisk and readPretty", () => {
  const view = render(
    <Form>
      <Form.Item label="Start required" required showColon extra="Note">
        <input />
      </Form.Item>
      <Form.Item label="End required" required asteriskPosition="end" showColon>
        <input />
      </Form.Item>
      <Form.Item label="Hidden asterisk" required hideAsterisk>
        <input />
      </Form.Item>
      <Form.Item label="Read pretty" required readPretty>
        <Switch />
      </Form.Item>
    </Form>,
  );

  expect(view.container.querySelector(".mp-form-item")?.classList.contains("mp--box")).toBe(true);
  expect(view.container.querySelector("[data-form-item-feedback]")).toBeTruthy();

  const startLabel = screen.getByText(/Start required/);
  const startSymbol = startLabel.querySelector("strong.mp-form-item__label-required-symbol");
  expect(startSymbol?.getAttribute("aria-hidden")).toBe("true");
  expect(startSymbol?.querySelector("svg")).toBeTruthy();
  expect(startLabel.firstElementChild).toBe(startSymbol);
  expect(startLabel.textContent).toBe("Start required:");

  const endLabel = screen.getByText(/End required/);
  const endSymbol = endLabel.querySelector("strong.mp-form-item__label-required-symbol");
  expect(endSymbol?.querySelector("svg")).toBeTruthy();
  expect(endLabel.childNodes[0]?.textContent).toBe("End required");
  expect(endLabel.childNodes[1]).toBe(endSymbol);
  expect(endLabel.childNodes[2]?.textContent).toBe(":");

  expect(screen.getByText("Hidden asterisk").querySelector(".mp-form-item__label-required-symbol")).toBeNull();
  expect(screen.getByText("Read pretty").querySelector(".mp-form-item__label-required-symbol")).toBeNull();
});
