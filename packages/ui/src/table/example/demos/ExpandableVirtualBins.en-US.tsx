import type { TableColumnData } from "@maple-design/ui-react/table";

const columns: TableColumnData[] = [
  { title: "Shipment", dataIndex: "shipment" },
  { title: "Parcels", dataIndex: "parcels", width: 88 },
];
const data = Array.from({ length: 1000 }, (_, i) => ({
  key: String(i + 1),
  shipment: "S-" + (10001 + i),
  parcels: 1 + (i % 4),
}));
export default function ExpandableVirtualBins() {
  return (
    <MpTable
      columns={columns}
      data={data}
      pagination={false}
      expandable={{ width: 44 }}
      height={280}
      virtualListProps={{ height: 280, estimatedSize: 44, fixedSize: false }}
      defaultExpandedKeys={["1"]}
      renderExpandRow={(record) =>
        Array.from({ length: Number(record.parcels) }, (_, index) => (
          <div key={index}>
            Tracking number · {String(record.shipment)}-{index + 1}
          </div>
        ))
      }
    />
  );
}
