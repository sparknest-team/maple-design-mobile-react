import { useState } from "react";
import { defineTableConfig } from "@maple-design/ui-react/table";

const shipments = [
  { id: "A01", warehouse: { name: "North warehouse" }, units: 12 },
  { id: "B01", warehouse: { name: "South warehouse" }, units: 8 },
];

const config = defineTableConfig<(typeof shipments)[number]>({
  data: shipments,
  rowKey: "id",
  columns: [
    { title: "Dispatch manifest", children: [
      { title: "Warehouse", dataIndex: "warehouse.name", minWidth: 160 },
      { title: "Units", dataIndex: "units", width: 88 },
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
      <button type="button" aria-pressed={southOnly} onClick={() => setSouthOnly(!southOnly)}>South only</button>
    )}
    summary summaryText="Page total"
    extraColumn={{width: 72}}
    renderExtraHeader={() => "Actions"}
    renderExtraCell={({record}) => (
      <button type="button" aria-label={`Select ${record.id}`} onClick={() => setSelected(record.id)}>Select</button>
    )}
    pagination={{ defaultPageSize: 1 }}
    renderPagination={({ page, pageSize, total, onChange }) => <>
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous page</button>
      <span>{page} / {Math.ceil(total / pageSize)}</span>
      <button type="button" disabled={page * pageSize >= total} onClick={() => onChange(page + 1)}>Next page</button>
    </>} />
    <output aria-live="polite">{selected && `Selected shipment ${selected}`}</output>
  </>;
}
