"use client";
import { useLayoutEffect } from "../../../_utils/use-layout-effect";
import { useRef, useState, type DragEvent, type HTMLAttributes } from "react";
import type { TableDataWithRaw, TableData } from "../../types";

/** Move inside the current sibling list, keeping the raw rows and all unaffected branches. */
function reorder(
  records: TableDataWithRaw[],
  source: TableData,
  target: TableData,
): TableDataWithRaw[] {
  const from = records.findIndex((row) => row.raw === source);
  if (from >= 0) {
    const to = records.findIndex((row) => row.raw === target);
    if (to < 0 || from === to) return records;
    const next = records.slice();
    next.splice(from, 1);
    next.splice(to, 0, records[from]);
    return next;
  }
  for (let i = 0; i < records.length; i++) {
    const children = records[i].children;
    if (!children) continue;
    const moved = reorder(children, source, target);
    if (moved !== children) {
      const next = records.slice();
      next[i] = { ...records[i], children: moved };
      return next;
    }
  }
  return records;
}
type Session = { source: TableData; target: TableData };
function containsRow(rows: TableDataWithRaw[], record: TableData): boolean {
  return rows.some(row => row.raw === record || (row.children && containsRow(row.children, record)));
}
export function useRowDrag(
  rows: TableDataWithRaw[],
  mode: "row" | "handle" | undefined,
  onDrop?: (rows: TableDataWithRaw[], source: TableData) => void,
  readSortedRows: () => TableDataWithRaw[] = () => rows,
) {
  const [session, setSession] = useState<Session>();
  const latest = useRef<Session | undefined>(undefined);
  function change(next: Session | undefined) {
    latest.current = next;
    setSession(next);
  }
  const [previousMode, setPreviousMode] = useState(mode);
  if (previousMode !== mode) {
    setPreviousMode(mode);
    setSession(undefined);
  }
  useLayoutEffect(() => {
    // Activity preserves render state after disconnecting the gesture handlers.
    setSession(undefined);
    return () => { latest.current = undefined; };
  }, [mode]);
  useLayoutEffect(() => {
    const current = latest.current;
    if (current && (!containsRow(rows, current.source) || !containsRow(rows, current.target))) {
      latest.current = undefined;
      setSession(undefined);
    }
  }, [rows]);
  const targetEvents = (
    record: TableDataWithRaw,
  ): HTMLAttributes<HTMLTableRowElement> =>
    mode
      ? {
          onDragEnter: (e) => {
            const current = latest.current;
            if (!current) return;
            e.preventDefault();
            if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
            if (record.raw !== current.target)
              change({ ...current, target: record.raw });
          },
          onDragOver: (e) => {
            if (latest.current) {
              e.preventDefault();
              if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
            }
          },
          onDrop: (e) => {
            const current = latest.current;
            if (!current) return;
            e.preventDefault();
            change(undefined);
            const sorted = readSortedRows();
            const reordered = reorder(sorted, current.source, current.target);
            if (reordered !== sorted) onDrop?.(reordered, current.source);
          },
        }
      : {};
  const sourceEvents = (
    record: TableDataWithRaw,
    allowed: boolean,
  ): HTMLAttributes<HTMLElement> => ({
    draggable: allowed,
    onDragStart: (e: DragEvent<HTMLElement>) => {
      if (!allowed) return;
      e.stopPropagation();
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
        const td = e.currentTarget;
        if (td.tagName === "TD" && td.parentElement)
          e.dataTransfer.setDragImage?.(td.parentElement, 0, 0);
      }
      change({ source: record.raw, target: record.raw });
    },
    onDragEnd: () => change(undefined),
  });
  function previewRows(nextRows: TableDataWithRaw[], active: Session | undefined) {
    return active && mode
      ? reorder(nextRows, active.source, active.target)
      : nextRows;
  }
  return {
    mode,
    source: session?.source,
    rows: previewRows(rows, session),
    applyDrag: (nextRows: TableDataWithRaw[]) => previewRows(nextRows, latest.current),
    targetEvents,
    sourceEvents,
  };
}
