"use client";
import { useEffect, useRef, type MouseEvent, type TouchEvent as ReactTouchEvent } from "react";
import type { TableColumnData, TableData } from "../types";

type RowHandler = (record: TableData, event: MouseEvent<HTMLTableRowElement>) => void;
type CellHandler = (record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void;
type RowTouchHandler = (record: TableData, event: TouchEvent) => void;

export interface TableInteractionEvents {
  onRowClick?: RowHandler;
  onRowDoubleClick?: RowHandler;
  onRowContextMenu?: RowHandler;
  onRowTouchStart?: RowTouchHandler;
  onRowTouchEnd?: RowTouchHandler;
  onRowTouchCancel?: RowTouchHandler;
  onCellClick?: CellHandler;
  onCellDoubleClick?: CellHandler;
  onCellContextMenu?: CellHandler;
  onCellMouseEnter?: CellHandler;
  onCellMouseLeave?: CellHandler;
  onHeaderClick?: (column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void;
}

export function useTableEvents(props: TableInteractionEvents) {
  const timers = useRef<Partial<Record<"enter" | "leave", ReturnType<typeof setTimeout>>>>({});
  useEffect(() => {
    const active = timers.current;
    return () => {
      clearTimeout(active.enter);
      clearTimeout(active.leave);
    };
  }, []);
  function hover(
    type: "enter" | "leave",
    handler: CellHandler | undefined,
    record: TableData,
    column: TableColumnData,
    event: MouseEvent<HTMLTableCellElement>,
  ) {
    clearTimeout(timers.current[type]);
    if (handler) timers.current[type] = setTimeout(() => handler(record, column, event), 30);
  }

  return {
    row(record: TableData) {
      return {
        onClick: (event: MouseEvent<HTMLTableRowElement>) => props.onRowClick?.(record, event),
        onDoubleClick: (event: MouseEvent<HTMLTableRowElement>) => props.onRowDoubleClick?.(record, event),
        onContextMenu: (event: MouseEvent<HTMLTableRowElement>) => props.onRowContextMenu?.(record, event),
        onTouchStart: props.onRowTouchStart && ((event: ReactTouchEvent<HTMLTableRowElement>) =>
          props.onRowTouchStart?.(record, event.nativeEvent)),
        onTouchEnd: props.onRowTouchEnd && ((event: ReactTouchEvent<HTMLTableRowElement>) =>
          props.onRowTouchEnd?.(record, event.nativeEvent)),
        onTouchCancel: props.onRowTouchCancel && ((event: ReactTouchEvent<HTMLTableRowElement>) =>
          props.onRowTouchCancel?.(record, event.nativeEvent)),
      };
    },
    cell(record: TableData, column: TableColumnData) {
      return {
        onClick: (event: MouseEvent<HTMLTableCellElement>) => props.onCellClick?.(record, column, event),
        onDoubleClick: (event: MouseEvent<HTMLTableCellElement>) => props.onCellDoubleClick?.(record, column, event),
        onContextMenu: (event: MouseEvent<HTMLTableCellElement>) => props.onCellContextMenu?.(record, column, event),
        onMouseEnter: (event: MouseEvent<HTMLTableCellElement>) => hover("enter", props.onCellMouseEnter, record, column, event),
        onMouseLeave: (event: MouseEvent<HTMLTableCellElement>) => hover("leave", props.onCellMouseLeave, record, column, event),
      };
    },
    header(column: TableColumnData) {
      return (event: MouseEvent<HTMLTableCellElement>) => props.onHeaderClick?.(column, event);
    },
  };
}
