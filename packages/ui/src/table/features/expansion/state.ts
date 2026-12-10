"use client";
import { useLayoutEffect } from "../../../_utils/use-layout-effect";
import { useRef, useState } from "react";
import type { TableData, TableRowKey, TableExpandable } from "../../types";

interface ExpansionOptions {
  expandedKeys?: TableRowKey[];
  defaultExpandedKeys?: TableRowKey[];
  defaultExpandAllRows?: boolean;
  expandable?: TableExpandable;
  allRowKeys: TableRowKey[];
  onExpand?: (key: TableRowKey, record: TableData) => void;
  onExpandedChange?: (keys: TableRowKey[]) => void;
  onExpandedKeysChange?: (keys: TableRowKey[]) => void;
}
export function useExpand(options: ExpansionOptions) {
  const [local, setLocal] = useState(() => [
    ...(options.defaultExpandedKeys ??
      options.expandable?.defaultExpandedRowKeys ??
      (options.defaultExpandAllRows || options.expandable?.defaultExpandAllRows
        ? options.allRowKeys
        : [])),
  ]);
  const localRef = useRef(local);
  const controlled =
    options.expandedKeys ?? options.expandable?.expandedRowKeys;
  useLayoutEffect(() => {
    localRef.current = local;
  }, [local]);
  const current = () => controlled ?? localRef.current;
  function publish(
    keys: TableRowKey[],
    selection?: { key: TableRowKey; record: TableData },
  ) {
    localRef.current = keys;
    setLocal(keys);
    if (selection) options.onExpand?.(selection.key, selection.record);
    if (localRef.current !== keys) return;
    options.onExpandedChange?.([...keys]);
    if (localRef.current === keys) options.onExpandedKeysChange?.([...keys]);
  }
  function handleExpand(key: TableRowKey, record: TableData) {
    const keys = current();
    publish(
      keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key],
      { key, record },
    );
  }
  function expand(key: TableRowKey | TableRowKey[], expanded = true) {
    const selected = Array.isArray(key) ? key : [key];
    const keys = current();
    publish(
      expanded
        ? [...new Set([...keys, ...selected])]
        : keys.filter((k) => !selected.includes(k)),
    );
  }
  function expandAll(expanded = true) {
    publish(expanded ? [...options.allRowKeys] : []);
  }
  return {
    expandedRowKeys: controlled ?? local,
    handleExpand,
    expand,
    expandAll,
  };
}
