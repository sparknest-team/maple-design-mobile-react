"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useCallback, type ReactNode } from "react";
import { mountRipple, updateRipple, unmountRipple } from "./gesture";
import type { RippleDirectiveValue } from "./types";

export function useRippleRef<T extends HTMLElement = HTMLElement>({
  color,
  disabled,
}: RippleDirectiveValue = {}) {
  const host = useRef<T | null>(null);
  const options = useRef({ color, disabled });
  useLayoutEffect(() => {
    options.current = { color, disabled };
    if (host.current) updateRipple(host.current, options.current);
  }, [color, disabled]);
  return useCallback((node: T | null) => {
    if (host.current === node) return;
    if (host.current) unmountRipple(host.current);
    host.current = node;
    if (node) mountRipple(node, options.current);
  }, []);
}
export interface RippleProps extends RippleDirectiveValue {
  children: (ref: (node: HTMLElement | null) => void) => ReactNode;
}
export function Ripple({ color, disabled, children }: RippleProps) {
  const ref = useRippleRef({ color, disabled });
  return <>{children(ref)}</>;
}
export type RippleInstance = HTMLElement;
