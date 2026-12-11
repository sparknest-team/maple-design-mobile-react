import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function Simple() {
  const [page, setPage] = useState(3);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <MpPagination total={200} modelValue={page} onChange={setPage} simple showTotal showPageSize />
      </div>
    </MpLocaleProvider>
  );
}
