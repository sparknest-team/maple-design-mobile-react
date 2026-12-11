import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useTableFilters } from "../features/filter";
import { filterTableData } from "../features/filter/client";
import { useTableSorting } from "../features/sort";
import { sortTableData } from "../features/sort/client";
import type { TableColumnData } from "../types";
afterEach(cleanup);
const columns: TableColumnData[] = [
  {
    children: [
      {
        dataIndex: "kind",
        filterable: {
          defaultFilteredValue: ["x"],
          filter: (values, row) => values.includes(row.kind),
        },
      },
      {
        dataIndex: "group",
        filterable: { filter: (values, row) => values.includes(row.group) },
      },
      {
        dataIndex: "scores[0]",
        sortable: {
          sortDirections: ["ascend", "descend"],
          defaultSortOrder: "ascend",
        },
      },
    ],
  },
];
it("composes filtering and stable nested-field sorting without changing the original records", () => {
  const rows = [
    { kind: "x", scores: [3] },
    { kind: "y", scores: [0] },
    { kind: "x", scores: [2] },
    { kind: "x", scores: [2] },
  ];
  const filtered = filterTableData(rows, { kind: ["x"] }, columns);
  const order = { field: "scores[0]", direction: "ascend" } as const;
  const sorted = sortTableData(filtered, order, columns);
  expect(sorted).toEqual([rows[2], rows[3], rows[0]]);
  expect(sorted[1]).toBe(rows[3]);
  expect(filtered[0]).toBe(rows[0]);
  const remote = [
    { dataIndex: order.field, sortable: { sorter: true, sortDirections: [] } },
  ];
  expect(sortTableData(filtered, order, remote)).toEqual(filtered);
});
it("batches filter proposals and keeps controlled columns isolated during targeted resets", () => {
  const onChange = vi.fn();
  const { result, rerender } = renderHook(
    ({ controlled }: { controlled: boolean }) =>
      useTableFilters({
        columns: [
          ...columns,
          {
            dataIndex: "tags",
            filterable: { filteredValue: controlled ? ["fixed"] : undefined },
          },
        ],
        onChange,
      }),
    { initialProps: { controlled: true } },
  );
  act(() => {
    result.current.setFilter("group", ["b"]);
    result.current.setFilter("kind", ["y"]);
    result.current.setFilter("tags", ["proposal"]);
  });
  expect(onChange).toHaveBeenLastCalledWith("tags", ["proposal"], {
    kind: ["y"],
    group: ["b"],
    tags: ["fixed"],
  });
  act(() => result.current.resetFilters("kind"));
  expect(result.current.filters).toEqual({
    kind: ["x"],
    group: ["b"],
    tags: ["fixed"],
  });
  rerender({ controlled: false });
  expect(result.current.filters.tags).toEqual(["proposal"]);
  act(() => result.current.clearFilters());
  expect(result.current.filters).toEqual({ kind: [], group: [], tags: [] });
});
it("preserves local sorting across equivalent columns and resets when the declared default changes", () => {
  const onChange = vi.fn();
  const { result, rerender } = renderHook(
    ({ cols }: { cols: TableColumnData[] }) =>
      useTableSorting({ columns: cols, onChange }),
    { initialProps: { cols: columns } },
  );
  act(() => result.current.setSorter("scores[0]", "descend"));
  rerender({
    cols: structuredClone([
      {
        dataIndex: "scores[0]",
        sortable: {
          sortDirections: ["ascend", "descend"],
          defaultSortOrder: "ascend",
        },
      },
    ]),
  });
  expect(result.current.sorter?.direction).toBe("descend");
  rerender({
    cols: [
      {
        dataIndex: "name",
        sortable: {
          sortDirections: ["descend"],
          defaultSortOrder: "descend",
          sortOrder: "ascend",
        },
      },
    ],
  });
  act(() => result.current.clearSorters());
  expect(onChange).toHaveBeenLastCalledWith("name", "", {
    field: "name",
    direction: "ascend",
  });
});
