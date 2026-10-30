import { afterEach, describe, expect, it, vi } from "vitest";
import { createRef, StrictMode, useState } from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { Button, ButtonGroup } from "../index";
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
describe("Button contract", () => {
  it("defaults to a non-submit button and forwards native props/ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} name="save" data-extra="yes">
        保存
      </Button>,
    );
    const button = screen.getByRole("button", { name: "保存" });
    expect(button.getAttribute("type")).toBe("button");
    expect(button.getAttribute("data-extra")).toBe("yes");
    expect(button.className).toContain("mp-button--size-md");
    expect(ref.current).toBe(button);
  });
  it("supports keyboard activation and explicit form submission", async () => {
    const submit = vi.fn((event) => event.preventDefault());
    render(
      <form onSubmit={submit}>
        <Button htmlType="submit">提交</Button>
      </form>,
    );
    const user = userEvent.setup();
    await user.tab();
    await user.keyboard("{Enter}");
    expect(submit).toHaveBeenCalledTimes(1);
  });
  it.each([{ disabled: true }, { loading: true }])(
    "blocks button and anchor while %j",
    (props) => {
      const click = vi.fn(),
        bubble = vi.fn();
      render(
        <div onClick={bubble}>
          <Button {...props} onClick={click}>
            按钮
          </Button>
          <Button component="a" href="/next" {...props} onClick={click}>
            链接
          </Button>
        </div>,
      );
      expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(
        true,
      );
      const link = screen.getByRole("link");
      expect(link.hasAttribute("href")).toBe(false);
      expect(link.getAttribute("aria-disabled")).toBe("true");
      expect(link.getAttribute("tabindex")).toBe("-1");
      fireEvent.click(link);
      expect(click).not.toHaveBeenCalled();
      expect(bubble).not.toHaveBeenCalled();
    },
  );
  it("inherits group configuration, handles explicit false and reactive updates", () => {
    const { rerender } = render(
      <ButtonGroup size="lg" disabled color="red">
        <Button>A</Button>
        <Button disabled={false}>B</Button>
      </ButtonGroup>,
    );
    expect(
      (screen.getByText("A").closest("button") as HTMLButtonElement).disabled,
    ).toBe(true);
    const b = screen.getByText("B").closest("button")!;
    expect(b.disabled).toBe(false);
    expect(b.style.background).toBe("red");
    expect(b.className).toContain("--size-lg");
    expect(b.className).not.toContain("elevation");
    rerender(
      <ButtonGroup size="sm">
        <Button>A</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole("button").className).toContain("--size-sm");
  });
  it("keeps native link props and ref; disabled custom colors are suppressed", () => {
    const ref = createRef<HTMLAnchorElement>();
    const { rerender } = render(
      <Button component="a" ref={ref} href="/help" target="_blank">
        帮助
      </Button>,
    );
    expect(ref.current?.getAttribute("href")).toBe("/help");
    rerender(
      <Button disabled color="red" textColor="blue">
        帮助
      </Button>,
    );
    expect(screen.getByRole("button").style.background).toBe("");
    expect(screen.getByRole("button").style.color).toBe("");
  });
  it("retains zero as content and avoids leaking custom props to the DOM", () => {
    render(
      <Button
        status="danger"
        variant="tonal"
        icon={<b>!</b>}
        stacked
        elevation={4}
      >
        {0}
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button.className).not.toContain("--icon-only");
    expect(button.hasAttribute("variant")).toBe(false);
    expect(button.hasAttribute("stacked")).toBe(false);
  });
  it.each(["default", "fill", "line"] as const)(
    "renders loading mode %s accessibly",
    (loadingMode) => {
      render(
        <Button loading loadingMode={loadingMode} icon={<i>★</i>}>
          保存
        </Button>,
      );
      expect(screen.getByRole("button").getAttribute("aria-busy")).toBe("true");
      expect(document.querySelectorAll(".mp-button__loading")).toHaveLength(1);
    },
  );
  it.each(["circle", "wave", "cube", "rect", "disappear"] as const)(
    "supports loading animation %s",
    (type) => {
      render(
        <Button loading loadingType={type} loadingSize={18}>
          保存
        </Button>,
      );
      expect(document.querySelector(`.mp-loading__${type}`)).not.toBeNull();
    },
  );
  it("cleans ripple timers on unmount under StrictMode", () => {
    vi.useFakeTimers();
    vi.stubGlobal("PointerEvent", MouseEvent);
    const { unmount } = render(
      <StrictMode>
        <Button>水波</Button>
      </StrictMode>,
    );
    fireEvent.pointerDown(screen.getByRole("button"), {
      button: 0,
      clientX: 4,
      clientY: 5,
    });
    expect(document.querySelector(".mp-button__ripple")).not.toBeNull();
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
  it("renders on the server without document access", () => {
    expect(
      renderToString(
        <ButtonGroup>
          <Button loading>保存</Button>
        </ButtonGroup>,
      ),
    ).toContain('aria-busy="true"');
  });
  it("prevents synchronous reentrant click handlers", () => {
    const click = vi.fn((event) => event.currentTarget.click());
    render(<Button onClick={click}>操作</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(click).toHaveBeenCalledTimes(1);
  });
});
