import type {
  TableData,
  TableDataWithRaw,
  TableColumnData,
  Sorter,
  Filters,
} from "../types";
import { matchesRecord, filterTableRows } from "./filter/compute";
import { sortRecords } from "./sort/compute";
import { leafColumns } from "./columns";
import { pageTableRows } from "./pagination/compute";

interface RowOptions {
  data: readonly TableData[];
  columns: readonly TableColumnData[];
  rowKey: string;
  filters: Filters;
  sorter?: Sorter;
  lazy: boolean;
  getLazyChildren: (row: TableData) => TableData[] | undefined;
  hideExpandButtonOnEmpty?: boolean;
  pagination: boolean;
  page: number;
  pageSize: number;
}
export function prepareRows(options: RowOptions) {
  function prepare(record: TableData): TableDataWithRaw {
    const children =
      record.children ??
      (options.lazy && !record.isLeaf
        ? options.getLazyChildren(record)
        : undefined);
    const isLeaf = !children && (!options.lazy || Boolean(record.isLeaf));
    return {
      key: record[options.rowKey],
      raw: record,
      disabled: record.disabled,
      expand: record.expand,
      isLeaf,
      children: children?.map(prepare),
      hasSubtree: children
        ? !options.hideExpandButtonOnEmpty || children.length > 0
        : options.lazy && !isLeaf,
    };
  }
  const columns = new Map(
    leafColumns(options.columns).map((column) => [column.dataIndex, column]),
  );
  const processed = options.data.map(prepare);
  const filtered = Object.keys(options.filters).length
    ? filterTableRows(processed, (row) =>
        matchesRecord(
          row.raw,
          () => options.filters,
          (field) => columns.get(field),
        ),
      )
    : processed;
  const sorted = sortRecords(
    [...filtered],
    options.sorter,
    columns.get(options.sorter?.field ?? ""),
    (row) => row.raw,
  );
  const pageRows = pageTableRows(
    sorted,
    options.pagination,
    options.page,
    options.pageSize,
  );
  return { filtered, sorted, pageRows };
}

export function rawRow(row: TableDataWithRaw): TableData {
  if (!row.children || !row.raw.children) return row.raw;
  const children = row.children.map(rawRow);
  if (
    children.length === row.raw.children.length &&
    children.every((child, i) => child === row.raw.children![i])
  )
    return row.raw;
  return { ...row.raw, children };
}
