import { useState } from "react";
import type { TableRowRenderer } from "@maple-design/ui-react/table";

const columns = [{ title: "Depot", dataIndex: "label" }, { title: "Units", dataIndex: "units" }];
const data = [
  { key: "north", label: "North", units: 12 },
  { key: "south", label: "South", units: 8 },
];
const renderRow: TableRowRenderer = ({ record, props }) => <tr {...props}
  data-inventory-row={record.key}
  style={record.key === "south" ? { background: "#edf6ff", color: "#183654" } : undefined} />;

export default function CustomInventoryRow() {
  const [selected, setSelected] = useState("");
  return <section>
    <MpTable data={data} columns={columns} pagination={false} rowSelection={{}}
      summary={() => [{ key: "total", label: "Total", units: 20 }]}
      renderRow={renderRow} onRowClick={record => setSelected(String(record.label))} />
    <output>Last opened {selected || "—"}</output>
  </section>;
}
