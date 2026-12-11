import { useState } from "react";
import type { TabsVariant } from "@maple-design/ui-react/tabs";

export default function Appearance() {
  const [variant, setVariant] = useState<TabsVariant>("line");
  const [large, setLarge] = useState(false);
  const [stretch, setStretch] = useState(false);
  return (
    <section>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <label>外观 <select value={variant} onChange={event => setVariant(event.currentTarget.value as TabsVariant)}>
          <option value="line">线条</option><option value="card">卡片</option>
          <option value="outline">描边</option><option value="plain">简洁</option>
          <option value="capsule">胶囊</option><option value="enclosed">围合</option>
        </select></label>
        <label><input type="checkbox" checked={large} onChange={event => setLarge(event.currentTarget.checked)} /> 大尺寸</label>
        <label><input type="checkbox" checked={stretch} onChange={event => setStretch(event.currentTarget.checked)} /> 填满容器高度</label>
      </div>
      <MpTabs tabListAriaLabel="配送进度" variant={variant} size={large ? "lg" : "sm"} justify={stretch} style={{ minHeight: 130 }}>
        <MpTabs.TabPane name="overview" title="概览">订单已确认。</MpTabs.TabPane>
        <MpTabs.TabPane name="tracking" title="物流">包裹已从仓库发出。</MpTabs.TabPane>
        <MpTabs.TabPane name="archived" title="已归档" disabled>该记录已归档。</MpTabs.TabPane>
      </MpTabs>
    </section>
  );
}
