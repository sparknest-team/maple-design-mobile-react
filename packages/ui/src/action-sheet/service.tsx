"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ActionSheetComponent,
  type ActionSheetProps,
  type ActionSheetItem,
} from "./ActionSheet";
export type ActionSheetActions = ActionSheetItem | "close";
export type ActionSheetOptions = Pick<
  ActionSheetProps,
  | "actions"
  | "open"
  | "title"
  | "overlay"
  | "overlayClass"
  | "overlayStyle"
  | "lockScroll"
  | "closeOnClickAction"
  | "overlayClosable"
  | "escToClose"
  | "safeArea"
  | "onOpen"
  | "onOpened"
  | "onClose"
  | "onClosed"
  | "onClickOverlay"
  | "onSelect"
  | "onKeyEscape"
  | "onCloseError"
  | "beforeClose"
  | "swipeToClose"
  | "swipeThreshold"
  | "popupContainer"
>;
let defaults: ActionSheetOptions = {};
let current: { dispose(): void; close(): void } | undefined;
function show(
  options: ActionSheetOptions = {},
): Promise<ActionSheetActions | void> {
  if (typeof document === "undefined" || !document.body)
    return Promise.resolve();
  current?.dispose();
  const props = { ...defaults, ...options };
  const host = document.createElement("div");
  document.body.appendChild(host);
  const root = createRoot(host, {
    identifierPrefix: "mp-action-sheet-service-",
  });
  return new Promise((resolve) => {
    let disposed = false,
      closeRequested = false;
    let update: ((value: boolean) => void) | undefined;
    const owner = {
      dispose() {
        if (disposed) return;
        disposed = true;
        if (current === owner) current = undefined;
        resolve("close");
        queueMicrotask(() => {
          try {
            root.unmount();
          } finally {
            host.remove();
          }
        });
      },
      close() {
        closeRequested = true;
        if (!disposed) update?.(false);
      },
    };
    current = owner;
    function Service() {
      const [open, setOpen] = useState(true);
      useLayoutEffect(() => {
        update = setOpen;
        if (closeRequested)
          queueMicrotask(() => {
            if (!disposed) setOpen(false);
          });
        return () => {
          update = undefined;
        };
      }, []);
      return (
        <ActionSheetComponent
          {...props}
          open={open}
          popupContainer="body"
          onOpenChange={setOpen}
          onSelect={(action) => {
            if (!disposed) {
              resolve(action);
              props.onSelect?.(action);
            }
          }}
          onClose={() => {
            if (!disposed) {
              resolve("close");
              props.onClose?.();
            }
          }}
          onClosed={() => {
            if (!disposed) {
              try {
                props.onClosed?.();
              } finally {
                owner.dispose();
              }
            }
          }}
        />
      );
    }
    root.render(<Service />);
  });
}
export const showActionSheet = Object.assign(show, {
  Component: ActionSheetComponent,
  setPropsDefaults: ActionSheetComponent.setPropsDefaults,
  setDefaultOptions(options: ActionSheetOptions) {
    defaults = { ...options };
  },
  resetDefaultOptions() {
    defaults = {};
  },
  close() {
    const owner = current;
    queueMicrotask(() => {
      if (owner === current) owner?.close();
    });
  },
});
