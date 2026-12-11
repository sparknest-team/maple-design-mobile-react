import { createRef } from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Grid, GridItem } from "..";
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
it("reserves suffixes and follows keyed DOM order through fragment and component children", () => {
  const root = createRef<HTMLDivElement>();
  const Item = ({ label }: { label: string }) => <Grid.Item>{label}</Grid.Item>;
  const view = (keys: string[], collapsed = true) => (
    <Grid ref={root} cols={3} collapsed={collapsed}>
      {keys.map((k) => (
        <Item key={k} label={k} />
      ))}
      <GridItem suffix>
        {({ overflow }) => (overflow ? "more" : "all")}
      </GridItem>
    </Grid>
  );
  const { rerender } = render(view(["A", "B", "C"]));
  expect(screen.getByText("C").style.display).toBe("none");
  expect(screen.getByText("more").style.gridColumn).toBe("3 / span 1");
  rerender(view(["C", "A", "B"]));
  expect(screen.getByText("C").style.display).toBe("");
  expect(screen.getByText("B").style.display).toBe("none");
  rerender(view(["C", "A", "B"], false));
  expect(screen.getByText("B").style.display).toBe("");
  expect(screen.getByText("all")).toBeTruthy();
  expect(root.current?.style.gridTemplateColumns).toBe(
    "repeat(3, minmax(0px, 1fr))",
  );
});
it("bounds spans and offsets, hides zero spans and isolates nested grids", () => {
  render(
    <Grid cols={4} colGap={7} collapsed>
      <GridItem span={2} offset={2}>
        wide
      </GridItem>
      <GridItem span={0}>empty</GridItem>
      <GridItem>
        <Grid cols={2}>
          <GridItem span={5}>nested</GridItem>
        </Grid>
      </GridItem>
    </Grid>,
  );
  expect(screen.getByText("wide").style.gridColumn).toBe("span 4 / span 4");
  expect(screen.getByText("wide").style.marginInlineStart).toContain("14px");
  expect(screen.getByText("empty").style.display).toBe("none");
  expect(screen.getByText("nested").style.gridColumn).toBe("span 2 / span 2");
  expect(screen.getByText("nested").style.display).toBe("");
});
it("subscribes after switching from scalar inputs and releases media listeners", () => {
  let width = 800;
  const listeners = new Set<() => void>();
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: width >= Number(query.match(/\d+/)?.[0]),
    addListener: (fn: () => void) => listeners.add(fn),
    removeListener: (fn: () => void) => listeners.delete(fn),
  }));
  const { rerender, unmount } = render(<Grid cols={2} />);
  expect(listeners.size).toBe(0);
  rerender(
    <Grid data-testid="grid" cols={{ xs: 3, md: 6, xl: 9 }} rowGap={{ md: 12 }}>
      <GridItem span={{ xs: 1, md: 2 }}>item</GridItem>
    </Grid>,
  );
  expect(screen.getByText("item").style.gridColumn).toBe("span 2 / span 2");
  expect(screen.getByTestId("grid").style.gap).toBe("12px 0px");
  act(() => {
    width = 400;
    listeners.forEach((fn) => fn());
  });
  expect(screen.getByText("item").style.gridColumn).toBe("span 1 / span 1");
  expect(screen.getByTestId("grid").style.gridTemplateColumns).toContain(
    "repeat(3,",
  );
  unmount();
  expect(listeners.size).toBe(0);
});

it("resolves responsive grid settings against the document that contains it", () => {
  const parentMatch = vi.fn(() => ({ matches: true, addListener() {}, removeListener() {} }));
  vi.stubGlobal("matchMedia", parentMatch);
  const frame = document.createElement("iframe");
  document.body.appendChild(frame);
  const owner = frame.contentDocument!;
  const view = frame.contentWindow!;
  const container = owner.body.appendChild(owner.createElement("div"));
  const subscriptions: Array<() => void> = [];
  let width = 380;
  Object.defineProperty(view, "matchMedia", {configurable:true, value: (query: string) => ({
    matches: width >= Number(query.match(/\d+/)?.[0]),
    addEventListener: (_: string, listener: () => void) => subscriptions.push(listener),
    removeEventListener: (_: string, listener: () => void) => subscriptions.splice(subscriptions.indexOf(listener), 1),
  })});
  const example = render(<Grid cols={{ xs:2, md:4 }} colGap={{ xs:4, md:12 }}>
    <Grid.Item span={{ xs:1, md:2 }}>Parcel</Grid.Item>
  </Grid>, {container});
  try {
    const grid = container.firstElementChild as HTMLElement;
    const item = grid.firstElementChild as HTMLElement;
    expect(grid.style.gridTemplateColumns).toBe("repeat(2, minmax(0px, 1fr))");
    expect(item.style.gridColumn).toBe("span 1 / span 1");
    expect(grid.style.gap).toBe("0px 4px");
    expect(parentMatch).not.toHaveBeenCalled();

    act(() => { width = 900; subscriptions.slice().forEach(listener => listener()); });
    expect(grid.style.gridTemplateColumns).toBe("repeat(4, minmax(0px, 1fr))");
    expect(item.style.gridColumn).toBe("span 2 / span 2");
    expect(grid.style.gap).toBe("0px 12px");
  } finally {
    example.unmount();
    frame.remove();
  }
  expect(subscriptions).toHaveLength(0);
});
