import VerificationCode from "../index";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Activity, StrictMode, createRef, useState } from "react";
import { createPortal } from "react-dom";
import { renderToString } from "react-dom/server";
import { DirectCode, type VerificationCodeExpose } from "../DirectCode";
afterEach(cleanup);
it("filters transformed paste, compresses gaps and only finishes a controlled code after acceptance", async () => {
  const finish = vi.fn(),
    change = vi.fn(),
    paste = vi.fn();
  const draw = (value?: string) => (
    <DirectCode
      value={value}
      length={3}
      onChange={change}
      onFinish={finish}
      onPaste={paste}
      pasteTransform={(t) => t.replace("one", "1")}
    />
  );
  const view = render(draw(""));
  const cells = () => view.getAllByRole("textbox") as HTMLInputElement[];
  const send = async () => {
    await act(async () => {
      fireEvent.paste(cells()[2], {
        clipboardData: { getData: () => "one2-3" },
      });
    });
  };
  await send();
  expect(change.mock.calls).toEqual([["123"]]);
  expect(paste.mock.calls[0][0]).toBe("123");
  expect(finish).not.toHaveBeenCalled();
  expect(cells().map((c) => c.value)).toEqual(["", "", ""]);
  view.rerender(draw());
  await send();
  expect(cells().map((c) => c.value)).toEqual(["1", "2", "3"]);
  expect(finish).toHaveBeenCalledExactlyOnceWith("123");
  expect(document.activeElement).toBe(cells()[2]);
});
it("edits Unicode code points with a formatter, masking, deletion and imperative reset", async () => {
  const ref = createRef<VerificationCodeExpose>(),
    change = vi.fn();
  const view = render(
    <DirectCode
      ref={ref}
      ariaLabel="Code"
      length={4}
      type="text"
      masked
      maskSymbol="🌟*"
      formatter={(char) => (char === "-" ? false : char.toUpperCase())}
      onChange={change}
    />,
  );
  const cells = view.getAllByRole("textbox") as HTMLInputElement[];
  await act(async () => {
    fireEvent.paste(cells[0], { clipboardData: { getData: () => "a-🪁b" } });
  });
  expect(change.mock.calls[0][0]).toBe("A🪁B");
  expect(cells.map((c) => c.value)).toEqual(["🌟", "🌟", "🌟", ""]);
  await act(async () => {
    fireEvent.keyDown(cells[3], { key: "Backspace" });
  });
  expect(change.mock.calls.at(-1)?.[0]).toBe("A🪁");
  expect(document.activeElement).toBe(cells[2]);
  act(() => ref.current?.focus(1));
  expect(document.activeElement).toBe(
    view.getByRole("textbox", { name: "Code 2/4" }),
  );
  await act(async () => ref.current?.reset());
  expect(cells.every((c) => c.value === "")).toBe(true);
});

it("renders platform autofill hints on the server and distributes a whole-code native input", () => {
  const view = render(<DirectCode length={4} />);
  const cells = view.getAllByRole("textbox") as HTMLInputElement[];
  const expected = ["off", "off", "off", "off"];
  expect(cells.map(cell => cell.autocomplete)).toEqual(expected);
  const server = document.createElement("div");
  server.innerHTML = renderToString(<DirectCode length={4} />);
  expect(Array.from(server.querySelectorAll("input"), cell => cell.autocomplete)).toEqual(expected);
  fireEvent.input(cells[0], { target: { value: "1234" }, inputType: "insertReplacementText" });
  expect(cells.map(cell => cell.value)).toEqual(["1", "2", "3", "4"]);
});

it("handles a paste event without clipboard data and preserves the current code", () => {
  const paste = vi.fn(), change = vi.fn();
  const view = render(<DirectCode defaultValue="12" length={4} onPaste={paste} onChange={change}/>);
  const cells = view.getAllByRole("textbox") as HTMLInputElement[];
  const event = new Event("paste", {bubbles: true, cancelable: true});
  fireEvent(cells[1], event);
  expect(event.defaultPrevented).toBe(true);
  expect(paste).toHaveBeenCalledWith("", event);
  expect(change).not.toHaveBeenCalled();
  expect(cells.map(cell => cell.value)).toEqual(["1", "2", "", ""]);
});

it("updates native keyboard hints and error state on each code cell", () => {
  const view = render(<DirectCode length={3} type="digit" status="danger" aria-invalid="grammar"/>);
  const cells = view.getAllByRole("textbox") as HTMLInputElement[];
  for (const input of cells) {
    expect(input.inputMode).toBe("numeric");
    expect(input.getAttribute("aria-invalid")).toBe("true");
  }
  view.rerender(<DirectCode length={3} type="alphanumeric" aria-invalid="grammar"/>);
  for (const input of cells) {
    expect(input.inputMode).toBe("text");
    expect(input.getAttribute("aria-invalid")).toBe("grammar");
  }
});

it.each([
  {initial: 6, updated: 4, focused: 3, finishes: ["1345"]},
  {initial: 4, updated: 6, focused: 4, finishes: []},
])("uses the accepted length after a middle-cell paste ($initial to $updated)", async ({initial, updated, focused, finishes}) => {
  const finish = vi.fn();
  function Owner() {
    const [value, setValue] = useState("12");
    const [length, setLength] = useState(initial);
    return <VerificationCode length={length} value={value} onFinish={finish} onChange={next => {
      setValue(next ?? "");
      setLength(updated);
    }} />;
  }
  const view = render(<Owner />);
  const second = view.getAllByRole("textbox")[1] as HTMLInputElement;
  act(() => second.focus());
  fireEvent.paste(second, {clipboardData: {getData: () => "3-45"}});
  await act(async () => {});
  const cells = view.getAllByRole("textbox") as HTMLInputElement[];
  expect(cells).toHaveLength(updated);
  expect(cells.map(cell => cell.value).join("")).toBe("1345");
  expect(finish.mock.calls.map(([code]) => code)).toEqual(finishes);
  expect(document.activeElement).toBe(cells[focused]);
});

it("restores the accepted code after suspending an unfinished composition", async () => {
  const change = vi.fn();
  const focus = vi.fn();
  const ref = createRef<VerificationCodeExpose>();
  const draw = (mode: "visible" | "hidden") => (
    <Activity mode={mode}>
      <VerificationCode ref={ref} length={3} type="text" defaultValue="A"
        onChange={change} onFocus={focus} />
    </Activity>
  );
  const view = render(draw("visible"));
  const first = view.getAllByRole("textbox")[0] as HTMLInputElement;
  act(() => first.focus());
  fireEvent.compositionStart(first);
  fireEvent.change(first, {target: {value: "组"}, isComposing: true});

  view.rerender(draw("hidden"));
  view.rerender(draw("visible"));
  const cells = view.getAllByRole("textbox") as HTMLInputElement[];
  expect(cells.map(cell => cell.value)).toEqual(["A", "", ""]);
  fireEvent.compositionEnd(first, {data: "组", target: {value: "组"}});
  expect(change).not.toHaveBeenCalled();
  act(() => ref.current?.focus(1));
  expect(focus).toHaveBeenCalledTimes(2);
  fireEvent.paste(cells[1], {clipboardData: {getData: () => "BC"}});
  await act(async () => {});
  expect(change).toHaveBeenCalledExactlyOnceWith("ABC");
});

it("discards queued completion and focus when hidden and revealed in the same turn", async () => {
  const finish = vi.fn();
  const draw = (mode: "visible" | "hidden") => (
    <><button type="button">Outside</button><Activity mode={mode}>
      <VerificationCode length={3} autoFocus onFinish={finish} />
    </Activity></>
  );
  const view = render(draw("visible"));
  const first = view.getAllByRole("textbox")[0] as HTMLInputElement;
  expect(document.activeElement).toBe(first);
  fireEvent.paste(first, {clipboardData: {getData: () => "123"}});
  view.rerender(draw("hidden"));
  const outside = view.getByRole("button", {name: "Outside"});
  act(() => outside.focus());
  view.rerender(draw("visible"));
  await act(async () => {});
  expect(finish).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(outside);
  const cells = view.getAllByRole("textbox") as HTMLInputElement[];
  expect(cells.map(cell => cell.value)).toEqual(["1", "2", "3"]);
});

it("emits one group focus when StrictMode replays autofocus effects", () => {
  const focus = vi.fn();
  const view = render(
    <StrictMode><VerificationCode length={3} autoFocus onFocus={focus} /></StrictMode>,
  );
  const cells = view.getAllByRole("textbox");
  expect(document.activeElement).toBe(cells[0]);
  act(() => cells[1].focus());
  expect(focus).toHaveBeenCalledTimes(1);
});

it("leaves native paste in a portaled separator control independent of the code", async () => {
  const paste = vi.fn(), focus = vi.fn(), change = vi.fn();
  const view = render(<DirectCode length={2} onPaste={paste} onFocus={focus} onChange={change}
    separator={() => createPortal(<input aria-label="Outside code" />, document.body)} />);
  const outside = view.getByRole("textbox", {name:"Outside code"});
  act(() => outside.focus());
  expect(focus).not.toHaveBeenCalled();
  expect(fireEvent.paste(outside, {clipboardData: {getData: () => "12"}})).toBe(true);
  await act(async () => {});
  expect(paste).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});
