import { useState } from "react";
import type { TableColumnData, TableHeadRenderer, TableHeaderCellElementRenderer } from "@maple-design/ui-react/table";

const data = [
  { key: "north", units: 20, depot: "North" },
  { key: "south", units: 5, depot: "South" },
];
const columns: TableColumnData[] = [
  { title: "Units", dataIndex: "units", width: 120, sortable: { sortDirections: ["ascend", "descend"] } },
  { title: "Depot", dataIndex: "depot" },
];
const renderHeaderCellElement: TableHeaderCellElementRenderer = ({ column, props }) => column.dataIndex === "units"
  ? <th {...props} data-inventory-heading="" aria-label="Inventory units" /> : null;

export default function CustomInventoryHeader() {
  const [customHead, setCustomHead] = useState(true);
  return <section>
    <label><input type="checkbox" checked={customHead} onChange={event => setCustomHead(event.target.checked)} />
      Customize the header section
    </label>
    <MpTable columns={columns} data={data} pagination={false} columnResizable stickyHeader
      virtualListProps={{ height: 130, estimatedSize: 32, buffer: 0 }}
      renderHead={customHead ? renderHead : undefined} renderHeaderCellElement={renderHeaderCellElement} />
  </section>;
}

const renderHead: TableHeadRenderer = props => <thead {...props} data-inventory-head=""
  style={{ ...props.style, boxShadow: "inset 0 -2px #185c46" }} />;
