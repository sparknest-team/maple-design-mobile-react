import { useState } from "react";
import type { TableBodyRenderer } from "@maple-design/ui-react/table";

const columns = [{ title: "Inventory locations", children: [{ title: "Depot", dataIndex: "name" }] }];
const data = Array.from({ length: 100 }, (_, index) => ({
  key: String(index),
  name: `Depot ${index + 1}`,
}));
const renderBody: TableBodyRenderer = props => <tbody {...props} data-inventory-rows=""
  style={{ background: props["data-virtual-index"] === 0 ? "#edf6ff" : undefined, color: props["data-virtual-index"] === 0 ? "#183654" : undefined }} />;

export default function CustomTableBody() {
  const [custom, setCustom] = useState(true);
  return <section>
    <MpCheckbox checked={custom} onValueChange={next => setCustom(next === true)}>
      Customize the row groups
    </MpCheckbox>
    <MpTable columns={columns} data={data} pagination={false}
      virtualListProps={{ height: 180, estimatedSize: 36, buffer: 2 }}
      renderBody={custom ? renderBody : undefined} />
  </section>;
}
