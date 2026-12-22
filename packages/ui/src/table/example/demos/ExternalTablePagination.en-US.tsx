import { useId, useState } from "react";
import type { TableColumnData } from "@maple-design/ui-react/table";
import { enUS } from "@maple-design/ui-react/locale";

const records = Array.from({ length: 24 }, (_, index) => ({
  id: String(index + 1), destination: "Depot" + " " + (index + 1),
  tracking: "WH-" + (5130 + index), cartons: 2 + (index % 6),
}));
const columns: TableColumnData[] = [
  { dataIndex: "id", title: "Order", width: 90, fixed: "left" },
  { dataIndex: "destination", title: "Destination", width: 180 },
  { dataIndex: "tracking", title: "Tracking number", width: 180 },
  { dataIndex: "cartons", title: "Cartons", width: 100 },
];

export default function ExternalPager() {
  const id = useId() + "-pager";
  const [target, setTarget] = useState<"inline" | "element" | "selector">("inline");
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const container = target === "element" ? (element ?? undefined)
    : target === "selector" ? '[id="' + id + '"]' : undefined;

  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Pagination destination"
        style={{ marginBottom: 8 }}
        value={target}
        options={[
          { label: "Inside the table", value: "inline" },
          { label: "External element", value: "element" },
          { label: "External selector", value: "selector" },
        ]}
        onValueChange={next => {
          if (next === "inline" || next === "element" || next === "selector") setTarget(next);
        }}
      />
      <div tabIndex={0} role="region" aria-label={"Scrollable dispatch records"}
        style={{ width: 440, maxWidth: "100%", maxHeight: 320, overflow: "auto" }}>
        <MpTable rowKey="id" data={records} columns={columns} stickyHeader={0} stickyPagination={0}
          pagination={{ defaultPageSize: 6, container }}
          paginationLeft={<MpInput editMode="direct" size="xs" aria-label="Page note" style={{ width: 108 }} placeholder={"Add note"} />} />
        <div ref={setElement} data-pagination-host="element" style={{ display: "contents" }} />
        <div id={id} data-pagination-host="selector" style={{ display: "contents" }} />
      </div>
    </MpLocaleProvider>
  );
}
