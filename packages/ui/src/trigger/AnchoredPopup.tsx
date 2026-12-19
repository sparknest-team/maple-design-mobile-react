"use client";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { anchorDirection, observeAnchorDirection } from "./anchor-direction";
import { LocaleDirectionContext } from "../locale-provider/direction";
import { popupClassName, type PopupClassValue } from "../trigger/class-value";
import { CardAncestors, registerVisualSurface, updateVisualSurfaceLevel } from "../card/floating";
import { usePopupZIndex } from "../context/z-index";
import { useThemeScope } from "../theme-provider/ThemeProvider";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { cloneElement, forwardRef, Fragment, isValidElement, useCallback, useContext, useMemo, useEffect, useId, useImperativeHandle, 
  useRef, useState, useSyncExternalStore, type HTMLAttributes, type MouseEvent as ReactMouseEvent, type ReactElement, type ReactNode, type Ref, type CSSProperties } from "react";
import { useModalScrollBranch } from "../utils/modal-focus";
import { createFocusPointer } from "./focus-pointer";
import { listenPopupClicks } from "./popup-click";
import { containsNode, PopupParent, isPeerSwitch, registerReference, notifyPopupLevels, registerScope, containsEvent, ownsEscape } from "./popup-scope";
import { isPopupMoveBlur, placePopupHost } from "./popup-host";
import { referenceOwnership } from "./reference-ownership";
import { createPortal } from "react-dom";
import { getPositioningSpace, getRelativeRect, translateRectBetweenDocuments, getTransformOrigin } from "./geometry";
import { runPopupTransition } from "./transition";
import { observeReferenceMotion, trackPopupAnchor } from "./reference-motion";
import { bindPopupScroll } from "./scroll";
import { calculatePopupPosition } from "./position";
import { getArrowStyle } from "./arrow";
import type { TriggerEvent, TriggerPlacement } from "./contract";
import type { TriggerPopupTranslate, TriggerStrategy } from "./types";

const subscribeToHydration = () => () => {};
const clientSnapshot = () => false;
const serverSnapshot = () => true;

export type TriggerReference = HTMLElement | SVGElement | string;

export interface TriggerReferenceSlotProps {
  open: boolean;
  bindReference(): HTMLAttributes<Element>;
  bindReference<P extends object>(attributes: P & HTMLAttributes<Element>): P & HTMLAttributes<Element>;
}

export type PopupContainer = string | HTMLElement | false;

export interface AnchoredPopupProps {
  renderReference?: (scope: TriggerReferenceSlotProps) => ReactNode;
  reference?: TriggerReference;
  children?: ReactElement<HTMLAttributes<HTMLElement>>;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onOpen?: () => void;
  onOpened?: () => void;
  onClose?: () => void;
  onClosed?: () => void;
  onResize?: () => void;
  animationName?: string;
  duration?: number | { enter: number; leave: number };
  onClickOutside?: (event: Event) => void;
  disabled?: boolean;
  trigger?: TriggerEvent | readonly TriggerEvent[];
  placement?: TriggerPlacement;
  strategy?: TriggerStrategy;
  popupContainer?: PopupContainer;
  popupOffset?: number;
  popupTranslate?: TriggerPopupTranslate;
  cover?: boolean;
  alignPoint?: boolean;
  showArrow?: boolean;
  unmountOnClose?: boolean;
  closeOnClickReference?: boolean;
  clickOutsideToClose?: boolean;
  escToClose?: boolean;
  restoreFocus?: boolean;
  mouseEnterDelay?: number;
  mouseLeaveDelay?: number;
  focusDelay?: number;
  popupHoverStay?: boolean;
  blurToClose?: boolean;
  updateAtScroll?: boolean;
  scrollToClose?: boolean;
  scrollToCloseDistance?: number;
  autoFitPosition?: boolean;
  autoFitPopupWidth?: boolean;
  autoFitPopupMinWidth?: boolean;
  autoFitTransformOrigin?: boolean;
  autoFixPosition?: boolean;
  preventFocus?: boolean;
  hideEmpty?: boolean;
  dir?: "rtl" | "ltr";
  openedClass?: PopupClassValue;
  popupClass?: PopupClassValue;
  contentClass?: PopupClassValue;
  arrowClass?: PopupClassValue;
  popupStyle?: CSSProperties;
  contentStyle?: CSSProperties;
  arrowStyle?: CSSProperties;
}
export interface PopupInstance {
  open(): void;
  close(): void;
  resize(): void;
  focusReference(): void;
  setReference(target?: TriggerReference): void;
  getReference(): HTMLElement | SVGElement | undefined;
  isTopLayer(event?: Event): boolean;
  allowClose(): void;
}

interface PopupViewProps extends AnchoredPopupProps {
  fitPopupHeight?: string;
  onEscape?: () => void;
  readUncontrolledOpen?: () => boolean;
  baseClass: string;
  hasContent: boolean;
  renderPanel(id: string): ReactNode;
  semanticAttrs(id: string, shown: boolean, attrs: HTMLAttributes<HTMLElement>): HTMLAttributes<HTMLElement>;
}

function readElementRef(node: unknown): HTMLElement | SVGElement | null {
  return node && typeof node === "object" && "nodeType" in node && (node as Node).nodeType === 1
    ? (node as HTMLElement | SVGElement)
    : null;
}

function getElementRef<T>(element: ReactElement<{ ref?: Ref<T> }> & { ref?: Ref<T> }): Ref<T> | undefined {
  return Object.prototype.propertyIsEnumerable.call(element.props, "ref")
    ? element.props.ref
    : element.ref;
}

function mergeElementRefs<T>(
  authoredRef: Ref<T> | undefined,
  onElement: (element: HTMLElement | SVGElement | null) => void,
): Ref<T> {
  let authoredCleanup: (() => void) | undefined;
  return (node: T | null) => {
    onElement(readElementRef(node));
    if (node === null) {
      if (authoredCleanup) {
        const cleanup = authoredCleanup;
        authoredCleanup = undefined;
        cleanup();
      } else if (typeof authoredRef === "function") {
        authoredRef(null);
      } else if (authoredRef && typeof authoredRef === "object") {
        (authoredRef as { current: T | null }).current = null;
      }
      return;
    }
    if (typeof authoredRef === "function") {
      const cleanup = authoredRef(node);
      authoredCleanup = typeof cleanup === "function" ? cleanup : undefined;
    } else if (authoredRef && typeof authoredRef === "object") {
      (authoredRef as { current: T | null }).current = node;
    }
  };
}

export const AnchoredPopup = forwardRef<PopupInstance, PopupViewProps>(function AnchoredPopup({
  children, renderReference, reference: referenceProp, baseClass, hasContent, renderPanel, semanticAttrs, open, defaultOpen = false, readUncontrolledOpen,
  onOpenChange, onOpen, onOpened, onClose, onClosed, onResize, duration, animationName, onClickOutside, onEscape, disabled,
  trigger = "click", placement = "bottom", strategy = "absolute", popupContainer, popupOffset = 10, popupTranslate,
  cover, alignPoint, showArrow = true, unmountOnClose = false, closeOnClickReference = true,
  clickOutsideToClose = true, escToClose = true, restoreFocus = true, mouseEnterDelay = 100,
  mouseLeaveDelay = 100, focusDelay = 0, popupHoverStay = true, blurToClose = true, updateAtScroll, scrollToClose, scrollToCloseDistance = 0,
  autoFitPosition = true, autoFitPopupWidth, autoFitPopupMinWidth, autoFitTransformOrigin = true,
  autoFixPosition = true, preventFocus, hideEmpty, dir, openedClass, popupClass, arrowClass, fitPopupHeight,
  popupStyle, arrowStyle,
}, ref) {
  const inheritedDir = useContext(LocaleDirectionContext);
  const themeScope = useThemeScope();
  const [local, setLocal] = useState(defaultOpen);
  const parent = useContext(PopupParent);
  const cardAncestors = useContext(CardAncestors);
  const [surfaceId] = useState(() => Symbol("trigger"));
  const popupAncestors = useMemo(() => cardAncestors.length ? [...cardAncestors, surfaceId] : cardAncestors,
    [cardAncestors, surfaceId]);
  const parentOpen = parent?.open ?? true;
  const [previousParentOpen, setPreviousParentOpen] = useState(parentOpen);
  if (parentOpen !== previousParentOpen) {
    setPreviousParentOpen(parentOpen);
    if (!parentOpen) setLocal(false);
  }
  const requestedOpen = open ?? local;
  const shown = parentOpen && !disabled && requestedOpen;
  const localRequest = useRef(local);
  useLayoutEffect(() => { localRequest.current = local; });
  const getRequestedOpen = useCallback(() => readUncontrolledOpen?.() ?? open ?? localRequest.current,
    [open, readUncontrolledOpen]);
  const isRequestedShown = useCallback(() => parentOpen && !disabled && getRequestedOpen(),
    [disabled, getRequestedOpen, parentOpen]);
  const layer = usePopupZIndex(shown);
  const [wrapper, setWrapper] = useState<HTMLSpanElement | null>(null);
  const [directAnchor, setDirectAnchor] = useState<HTMLElement | SVGElement | null>(null);
  const directAnchorRef = useRef<HTMLElement | SVGElement | null>(null);
  const [boundAnchor, setBoundAnchor] = useState<HTMLElement | SVGElement | null>(null);
  const boundAnchorRef = useRef<HTMLElement | SVGElement | null>(null);
  const [fallbackWrap, setFallbackWrap] = useState(false);
  const hydrating = useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [override, setOverride] = useState<TriggerReference>();
  const requestedOverride = useRef<TriggerReference | undefined>(undefined);
  const setReference = useCallback((target?: TriggerReference) => {
    requestedOverride.current = target;
    setOverride(target);
  }, []);
  const requested = override ?? referenceProp;
  const id = useId();
  const explicit = !!renderReference;
  const external = requested !== undefined;
  const childType = isValidElement(children) ? children.type : null;
  const [prevChildType, setPrevChildType] = useState<unknown>(() => childType);
  if (prevChildType !== childType) {
    setPrevChildType(() => childType);
    if (fallbackWrap) setFallbackWrap(false);
  }
  const canCloneDirect = !explicit && isValidElement(children) && children.type !== Fragment && !fallbackWrap;
  const attachDirectAnchor = useCallback((element: HTMLElement | SVGElement | null) => {
    directAnchorRef.current = element;
    setDirectAnchor(element);
  }, []);
  const attachBoundAnchor = useCallback((element: HTMLElement | SVGElement | null) => {
    boundAnchorRef.current = element;
    setBoundAnchor(element);
  }, []);
  const [anchor, setAnchor] = useState<HTMLElement | SVGElement | null>(null);
  const resolveAnchor = useCallback((reference?: TriggerReference) => {
    const ownerDoc = directAnchorRef.current?.ownerDocument
      ?? boundAnchorRef.current?.ownerDocument
      ?? wrapper?.ownerDocument
      ?? (typeof document !== "undefined" ? document : null);
    if (typeof reference === "string") {
      try { return ownerDoc?.querySelector<HTMLElement | SVGElement>(reference) ?? null; }
      catch { return null; }
    }
    if (reference) return reference;
    if (explicit) {
      return boundAnchorRef.current
        ?? ownerDoc?.querySelector<HTMLElement | SVGElement>(`[data-mp-trigger-reference="${id}"]`)
        ?? null;
    }
    if (canCloneDirect) return directAnchorRef.current;
    return wrapper?.querySelector<HTMLElement | SVGElement>(":scope > *") ?? null;
  }, [wrapper, explicit, id, canCloneDirect]);
  useLayoutEffect(() => {
    if (canCloneDirect && !directAnchorRef.current) {
      setFallbackWrap(true);
      return;
    }
    const ownerDoc = directAnchorRef.current?.ownerDocument
      ?? boundAnchorRef.current?.ownerDocument
      ?? wrapper?.ownerDocument
      ?? (typeof document !== "undefined" ? document : null);
    const resolve = () => setAnchor(resolveAnchor(requested));
    resolve();
    if (!ownerDoc) return;
    const Observer = ownerDoc.defaultView?.MutationObserver;
    if (!Observer || (requested !== undefined && typeof requested !== "string")) return;
    const observeTarget = typeof requested === "string"
      ? ownerDoc
      : explicit
        ? (wrapper ?? ownerDoc)
        : !canCloneDirect
          ? wrapper
          : null;
    if (!observeTarget) return;
    const observer = new Observer(resolve);
    if (typeof requested === "string") observer.observe(ownerDoc, { childList: true, subtree: true, attributes: true, characterData: true });
    else if (explicit) observer.observe(observeTarget, { childList:true, subtree:true, attributes:true, attributeFilter:["data-mp-trigger-reference"] });
    else observer.observe(observeTarget, { childList:true });
    return () => observer.disconnect();
  }, [wrapper, requested, explicit, canCloneDirect, directAnchor, boundAnchor, resolveAnchor]);
  const [actualPlacement, setActualPlacement] = useState(placement);
  const panel = useRef<HTMLDivElement>(null);
  const motion = useRef<HTMLDivElement>(null);
  const [animating, setAnimating] = useState(false);
  useModalScrollBranch(panel);
  const [leaving, setLeaving] = useState(false);
  const [lastShown, setLastShown] = useState(shown);
  if (lastShown !== shown) {
    setLastShown(shown);
    setLeaving(!shown);
  }
  const parentScope = parent?.scope ?? null;
  const layerRef = useRef(layer);
  useLayoutEffect(()=>{layerRef.current=layer});
  const scope = useMemo(() => ({ parent:parentScope, elements:() => [anchor, panel.current],level:()=>Number(panel.current?.style.zIndex)||layerRef.current }), [anchor, parentScope]);
  const scopedValue = useMemo(() => ({ scope, open:shown }), [scope, shown]);
  const focusAfterClose = useRef(false);
  const restoring = useRef(false);
  const getReference = useCallback(() =>
    resolveAnchor(requestedOverride.current ?? referenceProp) ?? undefined, [referenceProp, resolveAnchor]);
  const focusReference = useCallback(() => {
    const reference = getReference();
    if (!reference?.isConnected) return;
    restoring.current = true;
    try { reference.focus({ preventScroll: true }); }
    finally { restoring.current = false; }
  }, [getReference]);
  useLayoutEffect(() => {
    if (shown || !focusAfterClose.current) return;
    focusAfterClose.current = false;
    focusReference();
  }, [shown, focusReference]);
  const [arrowPosition, setArrowPosition] = useState<CSSProperties>({});
  const point = useRef<{x:number; y:number} | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const doc = anchor?.ownerDocument ?? directAnchor?.ownerDocument ?? boundAnchor?.ownerDocument ?? wrapper?.ownerDocument ?? (typeof document !== "undefined" ? document : undefined);
  const toggle = useCallback((next:boolean) => {
    if ((disabled && next) || next === (disabled ? getRequestedOpen() : isRequestedShown())) return;
    localRequest.current = next;
    setLocal(next);
    onOpenChange?.(next);
  }, [disabled, getRequestedOpen, isRequestedShown, onOpenChange]);
  const wasDisabled = useRef(Boolean(disabled));
  useLayoutEffect(() => {
    const becameDisabled = disabled && !wasDisabled.current;
    wasDisabled.current = Boolean(disabled);
    if (becameDisabled) toggle(false);
  }, [disabled, toggle]);
  const committedToggle = useRef(toggle);
  useLayoutEffect(() => { committedToggle.current = toggle; }, [toggle]);
  const clearTimer = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = undefined;
  }, []);
  useLayoutEffect(() => clearTimer, [anchor, clearTimer]);
  useLayoutEffect(clearTimer, [open, disabled, parentOpen, clearTimer]);
  function schedule(next:boolean, delay:number) {
    clearTimer();
    if (disabled || next === isRequestedShown()) return;
    if (delay > 0) {
      const handle = setTimeout(() => {
        if (timer.current !== handle) return;
        timer.current = undefined;
        committedToggle.current(next);
      }, delay);
      timer.current = handle;
    } else toggle(next);
  }
  const has = (event:TriggerEvent) => Array.isArray(trigger) ? trigger.includes(event) : trigger === event;
  const measurementVersion = useRef(0);
  const fitted = useRef({ width: false, minWidth: false });
  const position = useCallback(() => {
    const popup = panel.current;
    if (!shown || !anchor || !popup) return;
    const version = ++measurementVersion.current;
    const anchorDocument = anchor.ownerDocument;
    const popupDocument = popup.ownerDocument;
    const current = () => version === measurementVersion.current && panel.current === popup &&
      anchor.ownerDocument === anchorDocument && popup.ownerDocument === popupDocument;
    const view = popupDocument.defaultView;
    const direction = dir ?? anchorDirection(anchor, inheritedDir);
    const space = getPositioningSpace(popup, strategy);
    const coords = alignPoint && point.current ? {top:point.current.y, left:point.current.x, width:0, height:0} : anchor.getBoundingClientRect();
    const moved = translateRectBetweenDocuments(coords, anchor.ownerDocument, popup.ownerDocument);
    if (!moved || !current()) return;
    const reference = getRelativeRect(moved, space);
    for (const [property, fit] of [["width", autoFitPopupWidth], ["minWidth", autoFitPopupMinWidth]] as const) {
      if (fit) popup.style[property] = reference.width + "px";
      else if (fitted.current[property]) {
        const width = popupStyle?.[property];
        popup.style[property] = typeof width === "number" ? width + "px" : width ?? "";
      }
      fitted.current[property] = !!fit;
    }
    const box = getRelativeRect(popup.getBoundingClientRect(), space);
    // Include clipped content so placement can recover when the viewport grows.
    const scrollPanel = fitPopupHeight ? popup.querySelector<HTMLElement>(fitPopupHeight) : undefined;
    if (scrollPanel) box.height += Math.max(0, scrollPanel.scrollHeight - scrollPanel.clientHeight);
    const distance = popupOffset - (cover ? (/^(left|right)/.test(placement) ? reference.width : reference.height) : 0);
    const focusRoot = anchor.getRootNode() as Document | ShadowRoot;
    const focused = focusRoot.activeElement;
    const keepVerticalAnchor = !(alignPoint && point.current) && focused?.matches('[role="combobox"]') && anchor.contains(focused);
    const result = calculatePopupPosition(placement, reference, box, {strategy, direction, autoFitPosition, keepVerticalAnchor, fitPopupHeight: Boolean(scrollPanel),
      origin:{left:space.x / space.scaleX, top:space.y / space.scaleY}, scaleX:space.scaleX, scaleY:space.scaleY, distance, translate:popupTranslate, view});
    if (!current()) return;
    Object.assign(popup.style, result.style);
    if (fitPopupHeight) {
      if (result.availableHeight === undefined) popup.style.removeProperty("--mp-trigger-available-height");
      else popup.style.setProperty("--mp-trigger-available-height", result.availableHeight + "px");
    }
    if (popup.dir !== direction) popup.dir = direction;
    setActualPlacement(result.placement);
    if (motion.current) motion.current.style.transformOrigin = autoFitTransformOrigin ? getTransformOrigin(result.placement, direction) : "";
    if (showArrow) {
      const next = getArrowStyle(result.placement, reference, getRelativeRect(popup.getBoundingClientRect(), space));
      if (!current()) return;
      setArrowPosition(previous =>
        previous.top === next.top && previous.right === next.right &&
        previous.bottom === next.bottom && previous.left === next.left &&
        previous.transform === next.transform ? previous : next);
    }
  }, [anchor, shown, alignPoint, cover, placement, strategy, dir, inheritedDir, popupTranslate, popupOffset, autoFitPosition, autoFitPopupWidth, autoFitPopupMinWidth, autoFitTransformOrigin, showArrow, popupStyle, fitPopupHeight]);
  const previous = useRef(false);
  const completed = useRef(true);
  const lifecycle = useRef({ position, onOpen, onOpened, onClose, onClosed, onResize, duration, animationName: animationName ?? baseClass });
  useLayoutEffect(() => {
    lifecycle.current = { position, onOpen, onOpened, onClose, onClosed, onResize, duration, animationName: animationName ?? baseClass };
  });
  useLayoutEffect(() => {
    if (!host) return;
    if (previous.current !== shown) {
      previous.current = shown;
      completed.current = false;
      setAnimating(true);
      if (shown) lifecycle.current.onOpen?.();
      else lifecycle.current.onClose?.();
    }
    if (completed.current) return;
    const configured = lifecycle.current.duration;
    const delay = typeof configured === "number" ? configured : configured?.[shown ? "enter" : "leave"];
    const finish = () => {
      completed.current = true;
      setAnimating(false);
      setLeaving(false);
      if (shown) {
        // A scale transition changes the measured box until its classes are removed.
        lifecycle.current.position();
        lifecycle.current.onOpened?.();
      } else lifecycle.current.onClosed?.();
    };
    const node = motion.current;
    if (node) {
      const transition = runPopupTransition(node, lifecycle.current.animationName, shown, delay, finish);
      if (transition) return transition;
    }
    if (!delay || delay <= 0 || !Number.isFinite(delay)) {
      finish();
      return;
    }
    const timeout = setTimeout(finish, delay);
    return () => clearTimeout(timeout);
  }, [shown, host]);
  const currentHandle = useRef<Pick<PopupInstance,
    "open" | "close" | "resize" | "getReference" | "setReference" | "focusReference" | "isTopLayer"
  > | null>(null);
  useLayoutEffect(() => () => { currentHandle.current = null; }, [ref]);
  useImperativeHandle(ref, () => {
    currentHandle.current = {
      open: () => { clearTimer(); toggle(true); },
      close: () => { clearTimer(); toggle(false); },
      resize: position,
      getReference, setReference, focusReference,
      isTopLayer: event => Boolean(shown && doc && ownsEscape(doc, scope, event)),
    };
    return {
      open: () => currentHandle.current?.open(),
      close: () => currentHandle.current?.close(),
      resize: () => currentHandle.current?.resize(),
      getReference: () => currentHandle.current?.getReference(),
      setReference: target => currentHandle.current?.setReference(target),
      focusReference: () => currentHandle.current?.focusReference(),
      isTopLayer: event => currentHandle.current?.isTopLayer(event) ?? false,
      allowClose() {},
    };
  }, [clearTimer, toggle, position, getReference, setReference, focusReference, doc, scope, shown]);
  let target = doc?.body;
  if (popupContainer && typeof popupContainer !== "string") target = popupContainer;
  else if (doc && typeof popupContainer === "string") {
    try { target = doc.querySelector<HTMLElement>(popupContainer) ?? doc.body; } catch { target = doc.body; }
  }
  const renderPopup = (shown || leaving || !unmountOnClose) && (!hideEmpty || hasContent);
  useLayoutEffect(() => () => { measurementVersion.current++; }, [position, host, renderPopup, target]);
  const inlineHostAnchor = directAnchor ?? boundAnchor ?? wrapper;
  useLayoutEffect(() => {
    if (!renderPopup && !host) return;
    const parent = popupContainer === false ? inlineHostAnchor?.parentNode as Element | DocumentFragment | null : target;
    if (!parent) return;
    const element = host ?? parent.ownerDocument.createElement("div");
    if (!host) element.style.display = "contents";
    placePopupHost(element, parent, popupContainer === false ? inlineHostAnchor?.nextSibling : undefined, shown);
    if (!host) setHost(element);
  }, [host, inlineHostAnchor, target, popupContainer, renderPopup, shown]);
  useLayoutEffect(() => () => { host?.remove(); }, [host]);
  useLayoutEffect(() => {
    const node = panel.current;
    if (!shown || !node || !cardAncestors.length) return;
    return registerVisualSurface(node.ownerDocument, surfaceId, {
      node, ancestors: cardAncestors, positioned: true, zIndex: scope.level(),
    });
  }, [shown, host, renderPopup, target, popupContainer, scope, cardAncestors, surfaceId]);
  useLayoutEffect(() => {
    const node = panel.current;
    if (shown && node && cardAncestors.length) updateVisualSurfaceLevel(node.ownerDocument, surfaceId, scope.level());
  }, [shown, layer, popupStyle?.zIndex, scope, cardAncestors, surfaceId]);
  useLayoutEffect(() => {
    const popup = panel.current;
    if (!shown || !anchor || !popup) return;
    position();
    const view = popup.ownerDocument.defaultView;
    let observing = true;
    const resize = view?.ResizeObserver && new view.ResizeObserver(entries => {
      if (!observing) return;
      position();
      if (observing && autoFixPosition && entries.some(entry => entry.target === anchor)) {
        lifecycle.current.onResize?.();
      }
    });
    resize?.observe(popup);
    if (autoFixPosition) resize?.observe(anchor, { box: "border-box" });
    view?.addEventListener("resize", position);
    const viewport = view?.visualViewport;
    viewport?.addEventListener("resize", position);
    viewport?.addEventListener("scroll", position);

    return () => {
      observing = false;
      resize?.disconnect(); view?.removeEventListener("resize", position);
      viewport?.removeEventListener("resize", position);
      viewport?.removeEventListener("scroll", position);
    };
  }, [shown, renderPopup, host, anchor, position, target, autoFixPosition, popupContainer]);
  useLayoutEffect(() => {
    const popup = panel.current;
    if (!shown || !autoFixPosition || !anchor || !popup) return;
    const stopMotion = observeReferenceMotion(anchor, position);
    const touch = (anchor.ownerDocument.defaultView?.navigator.maxTouchPoints ?? 0) > 0;
    const stopTracking = (touch || updateAtScroll) && !(alignPoint && point.current)
      ? trackPopupAnchor(anchor, popup, position) : undefined;
    return () => { stopMotion(); stopTracking?.(); };
  }, [shown, renderPopup, host, target, anchor, position, alignPoint, autoFixPosition, updateAtScroll]);
  useLayoutEffect(() => {
    if (shown && anchor && !dir) return observeAnchorDirection(anchor, inheritedDir, position);
  }, [shown, anchor, dir, inheritedDir, position]);
  const scrollActions = useRef({ position, toggle });
  useLayoutEffect(() => { scrollActions.current = { position, toggle }; });
  useLayoutEffect(() => {
    if (!shown || !anchor || !panel.current || !(updateAtScroll || scrollToClose)) return;
    return bindPopupScroll(anchor, panel.current, scrollToClose ? scrollToCloseDistance : undefined,
      () => scrollActions.current.position(), () => scrollActions.current.toggle(false));
  }, [shown, renderPopup, host, anchor, target, popupContainer, scrollToClose, scrollToCloseDistance, updateAtScroll]);
  useLayoutEffect(() => {
    if (anchor) return registerReference(anchor.ownerDocument, scope, anchor);
  }, [anchor, scope]);
  useEffect(() => {
    if (!shown || !doc) return;
    const documents = new Set([doc, panel.current?.ownerDocument ?? doc]);
    const release = [...documents].map(document => registerScope(document, scope));
    return () => { for (const unregister of release) unregister(); };
  }, [shown, host, doc, target, popupContainer, scope]);
  useLayoutEffect(() => {
    if (!shown || !doc) return;
    notifyPopupLevels(doc);
    const owner = panel.current?.ownerDocument;
    if (owner && owner !== doc) notifyPopupLevels(owner);
  }, [shown, doc, layer, popupStyle?.zIndex]);
  const [focusPointer] = useState(createFocusPointer);
  const trackFocus = has("focus");
  useEffect(() => {
    if (!shown || !doc || !trackFocus) return;
    const owners = new Set([doc, panel.current?.ownerDocument ?? doc]);
    for (const owner of owners) {
      owner.addEventListener("pointerdown", focusPointer.down, true);
      owner.addEventListener("pointerup", focusPointer.up, true);
      owner.addEventListener("pointercancel", focusPointer.cancel, true);
    }
    return () => {
      for (const owner of owners) {
        owner.removeEventListener("pointerdown", focusPointer.down, true);
        owner.removeEventListener("pointerup", focusPointer.up, true);
        owner.removeEventListener("pointercancel", focusPointer.cancel, true);
      }
      focusPointer.clear();
    };
  }, [shown, doc, target, host, trackFocus, focusPointer]);
  useEffect(() => {
    if (!shown || !doc) return;
    function outside(e: MouseEvent, path: EventTarget[], owner: Document) {
      const alreadyRequested = focusPointer.matches(e);
      if (!clickOutsideToClose || containsEvent(owner, scope, path)) return;
      if (!ownsEscape(owner, scope, e) && !isPeerSwitch(owner, scope, e)) return;
      onClickOutside?.(e);
      if (!alreadyRequested && !e.defaultPrevented) toggle(false);
    }
    function key(e: KeyboardEvent) {
      if (e.defaultPrevented || e.isComposing || e.keyCode === 229) return;
      const document = (e.currentTarget as Window).document;
      const path = e.composedPath();
      if (document !== doc && (!panel.current || !path.includes(panel.current))) return;
      const target = path[0] as Element | undefined;
      if (clickOutsideToClose && ["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key) &&
          target?.closest?.('[aria-haspopup="menu"]') &&
          !target.closest('input, textarea, [contenteditable="true"], [role="textbox"]') &&
          isPeerSwitch(document, scope, e)) {
        toggle(false);
        return;
      }
      if (!escToClose || e.key !== "Escape") return;
      if (!ownsEscape(document, scope,e)) return;
      e.preventDefault();
      focusAfterClose.current = restoreFocus;
      try {
        toggle(false);
        onEscape?.();
      } finally {
        queueMicrotask(() => { focusAfterClose.current = false; });
      }
    }
    const documents = new Set([doc, panel.current?.ownerDocument ?? doc]);
    const releaseClicks = listenPopupClicks(documents, scope.elements(), outside);
    for (const document of documents) document.defaultView?.addEventListener("keydown", key);
    return () => {releaseClicks(); for (const document of documents) document.defaultView?.removeEventListener("keydown", key);};
  }, [shown, host, doc, scope, target, toggle, onClickOutside, onEscape, clickOutsideToClose, escToClose, restoreFocus, focusPointer]);
  const [owner] = useState(() => Symbol("trigger"));
  useLayoutEffect(() => {
    if (!external || !anchor) return;
    const values: Record<string, string | number | boolean> = {};
    for (const [name, value] of Object.entries(semanticAttrs(id, shown, {}))) {
      if (typeof value === "string" || typeof value === "boolean" || typeof value === "number") {
        values[name === "className" ? "class" : name === "tabIndex" ? "tabindex" : name] = value;
      }
    }
    referenceOwnership(anchor).update(owner, values);
  });
  useLayoutEffect(() => {
    if (external && anchor) return () => referenceOwnership(anchor).update(owner, {});
  }, [anchor, external, owner]);
  function capturePoint(event: { clientX: number; clientY: number }) {
    point.current = alignPoint ? { x: event.clientX, y: event.clientY } : null;
  }
  function click(event: { defaultPrevented: boolean; clientX: number; clientY: number }) {
    if (disabled || event.defaultPrevented) return;
    const opened = isRequestedShown();
    if (has("click")) {
      if (opened && !closeOnClickReference) return;
      if (!opened) capturePoint(event);
      schedule(!opened, 0);
    } else if (has("contextMenu") && opened) {
      schedule(false, 0);
    }
  }
  function contextMenu(event: { preventDefault(): void; clientX: number; clientY: number }) {
    if (!has("contextMenu") || disabled) return;
    event.preventDefault();
    capturePoint(event);
    if (shown) position();
    schedule(true, 0);
  }
  const hoveringReference = useRef(false);
  const hoveringPanel = useRef(false);
  const focusInside = useRef(false);
  function enter(event: { clientX: number; clientY: number }) {
    hoveringReference.current = true;
    if (!has("hover")) return;
    if (!shown && !disabled) capturePoint(event);
    schedule(true, mouseEnterDelay);
  }
  function leaveIfOutside() {
    if (has("hover") && !hoveringReference.current && !hoveringPanel.current && !focusInside.current)
      schedule(false, mouseLeaveDelay);
  }
  function leave() { hoveringReference.current = false; leaveIfOutside(); }
  function focus() {
    focusInside.current = true;
    if (trackFocus && !restoring.current) schedule(true, focusDelay);
  }
  function blur(event: { relatedTarget: EventTarget | null }) {
    const next = event.relatedTarget;
    const node = next && "nodeType" in next ? next as Node : null;
    const inside = (target: Node) => Boolean(panel.current?.contains(target) || anchor?.contains(target) ||
      (target.ownerDocument && containsNode(target.ownerDocument, scope, target)));
    if (node && inside(node)) return;
    focusInside.current = false;
    if (!trackFocus || !blurToClose || (has("hover") && (hoveringReference.current || hoveringPanel.current))) return;
    focusPointer.blur(node, inside);
    schedule(false, 0);
  }
  useLayoutEffect(() => {
    if (!external || !anchor) return;
    const element: Element = anchor;
    const handlers: Record<string, EventListener> = {
      click: event => click(event as MouseEvent), contextmenu: event => contextMenu(event as MouseEvent),
      mouseenter: event => enter(event as MouseEvent), mouseleave: leave, focusin: focus, focusout: event => blur(event as FocusEvent),
    };
    for (const [name, handler] of Object.entries(handlers)) element.addEventListener(name, handler);
    return () => { for (const [name, handler] of Object.entries(handlers)) element.removeEventListener(name, handler); };
  });
  function referenceProps(authored: HTMLAttributes<Element>) {
    const openClasses = shown && popupClassName(openedClass);
    const className = openClasses ? [authored.className, openClasses].filter(Boolean).join(" ") : authored.className;
    return { ...authored, className, ...(external ? {} : semanticAttrs(id, shown, authored)) };
  }
  function bindReference(): HTMLAttributes<Element>;
  function bindReference<P extends object>(authored: P & HTMLAttributes<Element>): P & HTMLAttributes<Element>;
  function bindReference(authored: HTMLAttributes<Element> & { ref?: Ref<Element> } = {}): HTMLAttributes<Element> & { ref?: Ref<Element> } {
    const bindings: HTMLAttributes<Element> & {"data-mp-trigger-reference"?:string; ref?: Ref<Element>} = referenceProps(authored);
    if (external) return authored;
    bindings["data-mp-trigger-reference"] = id;
    bindings.ref = mergeElementRefs(authored.ref, attachBoundAnchor);
    return { ...bindings,
      onClick(event) {
        if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
        authored.onClick?.(event);
        click(event);
      },
      onContextMenu(event) {
        if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
        authored.onContextMenu?.(event);
        if (!event.defaultPrevented) contextMenu(event);
      },
      onMouseEnter(event) { authored.onMouseEnter?.(event); if (!event.defaultPrevented) enter(event); },
      onMouseLeave(event) { authored.onMouseLeave?.(event); if (!event.defaultPrevented) leave(); },
      onFocus(event) { authored.onFocus?.(event); if (!event.defaultPrevented) focus(); },
      onBlur(event) { authored.onBlur?.(event); if (!event.defaultPrevented) blur(event); },
    };
  }
  const clonedDirect = canCloneDirect ? (() => {
    const childEl = children as ReactElement<HTMLAttributes<Element> & { ref?: Ref<Element> }> & { ref?: Ref<Element> };
    const authored = childEl.props;
    const authoredRef = getElementRef(childEl);
    const propsWithSemantics = !external || (shown && openedClass) ? referenceProps(authored) : {};
    return cloneElement(childEl, {
      ...propsWithSemantics,
      ref: mergeElementRefs(authoredRef, attachDirectAnchor),
      ...(external ? {} : {
        onClick(event) {
          authored.onClick?.(event);
          if (!event.isPropagationStopped() && event.nativeEvent.composedPath().includes(event.currentTarget)) click(event);
        },
        onContextMenu(event) {
          authored.onContextMenu?.(event);
          if (!event.defaultPrevented && !event.isPropagationStopped() && event.nativeEvent.composedPath().includes(event.currentTarget)) contextMenu(event);
        },
        onMouseEnter(event) { authored.onMouseEnter?.(event); if (!event.defaultPrevented) enter(event); },
        onMouseLeave(event) { authored.onMouseLeave?.(event); if (!event.defaultPrevented) leave(); },
        onFocus(event) { authored.onFocus?.(event); if (!event.defaultPrevented) focus(); },
        onBlur(event) { authored.onBlur?.(event); if (!event.defaultPrevented) blur(event); },
      }),
    });
  })() : null;
  const reference = renderReference ? renderReference({open:shown, bindReference}) :
    clonedDirect ?? (children && (!external || (shown && openedClass)) ? cloneElement(children, referenceProps(children.props)) : children);
  const popup = renderPopup ? (
    <div {...themeScope} ref={panel} onFocus={focus} onBlur={event => {
      if (!host || !isPopupMoveBlur(host, event.nativeEvent)) blur(event);
    }} hidden={!shown && !leaving}
      trigger-placement={actualPlacement} data-placement={actualPlacement}
      className={[baseClass, "mp-trigger__popup", "mp-trigger--placement-" + actualPlacement, popupClassName(popupClass)].filter(Boolean).join(" ")}
      style={{...themeScope?.style, position:strategy, zIndex:layer, ...popupStyle, ...(animating && {pointerEvents: "none"})}} onMouseDown={e => {if (preventFocus && eventOriginatesWithin(e)) e.preventDefault();}}
      onMouseEnter={() => {
        if (!popupHoverStay) return;
        hoveringPanel.current = true;
        if (has("hover")) clearTimer();
      }}
      onMouseLeave={() => { hoveringPanel.current = false; leaveIfOutside(); }}>
      <div ref={motion} className="mp-trigger__popup-wrapper" style={{position:"relative"}}>
        {renderPanel(id)}
        {showArrow && <span style={{...arrowPosition, ...arrowStyle}} aria-hidden="true" className={[...new Set(["mp-trigger__arrow", baseClass + "__arrow", popupClassName(arrowClass)].filter(Boolean))].join(" ")} />}
      </div>
    </div>) : null;
  const portal = <CardAncestors.Provider value={popupAncestors}>
    {host ? createPortal(popup, host) : hydrating && popupContainer === false ? popup : null}
  </CardAncestors.Provider>;
  if (canCloneDirect) {
    return <PopupParent.Provider value={scopedValue}>
      {reference}
      {portal}
    </PopupParent.Provider>;
  }
  if (explicit) {
    return <PopupParent.Provider value={scopedValue}>
      {reference}
      {!boundAnchor && <span hidden ref={setWrapper} />}
      {portal}
    </PopupParent.Provider>;
  }
  if (external && !children) {
    return <PopupParent.Provider value={scopedValue}>
      {(typeof requested === "string" || popupContainer === false) && <span hidden ref={setWrapper} />}
      {portal}
    </PopupParent.Provider>;
  }
  return <PopupParent.Provider value={scopedValue}>
    <span ref={setWrapper} className={baseClass} style={{display:"contents"}}
      {...(external ? {} : {
        onClick(event: ReactMouseEvent<HTMLSpanElement>) {
          if (event.nativeEvent.composedPath().includes(event.currentTarget)) click(event);
        },
        onContextMenu(event: ReactMouseEvent<HTMLSpanElement>) {
          if (event.nativeEvent.composedPath().includes(event.currentTarget)) contextMenu(event);
        },
        onMouseEnter: enter, onMouseLeave: leave, onFocus: focus, onBlur: blur,
      })}>
      {reference}
    </span>
    {portal}
  </PopupParent.Provider>;
});
