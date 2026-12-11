"use client";
import { useLayoutEffect } from "../../../_utils/use-layout-effect";
import { useRef, useState } from "react";
import type { Sorter, TableColumnData } from "../../types";
import { leafColumns } from "../columns";

export type { Sorter as TableSorter } from "../../types";
export type TableSortDirection = Sorter["direction"] | "";
export interface TableSortingOptions {
  columns: readonly TableColumnData[];
  onChange?: (
    field: string,
    direction: TableSortDirection,
    effective: Sorter | undefined,
  ) => void;
}
function effectiveSorter(
  columns: TableColumnData[],
  local?: Sorter,
): Sorter | undefined {
  for (const { dataIndex, sortable } of columns) {
    if (!dataIndex || !sortable) continue;
    const direction =
      sortable.sortOrder ??
      (local?.field === dataIndex ? local.direction : undefined);
    if (direction) return { field: dataIndex, direction };
  }
}
export function useTableSorting({ columns, onChange }: TableSortingOptions) {
  const leaves = leafColumns(columns);
  let initial: Sorter | undefined;
  for (const { dataIndex, sortable } of leaves) {
    if (dataIndex && sortable?.defaultSortOrder) {
      initial = { field: dataIndex, direction: sortable.defaultSortOrder };
      break;
    }
  }
  const [previous, setPrevious] = useState(initial);
  const [local, setLocal] = useState(initial);
  if (
    previous?.field !== initial?.field ||
    previous?.direction !== initial?.direction
  ) {
    setPrevious(initial);
    setLocal(initial);
  }
  const pending = useRef(local);
  const revision = useRef(0);
  useLayoutEffect(() => { pending.current = local; }, [local]);
  function write(next: Sorter | undefined) {
    pending.current = next;
    setLocal(next);
  }
  function applySorter(field: string, direction: TableSortDirection) {
    const current = ++revision.current;
    const next = direction ? { field, direction } : undefined;
    write(next);
    onChange?.(field, direction, effectiveSorter(leaves, next));
    return current === revision.current;
  }
  function changeAll(reset: boolean) {
    for (const { dataIndex, sortable } of leaves) {
      if (!dataIndex || !sortable) continue;
      const direction = reset ? sortable.defaultSortOrder ?? "" : "";
      if (!applySorter(dataIndex, direction)) return;
    }
    if (reset) write(initial);
  }
  return {
    sorter: effectiveSorter(leaves, local),
    readSorter: () => effectiveSorter(leaves, pending.current),
    setSorter(field: string, direction: TableSortDirection) { applySorter(field, direction); },
    resetSorters: () => changeAll(true),
    clearSorters: () => changeAll(false),
  };
}
