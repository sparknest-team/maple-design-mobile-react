"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useCallback, useContext, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { hasContent } from "../trigger/has-content";
import { AvatarGroupContext } from "./context";
import { ImageErrorIcon, ImageLoadingIcon } from "./icons";

import { withPropsDefaults } from "../_utils/with-props-defaults";
import { avatarProps, type AvatarShape, type AvatarObjectFit, type AvatarTriggerType } from "./props";

export type AvatarInstance = HTMLDivElement;
export interface AvatarProps extends Omit<HTMLAttributes<HTMLDivElement>, "onLoad" | "onError"> {
  shape?: AvatarShape;
  size?: string | number;
  imageUrl?: string;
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

function AvatarImage({imageUrl, alt = "", loading, error, lazy, objectFit = "cover", children, errorContent, onLoad, onError}: AvatarProps) {
  const [phase, setPhase] = useState<"loading" | "loaded" | "error">("loading");
  const image = useRef<HTMLImageElement>(null);
  const reportedLoad = useRef(false);
  const finishLoad = useCallback(() => {
    if (reportedLoad.current) return;
    reportedLoad.current = true;
    setPhase("loaded");
    onLoad?.();
  }, [onLoad]);
  useLayoutEffect(() => {
    // A server-rendered image can finish before React attaches its load handler.
    const element = image.current;
    if (element?.complete && element.naturalWidth > 0) finishLoad();
  }, [finishLoad]);
  if (phase === "error" && hasContent(errorContent)) return errorContent;
  if (phase === "error") return error
    ? <img src={error} alt={alt} role="img" style={{objectFit}} />
    : <span className="mp-avatar__image-icon" role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}><ImageErrorIcon /></span>;
  return <>
    <img ref={image} src={imageUrl} role="img" alt={alt} loading={lazy ? "lazy" : undefined}
      aria-hidden={phase === "loading" && loading ? true : undefined}
      style={{objectFit, display:phase !== "loaded" && !lazy ? "none" : undefined}}
      onLoad={finishLoad}
      onError={() => {setPhase("error"); onError?.();}} />
    {phase === "loading" && (loading ? <img src={loading} role="img" alt={alt} style={{objectFit}} />
      : <span className="mp-avatar__image-icon">{hasContent(children) ? children : <ImageLoadingIcon />}</span>)}
  </>;
}
const AvatarControl = forwardRef<AvatarInstance, AvatarProps>(function Avatar({
  shape: ownShape, size: ownSize, autoFixFontSize: ownFit, imageUrl, alt, lazy, loading, error, errorContent,
  objectFit, onLoad, onError, bordered, borderColor, color, hoverable, triggerType = "button", triggerIcon,
  triggerIconStyle, triggerAriaLabel, children, className, style, onClick, onKeyDown, ...attrs
}, ref) {
  const group = useContext(AvatarGroupContext);
  const shape = group?.shape ?? ownShape ?? "circle";
  const size = group?.size ?? ownSize;
  const autoFixFontSize = group?.autoFixFontSize ?? ownFit ?? true;
  const content = useRef<HTMLSpanElement>(null);
  const trigger = useRef<HTMLSpanElement>(null);
  const [hasControl, setHasControl] = useState(true);
  const [isImage, setIsImage] = useState(false);
  const [scale, setScale] = useState(1);
  const hasTrigger = triggerIcon != null && triggerIcon !== false;
  useLayoutEffect(() => {
    const el = content.current;
    const root = el?.parentElement;
    const view = el?.ownerDocument.defaultView;
    if (!el || !root || !view) return;
    const measure = () => {
      const image = !!imageUrl || ["IMG","PICTURE"].includes(el.firstElementChild?.tagName ?? "");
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
  }, [autoFixFontSize, imageUrl, size]);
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
  const photo = !!imageUrl || isImage;
  return <div {...attrs} ref={ref} role={role} tabIndex={attrs.tabIndex ?? (hasTrigger && !hasControl ? 0 : undefined)}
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
      {imageUrl ? <AvatarImage key={imageUrl} {...{imageUrl, alt, lazy, loading, error, errorContent, objectFit, onLoad, onError}}>{children}</AvatarImage> : children}
    </span>
    {hasTrigger && <span ref={trigger} className={"mp-avatar__trigger-icon-" + triggerType} style={{...triggerIconStyle, color: triggerIconStyle?.color || (triggerType === "button" ? color : undefined)}}>{triggerIcon}</span>}
  </div>;
});
export const Avatar = withPropsDefaults<AvatarProps, AvatarInstance>(AvatarControl, avatarProps);
