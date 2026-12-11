import { useRef } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";

interface FocusRequest {
  key: string;
  complete(element: HTMLElement): void;
  cancel(): void;
}

export function useOptionFocus() {
  const pending = useRef<FocusRequest | undefined>(undefined);
  function cancel() {
    pending.current?.cancel();
  }
  useLayoutEffect(() => cancel, []);

  function request(key: string, origin: HTMLElement) {
    cancel();
    if (!origin.isConnected) return;
    const document = origin.ownerDocument;
    const root = origin.getRootNode() as Document | ShadowRoot;
    const view = document.defaultView;
    if (!view || root.activeElement !== origin) return;
    const onFocus = (event: Event) => {
      if (!event.composedPath().includes(origin)) cancel();
    };
    const timer = view.setTimeout(cancel, 1000);
    document.addEventListener("focusin", onFocus, true);
    document.addEventListener("pointerdown", cancel, true);
    if (root !== document) root.addEventListener("focusin", onFocus, true);
    pending.current = {
      key,
      complete(element) {
        const focused = root.activeElement;
        // Virtual scrolling can remove the origin before mounting the next row.
        const originUnavailable = !origin.isConnected || !!origin.closest("[hidden]");
        const focusFellBack = originUnavailable &&
          (focused === null || focused === document.body || focused === document.documentElement);
        cancel();
        if (element.getRootNode() === root && (focused === origin || focusFellBack)) element.focus();
      },
      cancel() {
        pending.current = undefined;
        view.clearTimeout(timer);
        document.removeEventListener("focusin", onFocus, true);
        document.removeEventListener("pointerdown", cancel, true);
        if (root !== document) root.removeEventListener("focusin", onFocus, true);
      },
    };
  }

  function complete(key: string, element: HTMLElement, canInteract?: () => boolean) {
    const request = pending.current;
    if (request?.key !== key) return;
    if (canInteract?.() === false) request.cancel();
    else request.complete(element);
  }

  return { request, complete, cancel };
}
