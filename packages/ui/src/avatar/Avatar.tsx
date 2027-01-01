"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
} from "react";
import { hasContent } from "../trigger/has-content";
import { AvatarGroupContext } from "./context";
import { ImageErrorIcon, ImageLoadingIcon } from "./icons";

import { withPropsDefaults } from "../_utils/with-props-defaults";
import { avatarProps, type AvatarShape, type AvatarObjectFit, type AvatarTriggerType } from "./props";

export interface AvatarResolveUrlContext {
  src?: string;
}
export type AvatarResolveUrl = (
  context: AvatarResolveUrlContext,
) => string | undefined | Promise<string | undefined>;

export type AvatarInstance = HTMLDivElement;
export interface AvatarProps extends Omit<HTMLAttributes<HTMLDivElement>, "onLoad" | "onError"> {
  shape?: AvatarShape;
  size?: string | number;
  imageUrl?: string;
  resolveUrl?: AvatarResolveUrl;
  alt?: string;
  autoFixFontSize?: boolean;
  triggerType?: AvatarTriggerType;
  triggerAriaLabel?: string;
  triggerIconStyle?: CSSProperties;
  triggerIcon?: ReactNode;
  objectFit?: AvatarObjectFit;
  bordered?: boolean;
  borderColor?: string;
  loading?: string;
  error?: string;
  errorContent?: ReactNode;
  lazy?: boolean;
  hoverable?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}

const controls = 'button,a[href],input,select,textarea,[contenteditable]:not([contenteditable=false]),[role=button],[role=link],[role=switch],[role=checkbox],[tabindex]:not([tabindex="-1"])';
function invokeResolver<T>(fn: () => T | Promise<T>): Promise<T> {
  try {
    return Promise.resolve(fn());
  } catch (err) {
    return Promise.reject(err);
  }
}

function AvatarImage({
  imageUrl,
  resolveUrl,
  hostRef,
  alt = "",
  loading,
  error,
  lazy,
  objectFit = "cover",
  children,
  errorContent,
  onLoad,
  onError,
}: AvatarProps & { hostRef: RefObject<HTMLDivElement | null> }) {
  const [phase, setPhase] = useState<"loading" | "loaded" | "error">("loading");
  const [resolvedSrc, setResolvedSrc] = useState<string | undefined>(undefined);
  const retriedRef = useRef(false);
  const epochRef = useRef(0);
  const image = useRef<HTMLImageElement>(null);
  const reportedLoad = useRef(false);
  const [prevResolver, setPrevResolver] = useState(() => ({
    fn: resolveUrl,
    epoch: 0,
  }));
  if (prevResolver.fn !== resolveUrl) {
    setPrevResolver({ fn: resolveUrl, epoch: prevResolver.epoch + 1 });
    setResolvedSrc(undefined);
    setPhase("loading");
  }
  useLayoutEffect(() => {
    epochRef.current = prevResolver.epoch;
    retriedRef.current = false;
    reportedLoad.current = false;
  }, [prevResolver.epoch]);
  const activeSrc = resolvedSrc ?? (imageUrl || undefined);
  const callbacksRef = useRef({ onError });
  useLayoutEffect(() => {
    callbacksRef.current = { onError };
  });

  useEffect(() => {
    if (imageUrl || !resolveUrl) return;
    let cancelled = false;
    const epoch = epochRef.current;
    const runResolve = () => {
      invokeResolver(() =>
        resolveUrl({ src: undefined }),
      )
        .then(
          (nextUrl) => {
            if (cancelled || epochRef.current !== epoch) return;
            if (typeof nextUrl === "string" && nextUrl.length > 0) {
              setResolvedSrc(nextUrl);
            } else {
              setPhase("error");
              callbacksRef.current.onError?.();
            }
          },
          () => {
            if (cancelled || epochRef.current !== epoch) return;
            setPhase("error");
            callbacksRef.current.onError?.();
          },
        );
    };
    if (lazy) {
      const node = hostRef.current;
      const win =
        node?.ownerDocument.defaultView ??
        (typeof window !== "undefined" ? window : undefined);
      const IO =
        win?.IntersectionObserver ??
        (typeof IntersectionObserver !== "undefined"
          ? IntersectionObserver
          : undefined);
      if (IO && node) {
        const observer = new IO((entries) => {
          if (
            entries.some(
              (entry) => entry.isIntersecting || entry.intersectionRatio > 0,
            )
          ) {
            observer.disconnect();
            runResolve();
          }
        });
        observer.observe(node);
        return () => {
          cancelled = true;
          observer.disconnect();
        };
      }
    }
    runResolve();
    return () => {
      cancelled = true;
    };
  }, [imageUrl, lazy, resolveUrl, hostRef]);

  const finishLoad = useCallback(() => {
    if (reportedLoad.current) return;
    reportedLoad.current = true;
    setPhase("loaded");
    onLoad?.();
  }, [onLoad]);
  useLayoutEffect(() => {
    // A server-rendered image can finish before React attaches its load handler.
    const element = image.current;
    if (activeSrc && element?.complete && element.naturalWidth > 0) finishLoad();
  }, [activeSrc, finishLoad]);
  if (phase === "error" && hasContent(errorContent)) return errorContent;
  if (phase === "error") return error
    ? <img src={error} alt={alt} role="img" style={{objectFit}} />
    : <span className="mp-avatar__image-icon" role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}><ImageErrorIcon /></span>;
  return <>
    {activeSrc && <img key={activeSrc} ref={image} src={activeSrc} role="img" alt={alt} loading={lazy ? "lazy" : undefined}
      aria-hidden={phase === "loading" && loading ? true : undefined}
      style={{objectFit, display:phase !== "loaded" && !lazy ? "none" : undefined}}
      onLoad={finishLoad}
      onError={() => {
        if (resolveUrl && !retriedRef.current) {
          retriedRef.current = true;
          const failedSrc = activeSrc;
          const epoch = epochRef.current;
          invokeResolver(() =>
            resolveUrl({ src: failedSrc }),
          )
            .then(
              (nextUrl) => {
                if (epochRef.current !== epoch) return;
                if (
                  typeof nextUrl === "string" &&
                  nextUrl.length > 0 &&
                  nextUrl !== failedSrc
                ) {
                  setResolvedSrc(nextUrl);
                } else {
                  setPhase("error");
                  callbacksRef.current.onError?.();
                }
              },
              () => {
                if (epochRef.current !== epoch) return;
                setPhase("error");
                callbacksRef.current.onError?.();
              },
            );
          return;
        }
        setPhase("error");
        onError?.();
      }} />}
    {phase === "loading" && (loading ? <img src={loading} role="img" alt={alt} style={{objectFit}} />
      : <span className="mp-avatar__image-icon">{hasContent(children) ? children : <ImageLoadingIcon />}</span>)}
  </>;
}
const AvatarControl = forwardRef<AvatarInstance, AvatarProps>(function Avatar({
  shape: ownShape, size: ownSize, autoFixFontSize: ownFit, imageUrl, resolveUrl, alt, lazy, loading, error, errorContent,
  objectFit, onLoad, onError, bordered, borderColor, color, hoverable, triggerType = "button", triggerIcon,
  triggerIconStyle, triggerAriaLabel, children, className, style, onClick, onKeyDown, ...attrs
}, ref) {
  const group = useContext(AvatarGroupContext);
  const shape = group?.shape ?? ownShape ?? "circle";
  const size = group?.size ?? ownSize;
  const autoFixFontSize = group?.autoFixFontSize ?? ownFit ?? true;
  const hostRef = useRef<HTMLDivElement>(null);
  const mergedRef = useCallback(
    (node: HTMLDivElement | null) => {
      hostRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );
  const content = useRef<HTMLSpanElement>(null);
  const trigger = useRef<HTMLSpanElement>(null);
  const [hasControl, setHasControl] = useState(true);
  const [isImage, setIsImage] = useState(false);
  const [scale, setScale] = useState(1);
  const hasTrigger = triggerIcon != null && triggerIcon !== false;
  const hasMedia = Boolean(imageUrl || resolveUrl);
  useLayoutEffect(() => {
    const el = content.current;
    const root = el?.parentElement;
    const view = el?.ownerDocument.defaultView;
    if (!el || !root || !view) return;
    const measure = () => {
      const image = hasMedia || ["IMG","PICTURE"].includes(el.firstElementChild?.tagName ?? "");
      setIsImage(image);
      const width = root.offsetWidth, text = el.scrollWidth;
      setScale(autoFixFontSize && !image && width > 0 && text > width ? width / (text + 8) : 1);
    };
    measure();
    const mutations = new view.MutationObserver(measure);
    mutations.observe(el, {childList:true, subtree:true, characterData:true});
    const resize = view.ResizeObserver && new view.ResizeObserver(measure);
    resize?.observe(root);
    resize?.observe(el);
    view.addEventListener("resize", measure);
    return () => { mutations.disconnect(); resize?.disconnect(); view.removeEventListener("resize", measure); };
  }, [autoFixFontSize, hasMedia, size]);
  useLayoutEffect(() => {
    const el = trigger.current;
    const view = el?.ownerDocument.defaultView;
    if (!el || !view) return;
    const inspect = () => setHasControl(!!el.querySelector(controls));
    inspect();
    const observer = new view.MutationObserver(inspect);
    observer.observe(el, {childList:true, subtree:true, attributes:true, attributeFilter:["role","tabindex","href","contenteditable"]});
    return () => observer.disconnect();
  }, [hasTrigger]);
  const role = attrs.role ?? (hasTrigger && !hasControl ? "button" : undefined);
  const numeric = typeof size === "number" || (typeof size === "string" && /^-?\d+(\.\d+)?$/.test(size));
  const length = numeric ? Number.isFinite(Number(size)) && Number(size) >= 0 ? Number(size) : undefined : size;
  const photo = hasMedia || isImage;
  return <div {...attrs} ref={mergedRef} role={role} tabIndex={attrs.tabIndex ?? (hasTrigger && !hasControl ? 0 : undefined)}
    aria-label={attrs["aria-label"] ?? triggerAriaLabel}
    className={["mp-avatar", "mp-avatar--" + shape, bordered && "mp-avatar--bordered", hoverable && "mp-avatar--hoverable",
      hasTrigger && "mp-avatar--with-trigger", className].filter(Boolean).join(" ")}
    style={{width:length, height:length, fontSize:typeof length === "number" ? length / 2 : undefined, backgroundColor:color, borderColor, ...style}}
    onClick={onClick && (event => {
      if (event.nativeEvent.composedPath().includes(event.currentTarget)) onClick(event);
    })}
    onKeyDown={event => {
      if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      onKeyDown?.(event);
      if (!event.defaultPrevented && event.target === event.currentTarget && role === "button" && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        event.currentTarget.click();
      }
    }}>
    <span ref={content} className={photo ? "mp-avatar__image" : "mp-avatar__text"} style={{transform: !photo && scale !== 1 ? `scale(${scale})` : undefined}}>
      {hasMedia ? <AvatarImage key={imageUrl ?? "__resolve__"} {...{imageUrl, resolveUrl, hostRef, alt, lazy, loading, error, errorContent, objectFit, onLoad, onError}}>{children}</AvatarImage> : children}
    </span>
    {hasTrigger && <span ref={trigger} className={"mp-avatar__trigger-icon-" + triggerType} style={{...triggerIconStyle, color: triggerIconStyle?.color || (triggerType === "button" ? color : undefined)}}>{triggerIcon}</span>}
  </div>;
});
export const Avatar = withPropsDefaults<AvatarProps, AvatarInstance>(AvatarControl, avatarProps);
