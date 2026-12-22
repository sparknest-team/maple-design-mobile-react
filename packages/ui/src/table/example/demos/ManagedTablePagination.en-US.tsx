import type { TableColumnData } from "@maple-design/ui-react/table";
import { enUS } from "@maple-design/ui-react/locale";

const records = Array.from({ length: 24 }, (_, index) => ({
  id: String(index + 1), destination: "Depot" + " " + (index + 1),
  tracking: "WH-" + (5130 + index), cartons: 2 + (index % 6),
}));
const columns: TableColumnData[] = [
  { dataIndex: "id", title: "Order", width: 90, fixed: "left" },
  { dataIndex: "destination", title: "Destination", width: 180 },
  { dataIndex: "tracking", title: "Tracking number", width: 180 },
  { dataIndex: "cartons", title: "Cartons", width: 100 },
];

export default function ManagedPager() {
  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <div tabIndex={0} role="region" aria-label={"Scrollable dispatch records"}
        style={{ width: 440, maxWidth: "100%", maxHeight: 320, overflow: "auto" }}>
        <MpTable rowKey="id" data={records} columns={columns} stickyHeader={0} stickyPagination={0}
          pagination={{ defaultPageSize: 6 }}
          renderPagination={({ page, pageSize, total, onChange, onPageSizeChange }) => {
            const pages = Math.max(1, Math.ceil(total / pageSize));
            return (
              <div role="group" aria-label={"Dispatch pages"}
                style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                <MpButton size="xs" disabled={page <= 1} onClick={() => onChange(page - 1)}>{"Previous page"}</MpButton>
                <output aria-live="polite">{page} / {pages}</output>
                <MpButton size="xs" disabled={page >= pages} onClick={() => onChange(page + 1)}>{"Next page"}</MpButton>
                <MpRadio.Group
                  variant="enclosed"
                  size="xs"
                  aria-label="Rows per page"
                  value={pageSize}
                  options={[4, 6, 12].map(size => ({ label: `${size} rows`, value: size }))}
                  onValueChange={next => {
                    if (typeof next === "number") {
                      onPageSizeChange(next);
                      onChange(1);
                    }
                  }}
                />
              </div>
            );
          }} />
      </div>
    </MpLocaleProvider>
  );
}
