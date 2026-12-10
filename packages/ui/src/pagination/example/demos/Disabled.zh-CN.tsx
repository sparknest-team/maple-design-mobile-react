import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function Disabled() {
  const [disabled, setDisabled] = useState(true);
  const [single, setSingle] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <MpSwitch aria-label="禁用" editMode="direct" value={disabled}
            onValueChange={value => setDisabled(value === true)} /> 禁用
          <MpSwitch aria-label="单页" editMode="direct" value={single}
            onValueChange={value => setSingle(value === true)} /> 单页
        </div>
        <MpPagination total={single ? 5 : 200} disabled={disabled} hideOnSinglePage showJumper showPageSize showTotal />
      </div>
    </MpLocaleProvider>
  );
}
