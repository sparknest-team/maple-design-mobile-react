import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Skeleton, SkeletonLine, SkeletonShape } from "..";

afterEach(cleanup);
it("resolves numeric strings and retains explicit CSS lengths in content and standalone rows", () => {
  const view = render(
    <Skeleton
      avatar
      title
      card
      avatarSize="32"
      titleWidth="42%"
      cardHeight="80"
      rows="2.9"
      rowsWidth={[12.5, "4em"]}
    />,
  );
  const node = (name: string) =>
    view.container.querySelector<HTMLElement>(".mp-skeleton__" + name)!;
  expect(node("card").style.height).toBe("80px");
  expect(node("avatar").style.width).toBe("32px");
  expect(node("title").style.width).toBe("42%");
  expect(node("row").style.width).toBe("12.5px");
  expect(view.container.querySelectorAll(".mp-skeleton__row")).toHaveLength(2);
  view.rerender(<Skeleton.Line rows={2} widths={["25", "80%"]} />);
  expect(view.container.querySelector("li")?.style.width).toBe("25px");
});
it("gives fullscreen precedence over templates and clears busy state when content is ready", () => {
  const view = render(
    <Skeleton fullscreen fullscreenZIndex="invalid" template={<b>Template</b>}>
      Ready
    </Skeleton>,
  );
  expect(
    view.container.querySelector<HTMLElement>(".mp-skeleton__fullscreen")?.style
      .zIndex,
  ).toBe("0");
  expect(view.queryByText("Template")).toBeNull();
  view.rerender(<Skeleton template={<b>Template</b>}>Ready</Skeleton>);
  expect(view.getByText("Template")).toBeTruthy();
  view.rerender(
    <Skeleton loading={false} fullscreen>
      Ready
    </Skeleton>,
  );
  expect(view.getByText("Ready").getAttribute("aria-busy")).toBe("false");
});
it("shares named and compound subcomponents with independent defaults", () => {
  expect(Skeleton.Line).toBe(SkeletonLine);
  expect(Skeleton.Shape).toBe(SkeletonShape);
  Skeleton.Line.setPropsDefaults({ rows: 2 });
  Skeleton.Shape.setPropsDefaults({ shape: "circle" });
  try {
    const view = render(
      <>
        <Skeleton.Line />
        <Skeleton.Shape size="lg" />
      </>,
    );
    expect(view.container.querySelectorAll("li")).toHaveLength(2);
    expect(
      view.container
        .querySelector(".mp-skeleton-shape--circle")
        ?.getAttribute("aria-hidden"),
    ).toBe("true");
  } finally {
    Skeleton.Line.setPropsDefaults({ rows: undefined });
    Skeleton.Shape.setPropsDefaults({ shape: undefined });
  }
});
