import { useState } from "react";
import type { TableCellElementRenderer } from "@maple-design/ui-react/table";

const data = [
  { key: "north", depot: "North", units: 20 },
  { key: "south", depot: "South", units: 10 },
  { key: "west", depot: "West", units: 5 },
];
const columns = [{ title: "Inventory", children: [
  { title: "Depot", dataIndex: "depot" },
  { title: "Units", dataIndex: "units" },
] }];
const renderCellElement: TableCellElementRenderer = ({ record, column, props }) => (
  <td {...props} data-inventory-cell={record.key + ":" + column.dataIndex}
    style={record.key === "south" && column.dataIndex === "units"
      ? { ...props.style, background: "#edf6ff", color: "#183654" } : props.style} />
);

export default function CustomInventoryCell() {
  const [current, setCurrent] = useState("");
  return <section>
    <MpTable data={data} columns={columns} pagination={{ defaultPageSize: 2 }}
      renderPagination={({ page, onChange }) => <button type="button" onClick={() => onChange(page === 1 ? 2 : 1)}>
        {page === 1 ? "Next page" : "Previous page"}
      </button>}
      summary={({ data: records }) => [{ key: "total", depot: "Page subtotal", units: records.reduce((sum, record) => sum + Number(record.units), 0) }]}
      renderSummaryCell={({ record, column }) => column.dataIndex === "units"
        ? <strong>{String(record.units)} units</strong> : record.depot}
      renderCellElement={renderCellElement}
      onCellClick={(record, column) => setCurrent(String(record[column.dataIndex ?? "depot"]))} />
    <output>Selected cell {current || "—"}</output>
  </section>;
}
