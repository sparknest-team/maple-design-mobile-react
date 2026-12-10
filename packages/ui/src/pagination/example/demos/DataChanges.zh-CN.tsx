import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function DataChanges() {
  const [total, setTotal] = useState(200);
  const [page, setPage] = useState(18);
  const [autoAdjust, setAutoAdjust] = useState(true);
  function reset() {
    setTotal(200);
    setPage(18);
  }
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <MpSwitch aria-label="自动调整" editMode="direct" value={autoAdjust}
            onValueChange={value => setAutoAdjust(value === true)} /> 自动调整
          <MpButton onClick={() => setTotal(25)}>减少总数</MpButton>
          <MpButton onClick={reset}>重置</MpButton>
        </div>
        <MpPagination modelValue={page} onChange={setPage} total={total} autoAdjust={autoAdjust} showTotal showPageSize />
        <span>当前页：{page} · 总数：{total}</span>
      </div>
    </MpLocaleProvider>
  );
}
