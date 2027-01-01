import { useCallback, useEffect, useRef, useState } from "react";
import {
  createMap,
  locatePosition,
  type AdcodeResolver,
  type BuiltinVendorId,
  type CoordinateSystem,
  type GeocodeResult,
  type GeocoderConfig,
  type LocateResult,
  type Locator,
  type MapError,
  type MapFullscreenChangeEvent,
  type MapInstance as CoreMapInstance,
  type MapLoaderOptions,
  type MapProvider,
  type Unsubscribe,
} from "@sparknest/map-core";
import {
  controls as createControlsPlugin,
  type ControlsPlugin,
  type ControlsPluginOptions,
} from "@sparknest/map-core/controls";
import { loadBuiltinProvider } from "@sparknest/map-core/providers";
import {
  DEFAULT_MAP_ZOOM,
  diffCamera,
  MOVE_END_GEOCODE_DEBOUNCE_MS,
  resolveEffectiveMapControls,
  toControlsPluginOptions,
  waitForStableCanvasBox,
} from "../core/config";
import { createLatestTask } from "../core/task-runner";
import { isSameCoordinate, readCoordinates, resolveInitialCenter } from "../core/value-model";
import type {
  MapGeocoderHandler,
  MapLoadErrorSource,
  MapPoiKey,
  MapStatus,
  MapValue,
  MapVendor,
} from "../types";
import { useLatest } from "./defaults";

export interface UseMapEngineOptions {
  alias: Record<MapPoiKey, string>;
  vendor: MapVendor;
  provider?: MapProvider;
  apiKey?: string;
  securityJsCode?: string;
  serviceHost?: string;
  mapId?: string;
  sdkUrl?: string;
  plugins?: string[];
  language?: string;
  region?: string;
  coordinateType?: CoordinateSystem;
  loader?: MapLoaderOptions;
  geocoder?: MapGeocoderHandler;
  adcodeResolver?: AdcodeResolver;
  locator?: Locator;
  controls?: boolean | ControlsPluginOptions;
  center?: [number, number];
  zoom: number;
  currentValue: MapValue | null;
  defaultValue: MapValue | null | undefined;
  hasEngineSource: boolean;
  engineConfigSig: string;
  disabled: boolean;
  readOnly: boolean;
  getDraft: () => MapValue;
  onStatus: (status: MapStatus) => void;
  onError: (error: unknown, source: MapLoadErrorSource) => void;
  onReady: () => void;
  onAfterInit: () => Promise<void>;
  commitUserValue: (nextDraft: MapValue) => void;
  cancelGeocode: (notifyEnd?: boolean) => void;
  reverseGeocodePoint: (lng: number, lat: number) => Promise<MapValue | undefined>;
  scheduleReverseGeocode: (
    delayMs: number,
    getTarget: () => [number, number] | undefined,
    onResolved: (resolved: MapValue | undefined, coords: [number, number]) => void,
  ) => void;
  onClick?: (payload: { lng: number; lat: number }) => void;
  onMoveEnd?: (payload: { lng: number; lat: number }) => void;
  onZoomEnd?: (payload: { zoom: number }) => void;
  onTilesLoaded?: () => void;
  onLocate?: (payload: LocateResult) => void;
  onLocateError?: (err: MapError) => void;
  onFullscreenChange?: (payload: MapFullscreenChangeEvent) => void;
}

export function useMapEngine(options: UseMapEngineOptions) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<CoreMapInstance | undefined>(undefined);
  const controlsPluginRef = useRef<ControlsPlugin | undefined>(undefined);
  const locateTaskRef = useRef(createLatestTask());
  const aliveRef = useRef(true);
  const [retryTick, setRetryTick] = useState(0);
  const [mapStatus, setMapStatus] = useState<MapStatus>(() => ({
    phase: options.hasEngineSource ? "loading" : "idle",
  }));

  const initialCenter = resolveInitialCenter({
    vendor: options.vendor,
    center: options.center,
    value: options.currentValue,
    defaultValue: options.defaultValue,
    alias: options.alias,
  });
  const actualCameraRef = useRef({
    lng: initialCenter[0],
    lat: initialCenter[1],
    zoom: options.zoom ?? DEFAULT_MAP_ZOOM,
  });

  const latest = useLatest(options);

  useEffect(() => {
    aliveRef.current = true;
    const locateTask = locateTaskRef.current;
    return () => {
      aliveRef.current = false;
      locateTask.cancel(false);
    };
  }, []);

  const updateStatus = useCallback(
    (next: MapStatus) => {
      setMapStatus(next);
      latest.current.onStatus(next);
    },
    [latest],
  );

  const panMapTo = useCallback(
    (lng: number, lat: number, targetZoom?: number) => {
      actualCameraRef.current = {
        lng,
        lat,
        zoom:
          typeof targetZoom === "number" && Number.isFinite(targetZoom)
            ? targetZoom
            : actualCameraRef.current.zoom,
      };
      const map = mapInstanceRef.current;
      if (!map) return;
      latest.current.cancelGeocode(true);
      map.setCamera({
        center: [lng, lat],
        ...(typeof targetZoom === "number" && Number.isFinite(targetZoom) ? { zoom: targetZoom } : {}),
        animate: false,
      });
    },
    [latest],
  );

  useEffect(() => {
    let cancelled = false;
    const locateTask = locateTaskRef.current;
    const cancelGeocode = latest.current.cancelGeocode;
    const unsubs: Unsubscribe[] = [];
    let localMap: CoreMapInstance | undefined;

    const run = async () => {
      const st = latest.current;
      if (!st.hasEngineSource) {
        updateStatus({ phase: "idle" });
        if (!cancelled) await latest.current.onAfterInit();
        return;
      }
      if (!canvasRef.current) return;
      const startedAt = Date.now();
      updateStatus({ phase: "loading" });

      try {
        const provider =
          st.provider ??
          (await loadBuiltinProvider(st.vendor as BuiltinVendorId, {
            apiKey: st.apiKey ?? "",
            securityJsCode: st.securityJsCode,
            serviceHost: st.serviceHost,
            mapId: st.mapId,
            sdkUrl: st.sdkUrl,
            plugins: st.plugins,
            language: st.language,
            region: st.region,
            loader: st.loader,
          }));
        if (cancelled || !aliveRef.current || !canvasRef.current) return;
        await waitForStableCanvasBox(canvasRef.current);
        if (cancelled || !aliveRef.current || !canvasRef.current) return;

        const centerCoords = resolveInitialCenter({
          vendor: st.vendor,
          center: st.center,
          value: st.currentValue,
          defaultValue: st.defaultValue,
          alias: st.alias,
        });
        const initialZoom = st.zoom ?? DEFAULT_MAP_ZOOM;
        const plugin = createControlsPlugin(
          toControlsPluginOptions(
            resolveEffectiveMapControls(st.controls, st.disabled, st.readOnly),
            st.loader?.nonce,
          ),
        );
        controlsPluginRef.current = plugin;

        const geocoderConfig: GeocoderConfig | undefined =
          st.geocoder || st.adcodeResolver
            ? {
                handler: st.geocoder
                  ? async (pos, ctx) =>
                      ((await latest.current.geocoder?.(pos.lng, pos.lat, {
                        signal: ctx.signal,
                      })) ?? {}) as Partial<GeocodeResult>
                  : undefined,
                sdk: true,
                adcodeResolver: ctx => latest.current.adcodeResolver?.(ctx),
              }
            : undefined;

        const map = await createMap({
          container: canvasRef.current,
          provider,
          center: centerCoords,
          zoom: initialZoom,
          coordinateType: st.coordinateType,
          dragEnable: !st.disabled,
          zoomEnable: !st.disabled,
          autoResize: true,
          geocoder: geocoderConfig,
          locator: st.locator,
          plugins: [plugin],
        });

        if (cancelled || !aliveRef.current) {
          map.destroy();
          return;
        }
        localMap = map;
        mapInstanceRef.current = map;
        actualCameraRef.current = { lng: centerCoords[0], lat: centerCoords[1], zoom: initialZoom };

        unsubs.push(
          map.on("click", e => latest.current.onClick?.({ lng: e.lng, lat: e.lat })),
          map.on("zoomEnd", e => {
            actualCameraRef.current = { ...actualCameraRef.current, zoom: e.zoom };
            latest.current.onZoomEnd?.({ zoom: e.zoom });
          }),
          map.on("tilesLoaded", () => latest.current.onTilesLoaded?.()),
          map.on("fullscreenChange", e => latest.current.onFullscreenChange?.(e)),
          map.on("locateError", err => {
            latest.current.onLocateError?.(err);
            latest.current.onError(err, "locate");
          }),
          map.on("locate", e => {
            latest.current.onLocate?.(e);
            if (cancelled || !aliveRef.current || latest.current.disabled || latest.current.readOnly) {
              return;
            }
            actualCameraRef.current = { ...actualCameraRef.current, lng: e.lng, lat: e.lat };
            latest.current.cancelGeocode(true);
            void locateTaskRef.current.run(async ({ isCurrent }) => {
              const resolved = await latest.current.reverseGeocodePoint(e.lng, e.lat);
              if (cancelled || !aliveRef.current || !isCurrent()) return;
              const a = latest.current.alias;
              latest.current.commitUserValue(
                resolved ?? { [a.longitude]: e.lng, [a.latitude]: e.lat },
              );
            });
          }),
          map.on("moveEnd", e => {
            if (cancelled || !aliveRef.current || mapInstanceRef.current !== map) return;
            const { lng, lat } = e.center;
            actualCameraRef.current = { lng, lat, zoom: e.zoom };
            latest.current.onMoveEnd?.({ lng, lat });
            if (e.source === "programmatic" || latest.current.disabled || latest.current.readOnly) {
              return;
            }
            if (isSameCoordinate(readCoordinates(latest.current.getDraft(), latest.current.alias), [lng, lat])) {
              return;
            }
            latest.current.scheduleReverseGeocode(
              MOVE_END_GEOCODE_DEBOUNCE_MS,
              () => {
                if (
                  cancelled ||
                  !aliveRef.current ||
                  mapInstanceRef.current !== map ||
                  latest.current.disabled ||
                  latest.current.readOnly
                ) {
                  return undefined;
                }
                const target: [number, number] = [
                  actualCameraRef.current.lng,
                  actualCameraRef.current.lat,
                ];
                return isSameCoordinate(
                  readCoordinates(latest.current.getDraft(), latest.current.alias),
                  target,
                )
                  ? undefined
                  : target;
              },
              (resolved, target) => {
                if (cancelled || !aliveRef.current) return;
                const a = latest.current.alias;
                latest.current.commitUserValue(
                  resolved ?? { [a.longitude]: target[0], [a.latitude]: target[1] },
                );
              },
            );
          }),
        );

        updateStatus({ phase: "ready", duration: Date.now() - startedAt });
        latest.current.onReady();
        if (!cancelled) await latest.current.onAfterInit();
      } catch (error) {
        if (cancelled || !aliveRef.current) return;
        updateStatus({
          phase: "error",
          error: error instanceof Error ? error : new Error(String(error)),
        });
        latest.current.onError(error, "sdk");
      }
    };

    void run();
    return () => {
      cancelled = true;
      locateTask.cancel(false);
      cancelGeocode(false);
      for (const off of unsubs) off();
      controlsPluginRef.current = undefined;
      if (localMap) {
        try {
          localMap.destroy();
        } catch {
          // Ignore teardown errors
        }
      }
      mapInstanceRef.current = undefined;
    };
  }, [options.engineConfigSig, options.provider, options.hasEngineSource, retryTick, latest, updateStatus]);

  useEffect(() => {
    controlsPluginRef.current?.update(
      toControlsPluginOptions(
        resolveEffectiveMapControls(options.controls, options.disabled, options.readOnly),
        options.loader?.nonce,
      ),
    );
    mapInstanceRef.current?.setInteraction({
      dragEnable: !options.disabled,
      zoomEnable: !options.disabled,
    });
  }, [options.controls, options.disabled, options.readOnly, options.loader?.nonce]);

  const centerLng = options.center?.[0];
  const centerLat = options.center?.[1];
  useEffect(() => {
    const targetCenter: [number, number] | undefined =
      typeof centerLng === "number" && typeof centerLat === "number"
        ? [centerLng, centerLat]
        : undefined;
    const diff = diffCamera({ center: targetCenter, zoom: options.zoom }, actualCameraRef.current);
    if (!diff.needsMove) return;
    panMapTo(
      diff.center?.lng ?? actualCameraRef.current.lng,
      diff.center?.lat ?? actualCameraRef.current.lat,
      diff.zoom,
    );
  }, [centerLng, centerLat, options.zoom, panMapTo]);

  const locateMe = useCallback(async () => {
    const st = latest.current;
    if (st.disabled || st.readOnly || !aliveRef.current) return;
    const map = mapInstanceRef.current;
    if (map) {
      try {
        await map.locate();
      } catch {
        // Handled by map 'locateError' subscription
      }
      return;
    }
    await locateTaskRef.current.run(
      async ({ signal, isCurrent }) => {
        const res = await locatePosition({
          locator: latest.current.locator,
          vendor: latest.current.vendor,
          coordinateType: latest.current.coordinateType,
          signal,
        });
        if (!aliveRef.current || !isCurrent()) return;
        panMapTo(res.lng, res.lat);
        const resolved = await latest.current.reverseGeocodePoint(res.lng, res.lat);
        if (!aliveRef.current || !isCurrent()) return;
        const a = latest.current.alias;
        latest.current.commitUserValue(
          resolved ?? { [a.longitude]: res.lng, [a.latitude]: res.lat },
        );
      },
      {
        onError: error => {
          if (aliveRef.current) latest.current.onError(error, "locate");
        },
      },
    );
  }, [latest, panMapTo]);

  const retry = useCallback(async () => {
    setRetryTick(prev => prev + 1);
  }, []);

  return {
    canvasRef,
    mapInstanceRef,
    actualCameraRef,
    mapStatus,
    panMapTo,
    locateMe,
    retry,
  };
}
