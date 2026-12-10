"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState } from "react";

const idle = { dragging: false, offset: 0 };

function scale(visual: number, layout: number) {
  const ratio = visual / layout;
  return Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
}

/** Moves the current sheet only when the press started on its own swipe handle. */
export function useSwipeClose(
  element: HTMLElement | null,
  enabled: boolean,
  threshold: number,
  close: (event: PointerEvent) => void,
) {
  const [state, setState] = useState(idle);
  const latest = useRef({ threshold, close });
  useLayoutEffect(() => {
    latest.current = { threshold, close };
  });
  useLayoutEffect(() => {
    if (!element || !enabled) return;
    let drag:
      | {
          id: number;
          owner: Document;
          x: number;
          y: number;
          lastY: number;
          scaleX: number;
          scaleY: number;
          offset: number;
          downward: boolean;
        }
      | undefined;
    function reset() {
      if (!drag) return;
      const { id, owner } = drag;
      drag = undefined;
      owner.removeEventListener("pointermove", move);
      owner.removeEventListener("pointerup", up);
      owner.removeEventListener("pointercancel", cancel);
      owner.defaultView?.removeEventListener("blur", reset);
      setState(idle);
      try {
        if (element?.hasPointerCapture?.(id)) element.releasePointerCapture(id);
      } catch {
        // The browser may already have released the pointer.
      }
    }
    function down(event: PointerEvent) {
      if (!element || drag || event.button !== 0 || event.isPrimary === false)
        return;
      const target = event.target as Element | null;
      const handle = target?.closest?.("[data-popup-swipe-handle]");
      if (
        !handle ||
        !element.contains(handle) ||
        target?.closest("[data-modal-focus-root]") !== element ||
        target?.closest(
          'button,a,input,textarea,select,[contenteditable="true"],[role="button"]',
        )
      )
        return;
      const rect = element.getBoundingClientRect();
      const owner = element.ownerDocument;
      drag = {
        id: event.pointerId,
        owner,
        x: event.clientX,
        y: event.clientY,
        lastY: event.clientY,
        scaleX: scale(rect.width, element.offsetWidth),
        scaleY: scale(rect.height, element.offsetHeight),
        offset: 0,
        downward: false,
      };
      setState({ dragging: true, offset: 0 });
      owner.addEventListener("pointermove", move, { passive: false });
      owner.addEventListener("pointerup", up);
      owner.addEventListener("pointercancel", cancel);
      owner.defaultView?.addEventListener("blur", reset);
      try {
        element.setPointerCapture?.(drag.id);
      } catch {
        // The gesture stays tracked in its document if capture is unavailable.
      }
    }
    function move(event: PointerEvent) {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = Math.abs(event.clientX - drag.x) / drag.scaleX;
      const dy = (event.clientY - drag.y) / drag.scaleY;
      if (dx > 8 && dx > Math.abs(dy)) {
        reset();
        return;
      }
      if (event.clientY !== drag.lastY)
        drag.downward = event.clientY > drag.lastY;
      drag.lastY = event.clientY;
      drag.offset = Math.max(0, dy);
      if (drag.offset) event.preventDefault();
      setState({ dragging: true, offset: drag.offset });
    }
    function up(event: PointerEvent) {
      if (!drag || drag.id !== event.pointerId) return;
      const { close, threshold } = latest.current;
      const dismiss =
        drag.downward &&
        drag.offset >=
          (Number.isFinite(threshold) && threshold > 0 ? threshold : 40);
      reset();
      if (dismiss) close(event);
    }
    function cancel(event: PointerEvent) {
      if (drag?.id === event.pointerId) reset();
    }
    element.addEventListener("pointerdown", down);
    element.addEventListener("lostpointercapture", cancel);
    return () => {
      element.removeEventListener("pointerdown", down);
      element.removeEventListener("lostpointercapture", cancel);
      reset();
    };
  }, [element, enabled]);
  return enabled ? state : idle;
}
