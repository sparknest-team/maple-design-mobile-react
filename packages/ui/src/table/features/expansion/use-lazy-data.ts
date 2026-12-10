"use client";
import { useLayoutEffect } from "../../../_utils/use-layout-effect";
import {
  useCallback,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import type { TableData, TableRowKey } from "../../types";

export type TableLoadMore = (
  record: TableData,
  done: (children?: TableData[]) => void,
) => void;
interface CacheEntry {
  key: TableRowKey;
  children: TableData[];
}
export function useLazyData(
  data: readonly TableData[],
  rowKey: string,
  loadMore?: TableLoadMore,
) {
  const cache = useMemo(
    () => ({ rowKey, loadMore, records: new WeakMap<TableData, CacheEntry>() }),
    [rowKey, loadMore],
  );
  const [revision, invalidate] = useReducer((n) => n + 1, 0);
  const current = useRef<{
    data: readonly TableData[];
    cache: typeof cache;
  } | null>(null);
  useLayoutEffect(() => {
    current.current = { data, cache };
    return () => {
      current.current = null;
    };
  }, [data, cache]);
  const getLazyChildren = useCallback(
    (record: TableData) => {
      const entry = cache.records.get(record);
      return entry && entry.key === record[rowKey] ? entry.children : undefined;
    },
    [cache, rowKey],
  );
  const add = useCallback(
    (record: TableData, key: TableRowKey, children: TableData[]) => {
      const owner = current.current;
      if (!owner || owner.cache !== cache || record[rowKey] !== key) return;
      const remaining = [...owner.data],
        seen = new Set<TableData>();
      while (remaining.length) {
        const item = remaining.pop()!;
        if (item === record) {
          owner.cache.records.set(record, { key, children });
          invalidate();
          return;
        }
        if (seen.has(item)) continue;
        seen.add(item);
        const descendants = item.children ?? getLazyChildren(item);
        if (descendants) for (const child of descendants) remaining.push(child);
      }
    },
    [cache, rowKey, getLazyChildren],
  );
  return { revision, getLazyChildren, add, loadMore };
}

export function useCellLoad(
  raw: TableData,
  key: TableRowKey,
  isLeaf: boolean | undefined,
  children: TableData[] | undefined,
  owner: ReturnType<typeof useLazyData>,
) {
  const { add, loadMore } = owner;
  const binding = useMemo(
    () => ({ raw, key, isLeaf, children, add, loadMore }),
    [raw, key, isLeaf, children, add, loadMore],
  );
  const active = useRef<typeof binding | null>(null);
  const pending = useRef<object | null>(null);
  const [loadingBinding, setLoadingBinding] = useState<typeof binding | null>(
    null,
  );
  useLayoutEffect(() => {
    active.current = binding;
    setLoadingBinding(null);
    return () => {
      active.current = null;
      pending.current = null;
    };
  }, [binding]);
  function load() {
    if (
      active.current !== binding ||
      pending.current ||
      isLeaf ||
      children ||
      !loadMore
    )
      return;
    const token = {};
    pending.current = token;
    setLoadingBinding(binding);
    const done = (result?: TableData[]) => {
      if (active.current !== binding || pending.current !== token) return;
      pending.current = null;
      setLoadingBinding(null);
      if (result !== undefined) add(raw, key, result);
    };
    try {
      const result: unknown = loadMore(raw, done);
      if (result && typeof (result as PromiseLike<unknown>).then === "function")
        return Promise.resolve(result).catch((error) => {
          done();
          throw error;
        });
    } catch (error) {
      done();
      throw error;
    }
  }
  return { isLoading: loadingBinding === binding, load };
}
