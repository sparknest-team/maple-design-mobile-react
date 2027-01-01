import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import type { MapInstance as CoreMapInstance } from "@sparknest/map-core";
import { DEFAULT_SEARCH_DELAY } from "../core/config";
import { createLatestTask } from "../core/task-runner";
import {
  createDirectCoordinateSuggestion,
  hasMissingScopedFields,
  isDirectCoordinateSuggestion,
  mapPoiItemsToSuggestions,
  mergeScopedPoiFields,
  normalizeSearchSuggestions,
  parseLngLatQuery,
  readCoordinates,
  transformPoiToAlias,
} from "../core/value-model";
import type {
  MapGeocoderHandler,
  MapPoiKey,
  MapSearchLoader,
  MapStatus,
  MapSuggestion,
  MapValue,
} from "../types";
import { useLatest } from "./defaults";

export interface UseMapSearchOptions {
  alias: Record<MapPoiKey, string>;
  scope: MapPoiKey[];
  mapInstanceRef: RefObject<CoreMapInstance | undefined>;
  mapStatus: MapStatus;
  hasEngineSource: boolean;
  disabled: boolean;
  searchDelay: number;
  search?: MapSearchLoader;
  geocoder?: MapGeocoderHandler;
  getDraft: () => MapValue;
  getCameraCenter: () => [number, number];
  panMapTo: (lng: number, lat: number) => void;
  reverseGeocodePoint: (lng: number, lat: number) => Promise<MapValue | undefined>;
  commitUserValue: (nextDraft: MapValue) => void;
  onSearch?: (query: string) => void;
  onError: (error: unknown) => void;
}

export function useMapSearch(options: UseMapSearchOptions) {
  const searchRootRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<MapSuggestion[]>([]);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchExecuted, setSearchExecuted] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const pendingSearchQueryRef = useRef("");
  const taskRef = useRef(createLatestTask());
  const aliveRef = useRef(true);
  const latest = useLatest(options);

  const closeDropdown = useCallback(() => {
    setDropdownOpen(false);
    setActiveSuggestionIndex(-1);
  }, []);

  useEffect(() => {
    aliveRef.current = true;
    const task = taskRef.current;
    return () => {
      aliveRef.current = false;
      task.cancel(false);
    };
  }, []);

  useEffect(() => {
    if (!dropdownOpen || typeof document === "undefined") return;
    const onPointerDown = (event: PointerEvent) => {
      const root = searchRootRef.current;
      if (root && event.target instanceof Node && !root.contains(event.target)) {
        closeDropdown();
      }
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [dropdownOpen, closeDropdown]);

  const executeSearch = useCallback(
    async (rawQuery: string, signal: AbortSignal, isCurrent: () => boolean) => {
      const st = latest.current;
      const query = rawQuery.trim();
      if (!query || st.disabled) {
        setSuggestions([]);
        setActiveSuggestionIndex(-1);
        setSearchExecuted(false);
        return;
      }
      const directCoords = parseLngLatQuery(query);
      if (directCoords) {
        setSuggestions([createDirectCoordinateSuggestion(directCoords)]);
        setActiveSuggestionIndex(0);
        setSearchExecuted(true);
        setDropdownOpen(true);
        return;
      }
      const map = st.mapInstanceRef.current;
      if (!st.search && !map) {
        if (st.hasEngineSource) pendingSearchQueryRef.current = query;
        return;
      }
      pendingSearchQueryRef.current = "";

      if (st.search) {
        const list = await st.search(query, {
          signal,
          center: readCoordinates(st.getDraft(), st.alias) ?? st.getCameraCenter(),
        });
        if (!aliveRef.current || !isCurrent()) return;
        setSuggestions(normalizeSearchSuggestions(list));
      } else if (map) {
        const resp = await map.search(query, { signal });
        if (!aliveRef.current || !isCurrent()) return;
        setSuggestions(mapPoiItemsToSuggestions(resp.items));
      }
      setActiveSuggestionIndex(-1);
      setSearchExecuted(true);
      setDropdownOpen(true);
    },
    [latest],
  );

  const makeSearchHooks = useCallback(
    () => ({
      onStart: () => {
        if (aliveRef.current) setIsSearching(true);
      },
      onError: (error: unknown) => {
        if (!aliveRef.current) return;
        setSuggestions([]);
        setActiveSuggestionIndex(-1);
        setSearchExecuted(true);
        setDropdownOpen(true);
        latest.current.onError(error);
      },
      onFinally: () => {
        if (aliveRef.current) setIsSearching(false);
      },
    }),
    [latest],
  );

  const flushPendingSearch = useCallback(() => {
    const queued = pendingSearchQueryRef.current;
    if (!queued) return;
    pendingSearchQueryRef.current = "";
    void taskRef.current.run(
      ({ signal, isCurrent }) => executeSearch(queued, signal, isCurrent),
      makeSearchHooks(),
    );
  }, [executeSearch, makeSearchHooks]);

  const handleSearchInput = useCallback(
    (nextValue: string | null) => {
      const st = latest.current;
      if (st.disabled) return;
      const text = nextValue ?? "";
      setSearchQuery(text);
      st.onSearch?.(text);
      if (!text.trim()) {
        taskRef.current.cancel(true);
        pendingSearchQueryRef.current = "";
        setSuggestions([]);
        setSearchExecuted(false);
        closeDropdown();
        return;
      }
      const delay = Number.isFinite(st.searchDelay) ? Math.max(0, st.searchDelay) : DEFAULT_SEARCH_DELAY;
      taskRef.current.schedule(
        delay,
        ({ signal, isCurrent }) => executeSearch(text, signal, isCurrent),
        makeSearchHooks(),
      );
    },
    [latest, closeDropdown, executeSearch, makeSearchHooks],
  );

  const selectSuggestion = useCallback(
    async (item: MapSuggestion) => {
      if (latest.current.disabled) return;
      closeDropdown();
      if (item.name) setSearchQuery(item.name);
      const isDirectCoord = isDirectCoordinateSuggestion(item);
      const map = latest.current.mapInstanceRef.current;

      await taskRef.current.run(
        async ({ isCurrent }) => {
          let effective = item;
          if (item.needsDetail && map) {
            const full = await map.resolvePoiDetail({
              id: item.id,
              name: item.name ?? "",
              address: item.address ?? "",
              needsDetail: true,
              raw: item.raw,
            });
            if (!aliveRef.current || !isCurrent()) return;
            effective = {
              ...item,
              ...full,
              longitude: full.location?.lng ?? item.longitude,
              latitude: full.location?.lat ?? item.latitude,
            };
          }
          const st = latest.current;
          let candidate: MapValue = isDirectCoord
            ? {
                [st.alias.longitude]: Number(effective.longitude),
                [st.alias.latitude]: Number(effective.latitude),
              }
            : transformPoiToAlias(effective, st.alias);
          const coords = readCoordinates(candidate, st.alias);
          if (coords) {
            st.panMapTo(coords[0], coords[1]);
            if (
              (isDirectCoord || hasMissingScopedFields(candidate, st.scope, st.alias)) &&
              (st.geocoder || map)
            ) {
              const resolved = await st.reverseGeocodePoint(coords[0], coords[1]);
              if (!aliveRef.current || !isCurrent()) return;
              if (resolved) {
                candidate = mergeScopedPoiFields({
                  target: candidate,
                  origin: resolved,
                  scope: st.scope,
                  alias: st.alias,
                  exclude: ["longitude", "latitude"],
                  onlyMissing: !isDirectCoord,
                });
              }
            }
          } else {
            candidate = mergeScopedPoiFields({
              target: st.getDraft(),
              origin: candidate,
              scope: st.scope,
              alias: st.alias,
            });
          }
          st.commitUserValue(candidate);
        },
        {
          onError: (error) => {
            if (aliveRef.current) latest.current.onError(error);
          },
        },
      );
    },
    [latest, closeDropdown],
  );

  const canSearch = useMemo(() => {
    if (options.disabled) return false;
    if (typeof options.search === "function" || typeof options.geocoder === "function") return true;
    return options.hasEngineSource
      ? options.mapStatus.phase !== "error"
      : options.mapStatus.phase === "ready";
  }, [options.disabled, options.search, options.geocoder, options.hasEngineSource, options.mapStatus.phase]);

  return {
    searchRootRef,
    searchQuery,
    suggestions,
    activeSuggestionIndex,
    setActiveSuggestionIndex,
    dropdownOpen,
    setDropdownOpen,
    searchExecuted,
    isSearching,
    canSearch,
    closeDropdown,
    flushPendingSearch,
    handleSearchInput,
    selectSuggestion,
  };
}
