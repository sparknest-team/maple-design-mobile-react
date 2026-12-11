import { useState } from "react";
import type { TableData } from "@maple-design/ui-react/table";

const depots = Array.from({ length: 500 }, (_, index) => ({
  key: String(index + 1),
  name: "Depot " + (index + 1),
}));

export default function DepotDirectory() {
  const [rows, setRows] = useState<TableData[]>(depots);
  return <MpTable data={rows} columns={[{ dataIndex: "name", title: "Depot" }]}
    draggable={{type: "handle", title: "Move", width: 48}}
    components={{ operations: ({dragHandle}) => [
      {name: "depot-id", title: "Depot ID", width: 80, render: record => record.key},
      ...(dragHandle ? [dragHandle] : []),
    ] }}
    onChange={(next, change) => { if (change.type === "drag") setRows(next); }}
    scrollbar={{type: "track", outerClass: "depot-scrollbar"}} stickyHeader={12} pagination={false} stripe virtualListProps={{ height: 240, estimatedSize: 42, buffer: 3 }} />;
}
