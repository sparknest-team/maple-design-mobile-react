import { useState } from "react";
import type { TableRowKey } from "@maple-design/ui-react/table";

const regions = [
  { key: "east", name: "East region", children: [
    { key: "hangzhou", name: "Hangzhou depot", expand: "Two departures per day" },
  ] },
];

export default function RegionTable() {
  const [expanded, setExpanded] = useState<TableRowKey[]>(["east"]);
  return <MpTable data={regions} columns={[{ title: "Delivery area", dataIndex: "name" }]}
    expandable={{ title: "Details" }} pagination={false}
    expandedKeys={expanded} onExpandedKeysChange={setExpanded} />;
}
