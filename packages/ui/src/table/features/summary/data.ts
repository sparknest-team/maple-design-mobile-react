import { rawRow } from "../rows";
import type { TableColumnData, TableDataWithRaw, TableData } from "../../types";
import { getValueByPath } from "../../value-by-path";
export type TableSummary =
  | boolean
  | ((scope: { columns: TableColumnData[]; data: TableData[] }) => TableData[]);

/** Only write own properties. Column paths may include ordinary fields named constructor or __proto__. */
function writePath(row: TableData, path: string, value: unknown) {
  const keys = path.replace(/\[(\w+)\]/g, ".$1").split(".");
  if (keys.some((k) => !k)) return;
  let parent = row;
  for (const key of keys.slice(0, -1)) {
    if (!Object.hasOwn(parent, key) || parent[key] === undefined)
      Object.defineProperty(parent, key, {
        value: {},
        enumerable: true,
        configurable: true,
        writable: true,
      });
    if (!parent[key] || typeof parent[key] !== "object") return;
    parent = parent[key];
  }
  Object.defineProperty(parent, keys[keys.length - 1], {
    value,
    enumerable: true,
    configurable: true,
    writable: true,
  });
}
export function buildSummaryRows(
  summary: TableSummary | undefined,
  text: string,
  rowKey: string,
  columns: TableColumnData[],
  page: TableDataWithRaw[],
): TableDataWithRaw[] {
  if (!summary) return [];
  let data: TableData[];
  if (typeof summary === "function")
    data = summary({ columns, data: page.map(rawRow) }) ?? [];
  else {
    const totals: TableData = {};
    columns.forEach(({ dataIndex }, index) => {
      if (!dataIndex) return;
      if (index === 0) {
        writePath(totals, dataIndex, text);
        return;
      }
      let sum = 0;
      for (const { raw } of page) {
        const value = getValueByPath(raw, dataIndex);
        if (value == null) continue;
        if (typeof value !== "number" || Number.isNaN(value)) {
          writePath(totals, dataIndex, "");
          return;
        }
        sum += value;
      }
      writePath(totals, dataIndex, sum);
    });
    data = [totals];
  }
  return data.map((raw) => ({ raw, key: raw[rowKey] }));
}
