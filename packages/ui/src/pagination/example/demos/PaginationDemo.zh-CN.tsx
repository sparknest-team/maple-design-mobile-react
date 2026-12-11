import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function PaginationDemo() {
  const [page, setPage] = useState(1);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <MpPagination total={50} modelValue={page} onChange={setPage} />
        <span>当前页： {page}</span>
      </div>
    </MpLocaleProvider>
  );
}
