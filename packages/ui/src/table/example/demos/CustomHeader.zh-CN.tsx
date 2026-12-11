import { useState } from "react";
import type { TableColumnData, TableHeadRenderer, TableHeaderCellElementRenderer } from "@maple-design/ui-react/table";

const data = [
  { key: "north", units: 20, depot: "北区" },
  { key: "south", units: 5, depot: "南区" },
];
const columns: TableColumnData[] = [
  { title: "件数", dataIndex: "units", width: 120, sortable: { sortDirections: ["ascend", "descend"] } },
  { title: "库位", dataIndex: "depot" },
];
const renderHeaderCellElement: TableHeaderCellElementRenderer = ({ column, props }) => column.dataIndex === "units"
  ? <th {...props} data-inventory-heading="" aria-label="库存件数" /> : null;

export default function CustomInventoryHeader() {
  const [customHead, setCustomHead] = useState(true);
  return <section>
    <label><input type="checkbox" checked={customHead} onChange={event => setCustomHead(event.target.checked)} />
      自定义表头区域
    </label>
    <MpTable columns={columns} data={data} pagination={false} columnResizable stickyHeader
      virtualListProps={{ height: 130, estimatedSize: 32, buffer: 0 }}
      renderHead={customHead ? renderHead : undefined} renderHeaderCellElement={renderHeaderCellElement} />
  </section>;
}

const renderHead: TableHeadRenderer = props => <thead {...props} data-inventory-head=""
  style={{ ...props.style, boxShadow: "inset 0 -2px #185c46" }} />;
