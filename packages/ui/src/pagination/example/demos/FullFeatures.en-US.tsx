import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function FullFeatures() {
  const [total, setTotal] = useState(true);
  const [jumper, setJumper] = useState(true);
  const [pageSize, setPageSize] = useState(true);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <MpSwitch aria-label="Total" editMode="direct" value={total}
            onValueChange={value => setTotal(value === true)} /> Total
          <MpSwitch aria-label="Jumper" editMode="direct" value={jumper}
            onValueChange={value => setJumper(value === true)} /> Jumper
          <MpSwitch aria-label="Page size" editMode="direct" value={pageSize}
            onValueChange={value => setPageSize(value === true)} /> Page size
        </div>
        <MpPagination total={125} showTotal={total} showJumper={jumper} showPageSize={pageSize} />
      </div>
    </MpLocaleProvider>
  );
}
