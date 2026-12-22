import { useCallback, useRef, useState } from "react";
import type { TableColumnData, TableData, TableInstance, TableRowKey } from "@maple-design/ui-react/table";
import { zhCN } from "@maple-design/ui-react/locale";

const labels: Record<string, string> = {
  remote: "远程网点",
  local: "本地网点",
  child: "本地子网点",
  cached: "已加载子网点",
};
const data: TableData[] = [
  { key: "remote", name: labels.remote },
  { key: "local", name: labels.local, children: [{ key: "child", name: labels.child, isLeaf: true }] },
];
const columns: TableColumnData[] = [{ dataIndex: "name", title: "配送网点" }];

export default function ExpandSourceBranches() {
  const table = useRef<TableInstance>(null);
  const [loaded, setLoaded] = useState(false);
  const [expanded, setExpanded] = useState<TableRowKey[]>([]);

  const loadMore = useCallback((row: TableData, done: (children?: TableData[]) => void) => {
    if (row.key === "remote") {
      done([{ key: "cached", name: labels.cached }]);
      setLoaded(true);
    } else done([]);
  }, []);

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpButton size="sm" disabled={!loaded} onClick={() => table.current?.expand("cached")}>展开已加载子网点</MpButton>{" "}
      <MpButton size="sm" onClick={() => table.current?.expandAll()}>展开数据中的网点</MpButton>
      <p><output aria-live="polite">{expanded.map(key => labels[String(key)]).join(" / ") || "当前没有展开项"}</output></p>
      <MpTable ref={table} data={data} columns={columns} pagination={false} loadMore={loadMore}
        onExpandedKeysChange={setExpanded} />
    </MpLocaleProvider>
  );
}
