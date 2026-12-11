import { useState } from "react";
import type { TableRowKey } from "@maple-design/ui-react/table";

const regions = [
  { key: "east", name: "华东", children: [
    { key: "hangzhou", name: "杭州站", expand: "每日发车两班" },
  ] },
];

export default function RegionTable() {
  const [expanded, setExpanded] = useState<TableRowKey[]>(["east"]);
  return <MpTable data={regions} columns={[{ title: "配送区域", dataIndex: "name" }]}
    expandable={{ title: "详情" }} pagination={false}
    expandedKeys={expanded} onExpandedKeysChange={setExpanded} />;
}
