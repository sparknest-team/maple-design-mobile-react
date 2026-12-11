import { eventOriginatesWithin } from "../_utils/event-origin";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { isMobileDevice } from "../_utils/mobile-device";
import { useRef, useState, type DOMAttributes, type MouseEvent, type SyntheticEvent } from "react";

type Handlers = Pick<DOMAttributes<HTMLElement>,
  "onClick" | "onTouchStart" | "onPointerDown" | "onFocus" | "onBlur" |
  "onClickCapture" | "onTouchStartCapture" | "onPointerDownCapture" | "onFocusCapture" | "onBlurCapture" |
  "onKeyDown" | "onKeyDownCapture" | "onKeyUp" | "onKeyUpCapture"
>;

function insideButton<E extends SyntheticEvent<HTMLElement>>(listener?: (event: E) => void) {
  return listener && ((event: E) => {
    if (eventOriginatesWithin(event)) listener(event);
  });
}

export function useButtonInteraction(component: "a" | "button", blocked: boolean, listeners: Handlers) {
  const root = useRef<HTMLElement | null>(null);
  const invoking = useRef(false);
  const { onClick } = listeners;
  const click = useRef({ blocked, onClick });
  useLayoutEffect(() => {
    // A descendant can commit new props before this click reaches the button.
    click.current = { blocked, onClick };
  }, [blocked, onClick]);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  useLayoutEffect(() => {
    const host = root.current;
    if (!host) return;
    setFocused(host.matches(":focus-within"));
    setHovered(false);
    const enter = () => setHovered(!isMobileDevice(host));
    const leave = () => setHovered(false);
    host.addEventListener("mouseenter", enter);
    host.addEventListener("mouseleave", leave);
    return () => {
      host.removeEventListener("mouseenter", enter);
      host.removeEventListener("mouseleave", leave);
    };
  }, [component]);
  function blockActivation(event: MouseEvent<HTMLElement>) {
    if (root.current === event.currentTarget && !click.current.blocked &&
        !event.currentTarget.matches(":disabled") && !invoking.current) return false;
    event.preventDefault();
    event.stopPropagation();
    return true;
  }
  const handlers: Handlers = {
    onClick(event) {
      if (!eventOriginatesWithin(event) || blockActivation(event)) return;
      invoking.current = true;
      try {
        const view = event.currentTarget.ownerDocument.defaultView;
        const completion: unknown = click.current.onClick?.(event);
        if (completion !== undefined) {
          void Promise.resolve(completion).catch((error: unknown) => {
            if (typeof view?.reportError === "function") view.reportError(error);
            else console.error(error);
          });
        }
      } finally {
        invoking.current = false;
      }
    },
    onClickCapture(event) {
      if (!eventOriginatesWithin(event) || blockActivation(event)) return;
      invoking.current = true;
      try {
        listeners.onClickCapture?.(event);
      } finally {
        invoking.current = false;
      }
    },
    onTouchStartCapture: insideButton(listeners.onTouchStartCapture),
    onPointerDownCapture: insideButton(listeners.onPointerDownCapture),
    onFocusCapture: insideButton(listeners.onFocusCapture),
    onBlurCapture: insideButton(listeners.onBlurCapture),
    onTouchStart: insideButton(listeners.onTouchStart),
    onPointerDown: insideButton(listeners.onPointerDown),
    onKeyDown: insideButton(listeners.onKeyDown),
    onKeyDownCapture: insideButton(listeners.onKeyDownCapture),
    onKeyUp: insideButton(listeners.onKeyUp),
    onKeyUpCapture: insideButton(listeners.onKeyUpCapture),
    onFocus(event) {
      if (!eventOriginatesWithin(event)) return;
      setFocused(true);
      listeners.onFocus?.(event);
    },
    onBlur(event) {
      if (!eventOriginatesWithin(event)) return;
      setFocused(false);
      listeners.onBlur?.(event);
    },
  };
  return { root, focusing: !blocked && focused, hovering: !blocked && hovered, handlers };
}
