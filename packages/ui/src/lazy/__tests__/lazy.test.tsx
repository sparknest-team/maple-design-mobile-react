import { StrictMode, useState } from "react";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Lazy, {
  PIXEL,
  configureLazy,
  defaultLazyOptions,
  imageCache,
  type LazyHTMLElement,
  useLazyRef,
} from "../index";
const initial = { ...defaultLazyOptions };
let frames: FrameRequestCallback[] = [];
function flushFrame() {
  const current = frames.splice(0);
  for (const fn of current) fn(0);
}
function check() {
  flushFrame();
  flushFrame();
}
beforeEach(() => {
  frames = [];
  vi.spyOn(HTMLElement.prototype, "getClientRects").mockReturnValue(
    [new DOMRect(0, 0, 40, 40)] as unknown as DOMRectList,
  );
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((fn) =>
    frames.push(fn),
  );
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
});
it("waits for a connected image without a layout box to become visible", () => {
  const draw = (hidden: boolean) => (
    <section hidden={hidden}>
      <Lazy src="/hidden.png">{(ref) => <img ref={ref} alt="Lake" />}</Lazy>
    </section>
  );
  const view = render(draw(true));
  const image = view.getByAltText("Lake") as unknown as LazyHTMLElement;
  vi.spyOn(image, "getClientRects").mockImplementation(() => (
    image.closest("[hidden]") ? [] : [new DOMRect(0, 0, 40, 40)]
  ) as unknown as DOMRectList);

  check();
  expect(image._lazy.currentAttempt).toBe(0);
  expect(image.getAttribute("src")).toBe(PIXEL);

  view.rerender(draw(false));
  check();
  expect(image._lazy.currentAttempt).toBe(1);
  fireEvent.load(image._lazy.preloadImage!);
  expect(image.getAttribute("src")).toBe("/hidden.png");
});
afterEach(() => {
  cleanup();
  configureLazy(initial);
  imageCache.clear();
  vi.restoreAllMocks();
});
it("defers loading offscreen, then shares successful sources with background targets", () => {
  let y = 9000;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    () => new DOMRect(0, y, 40, 40),
  );
  configureLazy({ events: ["scroll"], throttleWait: 0 });
  const { container, rerender } = render(
    <div style={{ overflow: "auto" }}>
      <Lazy src="/pic.png">{(ref) => <img ref={ref} alt="Lake" />}</Lazy>
    </div>,
  );
  const image = container.querySelector("img") as unknown as LazyHTMLElement;
  check();
  expect(image.getAttribute("src")).toBe(PIXEL);
  expect(image._lazy.currentAttempt).toBe(0);
  y = 10;
  fireEvent.scroll(container.firstElementChild!);
  check();
  expect(image._lazy.currentAttempt).toBe(1);
  fireEvent.load(image._lazy.preloadImage!);
  expect(image.getAttribute("src")).toBe("/pic.png");
  rerender(
    <Lazy target="background-image" src="/pic.png">
      {(ref) => <div ref={ref} />}
    </Lazy>,
  );
  const tile = container.firstElementChild as LazyHTMLElement;
  check();
  expect(tile.style.backgroundImage).toContain("/pic.png");
  expect(tile._lazy.currentAttempt).toBe(0);
});
it("keeps previous results and canceled frames from overwriting the current binding", () => {
  const pic = (src: string) => (
    <StrictMode>
      <Lazy src={src}>
        {(ref) => (
          <img ref={ref} lazy-attempt="2" lazy-error="/failed" alt="Receipt" />
        )}
      </Lazy>
    </StrictMode>
  );
  const { container, rerender, unmount } = render(pic("/first"));
  check();
  const image = container.firstElementChild as LazyHTMLElement,
    stale = image._lazy.preloadImage!;
  rerender(pic("/second"));
  check();
  const first = image._lazy.preloadImage!;
  fireEvent.load(stale);
  fireEvent.error(first);
  expect(image._lazy.currentAttempt).toBe(2);
  fireEvent.load(first);
  fireEvent.error(image._lazy.preloadImage!);
  expect(image._lazy.state).toBe("error");
  expect(image.getAttribute("src")).toBe("/failed");
  rerender(pic("/third"));
  unmount();
  check();
  expect(image._lazy.currentAttempt).toBe(0);
  expect(imageCache.cache).toEqual([]);
});
it("reacts to inline configuration changes and applies the current module filter before loading", () => {
  const view = (attempt: number) => (
    <Lazy src="/file">
      {(ref) => <img ref={ref} alt="File" lazy-attempt={attempt} />}
    </Lazy>
  );
  configureLazy({
    filter: (context) => {
      context.src += "?scaled";
    },
  });
  const { container, rerender } = render(view(1));
  check();
  const image = container.firstElementChild as LazyHTMLElement;
  fireEvent.error(image._lazy.preloadImage!);
  expect(image._lazy.state).toBe("error");
  rerender(view(3));
  check();
  expect(image._lazy.attempt).toBe(3);
  fireEvent.load(image._lazy.preloadImage!);
  expect(image.getAttribute("src")).toBe("/file?scaled");
});
it("starts loading a node attached later by a descendant without rerendering the hook owner", () => {
  function Toggle({
    attach,
  }: {
    attach: (node: HTMLImageElement | null) => void;
  }) {
    const [visible, setVisible] = useState(false);
    return (
      <>
        <button onClick={() => setVisible(true)}>Show</button>
        {visible && <img ref={attach} alt="Map" />}
      </>
    );
  }
  function Owner() {
    return <Toggle attach={useLazyRef<HTMLImageElement>("/map")} />;
  }
  const { container } = render(<Owner />);
  act(() => container.querySelector("button")!.click());
  check();
  expect(
    (container.querySelector("img") as unknown as LazyHTMLElement)._lazy
      .currentAttempt,
  ).toBe(1);
});
it("switches pending images to the newly configured scroll-container event", () => {
  let y = 9000;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    () => new DOMRect(0, y, 40, 40),
  );
  configureLazy({ events: ["scroll"], throttleWait: 0 });
  const { container } = render(
    <div style={{ overflow: "auto" }}>
      <Lazy src="/event">{(ref) => <img ref={ref} alt="Lake" />}</Lazy>
    </div>,
  );
  const scroller = container.firstElementChild!;
  const image = scroller.firstElementChild as LazyHTMLElement;
  check();
  configureLazy({ events: ["wheel"], throttleWait: 0 });
  y = 10;
  fireEvent.scroll(scroller);
  check();
  expect(image._lazy.currentAttempt).toBe(0);
  fireEvent.wheel(scroller);
  check();
  expect(image._lazy.currentAttempt).toBe(1);
  fireEvent.load(image._lazy.preloadImage!);
  expect(image.getAttribute("src")).toBe("/event");
});
it("keeps a scroller listener only while it has a pending image", () => {
  let top = 9000;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    () => new DOMRect(0, top, 40, 40),
  );
  configureLazy({ events: ["lazy-refresh"], throttleWait: 0 });
  const draw = (second: boolean) => <>
    <div style={{ overflow: "auto" }}>
      <Lazy src="/first">{ref => <img ref={ref} alt="First" />}</Lazy>
      {second && <Lazy src="/second">{ref => <img ref={ref} alt="Second" />}</Lazy>}
    </div>
    <div style={{ overflow: "auto" }}>
      <Lazy src="/unrelated">{ref => <img ref={ref} alt="Unrelated" />}</Lazy>
    </div>
  </>;
  const view = render(draw(true));
  const [first, unrelated] = [...view.container.children];
  const releaseFirst = vi.spyOn(first!, "removeEventListener");
  const releaseUnrelated = vi.spyOn(unrelated!, "removeEventListener");
  const image = view.getByAltText("First") as unknown as LazyHTMLElement;
  check();

  top = 10;
  fireEvent(first!, new Event("lazy-refresh"));
  check();
  fireEvent.load(image._lazy.preloadImage!);
  expect(releaseFirst).not.toHaveBeenCalled();

  view.rerender(draw(false));
  expect(releaseFirst).toHaveBeenCalledOnce();
  expect(releaseFirst.mock.calls[0]?.[0]).toBe("lazy-refresh");
  expect(releaseUnrelated).not.toHaveBeenCalled();
  const remaining = view.getByAltText("Unrelated") as unknown as LazyHTMLElement;
  fireEvent.load(remaining._lazy.preloadImage!);
  expect(releaseUnrelated).toHaveBeenCalledOnce();
});

it("loads a shadow-tree image when its outer scroller moves it into view", () => {
  let top = 9000;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    () => new DOMRect(0, top, 40, 40),
  );
  configureLazy({ events: ["scroll"], throttleWait: 0 });
  const scroller = document.createElement("div");
  scroller.style.overflowY = "auto";
  const host = scroller.appendChild(document.createElement("section"));
  const mount = host.attachShadow({ mode: "open" }).appendChild(document.createElement("div"));
  document.body.append(scroller);
  const view = render(<Lazy src="/shadow">{ref => <img ref={ref} alt="Parcel" />}</Lazy>, { container: mount });
  try {
    const image = mount.querySelector("img") as unknown as LazyHTMLElement;
    check();
    expect(image._lazy.currentAttempt).toBe(0);
    top = 10;
    fireEvent.scroll(scroller);
    check();
    expect(image._lazy.currentAttempt).toBe(1);
    fireEvent.load(image._lazy.preloadImage!);
    expect(image.getAttribute("src")).toBe("/shadow");
  } finally {
    view.unmount();
    scroller.remove();
  }
});

it("waits until a detached element is connected before preloading", () => {
  const mount = document.createElement("div");
  configureLazy({ events: ["resize"], throttleWait: 0 });
  const view = render(<Lazy src="/detached">{ref => <img ref={ref} alt="Map" />}</Lazy>, { container: mount });
  try {
    const image = mount.querySelector("img") as unknown as LazyHTMLElement;
    check();
    expect(image._lazy.currentAttempt).toBe(0);
    document.body.append(mount);
    fireEvent(window, new Event("resize"));
    check();
    expect(image._lazy.currentAttempt).toBe(1);
  } finally {
    view.unmount();
    mount.remove();
  }
});

it("cancels a queued frame through its original window after the host is adopted", () => {
  const mount = document.body.appendChild(document.createElement("div"));
  const frame = document.body.appendChild(document.createElement("iframe"));
  const otherCancel = vi.spyOn(frame.contentWindow!, "cancelAnimationFrame");
  const view = render(<Lazy src="/move">{ref => <img ref={ref} alt="Map" />}</Lazy>, { container: mount });
  try {
    frame.contentDocument!.body.append(mount);
    view.unmount();
    expect(window.cancelAnimationFrame).toHaveBeenCalledOnce();
    expect(otherCancel).not.toHaveBeenCalled();
  } finally {
    view.unmount();
    frame.remove();
  }
});
it("evicts the oldest successful source after 100 entries even if reused", () => {
  const view = (src: string) => (
    <Lazy src={src}>{(ref) => <img ref={ref} alt="Tile" />}</Lazy>
  );
  const { container, rerender } = render(view("/0"));
  const image = container.firstElementChild as LazyHTMLElement;
  for (let i = 0; i < 100; i++) {
    rerender(view("/" + i));
    check();
    fireEvent.load(image._lazy.preloadImage!);
  }
  rerender(view("/0"));
  check();
  expect(image._lazy.currentAttempt).toBe(0);
  rerender(view("/100"));
  check();
  fireEvent.load(image._lazy.preloadImage!);
  expect(imageCache.cache).toHaveLength(100);
  expect(imageCache.has("/0")).toBe(false);
  expect(imageCache.has("/1")).toBe(true);
  rerender(view("/0"));
  check();
  expect(image._lazy.currentAttempt).toBe(1);
});
