import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { Form } from "../../form";
import { Slider, sliderProps } from "../index";

afterEach(cleanup);

it("keeps inherited field states unset until the slider explicitly overrides them", () => {
  for (const name of ["disabled", "readOnly", "readPretty"] as const) {
    expect(sliderProps[name]).toEqual({ type: Boolean, default: undefined });
  }
  expect(sliderProps.status.type).toBe(String);
  expect("default" in sliderProps.status).toBe(false);
  const field = (override: boolean) => <Form disabled readOnly readPretty>
    <Form.Item validateStatus="danger">
      <Slider defaultValue={14} {...(override ? { disabled:false, readOnly:false, status:"default", readPretty:false } : {})} />
    </Form.Item>
  </Form>;
  const view = render(field(false));
  expect(view.queryByRole("slider")).toBeNull();
  expect(view.getByText("14")).toBeTruthy();
  view.rerender(field(true));
  const thumb = view.getByRole("slider");
  expect(thumb.getAttribute("aria-disabled")).toBeNull();
  expect(thumb.getAttribute("aria-readonly")).toBeNull();
  expect(thumb.getAttribute("aria-invalid")).not.toBe("true");
  fireEvent.keyDown(thumb, {key:"ArrowRight"});
  expect(thumb.getAttribute("aria-valuenow")).toBe("15");
});

it.each([false, true])("uses the accepted range for consecutive keyboard updates (controlled=%s)", controlled => {
  const change = vi.fn(), end = vi.fn();
  render(<Slider range defaultValue={[2, 4]} value={controlled ? [2, 4] : undefined}
    ariaLabel={["Low", "High"]} min={0} max={8} onValueChange={change} onEnd={end} />);
  const low = screen.getByRole("slider", { name: "Low" });
  const high = screen.getByRole("slider", { name: "High" });
  act(() => {
    fireEvent.keyDown(high, { key: "ArrowRight" });
    fireEvent.keyDown(low, { key: "End" });
    fireEvent.keyDown(high, { key: "ArrowLeft" });
    fireEvent.keyDown(low, { key: "ArrowLeft" });
  });
  const expected = controlled ? [[2, 5], [4, 4], [2, 3], [1, 4]] : [[2, 5], [5, 5], [4, 5]];
  expect(change.mock.calls.map(([value]) => value)).toEqual(expected);
  expect(end.mock.calls.map(([value]) => value)).toEqual(controlled
    ? expected : [[2, 5], [5, 5], [5, 5], [4, 5]]);
  expect([low, high].map(thumb => thumb.getAttribute("aria-valuenow")))
    .toEqual(controlled ? ["2", "4"] : ["4", "5"]);
});

it("publishes the original single value when reversing a keyboard move in one turn", () => {
  const change = vi.fn();
  render(<Slider defaultValue={3} onValueChange={change} />);
  const thumb = screen.getByRole("slider");
  act(() => {
    fireEvent.keyDown(thumb, { key: "ArrowRight" });
    fireEvent.keyDown(thumb, { key: "ArrowLeft" });
  });
  expect(change.mock.calls).toEqual([[4], [3]]);
  expect(thumb.getAttribute("aria-valuenow")).toBe("3");
});

it("labels a range as a group and keeps individual thumb names and descriptions", () => {
  render(<Form><Form.Item label="Budget" htmlFor="budget" help="Choose limits"><Slider id="budget" range ariaLabel={["Minimum","Maximum"]} defaultValue={[20,40]}/></Form.Item></Form>);
  const group = screen.getByRole("group", {name:"Budget"});
  const thumb = within(group).getByRole("slider",{name:"Minimum"});
  expect(thumb.getAttribute("aria-valuemax")).toBe("40");
  expect(document.getElementById(thumb.getAttribute("aria-describedby")!)?.textContent).toContain("Choose limits");
});
it("passes the nullable raw value and empty string to the read renderer", () => {
  const read = vi.fn(() => "No limit");
  render(<Slider readPretty value={null} renderRead={read}/>);
  expect(screen.getByText("No limit")).toBeDefined();
  expect(read).toHaveBeenCalledWith(null,"");
});
it("cancels a range edit, then commits a cleared draft exactly once", async () => {
  const change = vi.fn(), update = vi.fn();
  render(<Slider editMode="popup" range defaultOpen defaultValue={[10,20]} popupContainer={false}
    ariaLabel={["Low","High"]} clearable emptyValue={null} onValueChange={update} onChange={change}/>);
  let dialog = await screen.findByRole("dialog");
  fireEvent.keyDown(within(dialog).getByRole("slider",{name:"Low"}), {key:"ArrowRight"});
  expect(within(dialog).getByRole("slider",{name:"Low"}).getAttribute("aria-valuenow")).toBe("11");
  fireEvent.keyDown(dialog,{key:"Escape"});
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(change).not.toHaveBeenCalled();
  expect(update).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button",{expanded:false}));
  dialog = await screen.findByRole("dialog");
  expect(within(dialog).getByRole("slider",{name:"Low"}).getAttribute("aria-valuenow")).toBe("10");
  const buttons = within(dialog.querySelector("footer")!).getAllByRole("button");
  fireEvent.click(buttons[0]!);
  expect(change).not.toHaveBeenCalled();
  expect(update).not.toHaveBeenCalled();
  fireEvent.click(buttons.at(-1)!);
  expect(change.mock.calls).toEqual([[null]]);
  expect(update.mock.calls).toEqual([[null]]);
});

it("commits an empty array when a range has no explicit clear value", async () => {
  const change = vi.fn();
  render(<Slider range editMode="popup" defaultOpen defaultValue={[10,20]} clearable onChange={change}/>);
  const dialog = await screen.findByRole("dialog");
  const buttons = within(dialog.querySelector("footer")!).getAllByRole("button");
  fireEvent.click(buttons[0]!);
  fireEvent.click(buttons.at(-1)!);
  expect(change.mock.calls).toEqual([[[]]]);
});

it("commits numeric inputs through the track grid and blurs only owned fields", () => {
  const change = vi.fn();
  const instance = {current:null} as {current:import("../index").SliderInstance | null};
  render(<><Slider ref={instance} showInput range defaultValue={[20,60]} step={5}
    ariaLabel={["Low","High"]} onChange={change}/><input aria-label="External"/></>);
  const low = screen.getByRole("spinbutton",{name:"Low"}) as HTMLInputElement;
  act(() => low.focus());
  fireEvent.change(low,{target:{value:"32"}});
  expect(change).not.toHaveBeenCalled();
  act(() => instance.current?.blur());
  expect(document.activeElement).not.toBe(low);
  expect(change.mock.calls).toEqual([[[30,60]]]);
  const high = screen.getByRole("spinbutton",{name:"High"});
  expect(high.getAttribute("aria-valuemin")).toBe("30");
  const outside = screen.getByRole("textbox",{name:"External"});
  outside.focus();
  instance.current?.blur();
  expect(document.activeElement).toBe(outside);
});

it("keeps the range label on the group and updates both numeric fields when an error clears", () => {
  const renderRange = (danger: boolean, role?: "region") => <Form><Form.Item label="Budget" htmlFor="budget">
    <Slider id="budget" range showInput role={role} ariaLabel={["Minimum", "Maximum"]} defaultValue={[20,40]}
      aria-description="Price in yuan" aria-describedby="budget-help" aria-invalid={false} status={danger ? "danger" : "default"} />
  </Form.Item></Form>;
  const view = render(renderRange(true));
  const group = view.getByRole("group", { name:"Budget" });
  const controls = ["Minimum", "Maximum"].map(name => within(group).getByRole("spinbutton", {name}));
  for (const field of controls) {
    expect(field.getAttribute("aria-invalid")).toBe("true");
    expect(field.getAttribute("aria-description")).toBe("Price in yuan");
    expect(field.getAttribute("aria-describedby")?.split(" ")).toContain("budget-help");
    expect(field.closest(".mp-field-decorator--status-danger")).not.toBeNull();
  }
  view.rerender(renderRange(false, "region"));
  expect(view.getByRole("region").hasAttribute("aria-labelledby")).toBe(false);
  for (const field of controls) {
    expect(field.getAttribute("aria-invalid")).toBe("false");
    expect(field.closest(".mp-field-decorator--status-danger")).toBeNull();
  }
});

it("names only the targeted slider and its numeric field, preserving explicit names", () => {
  const fields = (target?: string, name?: string) => <Form.Item label="Volume" htmlFor={target}>
    <Slider id="playback" showInput aria-label={name}/><Slider id="recording"/>
  </Form.Item>;
  const view = render(fields("playback"));
  expect(screen.getByRole("slider", { name: "Volume" })).toBeTruthy();
  expect(screen.getByRole("spinbutton", { name: "Volume" })).toBeTruthy();
  expect(document.getElementById("playback")?.hasAttribute("aria-labelledby")).toBe(false);
  view.rerender(fields("recording", "Output"));
  expect(document.getElementById("recording")?.contains(screen.getByRole("slider", { name: "Volume" }))).toBe(true);
  expect(screen.getByRole("spinbutton", { name: "Output" })).toBeTruthy();
  view.rerender(fields("playback", ""));
  expect(screen.queryByRole("slider", { name: "Volume" })).toBeNull();
  view.rerender(<Form.Item label="Limits"><Slider range id="limits" /></Form.Item>);
  expect(document.getElementById("limits")?.hasAttribute("aria-labelledby")).toBe(false);
});

it("focuses the requested range endpoint through a closed editor and discards a refused request", () => {
  const instance = { current: null } as { current: import("../index").SliderInstance | null };
  const changeOpen = vi.fn();
  const element = (open?: boolean) => <Slider range ref={instance} editMode="popup" open={open}
    onOpenChange={changeOpen} defaultValue={[10, 60]} ariaLabel={["Low", "High"]} />;
  const view = render(element(false));
  act(() => instance.current!.focus(1));
  expect(changeOpen.mock.calls).toEqual([[true]]);
  expect(screen.queryByRole("dialog")).toBeNull();
  view.rerender(element(true));
  expect(document.activeElement).toBe(screen.getByRole("slider", { name: "Low" }));
  act(() => instance.current!.focus(1));
  expect(document.activeElement).toBe(screen.getByRole("slider", { name: "High" }));
  act(() => instance.current!.blur());
  expect(screen.getByRole("dialog").contains(document.activeElement)).toBe(false);
  view.unmount();
  render(element());
  act(() => instance.current!.focus(1));
  const high = screen.getByRole("slider", { name: "High" });
  expect(document.activeElement).toBe(high);
  fireEvent.keyDown(high, { key: "ArrowRight" });
  expect(high.getAttribute("aria-valuenow")).toBe("61");
});

it("keeps read-only thumbs focusable in direct mode and blocks imperative popup editing", () => {
  const ref = { current: null } as { current: import("../index").SliderInstance | null };
  const change = vi.fn(), open = vi.fn();
  const view = render(<Slider ref={ref} range defaultValue={[20, 60]} readOnly onChange={change}/>);
  act(() => ref.current!.focus(1));
  const upper = screen.getAllByRole("slider")[1]!;
  expect(document.activeElement).toBe(upper);
  fireEvent.keyDown(upper, { key: "End" });
  expect(change).not.toHaveBeenCalled();
  for (const guard of [{ readOnly: true }, { disabled: true }]) {
    view.rerender(<Slider ref={ref} {...guard} editMode="popup" onOpenChange={open}/>);
    act(() => ref.current!.focus());
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(open).not.toHaveBeenCalled();
  }
});
