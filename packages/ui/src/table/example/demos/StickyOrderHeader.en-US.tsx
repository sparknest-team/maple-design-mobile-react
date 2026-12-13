import type { TableColumnData } from "@maple-design/ui-react/table";

const columns: TableColumnData[] = [
  {
    title: "Name",
    dataIndex: "name",
    fixed: "left",
    width: 120,
  },
  {
    title: "Salary",
    dataIndex: "salary",
    minWidth: 120,
  },
  {
    title: "Address",
    dataIndex: "address",
    minWidth: 200,
  },
  {
    title: "Email",
    dataIndex: "email",
    minWidth: 180,
  },
];

const data = Array.from({ length: 24 }, (_, index) => ({
  key: String(index + 1),
  name: `User ${index + 1}`,
  salary: 17000 + index * 500,
  address: `${30 + (index % 20)} Park Road, London`,
  email: `user.${index + 1}@example.com`,
}));

export default function StickyOrderHeader() {
  return (
    <>
      <p style={{ marginBottom: 8, fontSize: 13 }}>
        <code>stickyHeader</code> pins the header to the page or outer scroll container. Pass a pixel offset to clear a
        fixed top bar, such as <code>stickyHeader={"{60}"}</code> → <code>top: 60px</code>. Scroll the page to preview.
      </p>
      <MpTable
        columns={columns}
        data={data}
        stickyHeader={60}
        pagination={false}
      />
    </>
  );
}
