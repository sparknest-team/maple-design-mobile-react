import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { useCallback, useMemo, useRef, useState } from "react";
import type { OptionsLoader } from "../utils/use-option-source";
import type { SelectOption } from "../select/options";

export type MentionOptions = readonly SelectOption[] | OptionsLoader<SelectOption>;
const empty: readonly SelectOption[] = [];

export function useMentionSource(options: MentionOptions | undefined, query: string | undefined, delay: number,
  minSearchLength: number, blocked: boolean, onError?: (error: unknown) => void, canLoad?: () => boolean) {
  const loader = typeof options === "function" ? options : undefined;
  const request = useMemo(() => loader && !blocked ? {loader,query,delay,minSearchLength} : undefined,
    [loader,query,delay,minSearchLength,blocked]);
  const loadAllowed = useRef(canLoad);
  useLayoutEffect(() => { loadAllowed.current = canLoad; }, [canLoad]);
  const latest = useRef(onError);
  useLayoutEffect(() => { latest.current = onError; },[onError]);
  const [result,setResult] = useState<{request:typeof request; items:readonly SelectOption[]; loading:boolean}>();
  const lastQuery = useRef("");
  const retry = useRef<() => Promise<void>>(async () => {});
  useLayoutEffect(() => {
    if (!request) return;
    if (request.query !== undefined) lastQuery.current = request.query;
    let active: AbortController | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let alive = true;
    async function load(query: string) {
      if (!alive || !request || query.length < request.minSearchLength || loadAllowed.current?.() === false) return;
      clearTimeout(timer);
      const previous = active;
      const controller = new AbortController();
      active = controller;
      previous?.abort();
      const current = () => alive && active === controller && !controller.signal.aborted && loadAllowed.current?.() !== false;
      if (!current()) return;
      setResult({request,items:empty,loading:true});
      try {
        const items = await request.loader(query,{signal:controller.signal});
        if (!current()) return;
        if (!Array.isArray(items)) throw new TypeError("Mention loader must return an array");
        setResult({request,items,loading:false});
      } catch (error) {
        if (!current()) return;
        setResult({request,items:empty,loading:false});
        notifyService(globalThis.document, latest.current, error);
      } finally {
        if (active === controller) active = undefined;
      }
    }
    retry.current = () => load(lastQuery.current);
    const currentQuery = request.query;
    if (currentQuery !== undefined && currentQuery.length >= request.minSearchLength) {
      if (request.delay > 0) timer = setTimeout(() => void load(currentQuery),request.delay);
      else void load(currentQuery);
    }
    return () => {
      alive = false;
      retry.current = async () => {};
      clearTimeout(timer);
      active?.abort();
      active = undefined;
    };
  },[request]);
  const refresh = useCallback(() => retry.current(),[]);
  return {refresh, remote:!!loader, loading:!!request && (result?.request === request ? result.loading :
    query !== undefined && query.length >= minSearchLength),
    items:typeof options !== "function" ? options ?? empty : request && result?.request === request ? result.items : empty};
}
