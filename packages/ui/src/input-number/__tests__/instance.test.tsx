import { createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { InputNumber, type InputNumberHandle } from "../index";

afterEach(cleanup);
it("opens a closed editor, selects the current value and blurs its native input", () => {
  const instance = createRef<InputNumberHandle>(), native = createRef<HTMLInputElement>();
  render(<InputNumber instanceRef={instance} ref={native} editMode="popup" defaultValue={1234}/>);
  expect(native.current).toBeNull();
  const { select, blur } = instance.current!;
  act(() => select());
  const node = screen.getByRole("spinbutton") as HTMLInputElement;
  expect(instance.current?.inputRef).toBe(node);
  expect(native.current).toBe(node);
  expect([node.selectionStart,node.selectionEnd]).toEqual([0,4]);
  expect(document.activeElement).toBe(node);
  act(() => blur());
  expect(document.activeElement).not.toBe(node);
});
it("waits for a controlled open and cancels a queued selection if the field becomes disabled", () => {
  const instance = createRef<InputNumberHandle>(), request = vi.fn();
  const tree = (open:boolean,disabled:boolean) => <InputNumber instanceRef={instance} editMode="popup"
    defaultValue={234} open={open} disabled={disabled} onOpenChange={request}/>;
  const view = render(tree(false,false));
  const { select } = instance.current!;
  act(() => select());
  expect(request.mock.calls).toEqual([[true]]);
  expect(screen.queryByRole("dialog")).toBeNull();
  view.rerender(tree(true,false));
  let input = screen.getByRole("spinbutton") as HTMLInputElement;
  expect([input.selectionStart,input.selectionEnd]).toEqual([0,3]);
  view.rerender(tree(false,false));
  act(() => select());
  view.rerender(tree(false,true));
  const before = request.mock.calls.length;
  act(() => select());
  expect(request).toHaveBeenCalledTimes(before);
  view.rerender(tree(true,false));
  input = screen.getByRole("spinbutton") as HTMLInputElement;
  expect(input.selectionStart).toBe(input.selectionEnd);
});

it("focuses from the field prefix and leaves nested controls and disabled fields alone", () => {
  const prefix = <><span>Currency</span><button>Choose currency</button></>;
  const view = render(<InputNumber prefix={prefix} />);
  const input = screen.getByRole("spinbutton");
  expect(fireEvent.mouseDown(screen.getByText("Currency"))).toBe(false);
  expect(document.activeElement).toBe(input);
  const button = screen.getByRole("button", {name: "Choose currency"});
  act(() => button.focus());
  expect(fireEvent.mouseDown(button)).toBe(true);
  expect(document.activeElement).toBe(button);
  view.rerender(<InputNumber prefix={prefix} disabled />);
  expect(fireEvent.mouseDown(screen.getByText("Currency"))).toBe(true);
  expect(document.activeElement).not.toBe(input);
});
