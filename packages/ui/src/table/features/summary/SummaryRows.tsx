"use client";
import {
  Fragment,
  useMemo,
  type HTMLAttributes,
  type ReactNode,
  type TdHTMLAttributes,
} from "react";
import { buildCellSpans, type TableSpanMethod } from "../span/cell-spans";
import {
  DataCell,
  type CellScope,
  type TableCellLayout,
} from "../../render/DataCell";
import { orderPhysicalColumns } from "../../column-direction";
import { getOperationStyle } from "../../render/cell-layout";
import { classes } from "../../render/classes";
import type { TableCellElementRenderer, TableDataWithRaw, TableColumnData, TableRowRenderer } from "../../types";
interface Props {
  layout: TableCellLayout;
  rows: TableDataWithRaw[];
  renderRow?: TableRowRenderer;
  precedingRows?: number;
  spanMethod?: TableSpanMethod;
  headersForSpan: (logicalIndex: number, colSpan: number) => string | undefined;
  renderCell?: (scope: CellScope) => ReactNode;
  renderCellElement?: TableCellElementRenderer;
  cellSlots?: Record<string, (scope: CellScope) => ReactNode>;
  rowClass?:
    | TableColumnData["cellClass"]
    | ((
        row: CellScope["record"],
        index: number,
      ) => TableColumnData["cellClass"]);
  rowEvents?: (row: CellScope["record"]) => HTMLAttributes<HTMLTableRowElement>;
  cellEvents?: (
    row: CellScope["record"],
    column: TableColumnData,
  ) => TdHTMLAttributes<HTMLTableCellElement>;
}
export function SummaryRows({
  layout,
  rows,
  renderRow,
  spanMethod,
  precedingRows,
  headersForSpan,
  renderCell,
  renderCellElement,
  cellSlots,
  rowClass,
  rowEvents,
  cellEvents,
}: Props) {
  const { columns, operations, prefix, direction, mode } = layout;
  const spans = useMemo(
    () => buildCellSpans(rows, columns, operations, true, spanMethod),
    [rows, columns, operations, spanMethod],
  );
  if (!rows.length) return null;
  const cells = orderPhysicalColumns(
    [
      ...operations.map((op, index) => ({
        index,
        fixed: op.fixed ? ("left" as const) : undefined,
      })),
      ...columns.map((column, index) => ({
        index: index + operations.length,
        fixed: column.fixed,
      })),
    ],
    (cell) => cell.fixed,
    direction,
  );
  return (
    <tfoot>
      {rows.map((record, rowIndex) => {
        const props = {
          "aria-rowindex": precedingRows !== undefined && precedingRows >= 0 ? precedingRows + rowIndex + 1 : undefined,
          className: classes(
            prefix + "-tr",
            prefix + "-tr-summary",
            typeof rowClass === "function"
              ? rowClass(record.raw, rowIndex)
              : rowClass,
          ),
          ...rowEvents?.(record.raw),
          children: cells.map(({ index }, physicalIndex) => {
            const span = spans(record, index);
            if (!span) return null;
            const attrs = {
              rowSpan: span.rowSpan > 1 ? span.rowSpan : undefined,
              colSpan: span.colSpan > 1 ? span.colSpan : undefined,
              headers: headersForSpan(physicalIndex, span.colSpan),
            };
            if (index < operations.length) {
              const op = operations[index];
              return (
                <td
                  key={index}
                  data-operation-key={op.name}
                  {...attrs}
                  className={classes(
                    prefix + "-td",
                    prefix + "-operation",
                    op.fixed && prefix + "-col-fixed-left",
                    op.isLastLeftFixed && prefix + "-col-fixed-left-last",
                  )}
                  style={getOperationStyle(
                    op,
                    operations,
                    direction,
                    columns,
                    mode,
                  )}
                />
              );
            }
            const column = columns[index - operations.length];
            return (
              <DataCell
                key={index}
                {...attrs}
                {...cellEvents?.(record.raw, column)}
                {...{ layout, column, record, rowIndex, renderCell, cellSlots }}
                renderCellElement={renderCellElement}
                summary
              />
            );
          }),
        };
        return <Fragment key={rowIndex}>
          {renderRow ? renderRow({ record: record.raw, rowIndex, props }) : <tr {...props} />}
        </Fragment>;
      })}
    </tfoot>
  );
}
