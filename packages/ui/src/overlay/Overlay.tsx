"use client";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { createPortal } from "react-dom";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
} from "react";
import { usePortalDirection } from "../locale-provider/direction";
import { useLayerSurface } from "../utils/layer-surface";
import { CardAncestors } from "../card/floating";
import { PopupParent } from "../trigger/popup-scope";

export interface OverlayProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onClick" | "onOpen" | "onClose"
> {
  open?: boolean;
  defaultOpen?: boolean;
  overlayClosable?: boolean;
  lockScroll?: boolean;
  unmountOnClose?: boolean;
  escToClose?: boolean;
  popupContainer?: string | HTMLElement | false;
  zIndex?: number;
  onOpenChange?: (open: boolean) => void;
  onClick?: (event: MouseEvent) => void;
  onKeyEscape?: (event: KeyboardEvent) => void;
  onOpen?: () => void;
  onOpened?: () => void;
  onClose?: () => void;
  onClosed?: () => void;
}
export interface OverlayInstance {
  isTopLayer(event?: Event): boolean;
}
export const overlayProps = {
  open: { type: Boolean, default: undefined },
  defaultOpen: { type: Boolean, default: false },
  overlayClosable: { type: Boolean, default: true },
  lockScroll: { type: Boolean, default: true },
  unmountOnClose: { type: Boolean, default: true },
  escToClose: { type: Boolean, default: true },
  popupContainer: popupContainerProp,
  zIndex: Number,
} as const;
const base = "mp-overlay";
const OverlayControl = forwardRef<OverlayInstance, OverlayProps>(
  function Overlay(
    {
      open,
      defaultOpen = false,
      overlayClosable = true,
      lockScroll = true,
      unmountOnClose = true,
      escToClose = true,
      popupContainer,
      zIndex,
      onOpenChange,
      onClick,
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
    const [local, setLocal] = useState(defaultOpen),
      shown = open ?? local;
    const {
      anchor,
      setAnchor,
      host,
      node,
      setNode,
      owner,
      theme,
      level,
      phase,
      ever,
      hydrating,
      ancestry,
      value,
      isTop,
    } = useLayerSurface(
      shown,
      lockScroll,
      popupContainer,
      zIndex,
      base + "--fade",
      { onOpen, onOpened, onClose, onClosed },
    );
    const readingDirection = usePortalDirection(anchor, dir);
    // Hydrate an initially inline surface in place, preserving edits and focus before React starts.
    const [inlineHydration] = useState(hydrating && popupContainer === false && shown);
    const rendered = shown || phase !== "closed" || (!unmountOnClose && ever);
    const press = useRef(false);
    const interactive = useRef(shown);
    const options = useRef({ open, onOpenChange, escToClose, onKeyEscape });
    useLayoutEffect(() => {
      interactive.current = shown;
      options.current = { open, onOpenChange, escToClose, onKeyEscape };
    });
    function requestClose() {
      if (!interactive.current) return;
      if (options.current.open === undefined) {
        interactive.current = false;
        setLocal(false);
      }
      options.current.onOpenChange?.(false);
    }
    useLayoutEffect(() => {
      press.current = false;
      if (!shown || !owner || !node) return;

      const key = (event: KeyboardEvent) => {
        if (
          !interactive.current ||
          event.defaultPrevented ||
          event.isComposing ||
          event.keyCode === 229 ||
          event.key !== "Escape" ||
          !isTop(event)
        )
          return;
        options.current.onKeyEscape?.(event);
        if (options.current.escToClose) {
          event.preventDefault();
          requestClose();
        }
      };
      owner.addEventListener("keydown", key);
      return () => {
        owner.removeEventListener("keydown", key);
      };
    }, [shown, owner, isTop, node]);
    useImperativeHandle(ref, () => ({
      isTopLayer: (event) => interactive.current && isTop(event),
    }));
    const content = rendered ? (
      <div
        {...theme}
        {...attrs}
        ref={setNode}
        dir={readingDirection}
        className={[base, className].filter(Boolean).join(" ")}
        style={{
          ...theme?.style,
          zIndex: level,
          ...style,
          ...(phase === "closed" ? { display: "none" } : {}),
        }}
      >
        <div
          className={base + "__backdrop"}
          role="presentation"
          onPointerDown={(e) => {
            press.current = e.target === e.currentTarget;
          }}
          onPointerCancel={() => {
            press.current = false;
          }}
          onClick={(e) => {
            const valid = press.current && e.target === e.currentTarget;
            press.current = false;
            if (!valid || !owner || !interactive.current || !isTop(e.nativeEvent)) return;
            onClick?.(e.nativeEvent);
            if (overlayClosable) requestClose();
          }}
        />
        <div className={base + "__content"}>{children}</div>
      </div>
    ) : null;
    return (
      <CardAncestors.Provider value={ancestry}>
        <PopupParent.Provider value={value}>
          <span hidden ref={setAnchor} />
          {inlineHydration && popupContainer === false ? content : host
            ? createPortal(content, host)
            : hydrating && popupContainer === false
              ? content
              : null}
        </PopupParent.Provider>
      </CardAncestors.Provider>
    );
  },
);

export const Overlay = withPropsDefaults<OverlayProps, OverlayInstance>(OverlayControl, overlayProps);
