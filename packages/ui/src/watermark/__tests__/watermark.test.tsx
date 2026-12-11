import { act, cleanup, render, waitFor } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { Watermark, type WatermarkInstance } from "..";
import { renderWatermark, WatermarkRenderError } from "../renderer";
vi.mock("../renderer", async (original) => ({
  ...(await original<typeof import("../renderer")>()),
  renderWatermark: vi.fn(),
}));
const paint = vi.mocked(renderWatermark);
const tile = {
  dataUrl: "data:image/png;base64,AAAA",
  size: [80, 40] as [number, number],
};
afterEach(() => {
  cleanup();
  paint.mockReset();
});
it("repairs the overlay, moves it to the body in fullscreen, and releases it on unmount", async () => {
  paint.mockResolvedValue(tile);
  const ref = createRef<WatermarkInstance>();
  const view = render(
    <Watermark ref={ref} content="Draft" offset={[55, 65]}>
      Shipment
    </Watermark>,
  );
  await act(async () => ref.current?.redraw());
  const selector = ".mp-watermark__layer";
  const layer = view.container.querySelector<HTMLElement>(selector)!;
  expect(layer.style.backgroundSize).toBe("80px 40px");
  expect(layer.style.backgroundPosition).toBe("10px 20px");
  layer.remove();
  await waitFor(() => expect(layer.isConnected).toBe(true));
  layer.setAttribute("style", "opacity:0");
  await waitFor(() => expect(layer.style.opacity).toBe(""));
  view.rerender(<Watermark content="Draft" repeat={false} fullscreen />);
  await waitFor(() =>
    expect(
      document.body.querySelector<HTMLElement>(":scope > " + selector)?.style
        .backgroundRepeat,
    ).toBe("no-repeat"),
  );
  view.unmount();
  expect(document.querySelector(selector)).toBeNull();
});
it("falls back to text on an image failure and ignores an older render completing afterwards", async () => {
  let resolveOld!: (value: typeof tile) => void;
  const error = vi.fn();
  paint
    .mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveOld = resolve;
        }),
    )
    .mockRejectedValueOnce(new WatermarkRenderError("image", "broken"))
    .mockResolvedValue(tile);
  const view = render(<Watermark image="old" onError={error} />);
  view.rerender(
    <Watermark image="broken" content="Fallback" onError={error} />,
  );
  await waitFor(() =>
    expect(error).toHaveBeenCalledExactlyOnceWith({
      source: "image",
      error: "broken",
    }),
  );
  expect(paint.mock.calls.at(-1)?.[0].image).toBeUndefined();
  await act(async () => resolveOld({ ...tile, size: [1, 1] }));
  expect(
    view.container.querySelector<HTMLElement>(".mp-watermark__layer")?.style
      .backgroundSize,
  ).toBe("80px 40px");
});

it.each(["throw", "reject"] as const)("paints the text fallback after an onError callback %s", async failure => {
  const imageError = new Error("Unable to load the image");
  const observerError = new Error("The error callback failed");
  const reportError = vi.fn();
  const onError = vi.fn(() => {
    if (failure === "throw") throw observerError;
    return Promise.reject(observerError);
  });
  const ref = createRef<WatermarkInstance>();
  vi.stubGlobal("reportError", reportError);
  try {
    paint.mockResolvedValueOnce(tile)
      .mockRejectedValueOnce(new WatermarkRenderError("image", imageError))
      .mockResolvedValueOnce({ ...tile, size: [96, 48] });
    const view = render(<Watermark ref={ref} image="image.png" content="Fallback" onError={onError}/>);
    await act(async () => {});
    await act(async () => {
      await expect(ref.current!.redraw()).resolves.toBeUndefined();
    });
    expect(onError).toHaveBeenCalledExactlyOnceWith({source:"image",error:imageError});
    expect(reportError).toHaveBeenCalledExactlyOnceWith(observerError);
    expect(paint.mock.lastCall?.[0]).toMatchObject({image:undefined,content:"Fallback"});
    const layer = () => view.container.querySelector<HTMLElement>(".mp-watermark__layer");
    expect(layer()?.style.backgroundSize).toBe("96px 48px");

    paint.mockResolvedValueOnce({ ...tile, size: [64, 32] });
    view.rerender(<Watermark ref={ref} content="Recovered" onError={onError}/>);
    await waitFor(() => expect(layer()?.style.backgroundSize).toBe("64px 32px"));
    expect(paint.mock.lastCall?.[0].content).toBe("Recovered");
    expect(onError).toHaveBeenCalledTimes(1);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("applies configured drawing defaults, honors instance overrides and resets defaults", async () => {
  paint.mockResolvedValue(tile);
  Watermark.setPropsDefaults({rotate: 35, grayscale: true});
  try {
    const view = render(<Watermark content="Draft" />);
    expect(paint.mock.lastCall?.[0]).toMatchObject({rotate: 35, grayscale: true});
    view.rerender(<Watermark content="Draft" rotate={0} grayscale={false} />);
    expect(paint.mock.lastCall?.[0]).toMatchObject({rotate: 0, grayscale: false});
    Watermark.setPropsDefaults({rotate: undefined, grayscale: undefined});
    view.rerender(<Watermark content="Draft" />);
    expect(paint.mock.lastCall?.[0]).toMatchObject({rotate: -22, grayscale: false});
    await act(async () => {});
  } finally {
    Watermark.setPropsDefaults({rotate: undefined, grayscale: undefined});
  }
});

it("redraws when a shadow host changes the inherited watermark color", async () => {
  paint.mockResolvedValue(tile);
  const host = document.body.appendChild(document.createElement("div"));
  const container = host.attachShadow({mode: "open"}).appendChild(document.createElement("div"));
  const token = "--mp-watermark-content-color";
  host.style.setProperty(token, "red");
  const computedStyle = window.getComputedStyle.bind(window);
  const computed = vi.spyOn(window, "getComputedStyle").mockImplementation((element, pseudoElement) =>
    computedStyle(element.classList.contains("mp-watermark") ? host : element, pseudoElement),
  );
  try {
    const view = render(<Watermark content="Draft" />, {container});
    await waitFor(() => expect(paint.mock.lastCall?.[0].color).toBe("red"));
    host.style.setProperty(token, "blue");
    await waitFor(() => expect(paint.mock.lastCall?.[0].color).toBe("blue"));
    view.unmount();
    expect(view.container.querySelector(".mp-watermark__layer")).toBeNull();
  } finally {
    computed.mockRestore();
    host.remove();
  }
});
