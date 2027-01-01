"use client";
import { resolveFocusedElement } from "../utils/focusable";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { imagePreviewProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ImgHTMLAttributes,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { Overlay, type OverlayProps, type OverlayInstance } from "../overlay";
import { imageDefaults } from "../locale/defaults/image";
import { useI18n } from "../locale/runtime";
import {
  PreviewStage,
  type PreviewTransform,
  type StageControls,
} from "./PreviewStage";
import {
  ImagePreviewToolbar,
  type ImagePreviewActionName,
} from "./ImagePreviewToolbar";
import { actionIcons, loadingIcon } from "./preview-icons";
import {
  ImagePreviewLoadingContext,
  type ImageBeforeDownload,
  type ImageDownloadContext,
  type ImagePreviewUrlAction,
} from "./group-state";

export type {
  ImagePreviewUrlAction,
  ImageDownloadContext,
  ImageBeforeDownload,
};

export interface ImagePreviewResolveUrlContext {
  src?: string;
  action: ImagePreviewUrlAction;
}
export type ImagePreviewResolveUrl = (
  context: ImagePreviewResolveUrlContext,
) => string | undefined | Promise<string | undefined>;
export type ImagePreviewBeforeDownload = ImageBeforeDownload;

export type ImageInteraction = "auto" | "touch" | "desktop";
export interface ImagePreviewImageSlotProps extends PreviewTransform {
  src?: string;
  previewedImgProps?: ImgHTMLAttributes<HTMLImageElement>;
}
export interface ImagePreviewSlots {
  image?: (props: ImagePreviewImageSlotProps) => ReactNode;
  actions?: ReactNode;
  closeIcon?: ReactNode;
  overlay?: ReactNode;
  extra?: ReactNode;
}
export interface ImagePreviewProps
  extends
    Pick<
      OverlayProps,
      | "open"
      | "defaultOpen"
      | "onOpenChange"
      | "popupContainer"
      | "lockScroll"
      | "overlayClosable"
      | "escToClose"
      | "onOpen"
      | "onClose"
      | "onOpened"
      | "onClosed"
      | "onKeyEscape"
      | "dir"
      | "className"
      | "style"
    >,
    ImagePreviewSlots {
  src?: string;
  interaction?: ImageInteraction;
  closable?: boolean;
  imagePreventDefault?: boolean;
  defaultScale?: number;
  minScale?: number;
  maxScale?: number;
  scaleStep?: number;
  wheelZoom?: boolean;
  keyboard?: boolean;
  draggable?: boolean;
  keepDragOffset?: boolean;
  showToolbar?: boolean;
  actionsLayout?: ImagePreviewActionName[];
  previewedImgProps?: ImgHTMLAttributes<HTMLImageElement>;
  resolveUrl?: ImagePreviewResolveUrl;
  beforeDownload?: ImagePreviewBeforeDownload;
  onDownload?: (context: ImageDownloadContext) => void;
  onPrev?(): void;
  onNext?(): void;
  onLongPress?(): void;
}
export interface ImagePreviewInstance extends Omit<StageControls, "cancelGesture"> {
  open(): void;
  close(): void;
  toggleFullscreen(): Promise<void> | undefined;
}
const base = "mp-image-preview";
function invokeResolver<T>(fn: () => T | Promise<T>): Promise<T> {
  try {
    return Promise.resolve(fn());
  } catch (err) {
    return Promise.reject(err);
  }
}
const desktopLayout: ImagePreviewActionName[] = [
  "fullScreen",
  "rotateRight",
  "rotateLeft",
  "zoomIn",
  "zoomOut",
  "originalSize",
  "download",
];
const labels = {
  prev: "Previous image",
  next: "Next image",
  fullScreen: "Fullscreen",
  rotateLeft: "Rotate left",
  rotateRight: "Rotate right",
  originalSize: "Original size",
  zoomOut: "Zoom out",
  zoomIn: "Zoom in",
  download: "Download image",
  close: "Close image preview",
};
const ImagePreviewBase = forwardRef<ImagePreviewInstance, ImagePreviewProps>(
  function ImagePreview(
    {
      src,
      open,
      defaultOpen = false,
      onOpenChange,
      dir,
      style,
      className,
      popupContainer,
      lockScroll,
      overlayClosable = true,
      escToClose,
      onOpen,
      onOpened,
      onClose,
      onClosed,
      onKeyEscape,
      interaction = "auto",
      closable = true,
      imagePreventDefault,
      showToolbar = true,
      actionsLayout,
      previewedImgProps,
      resolveUrl,
      beforeDownload,
      onDownload,
      image,
      actions,
      closeIcon,
      overlay,
      extra,
      ...stageProps
    },
    ref,
  ) {
    const groupResolving = useContext(ImagePreviewLoadingContext);
    const [local, setLocal] = useState(defaultOpen);
    const shown = open ?? local;
    const [resolvedSrc, setResolvedSrc] = useState<string | undefined>(
      undefined,
    );
    const [openResolved, setOpenResolved] = useState(false);
    const [resolvingPreview, setResolvingPreview] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const downloadingRef = useRef(false);
    const retriedRef = useRef(false);
    const resolveEpochRef = useRef(0);
    const hasCustomImage = Boolean(image);
    const [prevSource, setPrevSource] = useState({
      src,
      resolveUrl,
      hasCustomImage,
      epoch: 0,
    });
    const [prevShown, setPrevShown] = useState({
      shown,
      session: 0,
    });
    const sourceChanged =
      prevSource.src !== src ||
      prevSource.resolveUrl !== resolveUrl ||
      prevSource.hasCustomImage !== hasCustomImage;
    if (sourceChanged) {
      setPrevSource({
        src,
        resolveUrl,
        hasCustomImage,
        epoch: prevSource.epoch + 1,
      });
      setResolvedSrc(undefined);
      setOpenResolved(false);
      setResolvingPreview(Boolean(shown && resolveUrl && !hasCustomImage));
    }
    if (prevShown.shown !== shown) {
      const reopened = !prevShown.shown && shown;
      setPrevShown({
        shown,
        session: reopened ? prevShown.session + 1 : prevShown.session,
      });
      if (!shown) {
        setResolvingPreview(false);
      } else if (
        reopened &&
        resolveUrl &&
        !hasCustomImage &&
        (sourceChanged || !openResolved)
      ) {
        setResolvingPreview(true);
      }
    }
    useLayoutEffect(() => {
      resolveEpochRef.current = prevSource.epoch;
      retriedRef.current = false;
    }, [prevSource.epoch]);
    useLayoutEffect(() => {
      retriedRef.current = false;
    }, [prevShown.session]);

    const activeSrc = resolvedSrc ?? src;
    const controls = useRef<StageControls>(null);
    const layer = useRef<OverlayInstance>(null);
    const origin = useRef<HTMLSpanElement>(null);
    const [container, setContainer] = useState<HTMLDivElement | null>(null);
    const stage = container?.parentElement;
    const committed = useRef<{
      shown: boolean;
      controlled: boolean;
      onOpenChange: ImagePreviewProps["onOpenChange"];
      stage: typeof stage;
    } | null>(null);
    useLayoutEffect(() => {
      committed.current = { shown, controlled: open !== undefined, onOpenChange, stage };
    });
    useLayoutEffect(() => () => { committed.current = null; }, []);
    const request = (value: boolean) => {
      const preview = committed.current;
      if (!preview) return;
      if (!value) controls.current?.cancelGesture();
      if (preview.shown === value) return;
      if (!preview.controlled) setLocal(value);
      preview.onOpenChange?.(value);
    };

    useEffect(() => {
      if (!shown || !resolveUrl || image || openResolved) return;
      let cancelled = false;
      const epoch = resolveEpochRef.current;
      setResolvingPreview(true);
      invokeResolver(() =>
        resolveUrl({ src, action: "preview" }),
      )
        .then(
          (nextUrl) => {
            if (cancelled || resolveEpochRef.current !== epoch) return;
            if (typeof nextUrl === "string" && nextUrl.length > 0) {
              setResolvedSrc(nextUrl);
              setOpenResolved(true);
            } else if (src) {
              setOpenResolved(true);
            }
            setResolvingPreview(false);
          },
          () => {
            if (cancelled || resolveEpochRef.current !== epoch) return;
            setResolvingPreview(false);
          },
        );
      return () => {
        cancelled = true;
      };
    }, [shown, src, resolveUrl, image, openResolved]);

    const [coarse, setCoarse] = useState(false);
    const [rtl, setRtl] = useState(dir === "rtl");
    const [settled, setSettled] = useState<string>();
    const [focusSession] = useState(() => ({ generation: 0 }));
    const { t } = useI18n(imageDefaults);
    useLayoutEffect(() => {
      const view = stage?.ownerDocument.defaultView;
      if (!stage || !view) return;
      const media = view.matchMedia?.("(hover: none) and (pointer: coarse)");
      const updateMedia = () => setCoarse(!!media?.matches);
      const direction = () =>
        setRtl(
          (view.getComputedStyle(stage).direction ||
            stage.closest("[dir]")?.getAttribute("dir")) === "rtl",
        );
      updateMedia();
      direction();
      media?.addEventListener("change", updateMedia);
      const observer = new view.MutationObserver(direction);
      for (let el: Element | null = stage; el; el = el.parentElement)
        observer.observe(el, {
          attributes: true,
          attributeFilter: ["dir", "style", "class"],
        });
      return () => {
        media?.removeEventListener("change", updateMedia);
        observer.disconnect();
      };
    }, [stage, dir, popupContainer]);
    useLayoutEffect(() => {
      if (!stage || !shown) return;
      const doc = stage.ownerDocument;
      const root = stage.getRootNode() as Document | ShadowRoot;
      const source = origin.current;
      const sourceRoot = source?.ownerDocument === doc
        ? source.getRootNode() as Document | ShadowRoot
        : undefined;
      // A document only sees the host of a focused control in a closed root.
      const readFocus = () => resolveFocusedElement(
        (sourceRoot !== doc ? sourceRoot?.activeElement : null) ?? root.activeElement ?? doc.activeElement,
      );
      const active = readFocus();
      const generation = ++focusSession.generation;
      const target = active && "focus" in active ? (active as HTMLElement) : null;
      return () => {
        const focused = readFocus();
        if (!target?.isConnected || (!stage.contains(focused) && focused !== doc.body)) return;
        queueMicrotask(() => {
          const current = readFocus();
          if (
            generation === focusSession.generation &&
            target.isConnected &&
            (current === focused || current === doc.body)
          )
            target.focus({ preventScroll: true });
        });
      };
    }, [shown, stage, focusSession]);
    useLayoutEffect(() => {
      const cached = Array.from(
        container?.querySelectorAll<HTMLImageElement>(
          "[data-image-preview-image]",
        ) ?? [],
      ).some((img) => img.getAttribute("src") === activeSrc && img.complete);
      setSettled(cached ? activeSrc : undefined);
    }, [activeSrc, container]);
    function settle(event: SyntheticEvent) {
      const target = event.target as HTMLImageElement;
      if (target.tagName === "IMG" && target.getAttribute("src") === activeSrc)
        setSettled(activeSrc);
    }
    function toggleFullscreen() {
      const stage = committed.current?.stage;
      if (!stage) return;
      const doc = stage.ownerDocument;
      return doc.fullscreenElement
        ? doc.exitFullscreen?.()
        : stage.requestFullscreen?.();
    }
    const operations: ImagePreviewInstance = {
      open: () => request(true),
      close: () => request(false),
      reset: () => controls.current?.reset(),
      zoomIn: () => controls.current?.zoomIn(),
      zoomOut: () => controls.current?.zoomOut(),
      zoomTo: (value) => controls.current?.zoomTo(value),
      rotateLeft: () => controls.current?.rotateLeft(),
      rotateRight: () => controls.current?.rotateRight(),
      toggleFullscreen,
    };
    useImperativeHandle(ref, () => operations);
    const desktop =
      interaction === "desktop" || (interaction === "auto" && !coarse);
    const layout = actionsLayout ?? (desktop ? desktopLayout : []);
    const handlers: Record<ImagePreviewActionName, () => void> = {
      ...operations,
      prev: () => stageProps.onPrev?.(),
      next: () => stageProps.onNext?.(),
      originalSize: operations.reset,
      fullScreen: () => {
        // The toolbar has no caller to handle browser permission rejections.
        void toggleFullscreen()?.catch(() => undefined);
      },
      download: () => {
        if (downloadingRef.current || downloading) return;
        const currentStage = committed.current?.stage ?? stage;
        if (!currentStage) return;
        if (!resolveUrl && !beforeDownload) {
          if (!activeSrc) return;
          const a = currentStage.ownerDocument.createElement("a");
          a.href = activeSrc;
          a.download = "";
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.click();
          onDownload?.({ url: activeSrc });
          return;
        }
        downloadingRef.current = true;
        setDownloading(true);
        void (async () => {
          try {
            let targetUrl = activeSrc;
            if (resolveUrl) {
              const resolved = await resolveUrl({
                src: targetUrl,
                action: "download",
              });
              if (!committed.current?.shown) return;
              if (typeof resolved === "string" && resolved.length > 0) {
                targetUrl = resolved;
              }
            }
            if (beforeDownload) {
              const allowed = await beforeDownload({ url: targetUrl });
              if (allowed === false || !committed.current?.shown) return;
            }
            const liveStage = committed.current?.stage;
            if (!liveStage || !committed.current?.shown) return;
            if (targetUrl) {
              const a = liveStage.ownerDocument.createElement("a");
              a.href = targetUrl;
              a.download = "";
              a.target = "_blank";
              a.rel = "noopener noreferrer";
              a.click();
              onDownload?.({ url: targetUrl });
            }
          } catch {
            // Rejected resolveUrl or beforeDownload vetoes built-in download without notifying onDownload.
          } finally {
            downloadingRef.current = false;
            if (committed.current) setDownloading(false);
          }
        })();
      },
    };
    function label(key: ImagePreviewActionName) {
      const id = "imagePreview." + key;
      const value = t(id);
      return value === id ? labels[key] : value;
    }
    const showLoading =
      groupResolving ||
      resolvingPreview ||
      Boolean(activeSrc && settled !== activeSrc);
    return (
      <>
        <span hidden ref={origin} />
        <Overlay
          ref={layer}
          open={shown}
          onOpenChange={request}
          dir={dir}
          className={[base, className].filter(Boolean).join(" ")}
          style={{
            position:
              popupContainer === false ||
              (popupContainer &&
                popupContainer !== "body" &&
                popupContainer !== stage?.ownerDocument.body)
                ? "absolute"
                : "fixed",
            ...style,
          }}
          popupContainer={popupContainer}
          lockScroll={lockScroll}
          overlayClosable={overlayClosable}
          escToClose={escToClose}
          unmountOnClose={false}
          onOpen={onOpen}
          onOpened={onOpened}
          onClose={onClose}
          onClosed={onClosed}
          onKeyEscape={onKeyEscape}
        >
          <PreviewStage
            {...stageProps}
            src={activeSrc}
            ref={controls}
            open={shown}
            desktop={desktop}
            rtl={rtl}
            overlayClosable={overlayClosable}
            onClose={operations.close}
            isTopLayer={(e) => layer.current?.isTopLayer(e) ?? false}
          >
            {(state) => (
              <>
                <div
                  className={base + "__backdrop"}
                  data-image-preview-backdrop=""
                />
                <div
                  ref={setContainer}
                  className={base + "__image-container"}
                  data-image-preview-container=""
                  onLoadCapture={settle}
                  onErrorCapture={settle}
                >
                  {image ? (
                    image({ ...state, src: activeSrc, previewedImgProps })
                  ) : (
                    <div className={base + "__image-frame"}>
                      <img
                        {...previewedImgProps}
                        data-image-preview-image=""
                        src={activeSrc}
                        alt={previewedImgProps?.alt ?? activeSrc}
                        draggable={false}
                        className={[
                          previewedImgProps?.className,
                          base + "__image",
                          state.moving && base + "__image-moving",
                          imagePreventDefault && base + "--prevent",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        style={{
                          ...previewedImgProps?.style,
                          transform: `translate(${state.translateX}px, ${state.translateY}px) rotate(${state.rotate}deg) scale(${state.scale})`,
                        }}
                        onError={(e) => {
                          if (resolveUrl && !retriedRef.current) {
                            retriedRef.current = true;
                            const failedSrc = activeSrc;
                            const epoch = resolveEpochRef.current;
                            setResolvingPreview(true);
                            invokeResolver(() =>
                              resolveUrl({
                                src: failedSrc,
                                action: "preview",
                              }),
                            ).then(
                                (nextUrl) => {
                                  if (resolveEpochRef.current !== epoch) return;
                                  if (
                                    typeof nextUrl === "string" &&
                                    nextUrl.length > 0 &&
                                    nextUrl !== failedSrc
                                  ) {
                                    setSettled(undefined);
                                    setResolvedSrc(nextUrl);
                                    setOpenResolved(true);
                                    setResolvingPreview(false);
                                    return;
                                  }
                                  setOpenResolved(false);
                                  setResolvedSrc(undefined);
                                  setResolvingPreview(false);
                                  previewedImgProps?.onError?.(e);
                                },
                                () => {
                                  if (resolveEpochRef.current !== epoch) return;
                                  setOpenResolved(false);
                                  setResolvedSrc(undefined);
                                  setResolvingPreview(false);
                                  previewedImgProps?.onError?.(e);
                                },
                              );
                            return;
                          }
                          setOpenResolved(false);
                          setResolvedSrc(undefined);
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
                          if (imagePreventDefault) e.preventDefault();
                        }}
                      />
                    </div>
                  )}
                </div>
                {showLoading && (
                  <div className={base + "__loading"}>{loadingIcon}</div>
                )}
                {showToolbar && layout.length > 0 && (
                  <ImagePreviewToolbar
                    layout={layout}
                    actions={layout.map((key) => ({
                      key,
                      name: label(key),
                      content: actionIcons[key],
                      disabled: key === "download" ? downloading : undefined,
                      onClick: handlers[key],
                    }))}
                  >
                    {actions}
                  </ImagePreviewToolbar>
                )}
                {closable && (
                  <button
                    type="button"
                    className={base + "__close-btn"}
                    aria-label={label("close")}
                    data-image-preview-close=""
                    data-image-preview-interactive=""
                    onClick={operations.close}
                  >
                    {closeIcon ?? actionIcons.close}
                  </button>
                )}
                {overlay}
                {extra}
              </>
            )}
          </PreviewStage>
        </Overlay>
      </>
    );
  },
);

export const ImagePreview = withPropsDefaults<
  ImagePreviewProps,
  ImagePreviewInstance
>(ImagePreviewBase, imagePreviewProps);
