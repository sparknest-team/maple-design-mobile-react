"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useCallback,
  useContext,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ImgHTMLAttributes,
  type ReactNode,
} from "react";
import { ImageGroupContext } from "./group-state";
import { useRippleRef } from "../ripple";
import { useI18n } from "../locale-provider/LocaleProvider";
import { DefaultLoader, ErrorIcon } from "./thumbnail-platform";

export type ImageFit = "fill" | "contain" | "cover" | "none" | "scale-down";
export interface ImageSlots {
  extra?: ReactNode;
  placeholder?: ReactNode;
  loader?: ReactNode;
  error?: ReactNode;
  errorIcon?: ReactNode;
  previewActions?: ReactNode;
}
export interface ImageInstance {
  showPreview: () => void;
}
export interface ThumbnailProps
  extends
    Omit<ImgHTMLAttributes<HTMLImageElement>, "children" | "placeholder">,
    Omit<ImageSlots, "previewActions"> {
  previewSrc?: string;
  fallbackSrc?: string;
  objectFit?: ImageFit;
  objectPosition?: string;
  radius?: string | number;
  description?: string;
  loadDescription?: string;
  hideFooter?: boolean | "never";
  footerPosition?: "inner" | "outer";
  footerClass?: string;
  lazy?: boolean;
  imgProps?: ImgHTMLAttributes<HTMLImageElement>;
  showLoader?: boolean;
  ripple?: boolean;
  block?: boolean;
  previewDisabled?: boolean;
  previewContent?: ReactNode;
  onPreviewRequest?: () => void;
}
const base = "mp-image";
function size(value: number | string | undefined) {
  if (
    typeof value === "number" ||
    (typeof value === "string" && /^-?(?:\d+|\d*\.\d+)$/.test(value.trim()))
  )
    return value + "px";
  return value;
}
function ImageFooter({
  title,
  description,
  extra,
  footerClass,
}: Pick<ThumbnailProps, "title" | "description" | "extra" | "footerClass">) {
  return (
    <div className={[base + "__footer", footerClass].filter(Boolean).join(" ")}>
      {(title || description) && (
        <div className={base + "__footer-caption"}>
          {title && (
            <div className={base + "__footer-caption-title"} title={title}>
              {title}
            </div>
          )}
          {description && (
            <div
              className={base + "__footer-caption-description"}
              title={description}
            >
              {description}
            </div>
          )}
        </div>
      )}
      {extra != null && <div className={base + "__footer-extra"}>{extra}</div>}
    </div>
  );
}
export const ImageThumbnail = forwardRef<ImageInstance, ThumbnailProps>(
  function ImageThumbnail(
    {
      src,
      previewSrc,
      fallbackSrc,
      width,
      height,
      objectFit = "fill",
      objectPosition = "50% 50%",
      radius = 0,
      alt,
      title,
      description,
      loadDescription,
      hideFooter = false,
      footerPosition = "inner",
      footerClass,
      lazy = false,
      imgProps,
      showLoader = false,
      ripple = false,
      block = true,
      previewDisabled = false,
      previewContent,
      onPreviewRequest,
      extra,
      placeholder,
      loader,
      error,
      errorIcon,
      className,
      style,
      onLoad,
      onError,
      onClick,
      ...attrs
    },
    ref,
  ) {
    const [status, setStatus] = useState<"loading" | "loaded" | "error">(
      "loading",
    );
    const [fallback, setFallback] = useState(false);
    const [request, setRequest] = useState({ src, fallbackSrc, lazy });
    if (
      request.src !== src ||
      request.fallbackSrc !== fallbackSrc ||
      request.lazy !== lazy
    ) {
      setRequest({ src, fallbackSrc, lazy });
      setFallback(false);
      setStatus("loading");
    }
    const displaySrc = fallback ? fallbackSrc : src;
    const image = useRef<HTMLImageElement>(null);
    const rippleRef = useRippleRef<HTMLDivElement>({ disabled: !ripple });
    const host = useRef<HTMLDivElement>(null),
      id = useId();
    const rootRef = useCallback(
      (node: HTMLDivElement | null) => {
        host.current = node;
        rippleRef(node);
      },
      [rippleRef],
    );
    const group = useContext(ImageGroupContext),
      register = group?.register;
    const url = previewSrc || src || "";
    useLayoutEffect(() => {
      if (register && !previewDisabled && host.current)
        return register({ id, url, element: host.current });
    }, [register, id, url, previewDisabled]);
    const requestPreview = useCallback(() => {
      if (group) group.preview(id);
      else onPreviewRequest?.();
    }, [group, id, onPreviewRequest]);
    const held = useRef(false);
    const canPreview =
      !previewDisabled &&
      !!(previewSrc || src) &&
      status !== "error" &&
      Boolean(group || onPreviewRequest) &&
      !group?.dataMode;
    useLayoutEffect(() => {
      held.current = false;
    }, [canPreview, src]);
    useLayoutEffect(() => {
      if (image.current?.complete && image.current.naturalWidth > 0)
        setStatus("loaded");
    }, [request, displaySrc]);
    useImperativeHandle(
      ref,
      () => ({
        showPreview() {
          if (canPreview) requestPreview?.();
        },
      }),
      [canPreview, requestPreview],
    );
    const merged = { ...attrs, ...imgProps };
    const resolvedAlt =
      alt ?? imgProps?.alt ?? description ?? loadDescription ?? "";
    const { t } = useI18n();
    const previewLabel = t("image.preview", "预览图片");
    const accessibleName =
      merged["aria-label"] ??
      (canPreview && !merged["aria-labelledby"]
        ? resolvedAlt
          ? previewLabel + ": " + resolvedAlt
          : previewLabel
        : undefined);
    const footer =
      (title || description || extra != null) &&
      (hideFooter === "never" || (!hideFooter && status === "loaded")) ? (
        <ImageFooter {...{ title, description, extra, footerClass }} />
      ) : null;
    return (
      <div
        ref={rootRef}
        className={[
          base,
          !block && base + "--inline",
          status === "loading" && base + "--loading",
          status === "error" && base + "--loading-error",
          footer && base + "--with-footer-" + footerPosition,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          width: size(width),
          height: size(height),
          borderRadius: size(radius),
          ...style,
        }}
      >
        <div className={base + "__content"}>
          <img
            {...merged}
            ref={image}
            key={JSON.stringify([src, fallbackSrc, lazy, fallback])}
            className={[base + "__image", imgProps?.className]
              .filter(Boolean)
              .join(" ")}
            style={{ ...imgProps?.style, objectFit, objectPosition }}
            role={canPreview ? "button" : merged.role}
            tabIndex={canPreview ? (merged.tabIndex ?? 0) : merged.tabIndex}
            aria-label={accessibleName}
            src={displaySrc || undefined}
            loading={lazy ? "lazy" : merged.loading}
            alt={resolvedAlt}
            title={title}
            onLoad={(e) => {
              setStatus("loaded");
              imgProps?.onLoad?.(e);
              onLoad?.(e);
            }}
            onError={(e) => {
              if (!fallback && fallbackSrc && fallbackSrc !== src) {
                setFallback(true);
                setStatus("loading");
              } else setStatus("error");
              imgProps?.onError?.(e);
              onError?.(e);
            }}
            onClick={(e) => {
              imgProps?.onClick?.(e);
              onClick?.(e);
              if (canPreview && !e.defaultPrevented) requestPreview?.();
            }}
            onKeyDown={(e) => {
              merged.onKeyDown?.(e);
              if (e.nativeEvent.isComposing || e.keyCode === 229) {
                held.current = false;
                return;
              }
              if (
                !canPreview ||
                e.defaultPrevented ||
                e.altKey ||
                e.ctrlKey ||
                e.metaKey
              )
                return;
              if (e.key === "Enter" && !e.repeat) {
                e.preventDefault();
                e.currentTarget.click();
              } else if (e.key === " ") {
                e.preventDefault();
                if (!e.repeat) held.current = true;
              }
            }}
            onKeyUp={(e) => {
              merged.onKeyUp?.(e);
              if (e.key !== " " || !held.current) return;
              held.current = false;
              if (
                e.defaultPrevented ||
                e.nativeEvent.isComposing ||
                e.keyCode === 229
              )
                return;
              e.preventDefault();
              const image = e.currentTarget;
              const root = image.getRootNode() as Document | ShadowRoot;
              if (canPreview && root.activeElement === image) image.click();
            }}
            onBlur={(e) => {
              held.current = false;
              merged.onBlur?.(e);
            }}
          />
          {status !== "loaded" && (
            <div className={base + "__overlay"}>
              {status === "error"
                ? (error ?? (
                    <div className={base + "__error"}>
                      <div className={base + "__error-icon"}>
                        {errorIcon ?? <ErrorIcon />}
                      </div>
                      {(alt || description) && (
                        <div className={base + "__error-alt"}>
                          {alt || description}
                        </div>
                      )}
                    </div>
                  ))
                : (placeholder ??
                  loader ??
                  (showLoader ? <DefaultLoader /> : null))}
            </div>
          )}
          {footerPosition === "inner" && footer}
        </div>
        {footerPosition === "outer" && footer}
        {previewContent}
      </div>
    );
  },
);
