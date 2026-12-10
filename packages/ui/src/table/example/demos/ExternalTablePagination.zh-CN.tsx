import { useId, useState } from "react";
import type { TableColumnData } from "@maple-design/ui-react/table";
import { zhCN } from "@maple-design/ui-react/locale";

const records = Array.from({ length: 24 }, (_, index) => ({
  id: String(index + 1), destination: "分拨站" + " " + (index + 1),
  tracking: "WH-" + (5130 + index), cartons: 2 + (index % 6),
}));
const columns: TableColumnData[] = [
  { dataIndex: "id", title: "订单", width: 90, fixed: "left" },
  { dataIndex: "destination", title: "目的地", width: 180 },
  { dataIndex: "tracking", title: "运单号", width: 180 },
  { dataIndex: "cartons", title: "箱数", width: 100 },
];

export default function ExternalPager() {
  const id = useId() + "-pager";
  const [target, setTarget] = useState<"inline" | "element" | "selector">("inline");
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const container = target === "element" ? (element ?? undefined)
    : target === "selector" ? '[id="' + id + '"]' : undefined;

  return (
    <MpLocaleProvider locale="zh-CN" messages={{"zh-CN": zhCN}}>
      <label>{"分页挂载位置"}{" "}
        <select value={target} onChange={event => {
          const value = event.currentTarget.value;
          if (value === "inline" || value === "element" || value === "selector") setTarget(value);
        }}>
          <option value="inline">{"表格内部"}</option>
          <option value="element">{"外部 DOM 元素"}</option>
          <option value="selector">{"外部选择器"}</option>
        </select>
      </label>
      <div tabIndex={0} role="region" aria-label={"可滚动的发货记录"}
        style={{ width: 440, maxWidth: "100%", maxHeight: 320, overflow: "auto" }}>
        <MpTable rowKey="id" data={records} columns={columns} stickyHeader={0} stickyPagination={0}
          pagination={{ defaultPageSize: 6, container }}
          paginationLeft={<label>{"分页备注"}{" "}<input style={{ width: 86 }} placeholder={"填写备注"} /></label>} />
        <div ref={setElement} data-pagination-host="element" style={{ display: "contents" }} />
        <div id={id} data-pagination-host="selector" style={{ display: "contents" }} />
      </div>
    </MpLocaleProvider>
  );
}
