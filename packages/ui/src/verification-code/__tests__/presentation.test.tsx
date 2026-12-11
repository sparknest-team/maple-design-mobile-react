import { createRef } from "react";
import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { VerificationCode, verificationCodeProps, type VerificationCodeExpose } from "..";
import { Form, type FormInstance } from "../../form";

afterEach(cleanup);
it("publishes a finished draft only after confirmation and guard acceptance", async () => {
  const events: string[] = [];
  let allowed = false;
  const view = render(
    <VerificationCode
      length={3}
      ariaLabel="Code"
      editMode="popup"
      beforeCommit={() => allowed}
      onValueChange={(n) => events.push("model " + n)}
      onChange={(n) => events.push("change " + n)}
      onFinish={(n) => events.push("finish " + n)}
    />,
  );
  const trigger = view.getByRole("button", { name: "Code" });
  const paste = async () => {
    await act(async () => {
      fireEvent.paste(view.getAllByRole("textbox")[0], {
        clipboardData: { getData: () => "123" },
      });
    });
  };
  fireEvent.click(trigger);
  await paste();
  expect(events).toEqual([]);
  fireEvent.click(view.getByRole("button", { name: "取消" }));
  expect(events).toEqual([]);
  fireEvent.click(trigger);
  await paste();
  const confirm = view.getByRole("button", { name: "确认" });
  await act(async () => {
    fireEvent.click(confirm);
  });
  expect(events).toEqual([]);
  expect(view.getByRole("dialog")).toBeTruthy();
  allowed = true;
  await act(async () => {
    fireEvent.click(confirm);
  });
  expect(events).toEqual(["model 123", "change 123", "finish 123"]);
  expect(view.queryByRole("dialog")).toBeNull();
});

it("opens on imperative focus, selects the requested cell, and resets only the draft", async () => {
  const ref = createRef<VerificationCodeExpose>();
  const changed: string[] = [];
  const view = render(
    <VerificationCode
      ref={ref}
      ariaLabel="Pickup"
      editMode="popup"
      length={4}
      defaultValue="123"
      onChange={(value) => changed.push(String(value))}
    />,
  );
  await act(async () => ref.current?.focus(1));
  expect(document.activeElement).toBe(
    view.getByRole("textbox", { name: "Pickup 2/4" }),
  );
  act(() => ref.current?.blur());
  expect(document.activeElement?.tagName).not.toBe("INPUT");
  await act(async () => ref.current?.reset());
  expect(
    (view.getAllByRole("textbox") as HTMLInputElement[]).map((el) => el.value),
  ).toEqual(["", "", "", ""]);
  fireEvent.click(view.getByRole("button", { name: "取消" }));
  expect(changed).toEqual([]);
  await act(async () => ref.current?.reset());
  expect(
    (view.getAllByRole("textbox") as HTMLInputElement[]).every(
      (el) => !el.value,
    ),
  ).toBe(true);
  fireEvent.click(view.getByRole("button", { name: "取消" }));
  await act(async () => ref.current?.focus());
  expect(
    (view.getAllByRole("textbox") as HTMLInputElement[])
      .map((el) => el.value)
      .join(""),
  ).toBe("123");
});
it("discards a reset when the owner keeps the popup closed", async () => {
  const ref = createRef<VerificationCodeExpose>();
  const requests: boolean[] = [];
  const draw = (open: boolean) => (
    <VerificationCode
      ref={ref}
      ariaLabel="Pickup"
      editMode="popup"
      defaultValue="1234"
      length={4}
      open={open}
      onOpenChange={(v) => requests.push(v)}
    />
  );
  const view = render(draw(false));
  await act(async () => ref.current?.reset());
  expect(requests).toEqual([true]);
  expect(view.queryByRole("dialog")).toBeNull();
  view.rerender(draw(true));
  await act(async () => {});
  expect(
    (view.getAllByRole("textbox") as HTMLInputElement[])
      .map((el) => el.value)
      .join(""),
  ).toBe("1234");
});
it("reads masked Unicode and custom empty text without mounting editable cells", () => {
  const ref = createRef<VerificationCodeExpose>();
  const view = render(
    <VerificationCode
      ref={ref}
      readPretty
      value="🪁a"
      type="text"
      masked
      maskSymbol="🌟!"
      ariaLabel="Pickup"
    />,
  );
  expect(view.getByRole("group", { name: "Pickup" }).textContent).toBe("🌟🌟");
  act(() => {
    ref.current?.focus();
    ref.current?.reset();
  });
  expect(view.queryByRole("textbox")).toBeNull();
  view.rerender(
    <VerificationCode readPretty value={null} emptyText="No code" />,
  );
  expect(view.getByRole("group").textContent).toBe("No code");
});

it.each([
  { defaultValue: undefined, emptyValue: undefined, expected: "" },
  { defaultValue: "1234", emptyValue: undefined, expected: "1234" },
  { defaultValue: "1234", emptyValue: null, expected: null },
  { defaultValue: "1234", emptyValue: () => "00", expected: "00" },
])("stages the configured clear value without finishing a code", async ({ defaultValue, emptyValue, expected }) => {
  expect(verificationCodeProps.emptyValue.default).toBeUndefined();
  const update = vi.fn(), change = vi.fn(), finish = vi.fn();
  const view = render(<VerificationCode value="5678" length={4} clearable defaultOpen editMode="popup"
    defaultValue={defaultValue} emptyValue={emptyValue}
    onValueChange={update} onChange={change} onFinish={finish} />);
  const dialog = within(view.getByRole("dialog"));
  fireEvent.click(dialog.getByRole("button", { name: "清空" }));
  expect(dialog.getAllByRole<HTMLInputElement>("textbox").map(input => input.value).join("")).toBe(expected ?? "");
  expect(update).not.toHaveBeenCalled();
  await act(async () => { fireEvent.click(dialog.getByRole("button", { name: "确认" })); });
  expect(update).toHaveBeenCalledExactlyOnceWith(expected);
  expect(update).toHaveBeenCalledBefore(change);
  expect(change).toHaveBeenCalledExactlyOnceWith(expected);
  expect(finish).not.toHaveBeenCalled();
});

it("retains usable methods when switching between direct input, reading and delayed editing", async () => {
  const ref = createRef<VerificationCodeExpose>();
  const open = vi.fn();
  const draw = (editMode: "direct" | "popup", readPretty = false) =>
    <VerificationCode ref={ref} length={3} ariaLabel="Code" editMode={editMode}
      readPretty={readPretty} onOpenChange={open} />;
  const view = render(draw("direct"));
  const retained = ref.current!;
  view.rerender(draw("popup", true));
  act(() => retained.focus(1));
  expect(open).not.toHaveBeenCalled();
  view.rerender(draw("popup"));
  await act(async () => retained.focus(1));
  expect(open).toHaveBeenCalledExactlyOnceWith(true);
  const cells = within(view.getByRole("dialog")).getAllByRole("textbox");
  expect(document.activeElement).toBe(cells[1]);
  expect(ref.current).toBe(retained);
  view.unmount();
  await act(async () => retained.reset());
  expect(open).toHaveBeenCalledOnce();
});

it.each([false, true])("discards queued code input after cancellation (controlled open: %s)", async controlled => {
  const pasted = vi.fn(), input = vi.fn(), transformed = vi.fn((value:string) => value);
  const finished = vi.fn(), changed = vi.fn(), requested = vi.fn();
  const view = render(<VerificationCode editMode="popup" ariaLabel="Code" defaultOpen length={3}
    open={controlled ? true : undefined} onOpenChange={requested}
    pasteTransform={transformed} onPaste={pasted} onInput={input} onValueChange={changed} onFinish={finished}/>);
  const dialog = view.getByRole("dialog");
  const cell = within(dialog).getAllByRole("textbox")[0];
  await act(async () => {
    fireEvent.keyDown(dialog, {key:"Escape"});
    fireEvent.paste(cell, {clipboardData:{getData:()=>"876"}});
    fireEvent.change(cell, {target:{value:"9"}});
  });
  expect(requested.mock.calls).toEqual([[false]]);
  expect(transformed).not.toHaveBeenCalled();
  expect(pasted).not.toHaveBeenCalled();
  expect(input).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();
  expect(finished).not.toHaveBeenCalled();
  expect(!!view.queryByRole("dialog")).toBe(controlled);

  if (!controlled) fireEvent.click(view.getByRole("button", {name:"Code"}));
  const editor = within(view.getByRole("dialog"));
  const fields = editor.getAllByRole<HTMLInputElement>("textbox");
  expect(fields.map(field => field.value)).toEqual(["", "", ""]);
  await act(async () => { fireEvent.paste(fields[0], {clipboardData:{getData:()=>"123"}}); });
  expect(transformed).toHaveBeenCalledExactlyOnceWith("123");
  expect(pasted.mock.calls.map(([value]) => value)).toEqual(["123"]);
  expect(changed).not.toHaveBeenCalled();
  expect(finished).not.toHaveBeenCalled();
  await act(async () => { fireEvent.click(editor.getByRole("button", {name:/confirm|确定|确认/i})); });
  expect(changed).toHaveBeenCalledExactlyOnceWith("123");
  expect(finished).toHaveBeenCalledExactlyOnceWith("123");
});

it("associates the popup code group with current form feedback in its own DOM root", async () => {
  const form = createRef<FormInstance>();
  const host = document.createElement("div");
  const shadow = host.attachShadow({ mode: "closed" });
  const container = document.createElement("div");
  const popup = document.createElement("div");
  const hint = document.createElement("p");
  hint.id = "pickup-code-hint";
  hint.textContent = "Read the code from the receipt";
  shadow.append(container);
  popup.append(hint);
  document.body.append(host, popup);
  const field = (help?: string) => <Form ref={form} model={{ code: "" }}>
    <Form.Item label="Pickup code" field="code" help={help}>
      <VerificationCode open editMode="popup" popupContainer={popup} aria-label="Pickup code"
        aria-describedby={hint.id} />
    </Form.Item>
  </Form>;
  const view = render(field("Check the code"), { container });
  try {
    const dialog = within(popup).getByRole("dialog", { name: "Pickup code" });
    const code = within(dialog).getByRole("group", { name: "Pickup code" });
    const describedBy = () => code.getAttribute("aria-describedby")?.split(" ");
    const feedbackId = describedBy()?.at(1);
    expect(describedBy()).toEqual([hint.id, feedbackId]);
    expect(document.getElementById(feedbackId!)?.textContent).toBe("Check the code");
    expect(dialog.getAttribute("aria-describedby")).toBe(code.getAttribute("aria-describedby"));

    await act(async () => { form.current!.setFields({ code: { message: "That code has expired" } }); });
    expect(describedBy()).toEqual([hint.id, feedbackId]);
    expect(document.getElementById(feedbackId!)?.textContent).toBe("That code has expired");

    await act(async () => { form.current!.clearValidate(); });
    view.rerender(field());
    expect(describedBy()).toEqual([hint.id]);
    expect(document.getElementById(feedbackId!)).toBeNull();
  } finally {
    view.unmount();
    host.remove();
    popup.remove();
  }
});
