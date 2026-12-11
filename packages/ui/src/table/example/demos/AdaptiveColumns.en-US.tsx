import { useState } from "react";
import type { TableColumnData } from "@maple-design/ui-react/table";

export default function AdaptiveColumns() {
  const [longNames, setLongNames] = useState(false);
  const [showStock, setShowStock] = useState(false);
  const columns: TableColumnData[] = [
    { title: "SKU", dataIndex: "sku", width: 76 },
    { title: "Product", dataIndex: "name", minWidth: 108 },
    ...(showStock
      ? [{ title: "Warehouse", dataIndex: "warehouse", minWidth: 140 }]
      : []),
    { title: "Qty", dataIndex: "qty", width: 64, align: "right" },
  ];
  const data = [
    {
      key: "1",
      sku: "A-01",
      name: longNames ? "Insulated stainless steel travel mug" : "Mug",
      warehouse: "WH-01",
      qty: 32,
    },
    {
      key: "2",
      sku: "B-02",
      name: "Coffee beans",
      warehouse: "WH-02",
      qty: 18,
    },
  ];
  return (
    <>
      <MpCheckbox
        checked={longNames}
        onValueChange={(value) => setLongNames(value === true)}
        editMode="direct"
      >
        Long product name
      </MpCheckbox>
      <MpCheckbox
        checked={showStock}
        onValueChange={(value) => setShowStock(value === true)}
        editMode="direct"
      >
        Warehouse column
      </MpCheckbox>
      <MpTable columns={columns} data={data} pagination={false} />
    </>
  );
}
