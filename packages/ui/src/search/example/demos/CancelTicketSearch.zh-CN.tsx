import { useState } from "react";

export default function CancelTicketSearch() {
  const [status, setStatus] = useState("");
  return (
    <div>
      <MpSearch label="筛选工单" showAction actionText="取消" clearable
        onSearch={() => setStatus("已提交搜索")}
        onCancel={() => setStatus("已取消")} />
      <output aria-live="polite">{status}</output>
    </div>
  );
}
