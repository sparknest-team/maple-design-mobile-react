"use client";
import { useSyncExternalStore } from "react";

import { Context, subscribe, getContextSnapshot, getServerSnapshot, type UIContext } from "./store";
export { Context, type UIContext };

export function useUIContext(): Readonly<UIContext> {
  return useSyncExternalStore(
    subscribe,
    getContextSnapshot,
    getServerSnapshot,
  );
}

export { Context as default, Context as _ContextComponent };
