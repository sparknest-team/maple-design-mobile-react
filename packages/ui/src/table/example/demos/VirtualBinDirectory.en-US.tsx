import type { TableColumnData } from "@maple-design/ui-react/table";

const columns: TableColumnData[] = [
  {
    title: "Name",
    dataIndex: "name",
    fixed: "left",
    width: 140,
  },
  {
    title: "Address",
    dataIndex: "address",
    minWidth: 400,
  },
  {
    title: "Email",
    dataIndex: "email",
    minWidth: 300,
  },
];
const data = Array.from({ length: 1000 }, (_, index) => ({
  key: String(index),
  name: `User ${index + 1}`,
  address: "32 Park Road, London",
  email: `user.${index + 1}@example.com`,
}));
export default function VirtualBinDirectory() {
  return (
    <MpTable
      columns={columns}
      data={data}
      virtualListProps={{ height: 400 }}
      pagination={false}
    />
  );
}
