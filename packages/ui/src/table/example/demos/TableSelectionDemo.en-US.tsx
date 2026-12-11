import { useState } from "react";
import type { TableRowKey } from "@maple-design/ui-react/table";

const depots = [
  { id: "west", name: "West depot" },
  { id: "east", name: "East depot" },
  { id: "closed", name: "Service suspended", disabled: true },
];

export default function DepotSelection() {
  const [selected, setSelected] = useState<TableRowKey[]>([]);
  return <>
    <MpTable rowKey="id" data={depots} columns={[{ title: "Depot", dataIndex: "name" }]}
      rowSelection={{ showCheckedAll: true, title: "Select depots" }} pagination={false}
      selectedKeys={selected} onSelectedKeysChange={setSelected} />
    <p>Selected depots · {selected.length}</p>
  </>;
}
