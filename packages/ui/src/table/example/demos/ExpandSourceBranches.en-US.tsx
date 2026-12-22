import { useCallback, useRef, useState } from "react";
import type { TableColumnData, TableData, TableInstance, TableRowKey } from "@maple-design/ui-react/table";
import { enUS } from "@maple-design/ui-react/locale";

const labels: Record<string, string> = {
  remote: "Remote branch",
  local: "Local branch",
  child: "Local sub-branch",
  cached: "Loaded sub-branch",
};
const data: TableData[] = [
  { key: "remote", name: labels.remote },
  { key: "local", name: labels.local, children: [{ key: "child", name: labels.child, isLeaf: true }] },
];
const columns: TableColumnData[] = [{ dataIndex: "name", title: "Delivery branch" }];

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
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpButton size="sm" disabled={!loaded} onClick={() => table.current?.expand("cached")}>Expand loaded sub-branch</MpButton>{" "}
      <MpButton size="sm" onClick={() => table.current?.expandAll()}>Expand source branches</MpButton>
      <p><output aria-live="polite">{expanded.map(key => labels[String(key)]).join(" / ") || "No expanded rows"}</output></p>
      <MpTable ref={table} data={data} columns={columns} pagination={false} loadMore={loadMore}
        onExpandedKeysChange={setExpanded} />
    </MpLocaleProvider>
  );
}
