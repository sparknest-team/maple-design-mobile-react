"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useRef, type ReactNode } from "react";
import {
  configureLazy,
  unmountLazy,
  updateLazy,
  type LazyHTMLElement,
  type LazyBinding,
} from "./runtime";

export function useLazyRef<T extends HTMLElement = HTMLElement>(
  src: string,
  target?: LazyBinding["arg"],
) {
  const host = useRef<LazyHTMLElement | null>(null);
  const attach = useCallback(
    (node: T | null) => {
      if (host.current) unmountLazy(host.current);
      host.current = node as (T & LazyHTMLElement) | null;
      if (host.current) updateLazy(host.current, { value: src, arg: target });
    },
    [src, target],
  );
  useLayoutEffect(() => {
    if (host.current) updateLazy(host.current, { value: src, arg: target });
  });
  return attach;
}
export interface LazyProps {
  src: string;
  target?: "background-image";
  children: (ref: (element: HTMLElement | null) => void) => ReactNode;
}
function LazyBindingView({ src, target, children }: LazyProps) {
  const ref = useLazyRef(src, target);
  return <>{children(ref)}</>;
}
export const Lazy = Object.assign(LazyBindingView, {
  configure: configureLazy,
});
export type LazyInstance = typeof Lazy;
