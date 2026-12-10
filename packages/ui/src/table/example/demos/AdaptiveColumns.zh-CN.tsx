import { useState } from "react";
import type { TableColumnData } from "@maple-design/ui-react/table";

export default function AdaptiveColumns() {
  const [longNames, setLongNames] = useState(false);
  const [showStock, setShowStock] = useState(false);
  const columns: TableColumnData[] = [
    { title: "SKU", dataIndex: "sku", width: 76 },
    { title: "商品", dataIndex: "name", minWidth: 108 },
    ...(showStock
      ? [{ title: "仓库", dataIndex: "warehouse", minWidth: 140 }]
      : []),
    { title: "数量", dataIndex: "qty", width: 64, align: "right" },
  ];
  const data = [
    {
      key: "1",
      sku: "A-01",
      name: longNames ? "带提手的不锈钢保温随行杯" : "随行杯",
      warehouse: "WH-01",
      qty: 32,
    },
    { key: "2", sku: "B-02", name: "咖啡豆", warehouse: "WH-02", qty: 18 },
  ];
  return (
    <>
      <MpCheckbox
        checked={longNames}
        onValueChange={(value) => setLongNames(value === true)}
        editMode="direct"
      >
        显示长商品名
      </MpCheckbox>
      <MpCheckbox
        checked={showStock}
        onValueChange={(value) => setShowStock(value === true)}
        editMode="direct"
      >
        增加仓库列
      </MpCheckbox>
      <MpTable columns={columns} data={data} pagination={false} />
    </>
  );
}
