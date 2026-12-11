import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Picker, showPicker, _PickerComponent, type PickerResolvedData } from "../index";
afterEach(async()=>{await act(async()=>{showPicker.close();});});
it("exposes the declarative component through both Picker entries", () => {
  expect(Picker.Component).toBe(_PickerComponent);
  expect(Picker.Component).toBe(showPicker.Component);
  const view = render(<Picker.Component columns={[{ text: "Morning" }]} />);
  expect(view.getByRole("option", { name: "Morning" })).toBeTruthy();
  view.unmount();
});
it("settles replacements and immediate closes independently",async()=>{
  let first!:Promise<PickerResolvedData>, second!:Promise<PickerResolvedData>;
  await act(async()=>{
    first=showPicker([[{text:"Old"}]]);
    second=showPicker([[{text:"New"}]]);
    showPicker.close();
  });
  expect(await first).toEqual({state:"close"});
  expect(await second).toEqual({state:"close"});
  expect(screen.queryByRole("listbox")).toBeNull();
});
it.each(["confirm","cancel"] as const)("returns %s with original options and keeps the requested portal",async state=>{
  const option={value:0,text:"Zero"}, callback=vi.fn();
  const host=document.createElement("aside");
  document.body.append(host);
  try {
    const opts=Object.freeze({title:"Delivery area",columns:[[option]],popupContainer:host,confirmButtonText:"Apply",cancelButtonText:"Skip",
      onConfirm:callback,onCancel:callback});
    let pending!:Promise<PickerResolvedData>;
    await act(async()=>{pending=showPicker(opts);});
    expect(host.contains(screen.getByRole("dialog",{name:"Delivery area"}))).toBe(true);
    const button=screen.getByRole("button",{name:state==="confirm"?"Apply":"Skip"});
    expect(host.contains(button)).toBe(true);
    await act(async()=>{fireEvent.click(button);});
    const result=await pending;
    expect(result).toEqual({state,values:[0],indexes:[0],options:[option]});
    expect(callback.mock.calls[0][2][0]).toBe(option);
  } finally {host.remove();}
});

it("uses the callbacks captured at invocation even if the caller updates its options", async () => {
  const onConfirm = vi.fn(), replacement = vi.fn();
  const options = { columns: [{ text: "Morning" }], confirmButtonText: "Apply", onConfirm };
  let result!: Promise<PickerResolvedData>;
  await act(async () => {
    result = showPicker(options);
    options.onConfirm = replacement;
  });
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Apply" })); });
  expect(await result).toMatchObject({ state: "confirm", values: ["Morning"] });
  expect(onConfirm).toHaveBeenCalledOnce();
  expect(replacement).not.toHaveBeenCalled();
});
