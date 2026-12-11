import { useState } from "react";
import type { TableColumnData } from "@maple-design/ui-react/table";

const data = [
  { key: "1", store: "A01", sales0: 12, sales1: 48, sales2: 33, sales3: 56 },
  { key: "2", store: "B02", sales0: 18, sales1: 32, sales2: 26, sales3: 47 },
];
export default function SwipeableOrders() {
  const [selected, setSelected] = useState("");
  const columns: TableColumnData[] = [
    { title: "Store", dataIndex: "store", fixed: "left", width: 82 },
    ...["09:00", "12:00", "15:00", "18:00"].map((title, i) => ({
      title,
      dataIndex: "sales" + i,
      minWidth: 86,
    })),
    {
      title: "Action",
      render: ({ record }) => (
        <MpButton
          variant="text"
          status="primary"
          size="sm"
          onClick={() => setSelected(String(record.store))}
        >
          View
        </MpButton>
      ),
      width: 80,
    },
  ];
  return (
    <>
      <MpTabs defaultValue="sales" swipeable>
        <MpTabs.TabPane name="sales" title="Sales">
          <MpTable columns={columns} data={data} pagination={false} />
        </MpTabs.TabPane>
        <MpTabs.TabPane name="stores" title="Stores">
          A01 · B02
        </MpTabs.TabPane>
      </MpTabs>
      {selected && <p role="status">Selected store · {selected}</p>}
    </>
  );
}
