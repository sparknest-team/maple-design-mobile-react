import { useState } from "react";
import type { TableRowRenderer } from "@maple-design/ui-react/table";

const columns = [{ title: "库位", dataIndex: "label" }, { title: "件数", dataIndex: "units" }];
const data = [
  { key: "north", label: "北区", units: 12 },
  { key: "south", label: "南区", units: 8 },
];
const renderRow: TableRowRenderer = ({ record, props }) => <tr {...props}
  data-inventory-row={record.key}
  style={record.key === "south" ? { background: "#edf6ff", color: "#183654" } : undefined} />;

export default function CustomInventoryRow() {
  const [selected, setSelected] = useState("");
  return <section>
    <MpTable data={data} columns={columns} pagination={false} rowSelection={{}}
      summary={() => [{ key: "total", label: "合计", units: 20 }]}
      renderRow={renderRow} onRowClick={record => setSelected(String(record.label))} />
    <output>最后查看 {selected || "—"}</output>
  </section>;
}
