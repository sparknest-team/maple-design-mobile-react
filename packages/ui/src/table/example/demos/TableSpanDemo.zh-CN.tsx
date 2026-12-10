import { useState } from "react";
import { defineTableConfig } from "@maple-design/ui-react/table";

const shipments = [
  { id: "A01", route: "北线" },
  { id: "A02", route: "北线" },
  { id: "B01", route: "南线" },
];

export default function DeliveryRoutes() {
  const [merge, setMerge] = useState(true);
  const config = defineTableConfig<(typeof shipments)[number]>({
    rowKey: "id",
    data: shipments,
    columns: [{ title: "配送线路", dataIndex: "route" }, { title: "订单号", dataIndex: "id" }],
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
        合并连续相同的线路
      </label>
      <MpTable {...config} />
    </>
  );
}
