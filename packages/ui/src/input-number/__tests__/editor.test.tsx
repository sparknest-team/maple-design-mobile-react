import { flushSync } from "react-dom";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { InputNumber } from "../index";
import { NumberField } from "../NumberField";

afterEach(cleanup);
it.each([
  ["parser", "replace"],
  ["parser", "lock"],
  ["parser", "unmount"],
  ["formatter", "replace"],
  ["formatter", "lock"],
  ["formatter", "unmount"],
] as const)("discards a direct numeric edit when %s synchronously changes the field (%s)", (callback, action) => {
  const change = vi.fn(), input = vi.fn(), commit = vi.fn();
  const transform = vi.fn((text: string) => {
    if (text === "11") flushSync(() => view.rerender(draw(true)));
    return text;
  });
  const draw = (changed: boolean) => changed && action === "unmount" ? null : <InputNumber
    editMode="direct" modelEvent="input" aria-label="Shipment quantity"
    value={changed && action === "replace" ? 8 : 2}
    readOnly={changed && action === "lock"} {...{[callback]: transform}}
    onValueChange={change} onInput={input} onCommit={commit} />;
  const view = render(draw(false));
  fireEvent.change(screen.getByRole("spinbutton", {name: "Shipment quantity"}), {target: {value: "11"}});
  expect(transform).toHaveBeenCalledWith("11");
  expect(change).not.toHaveBeenCalled();
  expect(input).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();
  expect(screen.queryByRole<HTMLInputElement>("spinbutton", {name: "Shipment quantity"})?.value)
    .toBe({replace: "8", lock: "2", unmount: undefined}[action]);
});

it("preserves intermediate text and parses once per edit, including a trailing decimal separator", () => {
  const parser = vi.fn((s:string) => s.replace(/^¥/,""));
  const change = vi.fn(), commit = vi.fn();
  render(<NumberField defaultValue={2} parser={parser} formatter={s=>"¥"+s} onChange={change} onCommit={commit}/>);
  const field = screen.getByRole("spinbutton") as HTMLInputElement;
  fireEvent.change(field,{target:{value:"¥-"}});
  expect(field.value).toBe("¥-");
  fireEvent.blur(field);
  expect(field.value).toBe("¥2");
  fireEvent.change(field,{target:{value:"¥12。"}});
  expect(field.value).toBe("¥12.");
  fireEvent.blur(field);
  expect(parser.mock.calls).toEqual([["¥-"],["¥12."]]);
  expect(change.mock.calls.map(c=>c[0])).toEqual([12]);
  expect(commit.mock.calls.map(c=>c[0])).toEqual([12]);
});
it("clamps again after decimal rounding and keeps the exact bounded value visible", () => {
  const {rerender} = render(<NumberField value={0.1} max={0.15} step={0.1} precision={1}/>);
  const field = screen.getByRole("spinbutton") as HTMLInputElement;
  const change = vi.fn();
  rerender(<NumberField value={0.1} max={0.15} step={0.1} precision={1} onChange={change}/>);
  fireEvent.keyDown(field,{key:"ArrowUp"});
  expect(change.mock.calls[0]?.[0]).toBe(0.15);
  expect(field.value).toBe("0.1");
  rerender(<NumberField value={0.15} max={0.15} step={0.1} precision={1}/>);
  expect(field.value).toBe("0.15");
});
it("steps from an empty negative range and supports scientific precision with manual input disabled", () => {
  const v = render(<NumberField max={-1}/>);
  const field = screen.getByRole("spinbutton") as HTMLInputElement;
  fireEvent.keyDown(field,{key:"ArrowUp"});
  expect(field.value).toBe("-1");
  v.rerender(<NumberField key="tiny" defaultValue={0} step={1e-7} precision={0} disableInput/>);
  const tiny = screen.getByRole("spinbutton") as HTMLInputElement;
  fireEvent.keyDown(tiny,{key:"ArrowUp"});
  expect(tiny.value).toBe("0.0000001");
});
it("queues blur during an input guard and rechecks the clamped commit", async () => {
  const resolvers: ((allowed?:boolean)=>void)[] = [];
  const guard = vi.fn((_payload:unknown, done:(allowed?:boolean)=>void) => { resolvers.push(done); });
  const change = vi.fn(), commit = vi.fn();
  render(<NumberField defaultValue={2} modelEvent="input" max={10} beforeCommit={guard} onChange={change} onCommit={commit}/>);
  const field = screen.getByRole("spinbutton") as HTMLInputElement;
  fireEvent.change(field,{target:{value:"20"}});
  fireEvent.blur(field);
  await act(async () => { resolvers.shift()!(); });
  expect(guard.mock.calls.map(c=>c[0])).toEqual([{value:20,previousValue:2},{value:10,previousValue:20}]);
  await act(async () => { resolvers.shift()!(); });
  expect(change.mock.calls.map(c=>c[0])).toEqual([20,10]);
  expect(commit.mock.calls.map(c=>c[0])).toEqual([10]);
  expect(field.value).toBe("10");
});
it("aborts a pending commit when the owner replaces the value", async () => {
  let release: (()=>void) | undefined;
  let signal: AbortSignal | undefined;
  const guard = (_payload:unknown, done:()=>void, ctx:{signal:AbortSignal}) => {release=done;signal=ctx.signal;};
  const change = vi.fn();
  const v = render(<NumberField value={1} beforeCommit={guard} onChange={change}/>);
  const field = screen.getByRole("spinbutton") as HTMLInputElement;
  fireEvent.change(field,{target:{value:"3"}});
  fireEvent.blur(field);
  v.rerender(<NumberField value={4} beforeCommit={guard} onChange={change}/>);
  expect(signal?.aborted).toBe(true);
  await act(async () => release?.());
  await waitFor(()=>expect(field.value).toBe("4"));
  expect(change).not.toHaveBeenCalled();
});

it("keeps composition text private and preserves the native buffer across owner updates", () => {
  const parser = vi.fn((text:string) => text.replace("三","3"));
  const change = vi.fn();
  const tree = (value:number) => <NumberField value={value} modelEvent="input" parser={parser} onChange={change}/>;
  const view = render(tree(2));
  const field = screen.getByRole("spinbutton") as HTMLInputElement;
  fireEvent.compositionStart(field);
  fireEvent.change(field,{target:{value:"三"}});
  fireEvent.keyDown(field,{key:"ArrowUp"});
  fireEvent.blur(field);
  expect(field.value).toBe("三");
  expect(parser).not.toHaveBeenCalled();
  fireEvent.compositionEnd(field);
  expect(change.mock.calls.map(call=>call[0])).toEqual([3]);
  fireEvent.compositionStart(field);
  fireEvent.change(field,{target:{value:"未完成"}});
  view.rerender(tree(5));
  expect(field.value).toBe("未完成");
  fireEvent.compositionEnd(field, { target: { value: "12" } });
  expect(change.mock.calls.map(call => call[0])).toEqual([3, 12]);
  fireEvent.blur(field);
  expect(field.value).toBe("5");
});

it.each(["fieldset", "readOnly"] as const)("discards a composition interrupted by %s without publishing trailing input", lock => {
  const change = vi.fn(), parser = vi.fn((text: string) => text);
  const draw = (locked: boolean) => <fieldset disabled={locked && lock === "fieldset"}>
    <InputNumber defaultValue={5} modelEvent="input" readOnly={locked && lock === "readOnly"}
      parser={parser} onValueChange={change} />
  </fieldset>;
  const view = render(draw(false));
  const input = screen.getByRole<HTMLInputElement>("spinbutton");
  input.focus();
  fireEvent.compositionStart(input);
  fireEvent.input(input, {target: {value: "18"}, inputType: "insertCompositionText", isComposing: true});
  expect(input.value).toBe("18");
  view.rerender(draw(true));
  fireEvent.compositionEnd(input, {target: {value: "18"}, data: "18"});
  expect(input.value).toBe("5");

  view.rerender(draw(false));
  fireEvent.input(input, {target: {value: "18"}, inputType: "insertFromComposition"});
  expect(input.value).toBe("5");
  expect(parser).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();

  fireEvent.input(input, {target: {value: "18"}, inputType: "insertText"});
  expect(input.value).toBe("18");
  expect(change).toHaveBeenCalledExactlyOnceWith(18);
});

it("parses a composed numeral once across repeated trailing input events", () => {
  const parser = vi.fn((text: string) => text.replace("三", "3"));
  const change = vi.fn();
  render(<NumberField defaultValue={1} modelEvent="input" parser={parser} onChange={change}/>);
  const field = screen.getByRole("spinbutton");
  fireEvent.compositionStart(field);
  fireEvent.compositionEnd(field, { target: { value: "三" } });
  fireEvent.input(field, { target: { value: "三" } });
  fireEvent.input(field, { target: { value: "三" } });
  fireEvent.input(field, { target: { value: "4" } });
  fireEvent.compositionStart(field);
  fireEvent.compositionEnd(field, { target: { value: "三" } });
  expect(parser.mock.calls.flat()).toEqual(["三", "4", "三"]);
  expect(change.mock.calls.map(call => call[0])).toEqual([3, 4, 3]);
});

it("cancels pending edits when the empty-value policy changes but keeps equivalent policies live", async () => {
  let release!: () => void;
  let signal!: AbortSignal;
  const guard = (_payload: unknown, done: () => void, context: {signal: AbortSignal}) => {
    release = done;
    signal = context.signal;
  };
  const change = vi.fn();
  const field = (emptyValues: number[]) => <InputNumber editMode="direct" value={2}
    emptyValues={emptyValues} beforeCommit={guard} onChange={change} />;
  const policy = [0, 2];
  const view = render(field(policy));
  const input = screen.getByRole<HTMLInputElement>("spinbutton");
  fireEvent.change(input, {target: {value: "3"}});
  fireEvent.blur(input);
  view.rerender(field(policy.slice()));
  expect(signal.aborted).toBe(false);
  view.rerender(field(policy));
  policy.pop();
  view.rerender(field(policy));
  expect(signal.aborted).toBe(true);
  await act(async () => release());
  expect(change).not.toHaveBeenCalled();
  expect(input.value).toBe("2");
  fireEvent.change(input, {target: {value: "4"}});
  fireEvent.blur(input);
  await act(async () => release());
  expect(change.mock.calls.map(call => call[0])).toEqual([4]);
});

it("preserves the selection and its direction when the numeric parser rewrites the display", () => {
  render(<InputNumber value={1234} parser={text => text.replace(/x/g, "")} />);
  const input = screen.getByRole<HTMLInputElement>("spinbutton");
  fireEvent.change(input, {target: {value: "12x34", selectionStart: 1, selectionEnd: 4, selectionDirection: "backward"}});
  expect(input.value).toBe("1234");
  expect([input.selectionStart, input.selectionEnd, input.selectionDirection]).toEqual([1, 3, "backward"]);
});

it("keeps a pending commit when the owner changes clear-button visibility", async () => {
  let allow!: () => void;
  let signal!: AbortSignal;
  const beforeCommit = (_payload: unknown, done: () => void, context: {signal: AbortSignal}) => {
    allow = done;
    signal = context.signal;
  };
  const commit = vi.fn();
  const field = (clearable: boolean) =>
    <InputNumber defaultValue={2} clearable={clearable} beforeCommit={beforeCommit} onCommit={commit} />;
  const view = render(field(false));
  const input = screen.getByRole<HTMLInputElement>("spinbutton");
  fireEvent.change(input, {target: {value: "5"}});
  fireEvent.blur(input);
  view.rerender(field(true));
  expect(signal.aborted).toBe(false);
  await act(async () => allow());
  expect(input.value).toBe("5");
  expect(commit.mock.calls.map(([value]) => value)).toEqual([5]);
});

it("finishes composition under updated numeric bounds and clamps on commit", () => {
  const parse = vi.fn((value: string) => value.replace("八", "8"));
  const commit = vi.fn();
  const field = (max: number) =>
    <InputNumber defaultValue={2} max={max} parser={parse} onCommit={commit} />;
  const view = render(field(10));
  const input = screen.getByRole<HTMLInputElement>("spinbutton");
  fireEvent.compositionStart(input);
  fireEvent.change(input, {target: {value: "八"}});
  view.rerender(field(6));
  expect(input.value).toBe("八");
  expect(parse).not.toHaveBeenCalled();
  fireEvent.compositionEnd(input);
  fireEvent.keyDown(input, {key: "Enter"});
  expect(parse.mock.calls.flat()).toEqual(["八"]);
  expect(input.value).toBe("6");
  expect(commit.mock.calls.map(([value]) => value)).toEqual([6]);
});
