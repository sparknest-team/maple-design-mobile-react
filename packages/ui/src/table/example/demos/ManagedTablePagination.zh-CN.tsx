import type { TableColumnData } from "@maple-design/ui-react/table";
import { zhCN } from "@maple-design/ui-react/locale";

const records = Array.from({ length: 24 }, (_, index) => ({
  id: String(index + 1), destination: "分拨站" + " " + (index + 1),
  tracking: "WH-" + (5130 + index), cartons: 2 + (index % 6),
}));
const columns: TableColumnData[] = [
  { dataIndex: "id", title: "订单", width: 90, fixed: "left" },
  { dataIndex: "destination", title: "目的地", width: 180 },
  { dataIndex: "tracking", title: "运单号", width: 180 },
  { dataIndex: "cartons", title: "箱数", width: 100 },
];

export default function ManagedPager() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{"zh-CN": zhCN}}>
      <div tabIndex={0} role="region" aria-label={"可滚动的发货记录"}
        style={{ width: 440, maxWidth: "100%", maxHeight: 320, overflow: "auto" }}>
        <MpTable rowKey="id" data={records} columns={columns} stickyHeader={0} stickyPagination={0}
          pagination={{ defaultPageSize: 6 }}
          renderPagination={({ page, pageSize, total, onChange, onPageSizeChange }) => {
            const pages = Math.max(1, Math.ceil(total / pageSize));
            return (
              <div role="group" aria-label={"发货记录分页"}
                style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                <MpButton size="xs" disabled={page <= 1} onClick={() => onChange(page - 1)}>{"上一页"}</MpButton>
                <output aria-live="polite">{page} / {pages}</output>
                <MpButton size="xs" disabled={page >= pages} onClick={() => onChange(page + 1)}>{"下一页"}</MpButton>
                <MpRadio.Group
                  variant="enclosed"
                  size="xs"
                  aria-label="每页行数"
                  value={pageSize}
                  options={[4, 6, 12].map(size => ({ label: `${size} 行`, value: size }))}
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
