import { useState } from "react";
import type { TableCellElementRenderer } from "@maple-design/ui-react/table";

const data = [
  { key: "north", depot: "北区", units: 20 },
  { key: "south", depot: "南区", units: 10 },
  { key: "west", depot: "西区", units: 5 },
];
const columns = [{ title: "库存", children: [
  { title: "库位", dataIndex: "depot" },
  { title: "件数", dataIndex: "units" },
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
      renderPagination={({ page, onChange }) => <MpButton size="xs" onClick={() => onChange(page === 1 ? 2 : 1)}>
        {page === 1 ? "下一页" : "上一页"}
      </MpButton>}
      summary={({ data: records }) => [{ key: "total", depot: "本页合计", units: records.reduce((sum, record) => sum + Number(record.units), 0) }]}
      renderSummaryCell={({ record, column }) => column.dataIndex === "units"
        ? <strong>{String(record.units)} 件</strong> : record.depot}
      renderCellElement={renderCellElement}
      onCellClick={(record, column) => setCurrent(String(record[column.dataIndex ?? "depot"]))} />
    <output>点击的单元格 {current || "—"}</output>
  </section>;
}
