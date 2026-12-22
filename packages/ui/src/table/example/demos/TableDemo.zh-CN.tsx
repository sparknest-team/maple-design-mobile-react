import { useState } from "react";
import { defineTableConfig } from "@maple-design/ui-react/table";

const shipments = [
  { id: "A01", warehouse: { name: "北仓" }, units: 12 },
  { id: "B01", warehouse: { name: "南仓" }, units: 8 },
];

const config = defineTableConfig<(typeof shipments)[number]>({
  data: shipments,
  rowKey: "id",
  columns: [
    { title: "出库清单", children: [
      { title: "仓库", dataIndex: "warehouse.name", minWidth: 160 },
      { title: "件数", dataIndex: "units", width: 88 },
    ] },
  ],
});

export default function DispatchManifest() {
  const [selected, setSelected] = useState("");
  const [southOnly, setSouthOnly] = useState(false);
  return <>
    <MpTable stickyHeader columnResizable {...config}
    data={southOnly ? shipments.filter(row => row.id === "B01") : shipments}
    renderActions={({dataIndex}) => dataIndex === "warehouse.name" && (
      <MpCheckbox size="sm" checked={southOnly} onValueChange={next => setSouthOnly(next === true)}>只看南仓</MpCheckbox>
    )}
    summary summaryText="本页合计"
    extraColumn={{width: 72}}
    renderExtraHeader={() => "操作"}
    renderExtraCell={({record}) => (
      <MpButton size="xs" aria-label={`选择 ${record.id}`} onClick={() => setSelected(record.id)}>选择</MpButton>
    )}
    pagination={{ defaultPageSize: 1 }}
    renderPagination={({ page, pageSize, total, onChange }) => <>
      <MpButton size="xs" disabled={page === 1} onClick={() => onChange(page - 1)}>上一页</MpButton>
      <span>{page} / {Math.ceil(total / pageSize)}</span>
      <MpButton size="xs" disabled={page * pageSize >= total} onClick={() => onChange(page + 1)}>下一页</MpButton>
    </>} />
    <output aria-live="polite">{selected && `已选出库单 ${selected}`}</output>
  </>;
}
