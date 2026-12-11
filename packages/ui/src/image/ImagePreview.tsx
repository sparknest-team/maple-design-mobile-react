"use client";
import { resolveFocusedElement } from "../utils/focusable";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { imagePreviewProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type ImgHTMLAttributes,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { Overlay, type OverlayProps, type OverlayInstance } from "../overlay";
import { useI18n } from "../locale-provider/LocaleProvider";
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
      image,
      actions,
      closeIcon,
      overlay,
      extra,
      ...stageProps
    },
    ref,
  ) {
    const [local, setLocal] = useState(defaultOpen);
    const shown = open ?? local;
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
    const [coarse, setCoarse] = useState(false);
    const [rtl, setRtl] = useState(dir === "rtl");
    const [settled, setSettled] = useState<string>();
    const [focusSession] = useState(() => ({ generation: 0 }));
    const { t } = useI18n();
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
      ).some((img) => img.getAttribute("src") === src && img.complete);
      setSettled(cached ? src : undefined);
    }, [src, container]);
    function settle(event: SyntheticEvent) {
      const target = event.target as HTMLImageElement;
      if (target.tagName === "IMG" && target.getAttribute("src") === src)
        setSettled(src);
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
        if (!src || !stage) return;
        const a = stage.ownerDocument.createElement("a");
        a.href = src;
        a.download = "";
        a.click();
      },
    };
    function label(key: ImagePreviewActionName) {
      const id = "imagePreview." + key;
      const value = t(id);
      return value === id ? labels[key] : value;
    }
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
            src={src}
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
                    image({ ...state, src, previewedImgProps })
                  ) : (
                    <div className={base + "__image-frame"}>
                      <img
                        {...previewedImgProps}
                        data-image-preview-image=""
                        src={src}
                        alt={previewedImgProps?.alt ?? src}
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
                {src && settled !== src && (
                  <div className={base + "__loading"}>{loadingIcon}</div>
                )}
                {showToolbar && layout.length > 0 && (
                  <ImagePreviewToolbar
                    layout={layout}
                    actions={layout.map((key) => ({
                      key,
                      name: label(key),
                      content: actionIcons[key],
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
