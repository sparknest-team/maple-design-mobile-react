"use client";
import { anchorDirection, observeAnchorDirection } from "../trigger/anchor-direction";
import { createContext, useCallback, useContext, useSyncExternalStore } from "react";

export const LocaleDirectionContext = createContext<"rtl" | "ltr" | undefined>(undefined);

const noop = () => {};

export function usePortalDirection(anchor: Element | null, explicit?: string) {
  const inherited = useContext(LocaleDirectionContext);
  const subscribe = useCallback((change: () => void) =>
    anchor && explicit === undefined ? observeAnchorDirection(anchor, inherited, change) ?? noop : noop,
  [anchor, explicit, inherited]);
  const fallback = () => explicit ?? inherited ?? "ltr";
  return useSyncExternalStore(subscribe,
    () => explicit ?? (anchor ? anchorDirection(anchor, inherited) : fallback()),
    fallback,
  );
}
