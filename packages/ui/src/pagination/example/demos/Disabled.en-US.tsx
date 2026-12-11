import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function Disabled() {
  const [disabled, setDisabled] = useState(true);
  const [single, setSingle] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <MpSwitch aria-label="Disabled" editMode="direct" value={disabled}
            onValueChange={value => setDisabled(value === true)} /> Disabled
          <MpSwitch aria-label="Single page" editMode="direct" value={single}
            onValueChange={value => setSingle(value === true)} /> Single page
        </div>
        <MpPagination total={single ? 5 : 200} disabled={disabled} hideOnSinglePage showJumper showPageSize showTotal />
      </div>
    </MpLocaleProvider>
  );
}
