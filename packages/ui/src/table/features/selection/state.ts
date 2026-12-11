"use client";
import { useLayoutEffect } from "../../../_utils/use-layout-effect";
import { useMemo, useRef, useState } from "react";
import type {
  TableData,
  TableDataWithRaw,
  TableRowKey,
  TableRowSelection,
} from "../../types";

interface Options {
  rows: readonly TableDataWithRaw[];
  page: number;
  rowSelection?: TableRowSelection;
  selectedKeys?: TableRowKey[];
  defaultSelectedKeys?: TableRowKey[];
  onSelect?: (keys: TableRowKey[], key: TableRowKey, record: TableData) => void;
  onSelectAll?: (checked: boolean) => void;
  onSelectionChange?: (keys: TableRowKey[]) => void;
  onSelectedKeysChange?: (keys: TableRowKey[]) => void;
}
function visit(
  rows: readonly TableDataWithRaw[],
  inspect: (record: TableDataWithRaw) => void,
) {
  for (const record of rows) {
    inspect(record);
    if (record.children) visit(record.children, inspect);
  }
}
export function getLeafKeys(record: TableDataWithRaw) {
  const keys: TableRowKey[] = [];
  visit(record.children ?? [], (item) => {
    if (item.isLeaf) keys.push(item.key);
  });
  return keys;
}
export function selectionStatus(count: number, total: number) {
  return {
    checked: count > 0 && count >= total,
    indeterminate: count > 0 && count < total,
  };
}
export function useRowSelection({
  rows,
  page,
  rowSelection,
  selectedKeys,
  defaultSelectedKeys,
  onSelect,
  onSelectAll,
  onSelectionChange,
  onSelectedKeysChange,
}: Options, readRows?: () => readonly TableDataWithRaw[], readPage?: () => number) {
  const isRadio = rowSelection?.type === "radio";
  const onlyCurrent = Boolean(rowSelection?.onlyCurrent);
  const controlled = selectedKeys ?? rowSelection?.selectedRowKeys;
  const [local, setLocal] = useState(() => ({
    page,
    keys: [...(defaultSelectedKeys ?? rowSelection?.defaultSelectedRowKeys ?? [])],
  }));
  const localRef = useRef(local);
  const settings = useRef({ controlled, onlyCurrent, pageResetPending: false });
  useLayoutEffect(() => {
    settings.current = { controlled, onlyCurrent, pageResetPending: false };
    synchronizePage();
  });
  const selected = controlled ?? (onlyCurrent && local.page !== page ? [] : local.keys);
  const { pageKeys, enabled } = useMemo(() => {
    const pageKeys = new Set<TableRowKey>(),
      enabled: TableRowKey[] = [];
    visit(rows, (row) => {
      pageKeys.add(row.key);
      if (!row.disabled) enabled.push(row.key);
    });
    return { pageKeys, enabled };
  }, [rows]);
  const currentSelectedRowKeys = selected.filter((k) => pageKeys.has(k));
  function readEnabledKeys() {
    const currentRows = readRows?.() ?? rows;
    if (currentRows === rows) return enabled;
    const keys: TableRowKey[] = [];
    visit(currentRows, row => { if (!row.disabled) keys.push(row.key); });
    return keys;
  }
  function merge(current: TableRowKey[], keys: TableRowKey[], checked: boolean) {
    const group = new Set(keys);
    return checked
      ? [...new Set([...current, ...keys])]
      : current.filter((k) => !group.has(k));
  }
  function stage(next: typeof local) {
    localRef.current = next;
    setLocal(next);
  }
  function notifySelection(proposal: typeof local) {
    if (localRef.current !== proposal) return;
    onSelectionChange?.([...proposal.keys]);
    // A listener can start a new selection before the controlled value is published.
    if (localRef.current === proposal) onSelectedKeysChange?.([...proposal.keys]);
  }
  function synchronizePage() {
    const currentPage = readPage?.() ?? page;
    const previous = localRef.current;
    if (previous.page === currentPage) return;
    const reset = settings.current.onlyCurrent;
    if (reset) settings.current.pageResetPending = true;
    const proposal = { page: currentPage, keys: reset ? [] : previous.keys };
    stage(proposal);
    if (reset) notifySelection(proposal);
  }
  function updateSelection(
    resolve: (current: TableRowKey[]) => TableRowKey[],
    notify?: (keys: TableRowKey[]) => void,
  ) {
    // An imperative action can follow a page change before the table renders its rows.
    synchronizePage();
    const current = localRef.current;
    // Use the staged page selection until React commits the caller's controlled value.
    const { controlled, pageResetPending } = settings.current;
    const keys = resolve(pageResetPending ? current.keys : controlled ?? current.keys);
    const proposal = { page: current.page, keys };
    stage(proposal);
    notify?.(keys);
    notifySelection(proposal);
  }
  function handleSelect(checked: boolean, record: TableDataWithRaw) {
    updateSelection(
      current => isRadio ? [record.key] : merge(current, [record.key], checked),
      keys => onSelect?.([...keys], record.key, record.raw),
    );
  }
  function handleSelectAllLeafs(record: TableDataWithRaw, checked: boolean) {
    updateSelection(
      current => merge(current, getLeafKeys(record), checked),
      keys => onSelect?.([...keys], record.key, record.raw),
    );
  }
  function select(key: TableRowKey | TableRowKey[], checked = true) {
    const keys = Array.isArray(key) ? key : [key];
    if (isRadio && checked && !keys.length) return;
    updateSelection(current => isRadio && checked ? keys.slice(0, 1) : merge(current, keys, checked));
  }
  function selectAll(checked = true) {
    if (!isRadio || !checked)
      updateSelection(current => merge(current, readEnabledKeys(), checked));
  }
  function handleSelectAll(checked: boolean) {
    updateSelection(
      current => merge(current, readEnabledKeys(), checked),
      () => onSelectAll?.(checked),
    );
  }
  function clearSelected() {
    updateSelection(() => []);
  }
  const enabledSet = new Set(enabled);
  const headerStatus = selectionStatus(
    currentSelectedRowKeys.filter((k) => enabledSet.has(k)).length,
    enabled.length,
  );
  return {
    isRadio,
    selectedRowKeys: selected,
    currentSelectedRowKeys,
    headerStatus,
    handleSelect,
    handleSelectAll,
    handleSelectAllLeafs,
    select,
    selectAll,
    clearSelected,
  };
}
