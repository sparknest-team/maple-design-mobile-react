"use client";
import { forwardRef, type ReactNode, type TdHTMLAttributes } from "react";
import { Ellipsis } from "../../ellipsis";
import { getColumnLayoutKey, isTableExtraColumn } from "../extra-column";
import { getValueByPath } from "../value-by-path";
import { getFixedCls, getStyle } from "./cell-layout";
import { classes } from "./classes";
import type {
  TableColumnData,
  TableOperationColumn,
  TableDataWithRaw,
  TableCellElementRenderer,
} from "../types";
export interface CellScope {
  record: TableDataWithRaw["raw"];
  column: TableColumnData;
  rowIndex: number;
}
export interface TableCellLayout {
  prefix: string;
  direction: "ltr" | "rtl";
  mode: "auto" | "fixed";
  columns: TableColumnData[];
  operations: TableOperationColumn[];
}
interface DataCellProps extends Omit<
  TdHTMLAttributes<HTMLTableCellElement>,
  "prefix"
> {
  layout: TableCellLayout;
  column: TableColumnData;
  record: TableDataWithRaw;
  rowIndex: number;
  summary?: boolean;
  sorted?: boolean;
  resizing?: boolean;
  indent?: number;
  expandButton?: ReactNode;
  fixedExpandWidth?: number;
  renderCell?: (scope: CellScope) => ReactNode;
  renderCellElement?: TableCellElementRenderer;
  cellSlots?: Record<string, (scope: CellScope) => ReactNode>;
}
export const DataCell = forwardRef<HTMLTableCellElement, DataCellProps>(function DataCell({
  layout,
  column,
  record,
  rowIndex,
  summary,
  sorted,
  resizing,
  indent,
  expandButton,
  fixedExpandWidth,
  renderCell,
  renderCellElement,
  cellSlots,
  style,
  className,
  children,
  ...attrs
}, ref) {
  const { prefix, columns, operations, mode, direction } = layout;
  const customClass = summary ? column.summaryCellClass : column.bodyCellClass;
  const customStyle = summary ? column.summaryCellStyle : column.bodyCellStyle;
  const named = column.slotName ? cellSlots?.[column.slotName] : undefined;
  const render =
    renderCell ??
    column.slots?.cell ??
    (isTableExtraColumn(column) ? named : undefined) ??
    column.render ??
    named;
  const scope = { record: record.raw, column, rowIndex };
  const content =
    children !== undefined
      ? children
      : render
        ? render(scope)
        : String(getValueByPath(record.raw, column.dataIndex ?? "") ?? "");
  const key = getColumnLayoutKey(column);
  const props = {
    ...attrs,
    ref,
    "data-column-key": column.dataIndex,
    "data-column-layout-key": key !== column.dataIndex ? key : undefined,
    className: classes(
      prefix + "-td",
      sorted && prefix + "-col-sorted",
      resizing && prefix + "-td-resizing",
      getFixedCls(
        prefix,
        column,
        direction === "rtl" && operations.some((op) => op.fixed),
      ),
      column.cellClass,
      typeof customClass === "function"
        ? customClass(record.raw)
        : customClass,
      className,
    ),
    style: {
      ...getStyle(
        column,
        { dataColumns: columns, operations },
        mode,
        direction,
      ),
      ...column.cellStyle,
      ...(typeof customStyle === "function"
        ? customStyle(record.raw)
        : customStyle),
      ...style,
    },
    children: (
      <span
        className={classes(
          prefix + "-cell",
          prefix + "-cell-align-" + (column.align ?? "start"),
          fixedExpandWidth !== undefined && prefix + "-cell-fixed-expand",
          expandButton != null && prefix + "-cell-expand-icon",
        )}
        style={fixedExpandWidth ? { width: fixedExpandWidth } : undefined}
      >
        {Boolean(indent && indent > 0) && (
          <span style={{ paddingInlineStart: indent }} />
        )}
        {expandButton != null && (
          <span className={prefix + "-cell-inline-icon"}>{expandButton}</span>
        )}
        {column.ellipsis && column.tooltip ? (
          <Ellipsis className={prefix + "-td-content"} tooltip={column.tooltip}>
            {content}
          </Ellipsis>
        ) : (
          <span
            className={classes(
              prefix + "-td-content",
              column.ellipsis && prefix + "-text-ellipsis",
            )}
          >
            {content}
          </span>
        )}
      </span>
    ),
  };
  return renderCellElement ? renderCellElement({ ...scope, props }) : <td {...props} />;
});
