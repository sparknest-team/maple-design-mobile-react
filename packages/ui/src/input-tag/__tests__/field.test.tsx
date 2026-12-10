import { Activity } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import InputTag from "../index";
import { TagField } from "../TagField";
afterEach(cleanup);

it("resolves typed identifiers by candidate, fallback, cache and finally raw value without writing to the owner", () => {
  const change = vi.fn(), fallback = vi.fn((key:string|number) => key === "0" ? {name:"Fallback"} : undefined);
  const data = [0,"0","cached","unknown",{id:3,name:"Explicit"}];
  const props = { value:data, fieldNames:{value:"id",label:"name"},fallbackOption:fallback,
    cachedOptions:new Map([["cached",{id:"cached",name:"Cached"}]]),onChange:change };
  const view = render(<TagField {...props} options={[{isGroup:true,label:"Prices",options:[{id:0,name:"Zero"}]}]}/>);
  for(const label of ["Zero","Fallback","Cached","unknown","Explicit"]) expect(screen.getByText(label)).toBeTruthy();
  expect(fallback).not.toHaveBeenCalledWith(0);
  view.rerender(<TagField {...props} options={[{id:"unknown",name:"Resolved"}]}/>);
  expect(screen.getByText("Resolved")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
});
it("preserves the surviving duplicate tag and its focused close button after immutable replacement", () => {
  const first = {value:"x",label:"First",closable:true}, second = {value:"x",label:"Second",closable:true};
  const changed = vi.fn();
  const view = render(<TagField value={[first,second]} onChange={changed}/>);
  const close = screen.getByRole("button",{name:/Second/});
  close.focus();
  view.rerender(<TagField value={[second,{...first}]} onChange={changed}/>);
  expect(document.activeElement).toBe(close);
  expect(screen.getByRole("button",{name:/Second/})).toBe(close);
  fireEvent.click(close);
  expect(changed.mock.calls[0]?.[0]).toEqual([first]);
});
it("removes the last closable occurrence even when hidden by overflow and leaves locked tags intact", () => {
  const changed = vi.fn();
  render(<TagField defaultValue={["first","last",{value:"fixed",label:"Fixed"}]} maxTagCount={1} onChange={changed}/>);
  expect(screen.getByText("+2...")).toBeTruthy();
  fireEvent.keyDown(screen.getByRole("textbox"),{key:"Backspace"});
  expect(changed.mock.calls[0]?.[0]).toEqual(["first",{value:"fixed",label:"Fixed"}]);
  expect(screen.getByText("+1...")).toBeTruthy();
});
it("adds single values after composition and retains text when a duplicate is rejected", () => {
  const changed = vi.fn(), pressed = vi.fn();
  render(<TagField multiple={false} retainInputValue={{create:true}} uniqueValue onChange={changed} onPressEnter={pressed}/>);
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.compositionStart(input);
  fireEvent.change(input,{target:{value:"标签"}});
  fireEvent.keyDown(input,{key:"Enter"});
  expect(changed).not.toHaveBeenCalled();
  fireEvent.compositionEnd(input);
  fireEvent.keyDown(input,{key:"Enter"});
  fireEvent.keyDown(input,{key:"Enter"});
  expect(changed.mock.calls.map(c=>c[0])).toEqual(["标签"]);
  expect(pressed).toHaveBeenCalledTimes(2);
  expect(input.value).toBe("标签");
  fireEvent.blur(input);
  expect(input.value).toBe("");
});

it.each(["replacement", "readOnly", "disabled"] as const)("discards an unfinished composition after %s", (reason) => {
  const onInputValueChange = vi.fn();
  const initial = {inputValue: "accepted", onInputValueChange};
  const view = render(<InputTag {...initial} />);
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.compositionStart(input);
  fireEvent.change(input, {target: {value: "草稿"}});
  const value = reason === "replacement" ? "updated" : "accepted";
  view.rerender(<InputTag {...initial} inputValue={value} disabled={reason === "disabled"} readOnly={reason === "readOnly"} />);
  expect(input.value).toBe(value);
  view.rerender(<InputTag {...initial} inputValue={value} />);
  fireEvent.compositionEnd(input, {target: {value: "旧候选"}});
  expect(input.value).toBe(value);
  fireEvent.input(input, {target: {value: "旧候选"}, inputType: "insertCompositionText"});
  expect(onInputValueChange).not.toHaveBeenCalled();
  fireEvent.compositionStart(input);
  fireEvent.change(input, {target: {value: "新候选"}});
  fireEvent.compositionEnd(input);
  expect(onInputValueChange.mock.calls.map(([text]) => text)).toEqual(["新候选"]);
});

it("sizes the editable text beside tags and keeps a focused wrapped input in view", () => {
  const width = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function (this: HTMLElement) {
    return this.classList.contains("mp-input-tag__mirror") ? (this.textContent?.length ?? 0) * 8 : 0;
  });
  try {
    const view = render(<InputTag placeholder="Labels" hint={false} />);
    const input = screen.getByRole<HTMLInputElement>("textbox");
    const container = input.parentElement!;
    Object.defineProperty(container, "scrollHeight", {configurable: true, value: 96});
    expect(input.style.width).toBe("48px");
    fireEvent.focus(input);
    fireEvent.change(input, {target: {value: "parcel123"}});
    expect(input.style.width).toBe("72px");
    expect(container.scrollTop).toBe(96);
    fireEvent.keyDown(input, {key: "Enter"});
    expect(input.style.width).toBe("12px");
    expect(input.hasAttribute("placeholder")).toBe(false);
    container.scrollTop = 0;
    fireEvent.keyDown(input, {key: "Backspace"});
    expect(input.placeholder).toBe("Labels");
    expect(input.style.width).toBe("48px");
    expect(container.scrollTop).toBe(96);
    expect(view.container.querySelector(".mp-input-tag__mirror")?.getAttribute("aria-hidden")).toBe("true");
  } finally {
    width.mockRestore();
  }
});

it.each(["direct","popup"] as const)("publishes %s tag edits through both callbacks", async editMode => {
  const value = vi.fn(), change = vi.fn();
  render(<InputTag editMode={editMode} aria-label="Cities" options={["Paris","Perth"]}
    value={["Paris"]} onValueChange={value} onChange={change}/>);
  if (editMode !== "direct") fireEvent.click(screen.getByRole("button",{name:"Cities"}));
  const input = await screen.findByRole("combobox");
  fireEvent.focus(input);
  fireEvent.change(input,{target:{value:"Per"}});
  fireEvent.keyDown(input,{key:"Enter"});
  const before = editMode === "direct" ? 1 : 0;
  expect(value).toHaveBeenCalledTimes(before);
  expect(change).toHaveBeenCalledTimes(before);
  if (editMode !== "direct") fireEvent.click(within(screen.getByRole("dialog")).getByRole("button",{name:/确认|确定|confirm|ok/i}));
  await waitFor(() => expect(value.mock.calls).toEqual([[["Paris","Perth"]]]));
  expect(change).toHaveBeenCalledTimes(1);
  expect(change.mock.calls[0]?.[0]).toEqual(["Paris","Perth"]);
  expect(value).toHaveBeenCalledBefore(change);
});

it("keeps existing tag records while isolating the proposed array", () => {
  const existing = {value:"paris", label:"Paris", closable:true};
  const update = vi.fn((next: unknown) => { if (Array.isArray(next)) next.push("Ignored"); });
  const change = vi.fn();
  render(<InputTag value={[existing]} onValueChange={update} onChange={change}/>);
  const input = screen.getByRole("textbox");
  fireEvent.change(input,{target:{value:"Perth"}});
  fireEvent.keyDown(input,{key:"Enter"});
  expect(update.mock.calls[0]?.[0]).toEqual([existing,"Perth","Ignored"]);
  const proposal = change.mock.calls[0]?.[0];
  expect(proposal).toEqual([existing,"Perth"]);
  expect(proposal[0]).toBe(existing);
});

it("focuses the tag editor from a label without intercepting its interactive controls", () => {
  const removed = vi.fn();
  const suffix = vi.fn();
  const draw = (disabled: boolean) => <InputTag aria-label="Cities" defaultValue={["Paris"]} disabled={disabled}
    renderLabel={() => <strong>Paris station</strong>} suffix={<button onClick={suffix}>More</button>}
    onRemove={removed}/>;
  const view = render(draw(false));
  const input = screen.getByRole("textbox");
  fireEvent.mouseDown(screen.getByText("Paris station"),{button:0});
  expect(document.activeElement).toBe(input);
  const action = screen.getByRole("button",{name:"More"});
  action.focus();
  expect(fireEvent.mouseDown(action,{button:0})).toBe(true);
  expect(document.activeElement).toBe(action);
  fireEvent.click(action);
  expect(suffix).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button",{name:/Paris/}));
  expect(removed).toHaveBeenCalledTimes(1);
  view.rerender(<InputTag key="disabled" value={["Paris"]} disabled/>);
  fireEvent.mouseDown(screen.getByText("Paris"),{button:0});
  expect(document.activeElement).not.toBe(screen.getByRole("textbox"));
});


it("discards a suspended IME buffer and publishes only a new composition", () => {
  const onInputValueChange = vi.fn();
  const draw = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <InputTag editMode="direct" defaultInputValue="Accepted" onInputValueChange={onInputValueChange} />
  </Activity>;
  const view = render(draw("visible"));
  const field = screen.getByRole<HTMLInputElement>("textbox");
  fireEvent.compositionStart(field);
  fireEvent.change(field, {target:{value:"旧草稿"}});
  expect(field.value).toBe("旧草稿");

  view.rerender(draw("hidden"));
  view.rerender(draw("visible"));
  expect(screen.getByRole("textbox")).toBe(field);
  expect(field.value).toBe("Accepted");
  fireEvent.compositionEnd(field, {target:{value:"旧草稿"}});
  fireEvent.input(field, {target:{value:"旧草稿"}, inputType:"insertCompositionText"});
  expect(onInputValueChange).not.toHaveBeenCalled();
  expect(field.value).toBe("Accepted");

  fireEvent.compositionStart(field);
  fireEvent.change(field, {target:{value:"新标签"}});
  fireEvent.compositionEnd(field);
  expect(onInputValueChange.mock.calls.map(([text]) => text)).toEqual(["新标签"]);
});
