import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader, type CascaderReadSlotProps } from "../index";
import { FormFieldContext } from "../../form/context";

afterEach(cleanup);
it("inherits empty sentinels, lets the field override them, and preserves raw read values", () => {
  const options = [{value:0,label:"Zero"}];
  function field(value: number | number[], emptyValues?: unknown[]) {
    return <FormFieldContext.Provider value={{readPretty:true,emptyValues:[0],emptyText:"No site"}}>
      <Cascader value={value} options={options} emptyValues={emptyValues}
        renderRead={({value:raw,text}:CascaderReadSlotProps) => <output>{JSON.stringify(raw)} — {text}</output>} />
    </FormFieldContext.Provider>;
  }
  const view = render(field(0));
  expect(screen.getByRole("status").textContent).toBe("0 — No site");
  view.rerender(field(0, []));
  expect(screen.getByRole("status").textContent).toBe("0 — Zero");
  view.rerender(field([0]));
  expect(screen.getByRole("status").textContent).toBe("[0] — Zero");
  view.rerender(field([], []));
  expect(screen.getByRole("status").textContent).toBe("[] — No site");
});

it("keeps disabled path selections when clearing multiple values, without calling the empty factory", () => {
  const change = vi.fn(), clear = vi.fn(), empty = vi.fn(() => null);
  const options = [{value:"r",children:[{value:0,disabled:true},{value:1}]}];
  render(<Cascader editMode="direct" options={options} multiple pathMode showTags={false} clearable
    defaultValue={[["r",0],["r",1]]} onClear={clear} emptyValue={empty} onChange={change} />);
  fireEvent.click(screen.getByRole("button", {name:/清空|Clear/}));
  expect(change).toHaveBeenCalledExactlyOnceWith([["r",0]]);
  expect(clear).toHaveBeenCalledOnce();
  expect(empty).not.toHaveBeenCalled();
});

it("uses an empty string for direct single-path clear and clones arrays returned by factories", () => {
  const change = vi.fn(), options = [{value:1,label:"One"}], empty: number[] = [];
  const props = {editMode:"direct" as const, options, value:[1], pathMode:true, clearable:true, onChange:change};
  const view = render(<Cascader {...props} />);
  fireEvent.click(screen.getByRole("button", {name:/清空|Clear/}));
  expect(change).toHaveBeenLastCalledWith("");
  view.rerender(<Cascader {...props} emptyValue={() => empty} />);
  fireEvent.click(screen.getByRole("button", {name:/清空|Clear/}));
  expect(change.mock.lastCall?.[0]).toEqual([]);
  expect(change.mock.lastCall?.[0]).not.toBe(empty);
});

it("clears a direct field's selection and query before notifying clear", () => {
  const events: unknown[] = [];
  render(<Cascader editMode="direct" filterable clearable defaultOpen options={[{value:1,label:"One"}]}
    defaultValue={1} defaultInputValue="on" onChange={value => events.push(["change",value])}
    onInputValueChange={query => events.push(["query",query])} onClear={() => events.push("clear")} />);
  fireEvent.click(screen.getByRole("button", {name:/清空|Clear/}));
  expect(events).toEqual([["change",""], ["query",""], "clear"]);
  expect((screen.getByRole("combobox") as HTMLInputElement).value).toBe("");
});

it("discards a popup clear on cancel and restores the configured default on confirmation", () => {
  const change = vi.fn();
  render(<Cascader options={[{value:1,label:"One"},{value:2,label:"Two"}]} clearable
    defaultValue={1} value={2} needConfirm defaultOpen onChange={change} />);

  fireEvent.click(screen.getByRole("button", {name:"清空"}));
  fireEvent.keyDown(screen.getByRole("dialog"), {key:"Escape"});
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name:"Two"}));
  fireEvent.click(screen.getByRole("button", {name:"清空"}));
  fireEvent.click(screen.getByRole("button", {name:"确认"}));
  expect(change).toHaveBeenCalledExactlyOnceWith(1);
});

it("uses a Form.Item label instead of a floating hint in direct mode", () => {
  const field = (labelId?: string) => <FormFieldContext.Provider value={{hasOuterLabel: !!labelId, labelId}}>
    {labelId && <label id={labelId}>Delivery region</label>}
    <Cascader editMode="direct" filterable hint placeholder="Choose a region" value="east"
      options={[{value:"east", label:"East"}]} />
  </FormFieldContext.Provider>;
  const view = render(field());
  const wrapper = view.container.querySelector(".mp-field-decorator");
  expect(wrapper?.classList.contains("mp-field-decorator--floating")).toBe(true);
  view.rerender(field("delivery-label"));
  expect(view.getByRole("combobox", {name:"Delivery region"})).toBeTruthy();
  expect(wrapper?.classList.contains("mp-field-decorator--floating")).toBe(false);
});
