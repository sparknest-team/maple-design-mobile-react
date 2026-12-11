import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function Controlled() {
  const [value, setValue] = useState<TabsName>("overview");
  const [allowChange, setAllowChange] = useState(true);
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <button type="button" onClick={() => setValue("tracking")}>打开物流页</button>
        <label><input type="checkbox" checked={allowChange} onChange={event => setAllowChange(event.currentTarget.checked)} /> 接受标签切换请求</label>
      </div>
      <MpTabs tabListAriaLabel="配送进度" value={value} onChange={name => { if (allowChange) setValue(name); }}>
        <MpTabs.TabPane name="overview" title="概览">订单已确认。</MpTabs.TabPane>
        <MpTabs.TabPane name="tracking" title="物流">包裹已从仓库发出。</MpTabs.TabPane>
      </MpTabs>
    </section>
  );
}
