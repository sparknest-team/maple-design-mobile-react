import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Form } from "../../form";
import { Section } from "../index";

afterEach(cleanup);
it("links each section to its own heading and description and respects explicit ARIA", () => {
  const view = render(<><Section title="Shipping" description="Delivery" headingLevel={2} />
    <Section title="Billing" headingLevel={3} /></>);
  const shipping = screen.getByRole("region", {name: "Shipping"});
  const id = shipping.id;
  expect(id).toBeTruthy();
  expect(shipping.getAttribute("aria-labelledby")).toBe(screen.getByRole("heading", {level:2}).id);
  expect(shipping.getAttribute("aria-describedby")).toBe(screen.getByText("Delivery").id);
  expect(screen.getByRole("region", {name: "Billing"}).id).not.toBe(id);
  view.rerender(<><Section title="Changed" aria-labelledby="source" aria-describedby="hint" />
    <span id="source">Manual</span><span id="hint">Help</span></>);
  expect(screen.getByRole("region", {name: "Manual"}).id).toBe(id);
  expect(screen.getByRole("region", {name: "Manual"}).getAttribute("aria-describedby")).toBe("hint");
});

it("updates form layout, marker placement and variant without empty body wrappers", () => {
  const view = render(<Form layout="inline"><Section id="ship" title="Shipping" description={0} size="lg"
    status="success" variant="tonal" showMarker markerPlacement="section">Street</Section></Form>);
  const section = screen.getByRole("region", {name: "Shipping"});
  expect(section.classList.contains("mp-section--form")).toBe(true);
  expect(section.classList.contains("mp-section--tonal")).toBe(true);
  expect(section.classList.contains("mp-section--size-lg")).toBe(true);
  expect(section.classList.contains("mp-section--success")).toBe(true);
  expect(section.querySelector(".mp-section__surface--marked")).toBeTruthy();
  expect(screen.getByText("Street").classList.contains("mp-section__content--inline")).toBe(true);
  expect(screen.getByText("0").id).toBe("ship-description");
  view.rerender(<Form layout="vertical"><Section title="Other" showMarker><>{false}</></Section></Form>);
  expect(view.container.querySelector(".mp-section__label--marked")).toBeTruthy();
  expect(view.container.querySelector(".mp-section__surface--marked")).toBeNull();
  expect(view.container.querySelector(".mp-section__content")).toBeNull();
  view.rerender(<Section>Standalone</Section>);
  expect(view.container.querySelector(".mp-section--form, .mp-section__header")).toBeNull();
  expect(screen.getByText("Standalone")).toBeTruthy();
});

it("keeps the body for explicit text when it becomes empty and removes it when omitted", () => {
  const view = render(<Section title="Shipment"><>{"Draft note"}</></Section>);
  const region = screen.getByRole("region", {name: "Shipment"});
  const body = region.querySelector(".mp-section__content");
  expect(body?.textContent).toBe("Draft note");
  view.rerender(<Section title="Shipment"><>{""}</></Section>);
  expect(region.querySelector(".mp-section__content")).toBe(body);
  expect(body?.textContent).toBe("");
  view.rerender(<Section title="Shipment"><>{false}</></Section>);
  expect(region.querySelector(".mp-section__content")).toBeNull();
});

it("toggles mp-section--flush modifier when flush is enabled", () => {
  const view = render(<Section title="Security" variant="outline">Body</Section>);
  const region = screen.getByRole("region", { name: "Security" });
  expect(region.classList.contains("mp-section--flush")).toBe(false);
  view.rerender(<Section title="Security" variant="outline" flush>Body</Section>);
  expect(region.classList.contains("mp-section--flush")).toBe(true);
});
