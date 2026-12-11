import type { TableColumnData } from "@maple-design/ui-react/table";

const columns: TableColumnData[] = [
  {
    dataIndex: "units",
    title: "Units per international shipment",
    width: 112,
    ellipsis: true,
    tooltip: true,
    sortable: { sortDirections: ["ascend", "descend"] },
  },
  { dataIndex: "warehouse", title: "Warehouse" },
];
const rows = [
  { key: "north", units: 18, warehouse: "North" },
  { key: "south", units: 6, warehouse: "South" },
];

export default function ClippedHeader() {
  return <MpTable columns={columns} data={rows} pagination={false} columnResizable />;
}
