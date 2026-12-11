import { useState } from "react";
import type {
  TableColumnData,
  TableRowKey,
} from "@maple-design/ui-react/table";

const columns: TableColumnData[] = [
  { title: "Order", dataIndex: "key" },
  { title: "Units", dataIndex: "units" },
];
const data = Array.from({ length: 6 }, (_, i) => ({
  key: "PO-" + (101 + i),
  units: i + 1,
  disabled: i === 2,
}));

export default function CrossPageOrders() {
  const [selected, setSelected] = useState<TableRowKey[]>([]);
  const [single, setSingle] = useState(false);
  return (
    <>
      <MpCheckbox
        checked={single}
        editMode="direct"
        onValueChange={(value) => {
          setSingle(value === true);
          setSelected([]);
        }}
      >
        Single selection
      </MpCheckbox>
      <MpTable
        data={data}
        columns={columns}
        selectedKeys={selected}
        onSelectedKeysChange={setSelected}
        rowSelection={{
          type: single ? "radio" : "checkbox",
          showCheckedAll: true,
          onlyCurrent: false,
        }}
        pagination={{ defaultPageSize: 3 }}
      />
      <p role="status">Selected orders · {selected.join(", ") || "—"}</p>
    </>
  );
}
