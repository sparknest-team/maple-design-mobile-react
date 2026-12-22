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
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="分页挂载位置"
        style={{ marginBottom: 8 }}
        value={target}
        options={[
          { label: "表格内部", value: "inline" },
          { label: "外部 DOM 元素", value: "element" },
          { label: "外部选择器", value: "selector" },
        ]}
        onValueChange={next => {
          if (next === "inline" || next === "element" || next === "selector") setTarget(next);
        }}
      />
      <div tabIndex={0} role="region" aria-label={"可滚动的发货记录"}
        style={{ width: 440, maxWidth: "100%", maxHeight: 320, overflow: "auto" }}>
        <MpTable rowKey="id" data={records} columns={columns} stickyHeader={0} stickyPagination={0}
          pagination={{ defaultPageSize: 6, container }}
          paginationLeft={<MpInput editMode="direct" size="xs" aria-label="分页备注" style={{ width: 108 }} placeholder={"填写备注"} />} />
        <div ref={setElement} data-pagination-host="element" style={{ display: "contents" }} />
        <div id={id} data-pagination-host="selector" style={{ display: "contents" }} />
      </div>
    </MpLocaleProvider>
  );
}
