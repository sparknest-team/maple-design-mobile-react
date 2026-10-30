import { afterEach, describe, expect, it, vi } from "vitest";
import { createRef, StrictMode, useState } from "react";
import {
  render,
  screen,
  fireEvent,
  cleanup,
  act,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input, InputPassword, InputGroup, InputGroupLabel } from "../index";
afterEach(cleanup);
describe("Input direct-edit contract", () => {
  it("owns uncontrolled state and only reads defaultValue initially", () => {
    const change = vi.fn();
    const { rerender } = render(
      <Input defaultValue="first" onChange={change} />,
    );
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "edited" },
    });
    rerender(<Input defaultValue="later" onChange={change} />);
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "edited",
    );
    expect(change.mock.calls[0][0]).toBe("edited");
  });
  it.each(["", null])(
    "does not fall back from controlled %s to defaultValue",
    (value) => {
      render(<Input value={value} defaultValue="fallback" />);
      expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("");
    },
  );
  it("honors controlled rejection and external updates", () => {
    const change = vi.fn();
    const { rerender } = render(<Input value="fixed" onChange={change} />);
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "attempt" },
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "fixed",
    );
    rerender(<Input value="external" onChange={change} />);
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "external",
    );
  });
  it("works with a controlled React state owner", async () => {
    function Demo() {
      const [value, setValue] = useState<string | null>("");
      return <Input value={value} onChange={setValue} />;
    }
    render(<Demo />);
    await userEvent.setup().type(screen.getByRole("textbox"), "React");
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "React",
    );
  });
  it("clears to null once, keeps focus, and does not commit again on blur", async () => {
    const commit = vi.fn();
    function Demo() {
      const [value, setValue] = useState<string | null>("hello");
      return (
        <Input
          value={value}
          onChange={setValue}
          emptyValue={null}
          clearable
          onCommit={commit}
        />
      );
    }
    render(<Demo />);
    await userEvent.setup().click(screen.getByRole("button", { name: "清空" }));
    expect(document.activeElement).toBe(screen.getByRole("textbox"));
    fireEvent.blur(screen.getByRole("textbox"));
    expect(commit).toHaveBeenCalledTimes(1);
    expect(commit.mock.calls[0][0]).toBe(null);
  });
  it("clears an unfocused uncontrolled value without a second blur commit", () => {
    const commit = vi.fn();
    render(
      <Input
        defaultValue="hello"
        emptyValue={null}
        clearable
        onCommit={commit}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "清空" }));
    fireEvent.blur(screen.getByRole("textbox"));
    expect(commit).toHaveBeenCalledTimes(1);
    expect(commit.mock.calls[0][0]).toBe(null);
  });
  it("uses an empty-value factory and recognizes a custom empty sentinel", () => {
    const change = vi.fn();
    render(
      <Input
        defaultValue="hello"
        emptyValues={["EMPTY"]}
        emptyValue={() => "EMPTY"}
        clearable
        onChange={change}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "清空" }));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("");
    expect(change.mock.calls[0][0]).toBe("EMPTY");
  });
  it("does not overwrite a controlled value when the owner rejects clearing", () => {
    const commit = vi.fn();
    render(<Input value="fixed" clearable onCommit={commit} />);
    fireEvent.click(screen.getByRole("button", { name: "清空" }));
    fireEvent.blur(screen.getByRole("textbox"));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "fixed",
    );
    expect(commit).toHaveBeenCalledTimes(1);
  });
  it("keeps IME drafts untruncated and publishes composition end only once", () => {
    const change = vi.fn();
    render(<Input maxLength={2} onChange={change} />);
    const input = screen.getByRole("textbox");
    fireEvent.compositionStart(input);
    fireEvent.change(input, { target: { value: "zhong" } });
    expect(change).not.toHaveBeenCalled();
    expect((input as HTMLInputElement).value).toBe("zhong");
    fireEvent.compositionEnd(input, {
      data: "中文",
      target: { value: "中文" },
    });
    fireEvent.input(input, { target: { value: "中文" } });
    expect(change).toHaveBeenCalledTimes(1);
    expect(change.mock.calls[0][0]).toBe("中文");
  });
  it("lets an external controlled update cancel a stale composition", () => {
    const change = vi.fn();
    const { rerender } = render(<Input value="old" onChange={change} />);
    const input = screen.getByRole("textbox");
    fireEvent.compositionStart(input);
    fireEvent.change(input, { target: { value: "draft" } });
    rerender(<Input value="replacement" onChange={change} />);
    fireEvent.compositionEnd(input, { data: "stale" });
    expect(change).not.toHaveBeenCalled();
    expect((input as HTMLInputElement).value).toBe("replacement");
  });
  it("normalizes number text, keeps position zero, and supplies a decimal keyboard", () => {
    const change = vi.fn();
    render(<Input type="number" onChange={change} />);
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, {
      target: { value: "a-1.2.3", selectionStart: 0, selectionEnd: 0 },
    });
    expect(input.value).toBe("1.23");
    expect(input.selectionStart).toBe(0);
    expect(input.type).toBe("text");
    expect(input.inputMode).toBe("decimal");
  });
  it("does not split surrogate pairs and supports custom character counting", () => {
    const { rerender } = render(<Input maxLength={1} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "😀" } });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("");
    rerender(
      <Input
        maxLength={2}
        wordLength={(text) => Array.from(text).length}
        wordSlice={(text, n) => Array.from(text).slice(0, n).join("")}
      />,
    );
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "😀中文" },
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "😀中",
    );
  });
  it("marks error-only limits without truncating and announces the count", () => {
    render(<Input maxLength={{ length: 2, errorOnly: true }} showWordLimit />);
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "long" },
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "long",
    );
    expect(screen.getByRole("textbox").getAttribute("aria-invalid")).toBe(
      "true",
    );
    expect(screen.getByText("4/2")).toBeTruthy();
  });
  it("trims only at commit and deduplicates Enter followed by blur", () => {
    const change = vi.fn(),
      commit = vi.fn(),
      enter = vi.fn();
    render(
      <Input
        modelModifiers={{ trim: true }}
        onChange={change}
        onCommit={commit}
        onPressEnter={enter}
      />,
    );
    const input = screen.getByRole("textbox");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: " hi " } });
    expect((input as HTMLInputElement).value).toBe(" hi ");
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.blur(input);
    expect(commit).toHaveBeenCalledTimes(1);
    expect(commit.mock.calls[0][0]).toBe("hi");
    expect(enter).toHaveBeenCalledTimes(1);
  });
  it("respects prevented Enter, composing Enter and legacy key code 229", () => {
    const enter = vi.fn();
    const { rerender } = render(
      <Input onPressEnter={enter} onKeyDown={(e) => e.preventDefault()} />,
    );
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
    expect(enter).not.toHaveBeenCalled();
    rerender(<Input onPressEnter={enter} />);
    fireEvent.keyDown(screen.getByRole("textbox"), {
      key: "Enter",
      keyCode: 229,
    });
    fireEvent.compositionStart(screen.getByRole("textbox"));
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
    expect(enter).not.toHaveBeenCalled();
  });
  it.each([{ disabled: true }, { readOnly: true }])(
    "blocks edits and clearing for %j",
    (state) => {
      const change = vi.fn();
      render(
        <Input {...state} defaultValue="fixed" clearable onChange={change} />,
      );
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "changed" },
      });
      expect(change).not.toHaveBeenCalled();
      expect(screen.queryByRole("button", { name: "清空" })).toBeNull();
    },
  );
  it("inherits nested group settings and allows explicit false overrides", () => {
    render(
      <InputGroup variant="outline" size="lg" disabled readOnly>
        <InputGroupLabel>https://</InputGroupLabel>
        <InputGroup>
          <Input aria-label="blocked" />
          <Input aria-label="override" disabled={false} readOnly={false} />
        </InputGroup>
      </InputGroup>,
    );
    expect(
      (screen.getByLabelText("blocked") as HTMLInputElement).disabled,
    ).toBe(true);
    const input = screen.getByLabelText("override") as HTMLInputElement;
    expect(input.disabled).toBe(false);
    expect(input.readOnly).toBe(false);
    expect(input.closest(".mp-field-decorator")?.className).toContain(
      "--variant-outline",
    );
    expect(input.closest(".mp-field-decorator")?.className).toContain(
      "--size-lg",
    );
  });
  it("forwards refs and native attributes to the input, loading does not disable", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <StrictMode>
        <Input
          ref={ref}
          name="email"
          required
          ariaLabel="邮箱"
          loading
          inputAttrs={{ autoComplete: "email" }}
        />
      </StrictMode>,
    );
    expect(ref.current).toBe(screen.getByRole("textbox"));
    expect(ref.current?.name).toBe("email");
    expect(ref.current?.required).toBe(true);
    expect(ref.current?.autocomplete).toBe("email");
    expect(ref.current?.disabled).toBe(false);
    expect(ref.current?.getAttribute("aria-busy")).toBe("true");
  });
  it("supports uncontrolled and controlled password visibility", () => {
    const ref = createRef<HTMLInputElement>(),
      change = vi.fn();
    const { rerender } = render(
      <InputPassword
        ref={ref}
        defaultValue="secret"
        onVisibilityChange={change}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "显示密码" }));
    expect(ref.current?.type).toBe("text");
    expect(ref.current?.value).toBe("secret");
    expect(change).toHaveBeenCalledWith(true);
    rerender(
      <InputPassword
        ref={ref}
        visibility={false}
        onVisibilityChange={change}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "显示密码" }));
    expect(ref.current?.type).toBe("password");
  });
  it("disables password toggling from the group context", () => {
    render(
      <InputGroup disabled>
        <InputPassword defaultValue="secret" />
      </InputGroup>,
    );
    expect(
      (screen.getByRole("button", { name: "显示密码" }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);
  });
  it("restores the initial uncontrolled value on form reset without emitting edits", async () => {
    const change = vi.fn(),
      commit = vi.fn();
    render(
      <form aria-label="form">
        <Input defaultValue="initial" onChange={change} onCommit={commit} />
      </form>,
    );
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "edited" },
    });
    change.mockClear();
    await act(async () => {
      (screen.getByRole("form") as HTMLFormElement).reset();
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "initial",
    );
    expect(change).not.toHaveBeenCalled();
    expect(commit).not.toHaveBeenCalled();
  });
  it("keeps controlled form reset values and honors cancelled resets", async () => {
    const { rerender } = render(
      <form aria-label="form">
        <Input value="controlled" />
      </form>,
    );
    await act(async () => {
      (screen.getByRole("form") as HTMLFormElement).reset();
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "controlled",
    );
    rerender(
      <form aria-label="form" onReset={(e) => e.preventDefault()}>
        <Input defaultValue="initial" />
      </form>,
    );
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "edited" },
    });
    await act(async () => {
      (screen.getByRole("form") as HTMLFormElement).reset();
    });
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "edited",
    );
  });
});
