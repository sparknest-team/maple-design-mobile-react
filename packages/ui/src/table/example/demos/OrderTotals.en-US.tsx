import type { TableColumnData } from "@maple-design/ui-react/table";

const columns: TableColumnData[] = [
  { title: "Order", dataIndex: "order" },
  {
    title: "State",
    dataIndex: "shipped",
    render: ({ record }) =>
      record.shipped === undefined ? null : (
        <span>{record.shipped ? "Shipped" : "Pending"}</span>
      ),
  },
  { title: "Amount (¥)", dataIndex: "amount", align: "right" },
];
const data = [
  { key: "1", order: "PO-101", shipped: true, amount: 120 },
  { key: "2", order: "PO-102", shipped: false, amount: 85 },
];
export default function OrderTotals() {
  return (
    <MpTable
      columns={columns}
      data={data}
      pagination={false}
      summary={({ data: rows }) => [
        {
          order: "Total",
          amount: rows.reduce((sum, row) => sum + Number(row.amount), 0),
        },
      ]}
    />
  );
}
