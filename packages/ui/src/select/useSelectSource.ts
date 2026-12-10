import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { fieldsetDisablesControl } from "../_utils/use-fieldset-disabled";
import { createContext, useContext, useCallback, useMemo, useRef, useState } from "react";
import { useOptionSource, type OptionsLoader } from "../utils/use-option-source";
import type { SelectOption } from "./options";

export type SelectOptionsLoader = OptionsLoader<SelectOption>;
/** A composite field that owns the backing request for this Select's resolved options. */
export const SelectLoaderContext = createContext<{
  options: readonly SelectOption[];
  loader: object;
  cancelActiveSearch: () => void;
  cancelInteractiveSearch?: () => void;
  search: (query: string) => Promise<void>;
  refresh: () => Promise<void>;
} | undefined>(undefined);
interface SourceSettings {
  options?: readonly SelectOption[] | SelectOptionsLoader;
  disabled?: boolean;
  readPretty?: boolean;
  readOnly?: boolean;
  open: boolean;
  pending?: boolean;
  reference?: HTMLElement | null;
  disabledByFieldset?: boolean;
  searchDelay?: number;
  retryQueuedQuery?: boolean;
  onSearch?: (query: string) => void;
  onLoadError?: (error: unknown) => void;
}

export function useSelectSource(settings: SourceSettings) {
  const { options, disabled, readPretty, readOnly, open, pending, searchDelay = 500, retryQueuedQuery, onSearch, onLoadError } = settings;
  const source = useOptionSource(options, !!(disabled || readPretty), onLoadError);
  const eligible = open && !disabled && !readPretty && !readOnly && !pending;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const generation = useRef(0);
  const mounted = useRef(false);
  const latest = useRef({ source, onSearch, eligible });
  const loader = typeof options === "function" ? options : undefined;
  const owner = useContext(SelectLoaderContext);
  const parent = owner?.options === options ? owner : undefined;
  const cancelInteractiveSearch = parent?.cancelInteractiveSearch;
  const {reference, disabledByFieldset} = settings;
  const currentReference = useRef(reference);
  useLayoutEffect(() => { currentReference.current = reference; }, [reference]);
  useLayoutEffect(() => {
    if (disabledByFieldset) cancelInteractiveSearch?.();
  }, [disabledByFieldset, cancelInteractiveSearch]);
  const parentLoader = parent?.loader;
  const refreshParent = parent?.refresh;
  const session = useMemo(() => ({ eligible, loader, parentLoader }), [eligible, loader, parentLoader]);
  const [scheduled, setScheduled] = useState<typeof session>();

  useLayoutEffect(() => { latest.current = { source, onSearch, eligible }; });
  useLayoutEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      generation.current += 1;
      if (timer.current !== undefined) {
        clearTimeout(timer.current);
        timer.current = undefined;
        setScheduled(undefined);
      }
    };
  }, [session]);

  function schedule(query: string) {
    const canSearch = () => latest.current.eligible && !fieldsetDisablesControl(currentReference.current ?? null);
    if (!mounted.current || !canSearch()) return;
    const ticket = ++generation.current;
    clearTimeout(timer.current);
    timer.current = undefined;
    if (source.remote) source.cancelSearch(retryQueuedQuery ? query : undefined);
    else if (parentLoader) owner?.cancelActiveSearch();
    // Aborting a request can synchronously schedule a replacement or close the menu.
    if (ticket !== generation.current) return;
    setScheduled(session);
    async function run() {
      if (ticket !== generation.current) return;
      timer.current = undefined;
      setScheduled(undefined);
      if (!canSearch()) return;
      notifyService(globalThis.document, latest.current.onSearch, query);
      if (ticket !== generation.current || !canSearch()) return;
      if (parentLoader) await owner?.search(query);
      else await latest.current.source.search(query);
    }
    timer.current = setTimeout(run, searchDelay);
  }
  const cancelQueuedSearch = useCallback(() => {
    generation.current += 1;
    clearTimeout(timer.current);
    timer.current = undefined;
    setScheduled(undefined);
  }, []);
  const refresh = useCallback(async (allowLocal = true) => {
    if (!mounted.current) return;
    if (refreshParent) {
      cancelQueuedSearch();
      await refreshParent();
      return;
    }
    if (!allowLocal || fieldsetDisablesControl(currentReference.current ?? null)) return;
    if (retryQueuedQuery && timer.current !== undefined) cancelQueuedSearch();
    await latest.current.source.refresh();
  }, [retryQueuedQuery, cancelQueuedSearch, refreshParent]);
  const resetQuery = useCallback((query: string) => {
    if (!mounted.current) return;
    cancelQueuedSearch();
    void latest.current.source.search(query);
  }, [cancelQueuedSearch]);
  const syncQuery = useCallback((query: string) => {
    if (!mounted.current) return;
    if (timer.current !== undefined) resetQuery(query);
    else latest.current.source.syncQuery(query);
  }, [resetQuery]);
  return { options: source.options, remote: source.remote, loading: source.loading || (scheduled === session && (source.remote || !!parentLoader)),
    refresh, schedule, resetQuery, syncQuery };
}
