import { useCallback, useEffect, useRef, useState } from "react";
import {
  reverseGeocode as standaloneReverseGeocode,
  type AdcodeResolver,
  type GeocodeResult,
  type MapInstance as CoreMapInstance,
} from "@sparknest/map-core";
import { createLatestTask } from "../core/task-runner";
import {
  isSameCoordinate,
  needsDisplayBackfill,
  readCoordinates,
  transformPoiToAlias,
} from "../core/value-model";
import type { MapGeocoderHandler, MapPoiKey, MapValue, MapVendor } from "../types";
import { useLatest } from "./defaults";

export interface UseMapGeocodeOptions {
  alias: Record<MapPoiKey, string>;
  scope: MapPoiKey[];
  vendor: MapVendor;
  geocoder?: MapGeocoderHandler;
  adcodeResolver?: AdcodeResolver;
  showName: boolean;
  getMap?: () => CoreMapInstance | undefined;
  notifyBusy?: (busy: boolean) => void;
  onError: (error: unknown) => void;
}

export function useMapGeocode(options: UseMapGeocodeOptions) {
  const [isGeocoding, setIsGeocoding] = useState(false);
  const aliveRef = useRef(true);
  const taskRef = useRef(createLatestTask());
  const latest = useLatest(options);

  useEffect(() => {
    aliveRef.current = true;
    const task = taskRef.current;
    return () => {
      aliveRef.current = false;
      task.cancel(false);
    };
  }, []);

  const performGeocode = useCallback(
    async (lng: number, lat: number, signal: AbortSignal): Promise<MapValue | undefined> => {
      const st = latest.current;
      const mapResult = (raw: Partial<GeocodeResult> | undefined): MapValue => {
        const mapped = transformPoiToAlias((raw ?? {}) as Record<string, any>, st.alias);
        mapped[st.alias.longitude] = lng;
        mapped[st.alias.latitude] = lat;
        return mapped;
      };
      const map = st.getMap?.();
      if (map) {
        return mapResult(await map.reverseGeocode([lng, lat], { signal }));
      }
      if (!st.geocoder) return undefined;
      const data = await standaloneReverseGeocode([lng, lat], {
        handler: async (pos, ctx) =>
          ((await st.geocoder!(pos.lng, pos.lat, { signal: ctx.signal })) ??
            {}) as Partial<GeocodeResult>,
        vendor: st.vendor,
        adcodeResolver: st.adcodeResolver,
        signal,
      });
      return mapResult(data);
    },
    [latest],
  );

  const makeHooks = useCallback(
    () => ({
      onSchedule: () => {
        latest.current.notifyBusy?.(true);
      },
      onStart: () => {
        if (aliveRef.current) setIsGeocoding(true);
        latest.current.notifyBusy?.(true);
      },
      onError: (error: unknown) => {
        if (aliveRef.current) latest.current.onError(error);
      },
      onFinally: () => {
        if (aliveRef.current) {
          setIsGeocoding(false);
          latest.current.notifyBusy?.(false);
        }
      },
    }),
    [latest],
  );

  const cancel = useCallback((notifyEnd = true) => {
    taskRef.current.cancel(notifyEnd);
  }, []);

  const reverseGeocodePoint = useCallback(
    async (lng: number, lat: number): Promise<MapValue | undefined> => {
      const st = latest.current;
      if (!st.getMap?.() && !st.geocoder) return undefined;
      return taskRef.current.run(({ signal }) => performGeocode(lng, lat, signal), makeHooks());
    },
    [latest, performGeocode, makeHooks],
  );

  const scheduleReverseGeocode = useCallback(
    (
      delayMs: number,
      getTarget: () => [number, number] | undefined,
      onResolved: (resolved: MapValue | undefined, coords: [number, number]) => void,
    ) => {
      taskRef.current.schedule(
        delayMs,
        async ({ signal, isCurrent }) => {
          const target = getTarget();
          if (!target || !aliveRef.current) return undefined;
          const resolved = await performGeocode(target[0], target[1], signal);
          if (!isCurrent() || !aliveRef.current) return undefined;
          onResolved(resolved, target);
          return resolved;
        },
        makeHooks(),
      );
    },
    [performGeocode, makeHooks],
  );

  const resolveDisplayBackfill = useCallback(
    async (
      value: MapValue | null,
      onResolved: (resolved: MapValue, coords: [number, number]) => void,
      getLatestValue: () => MapValue | null,
    ) => {
      const st = latest.current;
      const coords = readCoordinates(value, st.alias);
      if (!coords || (!st.getMap?.() && !st.geocoder)) return;
      if (!needsDisplayBackfill(value, st.scope, st.alias, st.showName)) return;
      const resolved = await reverseGeocodePoint(coords[0], coords[1]);
      if (!resolved || !aliveRef.current) return;
      const latestCoords = readCoordinates(getLatestValue(), latest.current.alias);
      if (!isSameCoordinate(coords, latestCoords)) return;
      onResolved(resolved, coords);
    },
    [latest, reverseGeocodePoint],
  );

  return {
    isGeocoding,
    cancel,
    reverseGeocodePoint,
    scheduleReverseGeocode,
    resolveDisplayBackfill,
  };
}
