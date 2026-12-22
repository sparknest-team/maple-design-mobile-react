import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function Controlled() {
  const [value, setValue] = useState<TabsName>("overview");
  const [allowChange, setAllowChange] = useState(true);
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <MpButton size="sm" onClick={() => setValue("tracking")}>打开物流页</MpButton>
        <MpCheckbox checked={allowChange} onValueChange={next => setAllowChange(next === true)}>接受标签切换请求</MpCheckbox>
      </div>
      <MpTabs tabListAriaLabel="配送进度" value={value} onChange={name => { if (allowChange) setValue(name); }}>
        <MpTabs.TabPane name="overview" title="概览">订单已确认。</MpTabs.TabPane>
        <MpTabs.TabPane name="tracking" title="物流">包裹已从仓库发出。</MpTabs.TabPane>
      </MpTabs>
    </section>
  );
}
