import { useState } from "react";
import type { TableColumnData } from "@maple-design/ui-react/table";

const columns: TableColumnData[] = [
  { title: "Name", dataIndex: "name" },
  { title: "Salary", dataIndex: "salary" },
];
const data = [{ key: "1", name: "Jane Doe", salary: 23000 }];

export default function LoadingOrders() {
  const [loading, setLoading] = useState(false);
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpSwitch
        aria-label="Loading"
        value={loading}
        onValueChange={(value) => setLoading(value === true)}
      />
      <MpTable
        columns={columns}
        data={data}
        loading={loading}
        pagination={false}
      />
    </MpSpace>
  );
}
