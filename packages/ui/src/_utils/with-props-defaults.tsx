"use client";
import {
  createElement,
  forwardRef,
  useMemo,
  useSyncExternalStore,
  type ForwardRefExoticComponent,
  type PropsWithoutRef,
  type RefAttributes,
} from "react";

export function resolvePropsDefaults<P extends object>(props: Partial<P>, configured: Partial<P>, identityKeys?: readonly (keyof P)[]): Partial<P> {
  const merged = { ...props } as Partial<P>;
  for (const key of Object.keys(configured) as (keyof P)[]) {
    if (merged[key] !== undefined) continue;
    const value = configured[key];
    if (identityKeys?.includes(key)) {
      merged[key] = value;
      continue;
    }
    merged[key] = (
      Array.isArray(value)
        ? [...value]
        : value &&
            typeof value === "object" &&
            Object.getPrototypeOf(value) === Object.prototype
          ? { ...value }
          : value
    ) as P[keyof P];
  }
  return merged;
}

export function updatePropsDefaults<P extends object>(current: Partial<P>, next: Partial<P>, metadata: object): Partial<P> {
  const updated = { ...current };
  for (const key of Object.keys(next) as (keyof P)[]) {
    if (!Object.hasOwn(metadata, key)) continue;
    if (next[key] === undefined) delete updated[key];
    else updated[key] = next[key];
  }
  return updated;
}

export function withPropsDefaults<P extends object, R>(
  Component: ForwardRefExoticComponent<PropsWithoutRef<P> & RefAttributes<R>>,
  metadata: object,
  configuration: {
    current: Partial<P>;
    identityKeys?: readonly (keyof P)[];
    listeners?: Set<() => void>;
  } = { current: {} },
) {
  const listeners = configuration.listeners ?? (configuration.listeners = new Set());
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  const getSnapshot = () => configuration.current;

  const Wrapped = forwardRef<R, P>((props, ref) => {
    const configured = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
    const resolved = useMemo(() => resolvePropsDefaults<P>(props as Partial<P>, configured, configuration.identityKeys), [props, configured]);
    return createElement(Component, { ...resolved, ref } as PropsWithoutRef<P> &
      RefAttributes<R>);
  });
  return Object.assign(Wrapped, {
    setPropsDefaults(next: Partial<P>) {
      configuration.current = updatePropsDefaults(configuration.current, next, metadata);
      for (const listener of Array.from(listeners)) {
        listener();
      }
    },
  });
}
