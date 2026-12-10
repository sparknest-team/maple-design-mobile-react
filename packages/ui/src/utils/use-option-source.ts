import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { useCallback, useRef, useState } from "react";


type Options<T> = readonly T[];
export type OptionsLoader<T> = (query: string, context: { signal: AbortSignal }) => Options<T> | Promise<Options<T>>;
const empty: readonly never[] = [];

export function useOptionSource<T>(source: Options<T> | OptionsLoader<T> | undefined, blocked: boolean, onError?: (error: unknown) => void, initialQuery?: string) {
  const loader = typeof source === "function" ? source : undefined;
  const [result, setResult] = useState<{ source?: OptionsLoader<T>; options: Options<T>; loading: boolean }>({ options: empty, loading: false });
  const active = useRef<AbortController | null>(null);
  const currentQuery = useRef("");
  const mounted = useRef(false);
  const configuration = useRef({ loader, blocked, onError });
  useLayoutEffect(() => { configuration.current = { loader, blocked, onError }; }, [loader, blocked, onError]);

  const cancel = useCallback(() => {
    const previous = active.current;
    active.current = null;
    previous?.abort();
  }, []);
  const search = useCallback(async (query: string) => {
    if (!mounted.current) return;
    const { loader, blocked } = configuration.current;
    currentQuery.current = query;
    if (!loader || blocked) { cancel(); return; }
    const previous = active.current;
    const request = new AbortController();
    active.current = request;
    // An abort listener can synchronously start a newer search.
    previous?.abort();
    const current = () => mounted.current && active.current === request && !request.signal.aborted;
    if (!current()) return;
    setResult({ source: loader, options: empty, loading: true });
    try {
      const options = await loader(query, { signal: request.signal });
      if (!current()) return;
      if (!Array.isArray(options)) throw new TypeError("Candidate loader must return an array");
      setResult({ source: loader, options, loading: false });
    } catch (error) {
      if (!current()) return;
      setResult({ source: loader, options: empty, loading: false });
      notifyService(globalThis.document, configuration.current.onError, error);
    } finally {
      if (active.current === request) active.current = null;
    }
  }, [cancel]);
  useLayoutEffect(() => {
    mounted.current = true;
    if (loader && !blocked) void search(initialQuery ?? currentQuery.current);
    return () => { mounted.current = false; cancel(); };
  }, [loader, blocked, search, cancel, initialQuery]);

  return {
    options: typeof source !== "function" ? source : result.source === loader && !blocked ? result.options : empty,
    loading: !!loader && !blocked && result.source === loader && result.loading,
    remote: !!loader,
    search,
    refresh: () => search(currentQuery.current),
    syncQuery(query: string) {
      if (currentQuery.current !== query) void search(query);
    },
    cancelSearch(nextQuery?: string) {
      if (nextQuery !== undefined) currentQuery.current = nextQuery;
      cancel();
      if (active.current) return;
      setResult(previous => previous.loading ? { ...previous, loading: false } : previous);
    },
  };
}
