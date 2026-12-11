import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function DataChanges() {
  const [total, setTotal] = useState(200);
  const [page, setPage] = useState(18);
  const [autoAdjust, setAutoAdjust] = useState(true);
  function reset() {
    setTotal(200);
    setPage(18);
  }
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <MpSwitch aria-label="Auto adjust" editMode="direct" value={autoAdjust}
            onValueChange={value => setAutoAdjust(value === true)} /> Auto adjust
          <MpButton onClick={() => setTotal(25)}>Reduce total</MpButton>
          <MpButton onClick={reset}>Reset</MpButton>
        </div>
        <MpPagination modelValue={page} onChange={setPage} total={total} autoAdjust={autoAdjust} showTotal showPageSize />
        <span>Current: {page} · Total: {total}</span>
      </div>
    </MpLocaleProvider>
  );
}
