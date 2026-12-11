"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { popupProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { CardAncestors } from "../card/floating";
import { Loading } from "../loading";
import { useOverlayPhase } from "../overlay/phase";
import { PopupParent } from "../trigger/popup-scope";
import { usePortalDirection } from "../locale-provider/direction";
import { useLayerSurface } from "../utils/layer-surface";
import { ModalScrollBranches, useModalFocus } from "../utils/modal-focus";
import {
  usePopupVisibility,
  type PopupCloseReason,
  type PopupVisibilityProps,
} from "./use-popup-visibility";
import { useSwipeClose } from "./use-swipe-close";

export type {
  PopupBeforeClose,
  PopupCloseReason,
} from "./use-popup-visibility";
export type PopupPlacement = "top" | "bottom" | "right" | "left" | "center";
interface PopupActions {
  pending: boolean;
  requestClose: (reason?: PopupCloseReason, event?: Event) => Promise<boolean>;
}
export interface PopupInstance extends PopupActions {
  close: (event?: Event) => Promise<boolean>;
}
export interface PopupProps
  extends
    PopupVisibilityProps,
    Omit<HTMLAttributes<HTMLDivElement>, "children" | "onClose" | "onOpen"> {
  children?:
    | ReactNode
    | ((state: {
        close: PopupActions["requestClose"];
        pending: boolean;
        isVisible: () => boolean;
      }) => ReactNode);
  placement?: PopupPlacement;
  swipeToClose?: boolean;
  swipeThreshold?: number;
  transition?: string;
  overlayAnimationName?: string;
  overlay?: boolean;
  overlayClass?: string;
  overlayStyle?: CSSProperties;
  lockScroll?: boolean;
  overlayClosable?: boolean;
  escToClose?: boolean;
  unstyled?: boolean;
  zIndex?: number;
  safeAreaInsetBottom?: boolean;
  safeAreaInsetTop?: boolean;
  safeAreaInsetRight?: boolean;
  safeAreaInsetLeft?: boolean;
  unmountOnClose?: boolean;
  closeOnRouteChange?: boolean;
  popupContainer?: string | HTMLElement | false;
  onClickOverlay?: (event: MouseEvent) => void;
  onKeyEscape?: (event: KeyboardEvent) => void;
  onOpen?: () => void;
  onOpened?: () => void;
  onClose?: () => void;
  onClosed?: () => void;
}
const PopupBase = forwardRef<PopupInstance, PopupProps>(function Popup(
  {
    open,
    defaultOpen,
    loading,
    beforeClose,
    onOpenChange,
    onSwipeClose,
    onCloseError,
    placement = "center",
    swipeToClose = false,
    swipeThreshold = 40,
    transition,
    overlayAnimationName,
    overlay = true,
    overlayClass,
    overlayStyle,
    lockScroll = true,
    overlayClosable = true,
    escToClose = true,
    unstyled = false,
    zIndex,
    safeAreaInsetBottom,
    safeAreaInsetTop,
    safeAreaInsetRight,
    safeAreaInsetLeft,
    unmountOnClose = false,
    closeOnRouteChange = false,
    popupContainer,
    onClickOverlay,
    onKeyEscape,
    onOpen,
    onOpened,
    onClose,
    onClosed,
    dir,
    style,
    className,
    children,
    ...attrs
  },
  ref,
) {
  const { visible, isVisible, isPending, pending, requestClose } = usePopupVisibility({
    open,
    defaultOpen,
    loading,
    beforeClose,
    onOpenChange,
    onSwipeClose,
    onCloseError,
  });
  const focusAfterEnter = useRef<(() => void) | null>(null);
  const layer = useLayerSurface(
    visible,
    lockScroll,
    popupContainer,
    zIndex,
    overlayAnimationName || "mp-fade",
    { onOpen, onOpened() { focusAfterEnter.current?.(); onOpened?.(); }, onClose, onClosed },
    true,
  );
  const readingDirection = usePortalDirection(layer.anchor, dir);
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const transitioning = visible || layer.phase !== "closed";
  const branches = useModalFocus(panel, transitioning, {
    open: visible,
    lockScroll,
    isTop: layer.isTop,
    isTopForScroll: () => layer.isTopModal(),
  }, focusAfterEnter);
  useOverlayPhase(
    visible,
    panel,
    {},
    transition || "mp-pop-" + placement,
    "transform",
  );
  const swipe = useSwipeClose(
    panel,
    visible && !pending && placement === "bottom" && swipeToClose,
    swipeThreshold,
    (event) => {
      void requestClose("swipe", event);
    },
  );
  useImperativeHandle(
    ref,
    () => ({
      get pending() { return isPending(); },
      requestClose,
      close: (event) => requestClose("api", event),
    }),
    [isPending, requestClose],
  );
  const pressed = useRef(false);
  const { owner, isTop } = layer;
  useLayoutEffect(() => {
    pressed.current = false;

    if (!visible || !owner) return;
    const route = (event: Event) => {
      if (closeOnRouteChange && isTop(event)) void requestClose("route", event);
    };
    const key = (event: KeyboardEvent) => {
      if (
        !isVisible() ||
        event.key !== "Escape" ||
        event.defaultPrevented ||
        event.isComposing ||
        event.keyCode === 229 ||
        !isTop(event)
      )
        return;
      onKeyEscape?.(event);
      if (escToClose) {
        event.preventDefault();
        void requestClose("escape", event);
      }
    };
    owner.addEventListener("keydown", key);
    owner.defaultView?.addEventListener("hashchange", route);
    owner.defaultView?.addEventListener("popstate", route);
    return () => {
      owner.removeEventListener("keydown", key);
      owner.defaultView?.removeEventListener("hashchange", route);
      owner.defaultView?.removeEventListener("popstate", route);
    };
  }, [
    visible,
    isVisible,
    owner,
    isTop,
    closeOnRouteChange,
    onKeyEscape,
    escToClose,
    requestClose,
  ]);
  const classes = [
    "mp-popup__content",
    "mp-popup--" + placement,
    swipeToClose && placement === "bottom" && "mp-popup--swipe-to-close",
    !unstyled && "mp-popup--content-background-color",
    !unstyled && "mp-elevation--3",
    safeAreaInsetBottom && "mp-popup--safe-area-inset-bottom",
    safeAreaInsetTop && "mp-popup--safe-area-inset-top",
    safeAreaInsetRight && "mp-popup--safe-area-inset-right",
    safeAreaInsetLeft && "mp-popup--safe-area-inset-left",
    className,
  ];
  const content = (transitioning || !unmountOnClose) && (
    <div
      {...layer.theme}
      ref={layer.setNode}
      dir={readingDirection}
      className={
        "mp--box mp-popup" + (overlay ? "" : " mp-popup--pointer-events-none")
      }
      style={{
        ...layer.theme?.style,
        zIndex: layer.level,
        display: transitioning ? undefined : "none",
      }}
    >
      {overlay && (
        <div
          role="presentation"
          className={["mp-popup__overlay", overlayClass]
            .filter(Boolean)
            .join(" ")}
          style={{ zIndex: layer.level - 1, ...overlayStyle }}
          onPointerDown={(e) => {
            pressed.current = e.target === e.currentTarget;
          }}
          onPointerCancel={() => {
            pressed.current = false;
          }}
          onClick={(e) => {
            const valid = pressed.current && e.target === e.currentTarget;
            pressed.current = false;
            const event = e.nativeEvent;
            if (!valid || !isVisible() || !layer.isTop(event)) return;
            onClickOverlay?.(event);
            if (overlayClosable) void requestClose("overlay", event);
          }}
        />
      )}
      <div
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-busy={pending || undefined}
        {...attrs}
        data-modal-focus-root=""
        ref={setPanel}
        className={classes.filter(Boolean).join(" ")}
        style={{
          zIndex: layer.level,
          ...style,
          ...(swipe.offset
            ? { transform: "translateY(" + swipe.offset + "px)" }
            : {}),
          ...(swipe.dragging ? { transitionDuration: "0ms" } : {}),
        }}
      >
        {pending && (
          <span className="mp-pending-feedback" aria-busy="true">
            <Loading size="sm" />
          </span>
        )}
        {typeof children === "function"
          ? children({ close: requestClose, pending, isVisible })
          : children}
      </div>
    </div>
  );
  return (
    <CardAncestors.Provider value={layer.ancestry}>
      <PopupParent.Provider value={layer.value}>
        <ModalScrollBranches.Provider value={branches}>
          <span hidden ref={layer.setAnchor} />
          {layer.host
            ? createPortal(content, layer.host)
            : layer.hydrating && popupContainer === false
              ? content
              : null}
        </ModalScrollBranches.Provider>
      </PopupParent.Provider>
    </CardAncestors.Provider>
  );
});

export const Popup = withPropsDefaults<PopupProps, PopupInstance>(PopupBase,popupProps);
