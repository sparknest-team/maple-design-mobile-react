import { useTableFilters } from "@maple-design/ui-react/table/features/filter";
import { filterTableData } from "@maple-design/ui-react/table/features/filter/client";
import { useTableSorting } from "@maple-design/ui-react/table/features/sort";
import { sortTableData } from "@maple-design/ui-react/table/features/sort/client";
import type { TableColumnData } from "@maple-design/ui-react/table";

const depots = [
  { id: "A01", zone: "北区", units: 12 },
  { id: "B01", zone: "南区", units: 8 },
  { id: "C01", zone: "北区", units: 4 },
];

const columns: TableColumnData[] = [
  { dataIndex: "zone", filterable: { filter: (values, row) => values.includes(row.zone) } },
  { dataIndex: "units", sortable: { sortDirections: ["ascend", "descend"] } },
];

export default function HeadlessTableDemo() {
  const { filters, setFilter } = useTableFilters({ columns });
  const { sorter, setSorter } = useTableSorting({ columns });
  const northOnly = filters.zone?.includes("北区") ?? false;
  const visibleDepots = sortTableData(filterTableData(depots, filters, columns), sorter, columns);

  return (
    <section aria-label="筛选和排序配送站">
      <MpCheckbox checked={northOnly}
        onValueChange={next => setFilter("zone", next === true ? ["北区"] : [])}>
        仅显示北区
      </MpCheckbox>
      <table>
        <thead>
          <tr>
            <th scope="col">配送站</th>
            <th scope="col" aria-sort={sorter?.direction === "ascend" ? "ascending" : sorter ? "descending" : "none"}>
              <MpButton size="xs" variant="text" onClick={() => setSorter("units", sorter?.direction === "ascend" ? "descend" : "ascend")}>
                按件数排序
              </MpButton>
            </th>
          </tr>
        </thead>
        <tbody>
          {visibleDepots.map(depot => (
            <tr key={depot.id}>
              <th scope="row">{depot.id} {depot.zone}</th>
              <td>{depot.units}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
