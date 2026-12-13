import { createPortal, flushSync } from "react-dom";
import { Loading } from "../../loading";
import { Input } from "../../input";
import type { ButtonGroupInstance } from "../index";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Activity, createRef, StrictMode, useState } from "react";
import { act, render, screen, fireEvent, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { Button, ButtonGroup } from "../index";
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
describe("Button contract", () => {
  it.each(["default", "standard", "text", "outline", "tonal"] as const)(
    "restores custom colors after disabling a %s button", variant => {
      const field = (disabled: boolean) => <Button variant={variant} color="#123456" textColor="#abcdef" disabled={disabled}>Save</Button>;
      const view = render(field(false));
      const button = screen.getByRole("button");
      const enabledStyle = button.style.cssText;
      expect(button.style.color).toBe("rgb(171, 205, 239)");
      view.rerender(field(true));
      expect(button.style.color).toBe("");
      expect(button.style.background).toBe("");
      expect(button.style.borderColor).toBe("");
      view.rerender(field(false));
      expect(button.style.cssText).toBe(enabledStyle);
    },
  );
  it("tracks focus on the current element when switching between button and link", async () => {
    const user = userEvent.setup();
    const view = render(<Button>Open</Button>);
    await user.tab();
    expect(screen.getByRole("button").classList.contains("mp-button--focus")).toBe(true);
    view.rerender(<Button component="a" href="#details">Open</Button>);
    const link = screen.getByRole("link");
    expect(link).not.toBe(document.activeElement);
    expect(link.classList.contains("mp-button--focus")).toBe(false);
    await user.tab();
    expect(link).toBe(document.activeElement);
    expect(link.classList.contains("mp-button--focus")).toBe(true);
  });
  it("suppresses retained button and link clicks while an Activity is hidden", () => {
    const clicked = vi.fn(), bubbled = vi.fn();
    function actions(mode: "visible" | "hidden") {
      return <StrictMode><div onClick={bubbled}><Activity mode={mode}>
        <Button onClick={clicked}>Save</Button>
        <Button component="a" href="#details" onClick={clicked}>Details</Button>
      </Activity></div></StrictMode>;
    }
    const view = render(actions("visible"));
    const controls = [screen.getByRole("button"), screen.getByRole("link")];
    view.rerender(actions("hidden"));
    for (const control of controls) expect(fireEvent.click(control)).toBe(false);
    expect(clicked).not.toHaveBeenCalled();
    expect(bubbled).not.toHaveBeenCalled();
    view.rerender(actions("visible"));
    for (const control of controls) expect(fireEvent.click(control)).toBe(true);
    expect(clicked).toHaveBeenCalledTimes(2);
    expect(bubbled).toHaveBeenCalledTimes(2);
  });
  it("uses the current outline default and opts into elevation explicitly", () => {
    const view = render(<Button aria-busy="true">Save</Button>);
    const button = screen.getByRole("button");
    expect(button.className).toContain("--variant-outline");
    expect(button.className).not.toContain("elevation");
    expect(button.getAttribute("aria-busy")).toBe("true");
    view.rerender(<Button variant="default" elevation>Save</Button>);
    expect(button.className).toContain("elevation--1");
  });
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
      const button = screen.getByRole("button");
      for (const target of [button, button.querySelector("span")!]) {
        expect(fireEvent.click(target)).toBe(false);
        expect(bubble).not.toHaveBeenCalled();
      }
      fireEvent.click(link);
      expect(click).not.toHaveBeenCalled();
      expect(bubble).not.toHaveBeenCalled();
    },
  );
  it("restores native bubbling after loading ends or the host changes", () => {
    const ancestor = vi.fn(), click = vi.fn();
    const draw = (loading: boolean, anchor: boolean) => <div data-testid="parent">
      {anchor ? <Button component="a" href="#report" loading={loading} onClick={click}>Report</Button>
        : <Button loading={loading} onClick={click}>Report</Button>}
    </div>;
    const view = render(draw(true, false));
    view.getByTestId("parent").addEventListener("click", ancestor);
    expect(fireEvent.click(view.getByText("Report"))).toBe(false);
    view.rerender(draw(true, true));
    expect(fireEvent.click(view.getByText("Report"))).toBe(false);
    expect(ancestor).not.toHaveBeenCalled();
    view.rerender(draw(false, true));
    expect(fireEvent.click(view.getByText("Report"))).toBe(true);
    expect(ancestor).toHaveBeenCalledTimes(1);
    expect(click).toHaveBeenCalledTimes(1);
  });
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
    expect(b.className).toContain("--variant-outline");
    expect(b.style.borderColor).toBe("red");
    expect(b.style.color).toBe("red");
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
    fireEvent.mouseDown(screen.getByRole("button"), {
      button: 0,
      clientX: 4,
      clientY: 5,
    });
    vi.advanceTimersByTime(31);
    expect(document.querySelector(".mp-ripple")).not.toBeNull();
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
  it.each(["button", "a"] as const)("reports an async %s click failure without retaining the activation guard", async component => {
    const cause = new Error("Save rejected");
    const report = vi.fn();
    vi.stubGlobal("reportError", report);
    let fail!: (error: Error) => void;
    const first = new Promise<void>((_, reject) => { fail = reject; });
    const onClick = vi.fn().mockReturnValueOnce(first).mockResolvedValueOnce(undefined);
    render(component === "a"
      ? <Button component="a" href="#save" onClick={onClick}>Save</Button>
      : <Button onClick={onClick}>Save</Button>);
    const control = screen.getByRole(component === "a" ? "link" : "button", {name: "Save"});
    const user = userEvent.setup();
    await user.tab();
    expect(document.activeElement).toBe(control);
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledOnce();
    expect(control.getAttribute("aria-busy")).toBeNull();
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(2);

    await act(async () => { fail(cause); });
    expect(report).toHaveBeenCalledExactlyOnceWith(cause);
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(3);
    expect(report).toHaveBeenCalledTimes(1);
  });

  it("prevents synchronous reentrant click handlers", () => {
    const click = vi.fn((event) => event.currentTarget.click());
    render(<Button onClick={click}>操作</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(click).toHaveBeenCalledTimes(1);
  });

  it("does not submit twice when a capture handler reactivates the button", () => {
    const submit = vi.fn(event => event.preventDefault());
    const click = vi.fn();
    const capture = vi.fn((event: import("react").MouseEvent<HTMLButtonElement>) => {
      event.currentTarget.click();
    });
    render(<form onSubmit={submit}>
      <Button htmlType="submit" onClickCapture={capture} onClick={click}>Save record</Button>
    </form>);

    fireEvent.click(screen.getByRole("button", { name: "Save record" }));
    expect([capture.mock.calls.length, click.mock.calls.length, submit.mock.calls.length])
      .toEqual([1, 1, 1]);
  });

  it.each([
    { component: "button", state: { disabled: true } },
    { component: "button", state: { loading: true } },
    { component: "a", state: { disabled: true } },
    { component: "a", state: { loading: true } },
  ] as const)("blocks capture and descendant clicks on an inactive $component ($state)", ({ component, state }) => {
    const capture = vi.fn(), click = vi.fn(), childClick = vi.fn(), bubble = vi.fn();
    const content = <span onClick={childClick}>Save</span>;
    const view = render(<div onClick={bubble}>
      {component === "a"
        ? <Button component="a" href="#save" {...state} onClickCapture={capture} onClick={click}>{content}</Button>
        : <Button {...state} onClickCapture={capture} onClick={click}>{content}</Button>}
    </div>);

    expect(fireEvent.click(view.getByText("Save"))).toBe(false);
    expect(capture).not.toHaveBeenCalled();
    expect(childClick).not.toHaveBeenCalled();
    expect(click).not.toHaveBeenCalled();
    expect(bubble).not.toHaveBeenCalled();
  });

  it.each(["button", "a"] as const)("blocks %s when its content starts loading during the same click", component => {
    const clicked = vi.fn(), bubbled = vi.fn();
    function Action() {
      const [loading, setLoading] = useState(false);
      const content = <span onClick={() => flushSync(() => setLoading(true))}>Save</span>;
      return <div onClick={bubbled}>
        {component === "a"
          ? <Button component="a" href="#save" loading={loading} onClick={clicked}>{content}</Button>
          : <Button loading={loading} onClick={clicked}>{content}</Button>}
      </div>;
    }
    render(<Action />);
    expect(fireEvent.click(screen.getByText("Save"))).toBe(false);
    expect(clicked).not.toHaveBeenCalled();
    expect(bubbled).not.toHaveBeenCalled();
  });

  it("invokes the current action if its content replaces the click callback", () => {
    const previous = vi.fn(), current = vi.fn();
    function Action() {
      const [updated, setUpdated] = useState(false);
      return <Button onClick={updated ? current : previous}>
        <span onClick={() => flushSync(() => setUpdated(true))}>Save</span>
      </Button>;
    }
    render(<Action />);
    fireEvent.click(screen.getByText("Save"));
    expect(previous).not.toHaveBeenCalled();
    expect(current).toHaveBeenCalledOnce();
  });
});

it("forwards native pointer and touch events on a busy link while blocking activation and ripples", () => {
  const pointer = vi.fn(), touch = vi.fn(), click = vi.fn();
  render(<Button component="a" loading href="#details" onPointerDown={pointer} onTouchStart={touch} onClick={click}>Details</Button>);
  const link = screen.getByRole("link");
  fireEvent.pointerDown(link);
  fireEvent.touchStart(link);
  fireEvent.click(link);
  expect(pointer).toHaveBeenCalledTimes(1);
  expect(touch).toHaveBeenCalledTimes(1);
  expect(click).not.toHaveBeenCalled();
  expect(link.querySelector(".mp-ripple")).toBeNull();
});

it("shares the compound group and respects configured defaults, overrides and resets", () => {
  expect(Button.Group).toBe(ButtonGroup);
  ButtonGroup.setPropsDefaults({ vertical: true, size: "lg", shape: "rounded" });
  Button.setPropsDefaults({ shape: "pill", htmlType: "submit" });
  try {
    const { rerender } = render(<Button.Group><Button>Apply</Button></Button.Group>);
    const button = screen.getByRole("button");
    expect(screen.getByRole("group").className).toContain("--vertical");
    expect(screen.getByRole("group").className).toContain("--shape-rounded");
    expect(button.className).toContain("--size-lg");
    expect(button.className).toContain("--shape-pill");
    expect(button.getAttribute("type")).toBe("submit");
    rerender(<Button.Group><Button shape="default" htmlType="reset">Apply</Button></Button.Group>);
    expect(button.className).not.toContain("--shape-pill");
    expect(button.getAttribute("type")).toBe("reset");
  } finally {
    Button.setPropsDefaults({ shape: undefined, htmlType: undefined });
    ButtonGroup.setPropsDefaults({ vertical: undefined, size: undefined, shape: undefined });
  }
  expect(renderToString(<Button>Apply</Button>)).toContain('type="button"');
});


it("uses the host device for hover feedback while forwarding mouse events on mobile", () => {
  using agent = vi.spyOn(navigator, "userAgent", "get").mockReturnValue("iPhone");
  const enter = vi.fn();
  render(<Button onMouseEnter={enter}>Preview</Button>);
  const button = screen.getByRole("button");
  fireEvent.mouseEnter(button);
  expect(enter).toHaveBeenCalledTimes(1);
  expect(button.className).not.toContain("--hovering");
  fireEvent.mouseLeave(button);
  agent.mockReturnValue("Desktop");
  fireEvent.mouseEnter(button);
  expect(button.className).toContain("--hovering");
  fireEvent.mouseLeave(button);
  expect(button.className).not.toContain("--hovering");
});

it("scopes nested group defaults and keeps elevation on the enabled group", () => {
  render(<Button.Group disabled stacked size="lg" status="danger">
    <Button>Outer</Button>
    <Button disabled={false} stacked={false}>Override</Button>
    <Button.Group aria-label="Inner" variant="default" elevation={Infinity}>
      <Button elevation={6}>Inner action</Button>
    </Button.Group>
  </Button.Group>);
  const outer = screen.getByRole("button", {name:"Outer"}) as HTMLButtonElement;
  expect(outer.disabled).toBe(true);
  expect(outer.classList.contains("mp-button--stacked")).toBe(true);
  const override = screen.getByRole("button", {name:"Override"}) as HTMLButtonElement;
  expect(override.disabled).toBe(false);
  expect(override.classList.contains("mp-button--stacked")).toBe(false);
  const inner = screen.getByRole("button", {name:"Inner action"}) as HTMLButtonElement;
  expect(inner.disabled).toBe(false);
  expect(inner.classList.contains("mp-button--size-md")).toBe(true);
  expect(inner.className).not.toContain("elevation--");
  expect(screen.getByRole("group", {name:"Inner"}).className).toContain("mp-elevation--1");
});

it("animates keyboard activation on the host and cancels a pending wave when loading begins", () => {
  vi.useFakeTimers();
  const ref = createRef<HTMLButtonElement>();
  const view = render(<Button ref={ref}>Save</Button>);
  const host = screen.getByRole("button");
  expect(ref.current).toBe(host);
  fireEvent.keyDown(host, {key: "Enter"});
  vi.advanceTimersByTime(31);
  expect(host.querySelectorAll(":scope > .mp-ripple")).toHaveLength(1);
  fireEvent.keyDown(host, {key: "Enter", repeat: true});
  vi.advanceTimersByTime(31);
  expect(host.querySelectorAll(":scope > .mp-ripple")).toHaveLength(1);
  fireEvent.keyUp(host, {key: "Enter"});
  view.rerender(<Button ripple={false}>Save</Button>);
  expect(host.querySelector(".mp-ripple")).toBeNull();
  view.rerender(<Button>Save</Button>);
  fireEvent.mouseDown(host, {button: 0});
  view.rerender(<Button loading>Save</Button>);
  vi.advanceTimersByTime(100);
  expect(host.querySelector(".mp-ripple")).toBeNull();
});

it("exposes the committed group settings on the native element across updates", () => {
  const ref = createRef<ButtonGroupInstance>();
  const view = render(<Button.Group ref={ref}><Button>Save</Button></Button.Group>);
  const root = ref.current!;
  expect(root).toBe(screen.getByRole("group"));
  const settings = root.buttonGroupProvider;
  expect(settings).toMatchObject({size: "md", variant: "outline", vertical: false});
  view.rerender(<Button.Group ref={ref} size="lg" elevation={8} vertical disabled color="red">
    <Button>Save</Button>
  </Button.Group>);
  expect(ref.current).toBe(root);
  expect(root.buttonGroupProvider).toBe(settings);
  expect(settings).toMatchObject({size: "lg", elevation: 8, vertical: true, disabled: true, color: "red"});
  expect(Object.isFrozen(root.buttonGroupProvider)).toBe(true);
  expect(screen.getByRole<HTMLButtonElement>("button").disabled).toBe(true);
  view.unmount();
  expect(ref.current).toBeNull();
});

it("honors Loading defaults inside a busy button and keeps its accessible name", () => {
  try {
    Loading.setPropsDefaults({radius: 12, tip: "Working"});
    const view = render(<Button loading>Save</Button>);
    const button = screen.getByRole("button", {name: "Save"});
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.querySelector<HTMLElement>(".mp-loading__circle-block")?.style.width).toBe("24px");
    expect(button.querySelector(".mp-loading__tip")?.textContent).toBe("Working");
    Loading.setPropsDefaults({hideIcon: true});
    view.rerender(<Button loading>Save</Button>);
    expect(button.querySelector("svg")).toBeNull();
    expect(screen.getByRole("button", {name: "Save"})).toBe(button);
    view.rerender(<Button loading loadingMode="line">Save</Button>);
    expect(button.querySelector(".mp-button__loading-line")).toBeTruthy();
    expect(button.querySelector(".mp-loading__tip")).toBeNull();
  } finally {
    Loading.setPropsDefaults({radius: undefined, tip: undefined, hideIcon: undefined});
  }
});

it("keeps a portaled editor's keystrokes independent of its trigger's keyboard shortcuts", async () => {
  const user = userEvent.setup();
  const shortcut = vi.fn();
  const release = vi.fn();
  const editor = createPortal(<input aria-label="Filter" />, document.body);
  render(<Button component="a" href="#filters" onKeyDownCapture={event => {
    shortcut(event.key);
    event.preventDefault();
  }} onKeyUp={event => release(event.key)}>Filters{editor}</Button>);
  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Filter" });
  await user.type(input, "a");
  expect(input.value).toBe("a");
  expect(shortcut).not.toHaveBeenCalled();
  expect(release).not.toHaveBeenCalled();
  screen.getByRole("link").focus();
  await user.keyboard("{Enter}");
  expect(shortcut.mock.calls).toEqual([["Enter"]]);
  expect(release.mock.calls).toEqual([["Enter"]]);
});

it("keeps focus, pointer and touch events on their native side of a portal", () => {
  const focus = vi.fn(), blur = vi.fn(), pointer = vi.fn(), touch = vi.fn();
  render(<Button onFocus={focus} onBlur={blur} onPointerDown={pointer} onTouchStart={touch}>
    Open{createPortal(<input aria-label="Menu search" />, document.body)}
  </Button>);
  const trigger = screen.getByRole("button", { name: "Open" });
  const search = screen.getByRole("textbox");
  for (const node of [search, trigger]) {
    fireEvent.focus(node);
    fireEvent.pointerDown(node);
    fireEvent.touchStart(node);
    fireEvent.blur(node);
  }
  for (const listener of [focus, blur, pointer, touch]) {
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener.mock.calls[0][0].target).toBe(trigger);
  }
});

it("keeps a portaled action independent from the trigger's native activation", async () => {
  const user = userEvent.setup();
  const activate = vi.fn(), action = vi.fn(), ancestor = vi.fn();
  const submit = vi.fn();
  const content = createPortal(<button type="submit" form="menu-form" onClick={action}>Menu action</button>, document.body);
  const draw = (loading: boolean) => <div onClick={ancestor}>
    <form id="menu-form" onSubmit={event => { event.preventDefault(); submit((event.nativeEvent as SubmitEvent).submitter); }} />
    <Button component="a" href="#menu" loading={loading} onClick={activate}>Menu{content}</Button>
  </div>;
  const view = render(draw(false));
  await user.click(screen.getByRole("button", { name: "Menu action" }));
  expect(activate).not.toHaveBeenCalled();
  expect(action).toHaveBeenCalledTimes(1);
  expect(ancestor).toHaveBeenCalledTimes(1);
  view.rerender(draw(true));
  await user.click(screen.getByRole("button", { name: "Menu action" }));
  expect(action).toHaveBeenCalledTimes(2);
  expect(ancestor).toHaveBeenCalledTimes(2);
  const submitter = screen.getByRole("button", { name: "Menu action" });
  expect(submit.mock.calls).toEqual([[submitter], [submitter]]);
  expect(activate).not.toHaveBeenCalled();
});

it("honors external form ownership, validation, submitter data and native reset", async () => {
  const user = userEvent.setup();
  const submit = vi.fn();
  function actions(loading: boolean) {
    return <>
      <form id="delivery" onSubmit={event => {
        event.preventDefault();
        const submitter = (event.nativeEvent as SubmitEvent).submitter;
        submit(submitter, [...new FormData(event.currentTarget, submitter).entries()]);
      }}>
        <input aria-label="Destination" name="destination" required defaultValue="Dock" />
      </form>
      <form id="toolbar">
        <Button form="delivery" htmlType="submit" name="action" value="ship" loading={loading}>Ship</Button>
        <Button form="delivery" htmlType="reset">Reset</Button>
      </form>
    </>;
  }
  const view = render(actions(false));
  const input = screen.getByRole<HTMLInputElement>("textbox");
  const ship = screen.getByRole("button", { name: "Ship" });
  await user.clear(input);
  await user.click(ship);
  expect(input.validity.valueMissing).toBe(true);
  expect(submit).not.toHaveBeenCalled();
  await user.type(input, "Gate");
  view.rerender(actions(true));
  await user.click(ship);
  expect(submit).not.toHaveBeenCalled();
  view.rerender(actions(false));
  await user.click(ship);
  expect(submit.mock.calls).toEqual([[ship, [["destination", "Gate"], ["action", "ship"]]]]);
  await user.click(screen.getByRole("button", { name: "Reset" }));
  expect(input.value).toBe("Dock");
  expect(submit).toHaveBeenCalledOnce();
});

it("keeps hover feedback on the button when its content includes an external portal", async () => {
  const user = userEvent.setup();
  const enter = vi.fn(), leave = vi.fn();
  render(<Button onMouseEnter={enter} onMouseLeave={leave}>Menu
    {createPortal(<span data-testid="menu-surface">Panel</span>, document.body)}
  </Button>);
  const host = screen.getByRole("button", {name: "Menu"});
  const panel = screen.getByTestId("menu-surface");
  await user.hover(panel);
  expect(host.className).not.toContain("--hovering");
  await user.unhover(panel);
  expect(enter).toHaveBeenCalledOnce();
  expect(leave).toHaveBeenCalledOnce();
  enter.mockClear();
  leave.mockClear();
  await user.hover(host);
  expect(enter).toHaveBeenCalledOnce();
  expect(host.className).toContain("--hovering");
  await user.unhover(host);
  expect(leave).toHaveBeenCalledOnce();
  expect(host.className).not.toContain("--hovering");
  await user.hover(host);
  await user.hover(panel);
  expect(host.className).not.toContain("--hovering");
  await user.hover(host);
  expect(host.className).toContain("--hovering");
});

it("preserves keyed buttons and their group semantics when direction and order change", () => {
  const tree = (dir: "rtl" | "ltr", labels: string[]) =>
    <Button.Group aria-label="Actions" dir={dir} variant="standard">
      {labels.map(label => <Button key={label} dir="ltr">{label}</Button>)}
    </Button.Group>;
  const view = render(tree("ltr", ["Save", "Back"]));
  const group = screen.getByRole("group", {name:"Actions"});
  const save = screen.getByRole("button", {name:"Save"});
  view.rerender(tree("rtl", ["Back", "Save", "Next"]));
  expect(group.dir).toBe("rtl");
  expect(save.dir).toBe("ltr");
  expect(group.children[1]).toBe(save);
  expect(save.classList.contains("mp-button--variant-standard")).toBe(true);
  view.rerender(tree("rtl", ["Save"]));
  expect(group.querySelector(":scope > :only-child")).toBe(save);
});

it("preserves the native autofocus target across dialog updates and root changes", () => {
  const view = render(<dialog><Button autofocus>Save</Button></dialog>);
  const target = () => view.container.querySelector("dialog [autofocus]");
  expect(target()?.tagName).toBe("BUTTON");
  view.rerender(<dialog><Button component="a" href="#details" autoFocus>Details</Button></dialog>);
  const link = view.container.querySelector("a");
  expect(link).toBeTruthy();
  expect(target()).toBe(link);
  view.rerender(<dialog><Button component="a" href="#details" autofocus={false} autoFocus>Details</Button></dialog>);
  expect(target()).toBeNull();
  view.rerender(<dialog><Button component="a" href="#details" autofocus>Details</Button></dialog>);
  expect(target()).toBe(link);
});

it("keeps capture handlers on the button DOM so a portaled keyboard action can activate", async () => {
  const user = userEvent.setup();
  const action = vi.fn(), click = vi.fn();
  const captures: string[] = [];
  const button = (disabled: boolean) => <Button component="a" href="#menu" disabled={disabled}
    onClick={click} onClickCapture={event => { captures.push("click"); event.preventDefault(); }}
    onFocusCapture={() => captures.push("focus")} onBlurCapture={() => captures.push("blur")}
    onPointerDownCapture={() => captures.push("pointer")} onTouchStartCapture={() => captures.push("touch")}>
    Menu{createPortal(<button onClick={event => action(event.defaultPrevented)}>Choose</button>, document.body)}
  </Button>;
  const view = render(button(false));
  const outside = screen.getByRole("button", {name:"Choose"});
  for (const disabled of [false, true]) {
    view.rerender(button(disabled));
    outside.focus();
    fireEvent.pointerDown(outside);
    fireEvent.touchStart(outside);
    await user.keyboard("{Enter}");
    outside.blur();
  }
  expect(action.mock.calls).toEqual([[false], [false]]);
  expect(captures).toEqual([]);
  expect(click).not.toHaveBeenCalled();
  view.rerender(button(false));
  const link = screen.getByRole("link", {name:"Menu"});
  link.focus();
  fireEvent.pointerDown(link);
  fireEvent.touchStart(link);
  await user.keyboard("{Enter}");
  link.blur();
  expect(captures).toEqual(["focus", "pointer", "touch", "click", "blur"]);
  expect(click).toHaveBeenCalledTimes(1);
});

it("routes a portaled submitter to its React form action and resets Input after completion", async () => {
  const fallback = vi.fn(), changed = vi.fn();
  let finish!: () => void;
  const action = vi.fn((_data: FormData) => new Promise<void>(resolve => { finish = resolve; }));
  const tree = (loading: boolean) => <>
    <form id="delivery-action" action={fallback}>
      <Input aria-label="Destination" name="destination" defaultValue="Receiving" onChange={changed} required />
    </form>
    {createPortal(<Button form="delivery-action" htmlType="submit" formAction={action} loading={loading}>Send</Button>, document.body)}
  </>;
  const view = render(tree(true));
  const input = screen.getByRole<HTMLInputElement>("textbox", {name:"Destination"});
  const submitter = screen.getByRole("button", {name:"Send"});
  const user = userEvent.setup();

  await user.clear(input);
  await user.type(input, "Gate 4");
  changed.mockClear();
  await user.click(submitter);
  expect(action).not.toHaveBeenCalled();

  view.rerender(tree(false));
  await user.click(submitter);
  expect(action).toHaveBeenCalledOnce();
  expect(action.mock.calls[0][0].get("destination")).toBe("Gate 4");
  expect(fallback).not.toHaveBeenCalled();
  expect(input.value).toBe("Gate 4");

  await act(async () => finish());
  expect(input.value).toBe("Receiving");
  expect(changed).not.toHaveBeenCalled();
});

it("follows a native disabled fieldset without disabling the first legend", () => {
  vi.useFakeTimers();
  const save = vi.fn(), legend = vi.fn();
  const view = render(<fieldset disabled>
    <legend><Button onClick={legend}>Legend action</Button></legend>
    <Button onClick={save}>Save record</Button>
  </fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const control = screen.getByRole("button", {name:"Save record"});
  const exempt = screen.getByRole("button", {name:"Legend action"});
  expect(control.matches(":disabled")).toBe(true);
  expect(exempt.matches(":disabled")).toBe(false);
  fireEvent.click(exempt);
  expect(legend).toHaveBeenCalledOnce();

  fireEvent.mouseDown(control, {button:0});
  act(() => vi.advanceTimersByTime(60));
  expect(control.querySelector(".mp-ripple")).toBeNull();
  fireEvent.click(control);
  expect(save).not.toHaveBeenCalled();

  group.disabled = false;
  fireEvent.mouseDown(control, {button:0});
  group.disabled = true;
  act(() => vi.advanceTimersByTime(60));
  expect(control.querySelector(".mp-ripple")).toBeNull();
  group.disabled = false;
  fireEvent.mouseDown(control, {button:0});
  act(() => vi.advanceTimersByTime(60));
  expect(control.querySelector(".mp-ripple")).toBeTruthy();
  fireEvent.click(control);
  expect(save).toHaveBeenCalledOnce();
});
