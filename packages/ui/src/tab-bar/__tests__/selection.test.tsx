import { createPortal } from "react-dom";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import TabBar, { type TabBarProps } from "..";
afterEach(cleanup);
const bar = (
  props: TabBarProps = {},
  names: (string | number | undefined)[] = [undefined, undefined, undefined],
) => (
  <TabBar aria-label="Sections" {...props}>
    {names.map((name, i) => (
      <TabBar.Item
        key={name === undefined ? "index-" + i : typeof name + name}
        name={name}
        label={"Item " + i}
      />
    ))}
  </TabBar>
);
const button = (index: number) =>
  screen.getByRole("button", { name: "Item " + index });
const selected = () =>
  screen.getAllByRole("button", { pressed: true }).map((el) => el.textContent);
function deferred() {
  let resolve!: (v: boolean) => void;
  const promise = new Promise<boolean>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}
it("selects a numeric name before an unnamed position and keeps string names distinct", () => {
  const view = render(bar({ value: 0 }, [undefined, 0, "0"]));
  expect(selected()).toEqual(["Item 1"]);
  view.rerender(bar({ value: "0" }, [undefined, 0, "0"]));
  expect(selected()).toEqual(["Item 2"]);
});
it("preserves the last controlled value on release and ignores changes to the default", () => {
  const onChange = vi.fn();
  const view = render(bar({ value: 1, defaultValue: 2, onChange }));
  fireEvent.click(button(0));
  expect(selected()).toEqual(["Item 1"]);
  view.rerender(bar({ defaultValue: 0, onChange }));
  expect(selected()).toEqual(["Item 1"]);
  fireEvent.click(button(2));
  expect(selected()).toEqual(["Item 2"]);
  expect(onChange.mock.calls.flat()).toEqual([0, 2]);
});
it("accepts only the latest guard, keeps committed state visible and deduplicates a pending target", async () => {
  const a = deferred(),
    b = deferred(),
    guard = vi.fn((n) => (n === 1 ? a.promise : b.promise)),
    onChange = vi.fn();
  render(bar({ beforeChange: guard, onChange }));
  fireEvent.click(button(1));
  fireEvent.click(button(1));
  fireEvent.click(button(2));
  expect(guard).toHaveBeenCalledTimes(2);
  expect(selected()).toEqual(["Item 0"]);
  expect(screen.getByRole("group").getAttribute("aria-busy")).toBe("true");
  await act(async () => b.resolve(true));
  await act(async () => a.resolve(true));
  expect(selected()).toEqual(["Item 2"]);
  expect(onChange.mock.calls.flat()).toEqual([2]);
  expect(screen.getByRole("group").hasAttribute("aria-busy")).toBe(false);
});
it.each(["remove", "unmount", "loading", "current"] as const)(
  "invalidates an outstanding guard on %s",
  async (mode) => {
    const p = deferred(),
      onChange = vi.fn(),
      props = { value: "a", beforeChange: () => p.promise, onChange };
    const view = render(bar(props, ["a", "b"]));
    fireEvent.click(button(1));
    if (mode === "remove") view.rerender(bar(props, ["a"]));
    if (mode === "unmount") view.unmount();
    if (mode === "loading")
      view.rerender(bar({ ...props, loading: true }, ["a", "b"]));
    if (mode === "current") fireEvent.click(button(0));
    await act(async () => p.resolve(true));
    expect(onChange).not.toHaveBeenCalled();
  },
);
it("reports a rejected guard without changing selection and allows retry", async () => {
  const error = new Error("offline"),
    guard = vi.fn().mockRejectedValueOnce(error).mockResolvedValueOnce(true),
    onGuardError = vi.fn();
  render(bar({ beforeChange: guard, onGuardError }));
  await act(async () => fireEvent.click(button(2)));
  expect(onGuardError).toHaveBeenCalledWith(error, 2);
  expect(selected()).toEqual(["Item 0"]);
  await act(async () => fireEvent.click(button(2)));
  expect(selected()).toEqual(["Item 2"]);
});
it("clamps only unnamed out-of-range indices and separates normalization from user changes", () => {
  const onValueChange = vi.fn(),
    onChange = vi.fn();
  render(bar({ defaultValue: 99, onValueChange, onChange }));
  expect(selected()).toEqual(["Item 2"]);
  expect(onValueChange.mock.calls.flat()).toEqual([2]);
  expect(onChange).not.toHaveBeenCalled();
});
it("registers items rendered by a custom component and reserves space for the action", () => {
  const onFabClick = vi.fn();
  function Items() {
    return (
      <>
        <TabBar.Item label="A" />
        <TabBar.Item label="B" />
      </>
    );
  }
  const view = render(
    <TabBar fab="Add" onFabClick={onFabClick}>
      <Items />
    </TabBar>,
  );
  expect(
    screen
      .getByRole("button", { name: "A" })
      .classList.contains("mp-tab-bar-item--right-half-space"),
  ).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "B" }));
  expect(selected()).toEqual(["B"]);
  fireEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(onFabClick).toHaveBeenCalledTimes(1);
  view.rerender(
    <TabBar>
      <Items />
    </TabBar>,
  );
  expect(
    screen
      .getByRole("button", { name: "A" })
      .classList.contains("mp-tab-bar-item--right-half-space"),
  ).toBe(false);
});
it("remeasures fixed placeholder height when the safe area changes and cleans up observation", () => {
  let notify = () => {};
  const disconnect = vi.fn();
  class Observer {
    constructor(callback: () => void) {
      notify = callback;
    }
    observe() {}
    disconnect = disconnect;
  }
  vi.stubGlobal("ResizeObserver", Observer);
  try {
    const view = render(<TabBar fixed placeholder safeArea />);
    const group = screen.getByRole("group");
    vi.spyOn(group, "getBoundingClientRect").mockReturnValue({
      height: 88,
    } as DOMRect);
    act(() => notify());
    expect(
      (view.container.querySelector(".mp-tab-bar__placeholder") as HTMLElement)
        .style.height,
    ).toBe("88px");
    view.rerender(<TabBar fixed />);
    expect(view.container.querySelector(".mp-tab-bar__placeholder")).toBeNull();
    expect(disconnect).toHaveBeenCalled();
  } finally {
    vi.unstubAllGlobals();
  }
});
it("keeps committed slot content and badge state after a guard declines", async () => {
  render(
    <TabBar defaultValue="a" variant="pill" beforeChange={() => false}>
      <TabBar.Item
        name="a"
        badge
        renderIcon={({ active }) => <i>{active ? "Selected" : "Idle"}</i>}
      >
        {({ active }) => (active ? "Current" : "Open")}
      </TabBar.Item>
      <TabBar.Item name="b" label="Other" />
    </TabBar>,
  );
  await act(async () =>
    fireEvent.click(screen.getByRole("button", { name: "Other" })),
  );
  expect(screen.getByRole("button", { pressed: true }).textContent).toContain(
    "SelectedCurrent",
  );
  expect(
    document.querySelector(".mp-tab-bar-item__badge .mp-badge__dot-content"),
  ).toBeTruthy();
});

it("waits for every result returned by a guard before selecting", async () => {
  const check = deferred();
  const guard = vi.fn(() => [true, check.promise]);
  render(bar({ beforeChange: guard }));
  await act(async () => fireEvent.click(button(2)));
  expect(selected()).toEqual(["Item 0"]);
  expect(screen.getByRole("group").getAttribute("aria-busy")).toBe("true");
  await act(async () => check.resolve(false));
  expect(selected()).toEqual(["Item 0"]);
  expect(screen.getByRole("group").hasAttribute("aria-busy")).toBe(false);
});

it("keeps configured guards pending across parent renders and notifies the current listeners", async () => {
  const check = deferred();
  const previous = vi.fn(), change = vi.fn(), valueChange = vi.fn();
  TabBar.setPropsDefaults({ beforeChange: [() => true, () => check.promise] });
  try {
    const view = render(bar({ onChange: previous, onValueChange: previous }));
    fireEvent.click(button(1));
    view.rerender(bar({ onChange: change, onValueChange: valueChange }));
    expect(screen.getByRole("group").getAttribute("aria-busy")).toBe("true");
    await act(async () => check.resolve(true));
    expect(selected()).toEqual(["Item 1"]);
    expect(previous).not.toHaveBeenCalled();
    expect(change).toHaveBeenCalledExactlyOnceWith(1);
    expect(valueChange).toHaveBeenCalledExactlyOnceWith(1);
  } finally {
    TabBar.setPropsDefaults({ beforeChange: undefined });
  }
});

it("does not select a tab when its custom content activates an external portal", () => {
  const outside = vi.fn(), click = vi.fn(), request = vi.fn();
  render(<TabBar defaultValue="inbox" onValueChange={request}>
    <TabBar.Item name="inbox" label="Inbox" />
    <TabBar.Item name="saved" onClick={click}>
      <span>Saved</span>
      {createPortal(<button type="button" onClick={outside}>External action</button>, document.body)}
    </TabBar.Item>
  </TabBar>);
  fireEvent.click(screen.getByRole("button", {name:"External action"}));
  expect(outside).toHaveBeenCalledOnce();
  expect(click).not.toHaveBeenCalled();
  expect(request).not.toHaveBeenCalled();
  expect(screen.getByRole("button", {name:"Inbox"}).getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(screen.getByText("Saved"));
  expect(click).toHaveBeenCalledWith("saved");
  expect(request).toHaveBeenCalledWith("saved");
});
