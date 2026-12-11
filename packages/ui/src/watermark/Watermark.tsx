"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  type HTMLAttributes,
} from "react";
import {
  renderWatermark,
  WatermarkRenderError,
  type WatermarkRenderResult,
} from "./renderer";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { watermarkProps } from "./props";
import type { WatermarkExposed, WatermarkError, WatermarkFont } from "./types";

export interface WatermarkProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "content" | "onError"
> {
  content?: string | string[];
  image?: string;
  width?: number;
  height?: number;
  gap?: [number, number];
  offset?: [number, number];
  rotate?: number;
  font?: WatermarkFont;
  zIndex?: number;
  alpha?: number;
  antiTamper?: boolean;
  grayscale?: boolean;
  repeat?: boolean;
  staggered?: boolean;
  fullscreen?: boolean;
  onError?: (payload: WatermarkError) => void;
}
export type WatermarkInstance = WatermarkExposed;
const noop = async () => {};
const layerClass = "mp-watermark__layer";
const WatermarkControl = forwardRef<WatermarkInstance, WatermarkProps>(
  function Watermark(
    {
      content,
      image,
      width,
      height,
      gap = [90, 90],
      offset,
      rotate = -22,
      font,
      zIndex = 6,
      alpha = 1,
      antiTamper = true,
      grayscale = false,
      repeat = true,
      staggered = true,
      fullscreen = false,
      onError,
      className,
      children,
      ...attrs
    },
    ref,
  ) {
    const wrapper = useRef<HTMLDivElement>(null);
    const draw = useRef<() => Promise<void>>(noop),
      errorHandler = useRef(onError);
    useLayoutEffect(() => {
      errorHandler.current = onError;
    }, [onError]);
    useImperativeHandle(ref, () => ({ redraw: () => draw.current() }), []);
    const [gapX, gapY] = gap,
      [offsetX, offsetY] = offset ?? [gapX / 2, gapY / 2];
    useLayoutEffect(() => {
      const root = wrapper.current;
      if (!root) return;
      const doc = root.ownerDocument,
        win = doc.defaultView;
      if (!win) return;
      const host = fullscreen ? doc.body : root;
      const layer = doc.createElement("div");
      let version = 0,
        active = true,
        tile: WatermarkRenderResult | null = null;
      const Mutation = win.MutationObserver;
      const integrity =
        antiTamper && Mutation
          ? new Mutation((records) => {
              if (
                active &&
                records.some(
                  (record) =>
                    record.target === layer ||
                    Array.from(record.removedNodes).includes(layer),
                )
              )
                paint();
            })
          : undefined;
      function paint() {
        integrity?.disconnect();
        layer.setAttribute("aria-hidden", "true");
        layer.className = fullscreen
          ? layerClass + " " + layerClass + "--fullscreen"
          : layerClass;
        layer.removeAttribute("style");
        layer.style.zIndex = String(zIndex);
        layer.style.backgroundRepeat = repeat ? "repeat" : "no-repeat";
        layer.style.backgroundImage = tile
          ? 'url("' + tile.dataUrl + '")'
          : "none";
        if (tile)
          layer.style.backgroundSize =
            tile.size[0] + "px " + tile.size[1] + "px";
        layer.style.backgroundPosition =
          offsetX - gapX / 2 + "px " + (offsetY - gapY / 2) + "px";
        if (layer.parentNode !== host) host.appendChild(layer);
        integrity?.observe(layer, {
          attributes: true,
          attributeFilter: ["class", "style", "aria-hidden"],
        });
        integrity?.observe(host, { childList: true });
      }
      const readColor = () =>
        win
          .getComputedStyle(root)
          .getPropertyValue("--mp-watermark-content-color")
          .trim() || "rgba(0, 0, 0, 0.15)";
      let color = readColor();
      function report(error: unknown) {
        notifyService(
          doc,
          errorHandler.current,
          error instanceof WatermarkRenderError
            ? { source: error.source, error: error.cause }
            : { source: "canvas", error },
        );
      }
      async function redraw() {
        const id = ++version;
        color = readColor();
        const options = {
          content,
          image,
          width,
          height,
          gap: [gapX, gapY] as [number, number],
          rotate,
          font,
          alpha,
          grayscale,
          staggered: repeat && staggered,
          color,
        };
        let result: WatermarkRenderResult | null = null;
        try {
          result = await renderWatermark(options, doc);
        } catch (error) {
          if (!active || id !== version) return;
          report(error);
          if (
            active &&
            id === version &&
            error instanceof WatermarkRenderError &&
            error.source === "image" &&
            content
          ) {
            try {
              result = await renderWatermark(
                { ...options, image: undefined },
                doc,
              );
            } catch (fallback) {
              if (active && id === version) report(fallback);
            }
          }
        }
        if (active && id === version) {
          tile = result;
          paint();
        }
      }
      const theme = Mutation
        ? new Mutation(() => {
            if (active && readColor() !== color) void redraw();
          })
        : undefined;
      for (let ancestor: Element | null = root; ancestor;) {
        theme?.observe(ancestor, {
          attributes: true,
          attributeFilter: ["style", "class", "maple-theme"],
        });
        const tree = ancestor.getRootNode();
        ancestor = ancestor.assignedSlot ?? ancestor.parentElement ??
          (tree instanceof win.ShadowRoot ? tree.host : null);
      }
      theme?.observe(doc.head, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
      });
      paint();
      draw.current = redraw;
      void redraw();
      return () => {
        active = false;
        draw.current = noop;
        theme?.disconnect();
        integrity?.disconnect();
        layer.remove();
      };
    }, [
      content,
      image,
      width,
      height,
      gapX,
      gapY,
      offsetX,
      offsetY,
      rotate,
      font,
      zIndex,
      alpha,
      antiTamper,
      grayscale,
      repeat,
      staggered,
      fullscreen,
    ]);
    return (
      <div
        {...attrs}
        ref={wrapper}
        className={["mp-watermark", className].filter(Boolean).join(" ")}
      >
        {children}
      </div>
    );
  },
);

export const Watermark = withPropsDefaults<WatermarkProps, WatermarkInstance>(
  WatermarkControl, watermarkProps,
);
