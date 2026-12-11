import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import {
  Image,
  ImagePreviewGroup,
  type ImagePreviewGroupInstance,
} from "../index";
afterEach(cleanup);
it("moves through the adjacent loop copy and recenters only on the track's transform transition", () => {
  const ref = createRef<ImagePreviewGroupInstance>(),
    change = vi.fn();
  render(
    <Image.PreviewGroup
      ref={ref}
      images={["a", "a", "c"]}
      defaultValue={3}
      loop
      defaultOpen
      onChange={change}
    />,
  );
  const track = document.querySelector<HTMLElement>(
    "[data-image-preview-track]",
  )!;
  expect(track.children.length).toBe(9);
  expect(track.style.transform).toContain("-500%");
  act(() => ref.current!.zoomIn());
  fireEvent.click(document.querySelector("[data-image-preview-arrow-right]")!);
  expect(screen.getByText("1 / 3")).toBeTruthy();
  expect(change.mock.calls).toEqual([[1, 3]]);
  expect(track.style.transform).toContain("-600%");
  function transition(target: Element, property: string) {
    const event = new Event("transitionend", { bubbles: true });
    Object.defineProperty(event, "propertyName", { value: property });
    fireEvent(target, event);
  }
  transition(track.firstElementChild!, "transform");
  transition(track, "opacity");
  expect(track.style.transform).toContain("-600%");
  transition(track, "transform");
  expect(track.style.transform).toContain("-300%");
  act(() => ref.current!.zoomIn());
  act(() => ref.current!.next());
  expect(track.querySelector("img")?.style.transform).toContain("scale(1)");
  expect(change.mock.calls.at(-1)).toEqual([2, 1]);
});
it("keeps a declined controlled selection, disables boundary arrows, and supports registered thumbnail triggers", () => {
  const change = vi.fn();
  const view = render(
    <ImagePreviewGroup images={["a", "b"]} open value={1} onChange={change} />,
  );
  expect(
    document.querySelector<HTMLButtonElement>(
      "[data-image-preview-arrow-left]",
    )!.disabled,
  ).toBe(true);
  fireEvent.click(document.querySelector("[data-image-preview-arrow-right]")!);
  expect(change.mock.calls).toEqual([[2, 1]]);
  expect(screen.getByText("1 / 2")).toBeTruthy();
  view.unmount();
  render(
    <Image.PreviewGroup>
      <Image src="one" alt="First" />
      <Image src="two" alt="Second" />
    </Image.PreviewGroup>,
  );
  fireEvent.click(screen.getByAltText("Second"));
  expect(screen.getByText("2 / 2")).toBeTruthy();
  expect(document.querySelectorAll("[data-image-preview-stage]")).toHaveLength(
    1,
  );
});

it("honors per-component preset props and explicit instance overrides", () => {
  Image.PreviewGroup.setPropsDefaults({ loop: true });
  try {
    const { rerender } = render(
      <Image.PreviewGroup images={["a", "b"]} open />,
    );
    expect(
      document.querySelectorAll("[data-image-preview-slide]"),
    ).toHaveLength(6);
    rerender(<Image.PreviewGroup images={["a", "b"]} open loop={false} />);
    expect(
      document.querySelectorAll("[data-image-preview-slide]"),
    ).toHaveLength(2);
  } finally {
    Image.PreviewGroup.setPropsDefaults({ loop: undefined });
  }
});

it("reports each image proposal before change and respects controlled selection", () => {
  const ref = createRef<ImagePreviewGroupInstance>();
  const report = vi.fn();
  const props = {
    ref,
    images: ["a", "b", "c"],
    open: true,
    loop: true,
    onValueChange: (value: number) => report("value", value),
    onChange: (value: number, previous: number) => report("change", value, previous),
  };
  const view = render(<ImagePreviewGroup {...props} defaultValue={2} />);
  act(() => {
    ref.current!.next();
    ref.current!.next();
    ref.current!.prev();
  });
  expect(report.mock.calls).toEqual([
    ["value", 3], ["change", 3, 2],
    ["value", 1], ["change", 1, 3],
    ["value", 3], ["change", 3, 1],
  ]);
  expect(screen.getByText("3 / 3")).toBeTruthy();

  view.rerender(<ImagePreviewGroup {...props} value={1} />);
  report.mockClear();
  act(() => {
    ref.current!.next();
    ref.current!.prev();
  });
  expect(report.mock.calls).toEqual([
    ["value", 2], ["change", 2, 1],
    ["value", 3], ["change", 3, 2],
  ]);
  expect(screen.getByText("1 / 3")).toBeTruthy();
});

it("proposes a valid controlled image index when the same data array shrinks", () => {
  const images = ["one.jpg", "two.jpg", "three.jpg"];
  const update = vi.fn(), change = vi.fn();
  const gallery = (value: number) => <ImagePreviewGroup images={images} open
    value={value} onValueChange={update} onChange={change} />;
  const view = render(gallery(3));
  expect(screen.getByText("3 / 3")).toBeTruthy();
  images.splice(2, 1);
  view.rerender(gallery(3));
  expect(screen.getByText("2 / 2")).toBeTruthy();
  expect(update).toHaveBeenCalledExactlyOnceWith(2);
  expect(change).toHaveBeenCalledExactlyOnceWith(2, 3);
  view.rerender(gallery(3));
  view.rerender(gallery(2));
  expect(update).toHaveBeenCalledTimes(1);
  expect(change).toHaveBeenCalledTimes(1);
});
