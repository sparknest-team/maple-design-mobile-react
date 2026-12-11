import { createPortal } from "react-dom";
import { LocaleProvider } from "../../locale-provider";
import { createRef } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Rate, type RateInstance } from "../index";
import { Form, FormItem, type FormInstance } from "../../form";
afterEach(cleanup);
it("keeps hover separate from the accepted value and clears previews after keyboard proposals", () => {
  const change = vi.fn(),
    hover = vi.fn();
  render(<Rate value={1} allowHalf onChange={change} onHoverChange={hover} />);
  const root = screen.getByRole("slider"),
    item = root.children[3] as HTMLElement;
  vi.spyOn(item, "getBoundingClientRect").mockReturnValue(
    new DOMRect(10, 0, 30, 30),
  );
  fireEvent.mouseMove(item, { clientX: 15 });
  fireEvent.mouseMove(item, { clientX: 15 });
  expect(item.className).toContain("content-half");
  expect(root.getAttribute("aria-valuenow")).toBe("1");
  fireEvent.keyDown(root, { key: "ArrowRight" });
  expect(change.mock.calls).toEqual([[1.5]]);
  expect(hover.mock.calls).toEqual([[3.5], [0]]);
  expect(item.className).not.toContain("content-half");
});
it("uses the logical leading half and reverses horizontal keys in RTL, clearing only on repeated clicks", () => {
  const change = vi.fn();
  render(
    <Rate
      dir="rtl"
      defaultValue={1}
      allowHalf
      clearable
      emptyValue={() => null}
      onChange={change}
    />,
  );
  const root = screen.getByRole("slider"),
    item = root.children[2] as HTMLElement;
  vi.spyOn(item, "getBoundingClientRect").mockReturnValue(
    new DOMRect(10, 0, 30, 30),
  );
  fireEvent.click(item, { clientX: 35 });
  expect(change.mock.calls[0]).toEqual([2.5]);
  fireEvent.click(item, { clientX: 35 });
  expect(change.mock.calls[1]).toEqual([null]);
  fireEvent.keyDown(root, { key: "Home" });
  expect(change).toHaveBeenCalledTimes(2);
  fireEvent.keyDown(root, { key: "ArrowLeft" });
  expect(change.mock.calls[2]).toEqual([0.5]);
});
it("bounds allocation and keeps disabled and read-only states separate", () => {
  const ref = createRef<RateInstance>(),
    hover = vi.fn();
  const tree = (state: "free" | "readonly" | "disabled", count: number) => (
    <Rate
      ref={ref}
      disabled={state === "disabled"}
      readOnly={state === "readonly"}
      count={count}
      gap={0}
      defaultValue={99}
      onHoverChange={hover}
    />
  );
  const view = render(tree("free", 1001)),
    slider = screen.getByRole("slider");
  expect(slider.children).toHaveLength(5);
  expect((slider.firstChild as HTMLElement).style.marginInlineEnd).toBe("0px");
  fireEvent.mouseMove(slider.children[2]);
  view.rerender(tree("readonly", 2.8));
  expect(hover.mock.calls).toEqual([[3], [0]]);
  expect(slider.children).toHaveLength(2);
  act(() => ref.current!.focus());
  expect(document.activeElement).toBe(slider);
  fireEvent.keyDown(slider, { key: "Home" });
  expect(slider.getAttribute("aria-valuenow")).toBe("2");
  view.rerender(tree("disabled", 0.3));
  expect(slider.children).toHaveLength(1);
  expect(slider.hasAttribute("tabindex")).toBe(false);
});
it("exposes full versus partial character state and switches to five grading faces", () => {
  const renderSymbol = vi.fn(({ active }: { active: boolean }) => (
    <b>{String(active)}</b>
  ));
  const view = render(
    <Rate
      value={1.5}
      allowHalf
      character={renderSymbol}
      color={{ 2: "red", 5: "green" }}
    />,
  );
  const slider = screen.getByRole("slider");
  expect(renderSymbol.mock.calls[1][0]).toEqual({
    index: 1,
    value: 2,
    active: false,
  });
  expect((slider.children[1] as HTMLElement).style.color).toBe("red");
  view.rerender(<Rate grading value={3} count={99} character={renderSymbol} />);
  expect(slider.children).toHaveLength(5);
  expect(slider.querySelectorAll("svg")).toHaveLength(5);
});
it("keeps popup changes in the draft and renders an explicit empty read value", () => {
  const change = vi.fn(), update = vi.fn();
  const view = render(
    <Rate
      ariaLabel="Delivery"
      defaultValue={2}
      editMode="popup"
      onValueChange={update}
      onChange={change}
    />,
  );
  const trigger = screen.getByRole("button", { name: "Delivery" });
  fireEvent.click(trigger);
  fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  expect(change).not.toHaveBeenCalled();
  expect(update).not.toHaveBeenCalled();
  fireEvent.click(trigger);
  expect(screen.getByRole("slider").getAttribute("aria-valuenow")).toBe("2");
  fireEvent.keyDown(screen.getByRole("slider"), { key: "Home" });
  fireEvent.keyDown(screen.getByRole("dialog"), {
    key: "Enter",
    ctrlKey: true,
  });
  expect(change.mock.calls[0][0]).toBe(0);
  expect(update.mock.calls).toEqual([[0]]);
  expect(update.mock.invocationCallOrder[0]).toBeLessThan(change.mock.invocationCallOrder[0]);
  view.rerender(<Rate value={null} readPretty emptyText="Unrated" />);
  expect(screen.getByText("Unrated")).toBeTruthy();
});

it("warns on a count outside the rendering budget and supplies raw text to custom read content", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  try {
    const view = render(<Rate count="1000000000" />);
    expect(screen.getByRole("slider").children).toHaveLength(5);
    expect(warn).toHaveBeenCalled();
    const read = vi.fn(() => "Custom");
    view.rerender(
      <Rate value={null} readPretty emptyText="Unrated" renderRead={read} />,
    );
    expect(screen.getByText("Custom")).toBeTruthy();
    expect(read).toHaveBeenLastCalledWith(null, "");
  } finally {
    warn.mockRestore();
  }
});

it("associates only the explicitly targeted rating with the form label", () => {
  const ratings = (target?: string, name?: string) => (
    <FormItem label="Delivery" htmlFor={target}>
      <Rate id="speed" aria-label={name} /><Rate id="handling" />
    </FormItem>
  );
  const view = render(ratings("speed"));
  expect(screen.getByRole("slider", {name: "Delivery"}).id).toBe("speed");
  expect(screen.getByRole("slider", {name: ""}).id).toBe("handling");
  view.rerender(ratings("handling", "Speed"));
  expect(screen.getByRole("slider", {name: "Delivery"}).id).toBe("handling");
  expect(screen.getByRole("slider", {name: "Speed"}).id).toBe("speed");
  view.rerender(ratings("speed", ""));
  expect(screen.getAllByRole("slider", {name: ""})).toHaveLength(2);
  view.rerender(ratings());
  expect(screen.queryByRole("slider", {name: "Delivery"})).toBeNull();
});

it("keeps half-star hit testing, keyboard increments and the glyph aligned across a portal", async () => {
  const host = document.createElement("section");
  const mount = document.createElement("div");
  host.attachShadow({ mode: "open" }).append(mount);
  document.body.append(host);
  const change = vi.fn();
  const view = render(<LocaleProvider dir="rtl">
    {createPortal(<Rate value={1.5} allowHalf onChange={change} />, mount)}
  </LocaleProvider>);
  try {
    const slider = mount.querySelector<HTMLElement>('[role="slider"]')!;
    const item = slider.children[2] as HTMLElement;
    const halfIcon = slider.children[1].querySelector<HTMLElement>("[aria-hidden=true]")!;
    vi.spyOn(item, "getBoundingClientRect").mockReturnValue(new DOMRect(10, 0, 30, 30));
    fireEvent.keyDown(slider, { key: "ArrowLeft" });
    fireEvent.click(item, { clientX: 35 });
    expect(change.mock.calls).toEqual([[2], [2.5]]);
    expect(halfIcon.style.transform).toBe("scaleX(-1)");
    await act(async () => { host.dir = "ltr"; });
    fireEvent.keyDown(slider, { key: "ArrowLeft" });
    fireEvent.click(item, { clientX: 35 });
    expect(change.mock.calls.slice(2)).toEqual([[1], [3]]);
    expect(halfIcon.style.transform).toBe("");
  } finally {
    view.unmount();
    host.remove();
  }
});

it("keeps a portaled character action independent of hover, blur and rating changes", () => {
  const changed = vi.fn(), hovered = vi.fn(), opened = vi.fn();
  render(<Rate defaultValue={1} onChange={changed} onHoverChange={hovered}
    character={({ value }) => <>
      <span>Star {value}</span>
      {value === 3 && createPortal(<button onClick={opened}>Details</button>, document.body)}
    </>}
  />);
  const slider = screen.getByRole("slider");
  const details = screen.getByRole("button", { name: "Details" });
  fireEvent.mouseMove(screen.getByText("Star 2"));
  fireEvent.mouseMove(details);
  fireEvent.focus(details);
  fireEvent.blur(details);
  fireEvent.click(details);
  expect(opened).toHaveBeenCalledOnce();
  expect(hovered.mock.calls).toEqual([[2]]);
  expect(changed).not.toHaveBeenCalled();
  expect(slider.getAttribute("aria-valuenow")).toBe("1");
  fireEvent.click(screen.getByText("Star 3"));
  expect(changed.mock.calls).toEqual([[3]]);
  fireEvent.blur(slider);
  expect(hovered.mock.calls).toEqual([[2], [0]]);
});

it("opens and focuses the rating editor from the public ref and respects a controlled refusal", () => {
  const ref = createRef<RateInstance>();
  const openChange = vi.fn();
  const view = render(<Rate ref={ref} editMode="popup" open={false} onOpenChange={openChange} />);
  act(() => ref.current!.focus());
  expect(openChange.mock.calls).toEqual([[true]]);
  expect(screen.queryByRole("slider")).toBeNull();
  view.rerender(<Rate ref={ref} editMode="popup" open onOpenChange={openChange} />);
  const slider = screen.getByRole("slider");
  expect(document.activeElement).toBe(slider);
  act(() => ref.current!.blur());
  expect(document.activeElement).not.toBe(slider);
  act(() => ref.current!.focus());
  expect(document.activeElement).toBe(slider);
  expect(openChange).toHaveBeenCalledTimes(1);
});

it("keeps a half score at the requested icon size and uses the brand's matching glyph", () => {
  render(<Rate value={1.5} allowHalf dir="rtl" size={32} />);
  const slider = screen.getByRole("slider");
  const item = slider.children[1]!;
  const wrapper = item.querySelector("span")!;
  expect(wrapper.style.fontSize).toBe("32px");
  expect(wrapper.style.transform).toBe("scaleX(-1)");
  const glyph = wrapper.querySelector("svg")!;
  expect(glyph.getAttribute("viewBox")).toBe("0 0 24 24");
  expect(glyph.getAttribute("aria-hidden")).toBe("true");
});

it("keeps a refused rating draft open and commits a cleared rating only on confirmation", async () => {
  const publish = vi.fn();
  const guard = vi.fn(({ value }: { value: number | null }) => value === null || value >= 2);
  render(<Rate value={3} allowHalf editMode="popup" clearable emptyValue={null}
    beforeCommit={guard} onValueChange={publish} />);
  const trigger = screen.getByRole("button", { name: "3" });
  fireEvent.click(trigger);
  const slider = screen.getByRole("slider");
  fireEvent.keyDown(slider, { key: "Home" });
  const confirm = () => fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter", ctrlKey: true });
  confirm();
  await waitFor(() => {
    expect(guard).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("dialog").getAttribute("aria-busy")).toBeNull();
  });
  expect(guard.mock.calls[0]?.[0]).toEqual({ value: 0, previousValue: 3 });
  expect(screen.getByRole("slider").getAttribute("aria-valuenow")).toBe("0");
  expect(publish).not.toHaveBeenCalled();

  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  fireEvent.click(trigger);
  expect(screen.getByRole("slider").getAttribute("aria-valuenow")).toBe("3");
  const third = screen.getByRole("slider").children[2] as HTMLElement;
  vi.spyOn(third, "getBoundingClientRect").mockReturnValue(new DOMRect(20, 0, 30, 30));
  fireEvent.click(third, { clientX: 45 });
  expect(publish).not.toHaveBeenCalled();
  confirm();
  await waitFor(() => expect(publish.mock.calls).toEqual([[null]]));
  expect(guard.mock.calls[1]?.[0]).toEqual({ value: null, previousValue: 3 });
});

it("uses the latest accepted rating for repeated input in one React batch", () => {
  const events: Array<[string, number | null]> = [];
  const valueChange = (value: number | null) => events.push(["value", value]);
  const change = (value: number | null) => events.push(["change", value]);
  render(<Rate defaultValue={1} allowHalf clearable emptyValue={null}
    onValueChange={valueChange} onChange={change} />);
  const slider = screen.getByRole("slider");

  act(() => {
    fireEvent.keyDown(slider, { key: "ArrowUp" });
    fireEvent.keyDown(slider, { key: "ArrowUp" });
  });
  expect(events).toEqual([["value", 1.5], ["change", 1.5], ["value", 2], ["change", 2]]);
  expect(slider.getAttribute("aria-valuenow")).toBe("2");

  const third = slider.children[2];
  vi.spyOn(third, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 30, 30));
  events.length = 0;
  act(() => {
    fireEvent.click(third, { clientX: 25 });
    fireEvent.click(third, { clientX: 25 });
  });
  expect(events).toEqual([["value", 3], ["change", 3], ["value", null], ["change", null]]);
  expect(slider.getAttribute("aria-valuenow")).toBe("0");
});

it("keeps a rejected controlled rating as the baseline for repeated keys", () => {
  const change = vi.fn();
  render(<Rate value={1} allowHalf onChange={change} />);
  const slider = screen.getByRole("slider");

  act(() => {
    fireEvent.keyDown(slider, { key: "ArrowUp" });
    fireEvent.keyDown(slider, { key: "ArrowUp" });
  });
  expect(change.mock.calls).toEqual([[1.5], [1.5]]);
  expect(slider.getAttribute("aria-valuenow")).toBe("1");
});

it("accumulates rating steps in a single batch inside the editor and commits once", async () => {
  const change = vi.fn();
  render(<Rate defaultValue={1} allowHalf editMode="popup" onChange={change} />);
  fireEvent.click(screen.getByRole("button", { name: "1" }));
  const slider = screen.getByRole("slider");

  act(() => {
    fireEvent.keyDown(slider, { key: "ArrowUp" });
    fireEvent.keyDown(slider, { key: "ArrowUp" });
  });
  expect(slider.getAttribute("aria-valuenow")).toBe("2");
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter", ctrlKey: true });
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith(2));
});

it("keeps the focused rating described by current form feedback in its popup root", async () => {
  const form = createRef<FormInstance>();
  const host = document.createElement("div");
  const shadow = host.attachShadow({ mode: "closed" });
  const container = document.createElement("div");
  const popup = document.createElement("div");
  const hint = document.createElement("p");
  hint.id = "delivery-rating-hint";
  hint.textContent = "Rate the delivery from one to five";
  shadow.append(container);
  popup.append(hint);
  document.body.append(host, popup);
  const model = { rating: 2 };
  const publish = vi.fn();
  const field = (help?: string) => <Form ref={form} model={model}>
    <Form.Item field="rating" label="Delivery rating" help={help}>
      <Rate open editMode="popup" value={model.rating} popupContainer={popup} aria-label="Delivery rating"
        aria-describedby={hint.id} onValueChange={publish} />
    </Form.Item>
  </Form>;
  const view = render(field("Check the rating"), { container });
  try {
    const dialog = within(popup).getByRole("dialog", { name: "Delivery rating" });
    const rating = within(dialog).getByRole("slider", { name: "Delivery rating" });
    const localDescription = dialog.getAttribute("aria-describedby")!;
    const feedbackId = localDescription.split(" ")[1];
    expect(document.getElementById(feedbackId)?.textContent).toBe("Check the rating");
    expect(rating.getAttribute("aria-describedby")).toBe(localDescription);
    expect(document.activeElement).toBe(rating);

    await act(async () => { form.current!.setFields({ rating: { message: "Please recheck this rating" } }); });
    expect(rating.getAttribute("aria-describedby")).toBe(localDescription);
    expect(document.getElementById(feedbackId)?.textContent).toBe("Please recheck this rating");
    fireEvent.keyDown(rating, { key: "ArrowRight" });
    expect(rating.getAttribute("aria-valuenow")).toBe("3");
    expect(publish).not.toHaveBeenCalled();

    await act(async () => { form.current!.clearValidate(); });
    view.rerender(field());
    expect(rating.getAttribute("aria-describedby")).toBe(hint.id);
    expect(document.getElementById(feedbackId)).toBeNull();
  } finally {
    view.unmount();
    host.remove();
    popup.remove();
  }
});
