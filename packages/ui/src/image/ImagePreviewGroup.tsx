"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { imagePreviewGroupProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useEffect,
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
  type ImagePreviewUrlAction,
} from "./ImagePreview";
import {
  ImageGroupContext,
  ImagePreviewLoadingContext,
  useImageGroup,
  type ImageGroupOptions,
} from "./group-state";
import { imageDefaults } from "../locale/defaults/image";
import { useI18n } from "../locale/runtime";
const base = "mp-image-preview";
function invokeResolver<T>(fn: () => T | Promise<T>): Promise<T> {
  try {
    return Promise.resolve(fn());
  } catch (err) {
    return Promise.reject(err);
  }
}

export interface ImagePreviewGroupResolveUrlContext {
  src?: string;
  index: number;
  action: ImagePreviewUrlAction;
}
export type ImagePreviewGroupResolveUrl = (
  context: ImagePreviewGroupResolveUrlContext,
) => string | undefined | Promise<string | undefined>;
export interface ImagePreviewGroupDownloadContext {
  url: string | undefined;
  index: number;
}
export type ImagePreviewGroupBeforeDownload = (
  context: ImagePreviewGroupDownloadContext,
) => boolean | void | Promise<boolean | void>;

export interface ImagePreviewGroupSlots {
  children?: ReactNode;
  indicator?: (info: { index: number; length: number }) => ReactNode;
  actions?: (info: { url: string | undefined; index: number }) => ReactNode;
  extra?: (info: { url: string | undefined; index: number }) => ReactNode;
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
      | "resolveUrl"
      | "beforeDownload"
      | "onDownload"
    >,
    ImageGroupOptions,
    ImagePreviewGroupSlots {
  resolveUrl?: ImagePreviewGroupResolveUrl;
  beforeDownload?: ImagePreviewGroupBeforeDownload;
  onDownload?: (context: ImagePreviewGroupDownloadContext) => void;
  onLongPress?: (index: number) => void;
}
export interface ImagePreviewGroupInstance extends Omit<
  ImagePreviewInstance,
  "open"
> {
  open(index?: number): void;
  prev(): void;
  next(): void;
  to(index: number): void;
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
    resolveUrl,
    beforeDownload,
    onDownload,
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
    onChange,
    onOpenChange,
  });
  const { urls, entries, dataMode, value: index, isOpen } = group;
  const length = urls.length,
    cyclic = loop && length > 1;
  const canonical = (cyclic ? length : 0) + index;
  const [resolvedUrls, setResolvedUrls] = useState<Record<number, string>>({});
  const [resolvingIndices, setResolvingIndices] = useState<
    Record<number, boolean>
  >({});
  const [settledIndices, setSettledIndices] = useState<Record<number, boolean>>(
    {},
  );
  const resolvedIndicesRef = useRef<Set<number>>(new Set());
  const inFlightRef = useRef<Set<number>>(new Set());
  const retriedRef = useRef<Set<number>>(new Set());
  const sourceEpochRef = useRef(0);
  const entryIds = !dataMode ? entries.map((e) => e.id).join("|") : "";
  const [prevSource, setPrevSource] = useState({
    urls,
    dataMode,
    entryIds,
    resolveUrl,
    epoch: 0,
  });
  const [prevOpen, setPrevOpen] = useState({
    isOpen,
    openSession: 0,
  });
  const urlsChanged =
    prevSource.urls.length !== urls.length ||
    prevSource.urls.some((u, i) => u !== urls[i]);
  if (
    urlsChanged ||
    prevSource.dataMode !== dataMode ||
    prevSource.entryIds !== entryIds ||
    prevSource.resolveUrl !== resolveUrl
  ) {
    setPrevSource({
      urls,
      dataMode,
      entryIds,
      resolveUrl,
      epoch: prevSource.epoch + 1,
    });
    setResolvedUrls({});
    setResolvingIndices({});
    setSettledIndices({});
  }
  if (prevOpen.isOpen !== isOpen) {
    const reopened = !prevOpen.isOpen && isOpen;
    setPrevOpen({
      isOpen,
      openSession: reopened ? prevOpen.openSession + 1 : prevOpen.openSession,
    });
    if (!isOpen) {
      setResolvingIndices({});
    }
  }
  useLayoutEffect(() => {
    sourceEpochRef.current = prevSource.epoch;
    resolvedIndicesRef.current.clear();
    inFlightRef.current.clear();
    retriedRef.current.clear();
  }, [prevSource.epoch]);
  useLayoutEffect(() => {
    retriedRef.current.clear();
  }, [prevOpen.openSession]);

  const effectiveUrls = urls.map((rawUrl, i) => {
    if (resolvedUrls[i]) return resolvedUrls[i];
    return rawUrl || undefined;
  });
  const currentEffectiveUrl = effectiveUrls[index];
  const currentChild = !dataMode ? entries[index] : undefined;
  const currentHasResolver = Boolean(currentChild?.resolveUrl || resolveUrl);

  useEffect(() => {
    if (!isOpen || index < 0 || index >= length) return;
    const childEntry = !dataMode ? entries[index] : undefined;
    const childResolver = childEntry?.resolveUrl;
    if (!childResolver && !resolveUrl) return;
    const inFlight = inFlightRef.current;
    if (
      resolvedUrls[index] ||
      resolvedIndicesRef.current.has(index) ||
      inFlight.has(index)
    )
      return;
    const targetIndex = index;
    inFlight.add(targetIndex);
    const initialSrc = urls[targetIndex] || undefined;
    const epoch = sourceEpochRef.current;
    let cancelled = false;
    setResolvingIndices((prev) => ({ ...prev, [targetIndex]: true }));
    invokeResolver(() =>
      childResolver
        ? childResolver({
            src: initialSrc,
            action: "preview",
          })
        : resolveUrl!({
            src: initialSrc,
            index: targetIndex,
            action: "preview",
          }),
    ).then(
      (nextUrl) => {
        if (sourceEpochRef.current !== epoch) return;
        inFlight.delete(targetIndex);
        setResolvingIndices((prev) => ({ ...prev, [targetIndex]: false }));
        if (cancelled) return;
        setSettledIndices((prev) => ({ ...prev, [targetIndex]: true }));
        if (typeof nextUrl === "string" && nextUrl.length > 0) {
          resolvedIndicesRef.current.add(targetIndex);
          setResolvedUrls((prev) => ({ ...prev, [targetIndex]: nextUrl }));
        } else if (initialSrc) {
          resolvedIndicesRef.current.add(targetIndex);
        }
      },
      () => {
        if (sourceEpochRef.current !== epoch) return;
        inFlight.delete(targetIndex);
        setResolvingIndices((prev) => ({ ...prev, [targetIndex]: false }));
        if (!cancelled) {
          setSettledIndices((prev) => ({ ...prev, [targetIndex]: true }));
        }
      },
    );
    return () => {
      cancelled = true;
      inFlight.delete(targetIndex);
    };
  }, [isOpen, index, length, dataMode, entries, urls, resolveUrl, resolvedUrls]);

  const [track, setTrack] = useState<HTMLDivElement | null>(null);
  const [rtl, setRtl] = useState(previewProps.dir === "rtl");
  const [visual, setVisual] = useState({ index: canonical, instant: true });
  const preview = useRef<ImagePreviewInstance>(null);
  const intent = useRef<{ from: number; to: number; delta: number } | null>(
    null,
  );
  const previous = useRef({ urls, index, isOpen, cyclic, rtl });
  const started = useRef<number | undefined>(undefined);
  const { t } = useI18n(imageDefaults);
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
    previous.current = { urls, index, isOpen, cyclic, rtl };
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
    } else if (old.index !== index) {
      preview.current?.reset();
      if (nav && nav.from === old.index && nav.to === index) {
        setVisual((v) => ({
          index:
            cyclic && nav.delta
              ? (v.index + nav.delta + 3 * length) % (3 * length)
              : canonical,
          instant: false,
        }));
      } else setVisual({ index: canonical, instant: true });
    }
  }, [urls, index, isOpen, cyclic, rtl, length, canonical, visual]);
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
    if (!Number.isInteger(to) || to < 0 || to >= length || to === current) return;
    intent.current = { from: current, to, delta };
    group.to(to);
    // A controlled parent may decline this request; expire the unused animation intent.
    setVisual((v) => ({ ...v }));
  }
  const prev = () => {
    const current = group.getCurrentValue();
    navigate(current === 0 && cyclic ? length - 1 : current - 1, -1);
  };
  const next = () => {
    const current = group.getCurrentValue();
    navigate(current === length - 1 && cyclic ? 0 : current + 1, 1);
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
    const slides = cyclic
      ? [...effectiveUrls, ...effectiveUrls, ...effectiveUrls]
      : effectiveUrls;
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
        {slides.map((url, i) => {
          const logicalIndex = length > 0 ? i % length : i;
          return (
            <div
              key={i + "-" + (url ?? "")}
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
                onError={(e) => {
                  const childEntry = !dataMode
                    ? entries[logicalIndex]
                    : undefined;
                  const childResolver = childEntry?.resolveUrl;
                  if (
                    (childResolver || resolveUrl) &&
                    !retriedRef.current.has(logicalIndex)
                  ) {
                    retriedRef.current.add(logicalIndex);
                    const failedSrc = url;
                    const epoch = sourceEpochRef.current;
                    setResolvingIndices((prevState) => ({
                      ...prevState,
                      [logicalIndex]: true,
                    }));
                    invokeResolver(() =>
                      childResolver
                        ? childResolver({
                            src: failedSrc,
                            action: "preview",
                          })
                        : resolveUrl!({
                            src: failedSrc,
                            index: logicalIndex,
                            action: "preview",
                          }),
                    ).then(
                        (nextUrl) => {
                          if (sourceEpochRef.current !== epoch) return;
                          setResolvingIndices((prevState) => ({
                            ...prevState,
                            [logicalIndex]: false,
                          }));
                          if (
                            typeof nextUrl === "string" &&
                            nextUrl.length > 0 &&
                            nextUrl !== failedSrc
                          ) {
                            resolvedIndicesRef.current.add(logicalIndex);
                            setResolvedUrls((prevState) => ({
                              ...prevState,
                              [logicalIndex]: nextUrl,
                            }));
                            return;
                          }
                          resolvedIndicesRef.current.delete(logicalIndex);
                          setResolvedUrls((prevState) => {
                            if (!(logicalIndex in prevState)) return prevState;
                            const copy = { ...prevState };
                            delete copy[logicalIndex];
                            return copy;
                          });
                          previewedImgProps?.onError?.(e);
                        },
                        () => {
                          if (sourceEpochRef.current !== epoch) return;
                          setResolvingIndices((prevState) => ({
                            ...prevState,
                            [logicalIndex]: false,
                          }));
                          resolvedIndicesRef.current.delete(logicalIndex);
                          setResolvedUrls((prevState) => {
                            if (!(logicalIndex in prevState)) return prevState;
                            const copy = { ...prevState };
                            delete copy[logicalIndex];
                            return copy;
                          });
                          previewedImgProps?.onError?.(e);
                        },
                      );
                    return;
                  }
                  resolvedIndicesRef.current.delete(logicalIndex);
                  previewedImgProps?.onError?.(e);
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
          );
        })}
      </div>
    );
  }
  const hasBeforeDownload = Boolean(
    currentChild?.beforeDownload || beforeDownload,
  );
  const isCurrentResolving = Boolean(
    isOpen &&
      (resolvingIndices[index] ||
        (currentHasResolver &&
          !settledIndices[index] &&
          !currentEffectiveUrl)),
  );
  return (
    <ImageGroupContext.Provider value={group.context}>
      {children}
      {length > 0 && (
        <ImagePreviewLoadingContext.Provider value={isCurrentResolving}>
          <ImagePreview
            {...previewProps}
            open={isOpen}
            src={currentEffectiveUrl}
            ref={preview}
            resolveUrl={
              currentHasResolver
                ? ({ src: currentSrc, action }) => {
                    const activeIdx = group.getCurrentValue();
                    const entry = !dataMode ? entries[activeIdx] : undefined;
                    if (entry?.resolveUrl) {
                      return entry.resolveUrl({
                        src: currentSrc,
                        action,
                      });
                    }
                    return resolveUrl?.({
                      src: currentSrc,
                      index: activeIdx,
                      action,
                    });
                  }
                : undefined
            }
            beforeDownload={
              hasBeforeDownload
                ? ({ url }) => {
                    const activeIdx = group.getCurrentValue();
                    const entry = !dataMode ? entries[activeIdx] : undefined;
                    if (entry?.beforeDownload) {
                      return entry.beforeDownload({ url });
                    }
                    return beforeDownload?.({ url, index: activeIdx });
                  }
                : undefined
            }
            onDownload={({ url }) => {
              const activeIdx = group.getCurrentValue();
              const entry = !dataMode ? entries[activeIdx] : undefined;
              entry?.onDownload?.({ url });
              onDownload?.({ url, index: activeIdx });
            }}
            onOpenChange={(v) => (v ? group.open(index) : group.close())}
            onPrev={prev}
            onNext={next}
            onLongPress={() => onLongPress?.(index)}
            image={slideTrack}
            actions={actions?.({ url: currentEffectiveUrl, index })}
            extra={extra?.({ url: currentEffectiveUrl, index })}
            overlay={
              <>
                {length > 1 && (
                  <>
                    <button
                      type="button"
                      className={base + "__arrow-left"}
                      data-image-preview-arrow-left=""
                      data-image-preview-interactive=""
                      disabled={!loop && index === 0}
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
                      disabled={!loop && index === length - 1}
                      aria-label={t("imagePreview.next")}
                      onClick={next}
                    >
                      ›
                    </button>
                  </>
                )}
                {indicator
                  ? indicator({ index, length })
                  : length > 1 && (
                      <div className={base + "__indicator"} dir="ltr">
                        {index + 1} / {length}
                      </div>
                    )}
              </>
            }
          />
        </ImagePreviewLoadingContext.Provider>
      )}
    </ImageGroupContext.Provider>
  );
});

export const ImagePreviewGroup = withPropsDefaults<
  ImagePreviewGroupProps,
  ImagePreviewGroupInstance
>(ImagePreviewGroupBase, imagePreviewGroupProps);
