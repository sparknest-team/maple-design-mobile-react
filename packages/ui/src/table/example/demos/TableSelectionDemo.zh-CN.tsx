import { useState } from "react";
import type { TableRowKey } from "@maple-design/ui-react/table";

const depots = [
  { id: "west", name: "西站" },
  { id: "east", name: "东站" },
  { id: "closed", name: "暂停配送", disabled: true },
];

export default function DepotSelection() {
  const [selected, setSelected] = useState<TableRowKey[]>([]);
  return <>
    <MpTable rowKey="id" data={depots} columns={[{ title: "配送站", dataIndex: "name" }]}
      rowSelection={{ showCheckedAll: true, title: "选择配送站" }} pagination={false}
      selectedKeys={selected} onSelectedKeysChange={setSelected} />
    <p>已选站点 · {selected.length}</p>
  </>;
}
