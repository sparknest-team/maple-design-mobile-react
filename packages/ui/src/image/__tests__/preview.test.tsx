import { Activity, createRef } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, onTestFinished, vi } from "vitest";
import Image, { ImagePreview, ImagePreviewGroup, type ImagePreviewGroupInstance, type ImagePreviewInstance } from "../index";
afterEach(cleanup);

it("preserves fullscreen promises, tolerates toolbar refusal and uses the preview document", async () => {
  const iframe = document.createElement("iframe");
  document.body.appendChild(iframe);
  const owner = iframe.contentDocument!;
  const api = createRef<ImagePreviewInstance>();
  const view = render(<ImagePreview ref={api} src="map.svg" defaultOpen popupContainer={owner.body}
    actionsLayout={["fullScreen"]} />);
  try {
    const stage = owner.querySelector<HTMLElement>("[data-image-preview-stage]")!;
    expect(stage).not.toBeNull();
    Object.defineProperty(stage, "requestFullscreen", { configurable: true, value: undefined });
    expect(api.current!.toggleFullscreen()).toBeUndefined();

    const entered = Promise.resolve();
    const enter = vi.fn(() => entered);
    Object.defineProperty(stage, "requestFullscreen", { configurable: true, value: enter });
    expect(api.current!.toggleFullscreen()).toBe(entered);
    expect(enter.mock.contexts[0]).toBe(stage);

    const exited = Promise.resolve();
    const exit = vi.fn(() => exited);
    Object.defineProperty(owner, "exitFullscreen", { configurable: true, value: exit });
    Object.defineProperty(owner, "fullscreenElement", { configurable: true, value: stage });
    expect(api.current!.toggleFullscreen()).toBe(exited);
    expect(exit.mock.contexts[0]).toBe(owner);

    const denied = new Error("Fullscreen denied");
    Object.defineProperty(owner, "fullscreenElement", { configurable: true, value: null });
    enter.mockRejectedValue(denied);
    await expect(api.current!.toggleFullscreen()).rejects.toBe(denied);
    await act(async () => fireEvent.click(owner.querySelector('[data-image-preview-action="fullScreen"]')!));
    expect(enter).toHaveBeenCalledTimes(3);
    expect(owner.querySelector("[data-image-preview-stage]")).toBe(stage);
  } finally {
    view.unmount();
    iframe.remove();
  }
});


it("downloads the selected slide using the preview's owner document", () => {
  const iframe = document.createElement("iframe");
  document.body.appendChild(iframe);
  const owner = iframe.contentDocument!;
  const anchorPrototype = Object.getPrototypeOf(owner.createElement("a")) as HTMLAnchorElement;
  const downloads: string[] = [];
  const click = vi.spyOn(anchorPrototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
    expect(this.ownerDocument).toBe(owner);
    expect(this.getAttribute("download")).toBe("");
    downloads.push(this.href);
  });
  const first = "data:image/svg+xml,%3Csvg%20id%3D%22one%22%2F%3E";
  const second = "data:image/svg+xml,%3Csvg%20id%3D%22two%22%2F%3E";
  const view = render(<ImagePreviewGroup images={[first, second]} defaultOpen
    popupContainer={owner.body} actionsLayout={["download"]} />);
  try {
    const download = owner.querySelector('[data-image-preview-action="download"]')!;
    fireEvent.click(download);
    fireEvent.click(owner.querySelector("[data-image-preview-arrow-right]")!);
    fireEvent.click(download);
    fireEvent.click(owner.querySelector("[data-image-preview-arrow-left]")!);
    fireEvent.click(download);
    expect(downloads).toEqual([first, second, first]);
  } finally {
    view.unmount();
    click.mockRestore();
    iframe.remove();
  }
});

it("forwards native image props through a group while retaining slide URLs and transforms", () => {
  const loaded = vi.fn(), clicked = vi.fn();
  const api = createRef<ImagePreviewGroupInstance>();
  const view = render(<ImagePreviewGroup ref={api} images={["one.jpg", "two.jpg"]} defaultOpen
    previewedImgProps={{ alt: "Route map", className: "route-art", style: { objectFit: "contain" },
      src: "ignored.jpg", onLoad: loaded, onClick: clicked }} />);
  const slides = view.getAllByAltText("Route map") as HTMLImageElement[];
  expect(slides.map(image => image.getAttribute("src"))).toEqual(["one.jpg", "two.jpg"]);
  expect(slides.every(image => image.classList.contains("route-art") && image.style.objectFit === "contain")).toBe(true);
  fireEvent.load(slides[0]);
  fireEvent.click(slides[0]);
  expect(loaded).toHaveBeenCalledOnce();
  expect(clicked).toHaveBeenCalledOnce();
  expect(document.querySelector("[data-image-preview-stage]")?.contains(slides[0])).toBe(true);
  act(() => api.current!.zoomIn());
  expect(slides[0].style.transform).toContain("scale(1.5)");
});

it("routes a controlled group close through the active image gesture handler", () => {
  vi.useFakeTimers();
  try {
    const api = createRef<ImagePreviewGroupInstance>();
    const onLongPress = vi.fn(), onOpenChange = vi.fn();
    render(<ImagePreviewGroup ref={api} images={["one.jpg", "two.jpg"]} open interaction="touch"
      onOpenChange={onOpenChange} onLongPress={onLongPress} />);
    const stage = document.querySelector("[data-image-preview-stage]")!;
    const event = new MouseEvent("pointerdown", { bubbles: true, button: 0 });
    Object.defineProperties(event, { pointerId: { value: 1 }, pointerType: { value: "touch" } });
    fireEvent(stage, event);
    act(() => api.current!.close());
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    expect(document.querySelector("[data-image-preview-stage]")).toBe(stage);
    act(() => vi.advanceTimersByTime(550));
    expect(onLongPress).not.toHaveBeenCalled();
  } finally {
    vi.useRealTimers();
  }
});
it.each(["instance", "close button", "Escape"])("cancels a pending long press on a controlled %s close request", method => {
  vi.useFakeTimers();
  try {
    const api = createRef<ImagePreviewInstance>();
    const onLongPress = vi.fn(), onOpenChange = vi.fn();
    render(<ImagePreview ref={api} src="gallery.jpg" open interaction="touch" onLongPress={onLongPress}
      onOpenChange={onOpenChange} previewedImgProps={{ alt: "Touch image" }} />);
    const image = screen.getByAltText("Touch image");
    const button = document.querySelector("[data-image-preview-close]")!;
    const down = (id: number) => {
      const event = new MouseEvent("pointerdown", { bubbles: true, button: 0 });
      Object.defineProperties(event, { pointerId: { value: id }, pointerType: { value: "touch" } });
      fireEvent(image, event);
    };
    down(1);
    if (method === "instance") act(() => api.current!.close());
    else if (method === "close button") fireEvent.click(button);
    else fireEvent.keyDown(button, { key: "Escape" });
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    expect(screen.getByAltText("Touch image")).toBe(image);
    act(() => vi.advanceTimersByTime(500));
    expect(onLongPress).not.toHaveBeenCalled();
    down(2);
    act(() => vi.advanceTimersByTime(500));
    expect(onLongPress).toHaveBeenCalledOnce();
  } finally {
    vi.useRealTimers();
  }
});
it("opens imperatively, forwards native image events, zooms from the toolbar and restores focus on Escape", async () => {
  const api = createRef<ImagePreviewInstance>(),
    onLoad = vi.fn(),
    changed = vi.fn();
  render(
    <>
      <button>Launch</button>
      <ImagePreview
        ref={api}
        src="gallery.jpg"
        onOpenChange={changed}
        previewedImgProps={{ alt: "Gallery", onLoad }}
      />
    </>,
  );
  const launch = screen.getByText("Launch");
  launch.focus();
  act(() => api.current!.open());
  const img = screen.getByRole("img", { name: "Gallery" });
  fireEvent.load(img);
  expect(onLoad).toHaveBeenCalledOnce();
  const zoom = document.querySelector<HTMLButtonElement>(
    '[data-image-preview-action="zoomIn"]',
  )!;
  expect(zoom.getAttribute("aria-label")).toBeTruthy();
  fireEvent.click(zoom);
  expect(img.style.transform).toContain("scale(1.5)");
  act(() => api.current!.rotateRight());
  expect(img.style.transform).toContain("rotate(90deg)");
  zoom.focus();
  fireEvent.keyDown(zoom, { key: "Escape" });
  expect(changed.mock.calls).toEqual([[true], [false]]);
  await act(async () => {});
  expect(document.activeElement).toBe(launch);
});
it("requests controlled dismissal, skips the touch toolbar and tracks loading by active source in a custom renderer", () => {
  const changed = vi.fn();
  function gallery(src: string) {
    return (
      <ImagePreview
        src={src}
        open
        interaction="touch"
        onOpenChange={changed}
        image={({ src }) => (
          <>
            <img data-image-preview-image="" alt="current" src={src} />
            <img alt="neighbor" src="neighbor" />
          </>
        )}
      />
    );
  }
  const { rerender } = render(gallery("one"));
  expect(document.querySelector("[data-image-preview-toolbar]")).toBeNull();
  const loading = () =>
    document.querySelector('[class$="image-preview__loading"]');
  expect(loading()).toBeTruthy();
  fireEvent.load(screen.getByAltText("neighbor"));
  expect(loading()).toBeTruthy();
  fireEvent.error(screen.getByAltText("current"));
  expect(loading()).toBeNull();
  rerender(gallery("two"));
  expect(loading()).toBeTruthy();
  fireEvent.click(document.querySelector("[data-image-preview-close]")!);
  expect(changed).toHaveBeenCalledWith(false);
  expect(screen.getByAltText("current").getAttribute("src")).toBe("two");
});

it("opens a standalone preview from its thumbnail and suppresses it when disabled", () => {
  const changed = vi.fn();
  const props = { src: "small.jpg", previewSrc: "large.jpg", alt: "Thumbnail", previewedImgProps: { alt: "Detail" }, onOpenChange: changed };
  const { rerender } = render(<Image {...props} />);
  fireEvent.click(screen.getByAltText("Thumbnail"));
  expect(screen.getByAltText("Detail").getAttribute("src")).toBe("large.jpg");
  expect(changed.mock.calls).toEqual([[true]]);
  rerender(<Image {...props} previewDisabled />);
  expect(screen.queryByAltText("Detail")).toBeNull();
  fireEvent.click(screen.getByAltText("Thumbnail"));
  expect(changed).toHaveBeenCalledOnce();
});

it("uses the latest visibility and retires open and close requests while hidden or unmounted", () => {
  const api = createRef<ImagePreviewInstance>();
  const previous = vi.fn(), current = vi.fn();
  const draw = (mode: "visible" | "hidden", open: boolean, onOpenChange: (value: boolean) => void) =>
    <Activity mode={mode}><ImagePreview ref={api} src="route.svg" open={open} onOpenChange={onOpenChange} /></Activity>;
  const view = render(draw("visible", true, previous));
  const saved = api.current!;

  view.rerender(draw("hidden", true, current));
  act(() => saved.close());
  expect(previous).not.toHaveBeenCalled();
  expect(current).not.toHaveBeenCalled();
  view.rerender(draw("visible", false, current));
  act(() => saved.close());
  expect(current).not.toHaveBeenCalled();
  act(() => saved.open());
  expect(current).toHaveBeenCalledExactlyOnceWith(true);
  view.rerender(draw("visible", true, current));
  act(() => saved.close());
  expect(current).toHaveBeenLastCalledWith(false);

  view.unmount();
  act(() => saved.close());
  expect(current).toHaveBeenCalledTimes(2);
  expect(previous).not.toHaveBeenCalled();
});

it.each([
  {mode:"open", inline:true},
  {mode:"closed", inline:true},
  {mode:"open", inline:false},
  {mode:"closed", inline:false},
] as const)("restores the opener in a $mode shadow root (inline: $inline)", async ({mode,inline}) => {
  const host = document.body.appendChild(document.createElement("div"));
  const shadow = host.attachShadow({mode});
  const container = shadow.appendChild(document.createElement("div"));
  const api = createRef<ImagePreviewInstance>();
  const view = render(<>
    <button>Open preview</button>
    <ImagePreview ref={api} src="gallery.jpg" popupContainer={inline ? false : undefined}
      actionsLayout={["zoomIn"]}/>
  </>, {container});
  onTestFinished(() => {view.unmount(); host.remove();});
  const launch = view.getByRole("button", {name:"Open preview"});
  act(() => launch.focus());
  act(() => api.current!.open());
  const zoom = (inline ? shadow : document).querySelector<HTMLButtonElement>('[data-image-preview-action="zoomIn"]')!;
  act(() => zoom.focus());
  expect((inline ? shadow : document).activeElement).toBe(zoom);
  await act(async () => {fireEvent.keyDown(zoom, {key:"Escape"});});
  expect(shadow.activeElement).toBe(launch);
});
