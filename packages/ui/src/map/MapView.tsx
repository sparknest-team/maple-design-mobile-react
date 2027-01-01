"use client";
import {
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  type CSSProperties,
} from "react";
import { createNamespace } from "@maple-design/shared-react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { Button } from "../button";
import { FormFieldContext } from "../form/context";
import { mapDefaults } from "../locale/defaults/map";
import { useI18n } from "../locale/runtime";
import { MapPoiCard } from "./components/MapPoiCard";
import { MapSearchBar } from "./components/MapSearchBar";
import { DEFAULT_MAP_ZOOM, DEFAULT_SEARCH_DELAY, serializeEngineConfig } from "./core/config";
import {
  dataToScope,
  isMapValueEmpty,
  isSameCoordinate,
  mergeScopedPoiFields,
  needsDisplayBackfill,
  readCoordinates,
  resolvePoiAlias,
  resolvePoiScope,
} from "./core/value-model";
import {
  joinClasses as classes,
  mapDefaultsConfiguration,
  MapGeocodingBusyContext,
  useLatest,
} from "./hooks/defaults";
import { useMapEngine } from "./hooks/use-map-engine";
import { useMapGeocode } from "./hooks/use-map-geocode";
import { useMapSearch } from "./hooks/use-map-search";
import { useMapValue } from "./hooks/use-map-value";
import { mapProps } from "./props";
import type { MapInstance, MapLoadErrorSource, MapProps, MapValue, MapVendor } from "./types";

const { n } = createNamespace("map");

const MAP_CONTROL_THEME_VARS: CSSProperties = {
  "--sparknest-map-control-bg": "color-mix(in srgb, var(--mp-sys-color-surface-overlay) 86%, transparent)",
  "--sparknest-map-control-color": "var(--mp-sys-color-content-primary)",
  "--sparknest-map-control-border": "color-mix(in srgb, var(--mp-sys-color-border-default) 80%, transparent)",
  "--sparknest-map-control-border-width": "var(--mp-sys-border-width)",
  "--sparknest-map-control-radius": "var(--mp-sys-radius-pill)",
  "--sparknest-map-control-hover-bg": "var(--mp-sys-color-state-hover)",
  "--sparknest-map-control-accent": "var(--mp-sys-color-action-primary)",
  "--sparknest-map-control-focus-ring": "var(--mp-sys-focus-ring-color, var(--mp-sys-color-action-primary))",
  "--sparknest-map-control-danger": "var(--mp-sys-color-content-danger, #ef4444)",
  "--sparknest-map-control-shadow": "var(--mp-sys-shadow-md)",
  "--sparknest-map-control-font-family": "var(--mp-sys-font-family)",
} as CSSProperties;

function CenterAnchorSvg({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" aria-hidden="true">
      <circle cx="6" cy="6" r="5" fill="currentColor" fillOpacity="0.22" />
      <circle cx="6" cy="6" r="2.5" fill="currentColor" />
    </svg>
  );
}

const MapViewControl = forwardRef<MapInstance, MapProps>(function MapView(
  {
    value: controlledValue,
    defaultValue,
    vendor,
    provider,
    apiKey,
    securityJsCode,
    serviceHost,
    mapId,
    sdkUrl,
    plugins,
    language,
    region,
    coordinateType,
    adcodeResolver,
    locator,
    loader,
    search,
    geocoder,
    searchDelay = DEFAULT_SEARCH_DELAY,
    fields,
    fieldNames,
    center,
    zoom = DEFAULT_MAP_ZOOM,
    searchable = true,
    showName = true,
    controls,
    showEditButton = false,
    showTips = true,
    disabled: explicitDisabled,
    readOnly: explicitReadOnly,
    popupContainer,
    onChange,
    onInit,
    onStatusChange,
    onSearch,
    onLoadError,
    onClick,
    onMoveEnd,
    onZoomEnd,
    onTilesLoaded,
    onLocate,
    onLocateError,
    onFullscreenChange,
    className,
    style,
    ...attrs
  },
  ref,
) {
  const { t } = useI18n(mapDefaults);
  const notifyGeocoding = useContext(MapGeocodingBusyContext);
  const formSettings = useContext(FormFieldContext);

  const mergedDisabled = Boolean(explicitDisabled ?? formSettings.disabled);
  const mergedReadonly = Boolean(explicitReadOnly ?? formSettings.readOnly);
  const alias = useMemo(() => resolvePoiAlias(fieldNames), [fieldNames]);
  const scope = useMemo(() => resolvePoiScope(fields), [fields]);
  const effectiveVendor: MapVendor = vendor ?? "amap";
  const hasEngineSource = Boolean((apiKey && apiKey.trim()) || provider);
  const engineConfigSig = useMemo(
    () =>
      serializeEngineConfig({
        vendor: effectiveVendor,
        apiKey,
        securityJsCode,
        serviceHost,
        mapId,
        sdkUrl,
        plugins,
        language,
        region,
        coordinateType,
        loader,
      }),
    [effectiveVendor, apiKey, securityJsCode, serviceHost, mapId, sdkUrl, plugins, language, region, coordinateType, loader],
  );

  const valueState = useMapValue({
    componentName: "Map",
    controlledValue,
    defaultValue,
    scope,
    alias,
    hasOnChange: onChange !== undefined,
    disabled: mergedDisabled,
    readOnly: mergedReadonly,
    syncDraftOnControlledChange: true,
    cloneInitial: val => ({ ...val }),
  });

  const prevControlledCoordsRef = useRef<[number, number] | undefined>(
    readCoordinates(controlledValue, alias),
  );
  const callbacks = useLatest({
    onChange,
    onInit,
    onStatusChange,
    onLoadError,
    formNotify: formSettings.notify,
    currentValue: valueState.currentValue,
    alias,
    scope,
  });

  const reportError = (error: unknown, source: MapLoadErrorSource) => {
    callbacks.current.onLoadError?.(error, source);
  };

  const commitUserValue = (nextDraft: MapValue) => {
    const committed = valueState.buildCommit(nextDraft);
    valueState.commitLocal(committed.value);
    prevControlledCoordsRef.current = readCoordinates(committed.value, callbacks.current.alias);
    callbacks.current.onChange?.(committed.scoped, committed.full);
    callbacks.current.formNotify?.("change");
  };

  const engineHolderRef = useRef<ReturnType<typeof useMapEngine> | undefined>(undefined);
  const searchHolderRef = useRef<ReturnType<typeof useMapSearch> | undefined>(undefined);

  const geocode = useMapGeocode({
    alias,
    scope,
    vendor: effectiveVendor,
    geocoder,
    adcodeResolver,
    showName: Boolean(showName),
    getMap: () => engineHolderRef.current?.mapInstanceRef.current,
    notifyBusy: notifyGeocoding,
    onError: error => reportError(error, "geocoder"),
  });

  const backfillIfNeeded = () =>
    geocode.resolveDisplayBackfill(
      callbacks.current.currentValue,
      resolved => {
        const merged = mergeScopedPoiFields({
          target: valueState.draftRef.current,
          origin: resolved,
          scope: callbacks.current.scope,
          alias: callbacks.current.alias,
          exclude: ["longitude", "latitude"],
          onlyMissing: true,
        });
        valueState.updateDraft(merged);
      },
      () => callbacks.current.currentValue,
    );

  const engine = useMapEngine({
    alias,
    vendor: effectiveVendor,
    provider,
    apiKey,
    securityJsCode,
    serviceHost,
    mapId,
    sdkUrl,
    plugins,
    language,
    region,
    coordinateType,
    loader,
    geocoder,
    adcodeResolver,
    locator,
    controls,
    center,
    zoom,
    currentValue: valueState.currentValue,
    defaultValue,
    hasEngineSource,
    engineConfigSig,
    disabled: mergedDisabled,
    readOnly: mergedReadonly,
    getDraft: () => valueState.draftRef.current,
    onStatus: status => callbacks.current.onStatusChange?.(status),
    onError: reportError,
    onReady: () => searchHolderRef.current?.flushPendingSearch(),
    onAfterInit: async () => {
      const snap = dataToScope({
        origin: callbacks.current.currentValue,
        scope: callbacks.current.scope,
        alias: callbacks.current.alias,
      });
      await backfillIfNeeded();
      callbacks.current.onInit?.(snap, { ...valueState.draftRef.current });
    },
    commitUserValue,
    cancelGeocode: geocode.cancel,
    reverseGeocodePoint: geocode.reverseGeocodePoint,
    scheduleReverseGeocode: geocode.scheduleReverseGeocode,
    onClick,
    onMoveEnd,
    onZoomEnd,
    onTilesLoaded,
    onLocate,
    onLocateError,
    onFullscreenChange,
  });

  const searchState = useMapSearch({
    alias,
    scope,
    mapInstanceRef: engine.mapInstanceRef,
    mapStatus: engine.mapStatus,
    hasEngineSource,
    disabled: mergedDisabled || mergedReadonly,
    searchDelay,
    search,
    geocoder,
    getDraft: () => valueState.draftRef.current,
    getCameraCenter: () => [engine.actualCameraRef.current.lng, engine.actualCameraRef.current.lat],
    panMapTo: engine.panMapTo,
    reverseGeocodePoint: geocode.reverseGeocodePoint,
    commitUserValue,
    onSearch,
    onError: error => reportError(error, "search"),
  });

  useEffect(() => {
    engineHolderRef.current = engine;
    searchHolderRef.current = searchState;
  });

  useEffect(() => {
    if (!valueState.isControlled) return;
    const nextCoords = readCoordinates(controlledValue, alias);
    const prevCoords = prevControlledCoordsRef.current;
    prevControlledCoordsRef.current = nextCoords;
    if (!nextCoords) {
      if (prevCoords) {
        engine.panMapTo(engine.actualCameraRef.current.lng, engine.actualCameraRef.current.lat);
      }
      return;
    }
    if (isSameCoordinate(nextCoords, prevCoords)) return;
    const cam: [number, number] = [engine.actualCameraRef.current.lng, engine.actualCameraRef.current.lat];
    if (!isSameCoordinate(nextCoords, cam)) engine.panMapTo(nextCoords[0], nextCoords[1]);
    if (needsDisplayBackfill(controlledValue, scope, alias, Boolean(showName))) {
      void backfillIfNeeded();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controlledValue, valueState.isControlled, alias, scope, showName, engine.panMapTo]);

  useImperativeHandle(
    ref,
    () => ({
      getMap: () => engine.mapInstanceRef.current,
      retry: engine.retry,
      locate: engine.locateMe,
    }),
    [engine.mapInstanceRef, engine.retry, engine.locateMe],
  );

  const draft = valueState.draftState;
  const poiName = String(draft[alias.name] ?? "").trim();
  const poiAddress = String(draft[alias.address] ?? "").trim();
  const coords = readCoordinates(draft, alias);
  const hasSelection = !isMapValueEmpty(draft, alias);
  const displayAddress = hasSelection
    ? poiAddress || (coords ? `${coords[0]}, ${coords[1]}` : !showName ? poiName : "")
    : t("common.placeholderSelect");
  const canEditAddress = Boolean(hasSelection && showEditButton && !mergedDisabled && !mergedReadonly);
  const phase = engine.mapStatus.phase;

  return (
    <FormFieldContext.Provider value={{}}>
      <div
        {...attrs}
        className={classes(
          n(),
          [mergedDisabled, n("--disabled")],
          [mergedReadonly, n("--readonly")],
          [phase === "idle", n("--local")],
          [phase === "error", n("--error")],
          className,
        )}
        style={{ ...MAP_CONTROL_THEME_VARS, ...style }}
      >
        {showTips ? <div className={n("tips")}>{t("map.dragAndSelectTips")}</div> : null}
        <div className={n("viewport")}>
          {searchable && phase !== "error" ? (
            <MapSearchBar
              n={n}
              classes={classes}
              rootRef={searchState.searchRootRef}
              query={searchState.searchQuery}
              placeholder={t("map.searchPlaceholder")}
              emptyText={t("map.noData")}
              disabled={!searchState.canSearch}
              loading={searchState.isSearching}
              dropdownOpen={searchState.dropdownOpen}
              searchExecuted={searchState.searchExecuted}
              suggestions={searchState.suggestions}
              activeIndex={searchState.activeSuggestionIndex}
              onInput={searchState.handleSearchInput}
              onFocus={() => {
                if (
                  searchState.searchQuery.trim() &&
                  (searchState.suggestions.length > 0 || searchState.searchExecuted)
                ) {
                  searchState.setDropdownOpen(true);
                }
              }}
              onClose={searchState.closeDropdown}
              onHover={searchState.setActiveSuggestionIndex}
              onSelect={item => void searchState.selectSuggestion(item)}
            />
          ) : null}

          <CenterAnchorSvg className={n("position-dot")} />

          {phase !== "error" ? (
            <MapPoiCard
              n={n}
              classes={classes}
              hasSelection={hasSelection}
              isGeocoding={geocode.isGeocoding}
              showName={Boolean(showName)}
              showEditDialog={Boolean(showEditButton)}
              poiName={poiName}
              poiAddress={poiAddress}
              displayAddress={displayAddress}
              canEditAddress={canEditAddress}
              editLabel={t("map.editAddress")}
              popupContainer={popupContainer}
              onCommitAddress={addr =>
                commitUserValue({ ...valueState.draftRef.current, [alias.address]: addr })
              }
            />
          ) : null}

          {phase === "error" ? (
            <div className={n("fallback")} role="alert">
              <div className={n("fallback-content")}>
                <span>{t("map.initError")}</span>
                <Button size="sm" onClick={() => void engine.retry()}>
                  {t("map.retry")}
                </Button>
              </div>
            </div>
          ) : phase === "idle" ? (
            <div className={n("local-notice")} role="note">
              {t("map.noSdkTips")}
            </div>
          ) : null}

          <div ref={engine.canvasRef} className={n("canvas")} />
        </div>
      </div>
    </FormFieldContext.Provider>
  );
});

export const MapView = withPropsDefaults<MapProps, MapInstance>(
  MapViewControl,
  mapProps,
  mapDefaultsConfiguration,
);
export default MapView;
