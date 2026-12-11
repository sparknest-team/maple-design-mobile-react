import type {
  TableColumnData,
  TableOperationColumn,
  TableDataWithRaw,
  TableData,
} from "../../types";
export type TableSpanMethod = (scope: {
  record: TableData;
  column: TableColumnData | TableOperationColumn;
  rowIndex: number;
  columnIndex: number;
}) => { rowspan?: number; colspan?: number } | void;
interface Span {
  rowSpan: number;
  colSpan: number;
}
const single: Span = { rowSpan: 1, colSpan: 1 };

/** Resolve spans within each sibling list. Physical column indices always include operations. */
export function buildCellSpans(
  rows: readonly TableDataWithRaw[],
  columns: readonly TableColumnData[],
  operations: readonly TableOperationColumn[],
  includeOperations: boolean,
  method?: TableSpanMethod,
) {
  const byRow = new WeakMap<TableDataWithRaw, Map<number, Span | null>>();
  const ranges: {start:number; end:number}[] = [];
  const participating = includeOperations
    ? [...operations, ...columns]
    : columns;
  const offset = includeOperations ? 0 : operations.length;
  function put(row: TableDataWithRaw, column: number, span: Span | null) {
    let cells = byRow.get(row);
    if (!cells) {
      cells = new Map();
      byRow.set(row, cells);
    }
    if (!cells.has(column) || span === null) cells.set(column, span);
  }
  function visit(
    siblings: readonly TableDataWithRaw[],
    spanMethod: TableSpanMethod,
  ) {
    siblings.forEach((row, rowIndex) => {
      if (row.hasSubtree && row.children?.length)
        visit(row.children, spanMethod);
      participating.forEach((column, columnIndex) => {
        const { rowspan = 1, colspan = 1 } =
          spanMethod({ record: row.raw, column, rowIndex, columnIndex }) ?? {};
        if (!(rowspan > 1 || colspan > 1)) return;
        put(row, columnIndex + offset, { rowSpan: rowspan, colSpan: colspan });
        const endRow = Math.min(
          siblings.length,
          rowIndex + Math.trunc(rowspan),
        );
        if (siblings === rows && endRow > rowIndex + 1) {
          const last = ranges.at(-1);
          if (last && rowIndex < last.end) last.end = Math.max(last.end, endRow);
          else ranges.push({start: rowIndex, end: endRow});
        }
        const endCol = Math.min(
          participating.length,
          columnIndex + Math.trunc(colspan),
        );
        for (let r = rowIndex; r < endRow; r++)
          for (let c = columnIndex; c < endCol; c++)
            if (r !== rowIndex || c !== columnIndex)
              put(siblings[r], c + offset, null);
      });
    });
  }
  if (method) visit(rows, method);
  // A connected set of top-level row spans must mount in one native tbody.
  const rowGroups = new Map<number, {start:number; end:number}>();
  for (const range of ranges) {
    for (let index = range.start; index < range.end; index++) rowGroups.set(index, range);
  }
  function getSpan(row: TableDataWithRaw, logicalIndex: number): Span | null {
    const value = byRow.get(row)?.get(logicalIndex);
    return value === undefined ? single : value;
  }
  return Object.assign(getSpan, {rowGroups});
}
