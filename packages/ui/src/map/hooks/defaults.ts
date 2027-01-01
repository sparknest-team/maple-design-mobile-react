import { createContext, useEffect, useRef, useSyncExternalStore } from "react";
import type { MapProps } from "../types";

export function joinClasses(
  ...items: Array<string | false | null | undefined | [unknown, string]>
): string {
  const out: string[] = [];
  for (const item of items) {
    if (!item) continue;
    if (Array.isArray(item)) {
      if (item[0] && item[1]) out.push(item[1]);
    } else {
      out.push(item);
    }
  }
  return out.join(" ");
}

export const MapGeocodingBusyContext = createContext<((busy: boolean) => void) | undefined>(
  undefined,
);

export const mapDefaultsConfiguration: {
  current: Partial<MapProps>;
  identityKeys?: readonly (keyof MapProps)[];
  listeners: Set<() => void>;
} = {
  current: {},
  listeners: new Set(),
};

const subscribeMapDefaults = (listener: () => void) => {
  mapDefaultsConfiguration.listeners.add(listener);
  return () => {
    mapDefaultsConfiguration.listeners.delete(listener);
  };
};

const getMapDefaultsSnapshot = () => mapDefaultsConfiguration.current;

export function useMapDefaultsSnapshot(): Partial<MapProps> {
  return useSyncExternalStore(
    subscribeMapDefaults,
    getMapDefaultsSnapshot,
    getMapDefaultsSnapshot,
  );
}

export function useLatest<T>(value: T) {
  const ref = useRef(value);
  useEffect(() => {
    ref.current = value;
  });
  return ref;
}
