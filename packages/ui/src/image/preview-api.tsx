"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ImagePreview,
  type ImagePreviewProps,
  type ImagePreviewInstance,
} from "./ImagePreview";
import {
  ImagePreviewGroup,
  type ImagePreviewGroupBeforeDownload,
  type ImagePreviewGroupDownloadContext,
  type ImagePreviewGroupInstance,
  type ImagePreviewGroupResolveUrl,
} from "./ImagePreviewGroup";

export interface ImagePreviewOptions
  extends Omit<
    ImagePreviewProps,
    "onLongPress" | "resolveUrl" | "beforeDownload" | "onDownload"
  > {
  images?: readonly string[];
  value?: number;
  defaultValue?: number;
  loop?: boolean;
  resolveUrl?: ImagePreviewGroupResolveUrl;
  beforeDownload?: ImagePreviewGroupBeforeDownload;
  onDownload?: (context: ImagePreviewGroupDownloadContext) => void;
  onChange?: (index: number, previousIndex: number) => void;
  onLongPress?: (index?: number) => void;
}
export type ImagePreviewUserOptions =
  ImagePreviewOptions | string | readonly string[];
export interface ImagePreviewExpose extends ImagePreviewGroupInstance {}
let defaults: ImagePreviewOptions = {};
let generation = 0;
let current: { dispose(): void; handle: ImagePreviewExpose } | undefined;

function normalize(input: ImagePreviewUserOptions) {
  const options: ImagePreviewOptions =
    typeof input === "string"
      ? { images: [input] }
      : Array.isArray(input)
        ? { images: input }
        : (input as ImagePreviewOptions);
  const merged = { ...defaults, ...options };
  const source = options.src ? options : merged;
  return {
    ...merged,
    images: source.images?.length
      ? source.images
      : source.src
        ? [source.src]
        : [],
    actionsLayout: merged.actionsLayout ?? [],
  };
}
export function previewImage(
  input: ImagePreviewUserOptions = {},
): ImagePreviewExpose | undefined {
  if (typeof document === "undefined" || !document.body) return;
  const revision = ++generation;
  current?.dispose();
  if (revision !== generation) return;
  const {
    images,
    value,
    defaultValue,
    loop,
    resolveUrl,
    beforeDownload,
    onDownload,
    onChange,
    onClosed,
    onOpenChange,
    onLongPress,
    ...props
  } = normalize(input);
  const host = document.createElement("div");
  document.body.appendChild(host);
  const root = createRoot(host);
  const groupMode = images.length > 1;
  let disposed = false;
  let resolveBinding:
    (() => ImagePreviewInstance | ImagePreviewGroupInstance | null) | undefined;
  const pending: Array<
    (instance: ImagePreviewInstance | ImagePreviewGroupInstance) => void
  > = [];
  function dispose() {
    if (disposed) return;
    disposed = true;
    resolveBinding = undefined;
    pending.length = 0;
    if (current?.handle === handle) current = undefined;
    // Overlay can finish closing during a React commit.
    queueMicrotask(() => {
      try {
        root.unmount();
      } finally {
        host.remove();
      }
    });
    onClosed?.();
  }
  function run(
    action: (
      instance: ImagePreviewInstance | ImagePreviewGroupInstance,
    ) => void,
  ) {
    if (disposed) return;
    const binding = resolveBinding?.();
    if (binding) action(binding);
    else pending.push(action);
  }
  const handle: ImagePreviewExpose = {
    open: (n) =>
      run((i) => {
        if ("to" in i) i.open(n);
        else i.open();
      }),
    close: () => run((i) => i.close()),
    reset: () => run((i) => i.reset()),
    prev: () =>
      run((i) => {
        if ("prev" in i) i.prev();
      }),
    next: () =>
      run((i) => {
        if ("next" in i) i.next();
      }),
    to: (n) =>
      run((i) => {
        if ("to" in i) i.to(n);
      }),
    zoomTo: (n) => run((i) => i.zoomTo(n)),
    zoomIn: () => run((i) => i.zoomIn()),
    zoomOut: () => run((i) => i.zoomOut()),
    rotateLeft: () => run((i) => i.rotateLeft()),
    rotateRight: () => run((i) => i.rotateRight()),
    toggleFullscreen: () => resolveBinding?.()?.toggleFullscreen(),
  };
  function Service() {
    const single = useRef<ImagePreviewInstance>(null);
    const group = useRef<ImagePreviewGroupInstance>(null);
    const [open, setOpen] = useState(true);
    const [index, setIndex] = useState(value ?? defaultValue ?? 0);
    useLayoutEffect(() => {
      if (disposed) return;
      resolveBinding = () => (groupMode ? group.current : single.current);
      if (pending.length)
        queueMicrotask(() => {
          for (const action of pending.splice(0)) run(action);
        });
      return () => {
        resolveBinding = undefined;
      };
    });
    function changeOpen(v: boolean) {
      if (!disposed) {
        setOpen(v);
        onOpenChange?.(v);
      }
    }
    const shared = {
      ...props,
      open,
      onOpenChange: changeOpen,
      onClosed: dispose,
    };
    return groupMode ? (
      <ImagePreviewGroup
        {...shared}
        images={images}
        loop={loop}
        ref={group}
        value={index}
        resolveUrl={resolveUrl}
        beforeDownload={beforeDownload}
        onDownload={onDownload}
        onChange={(next, previous) => {
          setIndex(next);
          onChange?.(next, previous);
        }}
        onLongPress={onLongPress}
        actions={props.actions === undefined ? undefined : () => props.actions}
        extra={props.extra === undefined ? undefined : () => props.extra}
      />
    ) : (
      <ImagePreview
        {...shared}
        ref={single}
        src={images[0]}
        resolveUrl={
          resolveUrl
            ? ({ src, action }) => resolveUrl({ src, index: 0, action })
            : undefined
        }
        beforeDownload={
          beforeDownload
            ? ({ url }) => beforeDownload({ url, index: 0 })
            : undefined
        }
        onDownload={
          onDownload ? ({ url }) => onDownload({ url, index: 0 }) : undefined
        }
        onLongPress={() => onLongPress?.()}
      />
    );
  }
  current = { handle, dispose };
  root.render(<Service />);
  return handle;
}
previewImage.close = () => {
  const owner = current;
  queueMicrotask(() => {
    if (current === owner) owner?.handle.close();
  });
};
previewImage.setDefaultOptions = (options: ImagePreviewOptions) => {
  defaults = { ...options };
};
previewImage.resetDefaultOptions = () => {
  defaults = {};
};
export { previewImage as imagePreview, previewImage as ImagePreviewFn };
