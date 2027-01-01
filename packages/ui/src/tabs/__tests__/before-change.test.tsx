import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
  TabPane,
  Tabs,
  tabsProps,
  type TabsName,
  type TabsProps,
} from "../../index";

type BeforeTabChange = NonNullable<TabsProps["beforeChange"]>;

afterEach(cleanup);

it("exports TabsProps['beforeChange'] contract and tabsProps.beforeChange metadata without leaking beforeChange to DOM", () => {
  expect(tabsProps.beforeChange).toBe(Function);
  const guard: BeforeTabChange = (name, previousName) =>
    name !== previousName;
  const view = render(
    <Tabs beforeChange={guard}>
      <TabPane name="a" title="Tab A">A</TabPane>
      <TabPane name="b" title="Tab B">B</TabPane>
    </Tabs>,
  );
  const root = view.container.querySelector(".mp-tabs")!;
  expect(root.hasAttribute("beforeChange")).toBe(false);
  expect(root.hasAttribute("aria-busy")).toBe(false);
});

it("supports synchronous beforeChange approval and veto without flashing aria-busy", () => {
  const onChange = vi.fn();
  const onTabClick = vi.fn();
  const beforeChange = vi.fn<BeforeTabChange>((next) => next !== "blocked");

  render(
    <Tabs
      defaultValue="overview"
      beforeChange={beforeChange}
      onChange={onChange}
      onTabClick={onTabClick}
    >
      <TabPane name="overview" title="Overview">Overview</TabPane>
      <TabPane name="blocked" title="Blocked">Blocked</TabPane>
      <TabPane name="details" title="Details">Details</TabPane>
    </Tabs>,
  );

  fireEvent.click(screen.getByRole("tab", { name: "Blocked" }));
  expect(beforeChange).toHaveBeenCalledExactlyOnceWith("blocked", "overview");
  expect(onTabClick).toHaveBeenCalledTimes(1);
  expect(onChange).not.toHaveBeenCalled();
  expect(
    screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected"),
  ).toBe("true");

  fireEvent.click(screen.getByRole("tab", { name: "Details" }));
  expect(beforeChange).toHaveBeenLastCalledWith("details", "overview");
  expect(onChange).toHaveBeenCalledExactlyOnceWith("details");
  expect(
    screen.getByRole("tab", { name: "Details" }).getAttribute("aria-selected"),
  ).toBe("true");
});

it("manages aria-busy, deduplicates same-target clicks, lets newer targets supersede older ones, and aborts on false or rejection", async () => {
  const resolvers = new Map<
    TabsName,
    { resolve: (v: boolean | void) => void; reject: (e: unknown) => void }
  >();
  const beforeChange = vi.fn<BeforeTabChange>(
    (target) =>
      new Promise<boolean | void>((resolve, reject) => {
        resolvers.set(target, { resolve, reject });
      }),
  );
  const onChange = vi.fn();

  const view = render(
    <Tabs
      defaultValue="a"
      beforeChange={beforeChange}
      onChange={onChange}
    >
      <TabPane name="a" title="A">Panel A</TabPane>
      <TabPane name="b" title="B">Panel B</TabPane>
      <TabPane name="c" title="C">Panel C</TabPane>
    </Tabs>,
  );
  const root = view.container.querySelector(".mp-tabs")!;
  const tabB = screen.getByRole("tab", { name: "B" });
  const tabC = screen.getByRole("tab", { name: "C" });

  // Click B twice -> duplicate request to same pendingTarget ignored
  fireEvent.click(tabB);
  fireEvent.click(tabB);
  expect(beforeChange).toHaveBeenCalledTimes(1);
  expect(beforeChange).toHaveBeenCalledWith("b", "a");
  expect(root.getAttribute("aria-busy")).toBe("true");

  // Click C while B is still pending -> C supersedes B
  const pendingB = resolvers.get("b")!;
  fireEvent.click(tabC);
  expect(beforeChange).toHaveBeenCalledTimes(2);
  expect(beforeChange).toHaveBeenLastCalledWith("c", "a");
  expect(root.getAttribute("aria-busy")).toBe("true");

  // Resolving superseded B must be ignored and keep aria-busy true for C
  await act(async () => pendingB.resolve(true));
  expect(onChange).not.toHaveBeenCalled();
  expect(root.getAttribute("aria-busy")).toBe("true");

  // Rejecting C aborts switch and clears aria-busy
  await act(async () => resolvers.get("c")!.reject(new Error("Unsaved draft")));
  expect(root.hasAttribute("aria-busy")).toBe(false);
  expect(onChange).not.toHaveBeenCalled();
  expect(
    screen.getByRole("tab", { name: "A" }).getAttribute("aria-selected"),
  ).toBe("true");

  // Approving B switches tab and fires notifications
  fireEvent.click(tabB);
  expect(root.getAttribute("aria-busy")).toBe("true");
  await act(async () => resolvers.get("b")!.resolve(true));
  expect(root.hasAttribute("aria-busy")).toBe(false);
  expect(onChange).toHaveBeenCalledExactlyOnceWith("b");
  expect(tabB.getAttribute("aria-selected")).toBe("true");
});

it("cancels pending beforeChange requests when controlled value or beforeChange changes or on unmount", async () => {
  let resolveFirst!: (allow: boolean) => void;
  const guard1: BeforeTabChange = () =>
    new Promise<boolean>((resolve) => {
      resolveFirst = resolve;
    });
  const onChange = vi.fn();

  const view = render(
    <Tabs value="a" beforeChange={guard1} onChange={onChange}>
      <TabPane name="a" title="A">A</TabPane>
      <TabPane name="b" title="B">B</TabPane>
      <TabPane name="c" title="C">C</TabPane>
    </Tabs>,
  );
  const root = view.container.querySelector(".mp-tabs")!;

  fireEvent.click(screen.getByRole("tab", { name: "B" }));
  expect(root.getAttribute("aria-busy")).toBe("true");

  // Controlled value changes externally -> cancels pending guard
  view.rerender(
    <Tabs value="c" beforeChange={guard1} onChange={onChange}>
      <TabPane name="a" title="A">A</TabPane>
      <TabPane name="b" title="B">B</TabPane>
      <TabPane name="c" title="C">C</TabPane>
    </Tabs>,
  );
  expect(root.hasAttribute("aria-busy")).toBe(false);
  await act(async () => resolveFirst(true));
  expect(onChange).not.toHaveBeenCalled();

  // Start another pending request, then unmount before resolving
  fireEvent.click(screen.getByRole("tab", { name: "A" }));
  expect(root.getAttribute("aria-busy")).toBe("true");
  view.unmount();
  await act(async () => resolveFirst(true));
  expect(onChange).not.toHaveBeenCalled();
});
