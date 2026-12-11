import type { TableColumnData } from "@maple-design/ui-react/table";

const columns: TableColumnData[] = [
  {
    dataIndex: "units",
    title: "每批国际运输的货物数量",
    width: 96,
    ellipsis: true,
    tooltip: true,
    sortable: { sortDirections: ["ascend", "descend"] },
  },
  { dataIndex: "warehouse", title: "仓库" },
];
const rows = [
  { key: "north", units: 18, warehouse: "北区" },
  { key: "south", units: 6, warehouse: "南区" },
];

export default function ClippedHeader() {
  return <MpTable columns={columns} data={rows} pagination={false} columnResizable />;
}
