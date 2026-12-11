"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { imagePreviewGroupProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type ReactNode,
  type TransitionEvent,
} from "react";
import {
  ImagePreview,
  type ImagePreviewProps,
  type ImagePreviewInstance,
  type ImagePreviewImageSlotProps,
} from "./ImagePreview";
import {
  ImageGroupContext,
  useImageGroup,
  type ImageGroupOptions,
} from "./group-state";
import { useI18n } from "../locale-provider/LocaleProvider";
const base = "mp-image-preview";
export interface ImagePreviewGroupSlots {
  children?: ReactNode;
  indicator?: (info: { imageNumber: number; length: number }) => ReactNode;
  actions?: (info: { url: string | undefined }) => ReactNode;
  extra?: (info: { url: string | undefined }) => ReactNode;
}
export interface ImagePreviewGroupProps
  extends
    Omit<
      ImagePreviewProps,
      | "src"
      | "image"
      | "overlay"
      | "actions"
      | "extra"
      | "onLongPress"
      | "onPrev"
      | "onNext"
    >,
    ImageGroupOptions,
    ImagePreviewGroupSlots {
  onLongPress?: (imageNumber: number) => void;
}
export interface ImagePreviewGroupInstance extends Omit<
  ImagePreviewInstance,
  "open"
> {
  open(imageNumber?: number): void;
  prev(): void;
  next(): void;
  to(imageNumber: number): void;
}
function transitionTime(node: HTMLElement) {
  const style = node.ownerDocument.defaultView?.getComputedStyle(node);
  if (!style?.transitionProperty) return 400;
  let duration = 0;
  const times = (list: string) =>
    list.split(",").map((t) => {
      const m = t.trim().match(/^(-?\d*\.?\d+)(ms|s)$/);
      return m ? Number(m[1]) * (m[2] === "s" ? 1000 : 1) : NaN;
    });
  const spans = times(style.transitionDuration),
    delays = times(style.transitionDelay);
  style.transitionProperty.split(",").forEach((prop, i) => {
    if (["all", "transform"].includes(prop.trim()))
      duration = Math.max(
        0,
        spans[i % spans.length] + delays[i % delays.length],
      );
  });
  return Number.isFinite(duration) ? duration : 400;
}
const ImagePreviewGroupBase = forwardRef<
  ImagePreviewGroupInstance,
  ImagePreviewGroupProps
>(function ImagePreviewGroup(
  {
    children,
    indicator,
    actions,
    extra,
    images,
    value,
    defaultValue,
    open,
    defaultOpen,
    loop = false,
    onValueChange,
    onChange,
    onOpenChange,
    onLongPress,
    ...previewProps
  },
  ref,
) {
  const group = useImageGroup({
    images,
    value,
    defaultValue,
    open,
    defaultOpen,
    loop,
    onValueChange,
    onChange,
    onOpenChange,
  });
  const { urls, value: number, isOpen } = group;
  const length = urls.length,
    cyclic = loop && length > 1;
  const canonical = (cyclic ? length : 0) + number - 1;
  const [track, setTrack] = useState<HTMLDivElement | null>(null);
  const [rtl, setRtl] = useState(previewProps.dir === "rtl");
  const [visual, setVisual] = useState({ index: canonical, instant: true });
  const preview = useRef<ImagePreviewInstance>(null);
  const intent = useRef<{ from: number; to: number; delta: number } | null>(
    null,
  );
  const previous = useRef({ urls, number, isOpen, cyclic, rtl });
  const started = useRef<number | undefined>(undefined);
  const { t } = useI18n();
  useLayoutEffect(() => {
    if (!track) return;
    const view = track.ownerDocument.defaultView;
    if (!view) return;
    const update = () =>
      setRtl(
        (view.getComputedStyle(track).direction ||
          track.closest("[dir]")?.getAttribute("dir")) === "rtl",
      );
    update();
    const observer = new view.MutationObserver(update);
    for (let el: Element | null = track; el; el = el.parentElement)
      observer.observe(el, {
        attributes: true,
        attributeFilter: ["dir", "style", "class"],
      });
    return () => observer.disconnect();
  }, [track, previewProps.dir, previewProps.popupContainer]);
  useLayoutEffect(() => {
    const old = previous.current;
    previous.current = { urls, number, isOpen, cyclic, rtl };
    const nav = intent.current;
    intent.current = null;
    if (
      old.isOpen !== isOpen ||
      old.cyclic !== cyclic ||
      old.rtl !== rtl ||
      old.urls.length !== length ||
      old.urls.some((u, i) => u !== urls[i])
    ) {
      setVisual({ index: canonical, instant: true });
    } else if (old.number !== number) {
      preview.current?.reset();
      if (nav && nav.from === old.number && nav.to === number) {
        setVisual((v) => ({
          index:
            cyclic && nav.delta
              ? (v.index + nav.delta + 3 * length) % (3 * length)
              : canonical,
          instant: false,
        }));
      } else setVisual({ index: canonical, instant: true });
    }
  }, [urls, number, isOpen, cyclic, rtl, length, canonical, visual]);
  useLayoutEffect(() => {
    if (!track || !isOpen) return;
    const view = track.ownerDocument.defaultView;
    if (!view) return;
    if (visual.instant) {
      let second: number | undefined;
      const release = () =>
        setVisual((v) => (v === visual ? { ...v, instant: false } : v));
      if (!view.requestAnimationFrame) {
        release();
        return;
      }
      const first = view.requestAnimationFrame(() => {
        second = view.requestAnimationFrame(release);
      });
      return () => {
        view.cancelAnimationFrame(first);
        if (second !== undefined) view.cancelAnimationFrame(second);
      };
    }
    if (visual.index === canonical) return;
    started.current = view.performance.now();
    const timer = view.setTimeout(
      () => setVisual({ index: canonical, instant: true }),
      transitionTime(track),
    );
    return () => {
      view.clearTimeout(timer);
      started.current = undefined;
    };
  }, [track, isOpen, visual, canonical]);
  function transitionEnd(e: TransitionEvent) {
    if (
      isOpen &&
      started.current !== undefined &&
      e.target === track &&
      e.propertyName === "transform" &&
      (!e.timeStamp || e.timeStamp >= started.current)
    )
      setVisual({ index: canonical, instant: true });
  }
  function navigate(to: number, delta = 0) {
    const current = group.getCurrentValue();
    if (!Number.isInteger(to) || to < 1 || to > length || to === current) return;
    intent.current = { from: current, to, delta };
    group.to(to);
    // A controlled parent may decline this request; expire the unused animation intent.
    setVisual((v) => ({ ...v }));
  }
  const prev = () => {
    const current = group.getCurrentValue();
    navigate(current === 1 && cyclic ? length : current - 1, -1);
  };
  const next = () => {
    const current = group.getCurrentValue();
    navigate(current === length && cyclic ? 1 : current + 1, 1);
  };
  useImperativeHandle(ref, () => ({
    open: group.open,
    close: () => {
      if (preview.current) preview.current.close();
      else group.close();
    },
    to: (n) => navigate(n),
    prev,
    next,
    reset: () => preview.current?.reset(),
    zoomTo: (n) => preview.current?.zoomTo(n),
    zoomIn: () => preview.current?.zoomIn(),
    zoomOut: () => preview.current?.zoomOut(),
    rotateLeft: () => preview.current?.rotateLeft(),
    rotateRight: () => preview.current?.rotateRight(),
    toggleFullscreen: () => preview.current?.toggleFullscreen(),
  }));
  function slideTrack({
    scale,
    rotate,
    translateX,
    translateY,
    moving,
    previewedImgProps,
  }: ImagePreviewImageSlotProps) {
    const slides = cyclic ? [...urls, ...urls, ...urls] : urls;
    return (
      <div
        ref={setTrack}
        data-image-preview-track=""
        className={[
          base + "__track",
          moving && scale <= 1 && base + "__track-moving",
          visual.instant && base + "__track-instant",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          transform: `translate3d(calc(${(rtl ? 1 : -1) * visual.index * 100}% + ${scale <= 1 ? translateX : 0}px), 0, 0)`,
        }}
        onTransitionEnd={transitionEnd}
      >
        {slides.map((url, i) => (
          <div
            key={i + "-" + url}
            className={base + "__slide"}
            data-image-preview-slide=""
          >
            <img
              {...previewedImgProps}
              data-image-preview-image=""
              src={url}
              alt={previewedImgProps?.alt ?? url}
              draggable={false}
              className={[
                previewedImgProps?.className,
                base + "__image",
                previewProps.imagePreventDefault && base + "--prevent",
              ]
                .filter(Boolean)
                .join(" ")}
              style={{
                ...previewedImgProps?.style,
                transform: `translate(${i === visual.index && scale > 1 ? translateX : 0}px, ${i === visual.index && scale > 1 ? translateY : 0}px) rotate(${rotate}deg) scale(${scale})`,
              }}
              onClick={(e) => {
                previewedImgProps?.onClick?.(e);
                e.stopPropagation();
              }}
              onDragStart={(e) => {
                previewedImgProps?.onDragStart?.(e);
                e.preventDefault();
              }}
              onContextMenu={(e) => {
                previewedImgProps?.onContextMenu?.(e);
                if (previewProps.imagePreventDefault) e.preventDefault();
              }}
            />
          </div>
        ))}
      </div>
    );
  }
  return (
    <ImageGroupContext.Provider value={group.context}>
      {children}
      {length > 0 && (
        <ImagePreview
          {...previewProps}
          open={isOpen}
          src={group.currentUrl}
          ref={preview}
          onOpenChange={(v) => (v ? group.open(number) : group.close())}
          onPrev={prev}
          onNext={next}
          onLongPress={() => onLongPress?.(number)}
          image={slideTrack}
          actions={actions?.({ url: group.currentUrl })}
          extra={extra?.({ url: group.currentUrl })}
          overlay={
            <>
              {length > 1 && (
                <>
                  <button
                    type="button"
                    className={base + "__arrow-left"}
                    data-image-preview-arrow-left=""
                    data-image-preview-interactive=""
                    disabled={!loop && number === 1}
                    aria-label={t("imagePreview.prev")}
                    onClick={prev}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className={base + "__arrow-right"}
                    data-image-preview-arrow-right=""
                    data-image-preview-interactive=""
                    disabled={!loop && number === length}
                    aria-label={t("imagePreview.next")}
                    onClick={next}
                  >
                    ›
                  </button>
                </>
              )}
              {indicator
                ? indicator({ imageNumber: number, length })
                : length > 1 && (
                    <div className={base + "__indicator"} dir="ltr">
                      {number} / {length}
                    </div>
                  )}
            </>
          }
        />
      )}
    </ImageGroupContext.Provider>
  );
});

export const ImagePreviewGroup = withPropsDefaults<
  ImagePreviewGroupProps,
  ImagePreviewGroupInstance
>(ImagePreviewGroupBase, imagePreviewGroupProps);
