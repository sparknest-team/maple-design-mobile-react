import { useState } from "react";
import { defineTableConfig } from "@maple-design/ui-react/table";

const shipments = [
  { id: "A01", route: "North" },
  { id: "A02", route: "North" },
  { id: "B01", route: "South" },
];

export default function DeliveryRoutes() {
  const [merge, setMerge] = useState(true);
  const config = defineTableConfig<(typeof shipments)[number]>({
    rowKey: "id",
    data: shipments,
    columns: [{ title: "Delivery route", dataIndex: "route" }, { title: "Order number", dataIndex: "id" }],
    pagination: false,
    spanMethod: ({ record, rowIndex, columnIndex }) => {
      if (!merge || columnIndex !== 0 || shipments[rowIndex - 1]?.route === record.route) return;
      let end = rowIndex + 1;
      while (end < shipments.length && shipments[end].route === record.route) end++;
      return { rowspan: end - rowIndex };
    },
  });
  return (
    <>
      <label>
        <input type="checkbox" checked={merge} onChange={event => setMerge(event.target.checked)} />
        Merge adjacent rows on the same route
      </label>
      <MpTable {...config} />
    </>
  );
}
