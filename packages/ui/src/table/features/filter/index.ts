"use client";
import { useLayoutEffect } from "../../../_utils/use-layout-effect";
import { useRef, useState } from "react";
import type { Filters } from "../../types";
import { leafColumns } from "../columns";
import { copyFilters } from "./compute";

export type { Filters as TableFilters } from "../../types";
export interface TableFilterColumn {
  children?: TableFilterColumn[];
  dataIndex?: string;
  filterable?: { filteredValue?: string[]; defaultFilteredValue?: string[] };
}
export interface TableFiltersOptions {
  columns: readonly TableFilterColumn[];
  onChange?: (field: string, requested: string[], effective: Filters) => void;
}
function effectiveFilters(
  leaves: TableFilterColumn[],
  local: Filters,
): Filters {
  return Object.fromEntries(
    leaves.flatMap(({ dataIndex, filterable }) => {
      if (!dataIndex) return [];
      const values =
        filterable?.filteredValue ??
        (Object.hasOwn(local, dataIndex) ? local[dataIndex] : undefined);
      return values ? [[dataIndex, values]] : [];
    }),
  );
}
function sameFilters(left: Filters, right: Filters) {
  return (
    Object.keys(left).length === Object.keys(right).length &&
    Object.entries(left).every(
      ([field, values]) =>
        Object.hasOwn(right, field) &&
        values.length === right[field].length &&
        values.every((value, i) => value === right[field][i]),
    )
  );
}
export function useTableFilters({ columns, onChange }: TableFiltersOptions) {
  const leaves = leafColumns(columns);
  const defaults: Filters = Object.fromEntries(
    leaves.flatMap(({ dataIndex, filterable }) =>
      dataIndex && filterable?.defaultFilteredValue
        ? [[dataIndex, [...filterable.defaultFilteredValue]]]
        : [],
    ),
  );
  const [previous, setPrevious] = useState(defaults);
  const [local, setLocal] = useState(defaults);
  if (!sameFilters(previous, defaults)) {
    setPrevious(defaults);
    setLocal(defaults);
  }
  // Requests made in a single event see the preceding request before React commits.
  const pending = useRef(local);
  const revision = useRef(0);
  useLayoutEffect(() => {
    pending.current = local;
  }, [local]);
  function write(next: Filters) {
    pending.current = next;
    setLocal(next);
  }
  function applyFilter(field: string, requested: string[]) {
    const current = ++revision.current;
    const next = {
      ...effectiveFilters(leaves, pending.current),
      [field]: [...requested],
    };
    write(next);
    onChange?.(field, [...requested], copyFilters(effectiveFilters(leaves, next)));
    return current === revision.current;
  }
  function changeMany(reset: boolean, field?: string | string[]) {
    const fields = field ? [field].flat() : [];
    const next: Filters = fields.length ? { ...pending.current } : {};
    for (const { dataIndex, filterable } of leaves) {
      if (
        !dataIndex ||
        !filterable ||
        (fields.length && !fields.includes(dataIndex))
      )
        continue;
      const values = reset ? [...(filterable.defaultFilteredValue ?? [])] : [];
      Object.defineProperty(next, dataIndex, {
        value: values,
        configurable: true,
        writable: true,
        enumerable: true,
      });
      if (!applyFilter(dataIndex, values)) return;
    }
    write(next);
  }
  const filters = effectiveFilters(leaves, local);
  return {
    filters,
    readFilters() {
      if (pending.current === local) return filters;
      const current = effectiveFilters(leaves, pending.current);
      return sameFilters(filters, current) ? filters : current;
    },
    setFilter(field: string, requested: string[]) { applyFilter(field, requested); },
    clearFilters: (field?: string | string[]) => changeMany(false, field),
    resetFilters: (field?: string | string[]) => changeMany(true, field),
  };
}
