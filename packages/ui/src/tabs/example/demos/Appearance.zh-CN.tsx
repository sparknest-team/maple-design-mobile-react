import { useState } from "react";
import type { TabsVariant } from "@maple-design/ui-react/tabs";

export default function Appearance() {
  const [variant, setVariant] = useState<TabsVariant>("line");
  const [large, setLarge] = useState(false);
  const [stretch, setStretch] = useState(false);
  return (
    <section>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="外观"
          value={variant}
          options={[
            { label: "线条", value: "line" },
            { label: "卡片", value: "card" },
            { label: "描边", value: "outline" },
            { label: "简洁", value: "plain" },
            { label: "胶囊", value: "capsule" },
            { label: "围合", value: "enclosed" },
          ]}
          onValueChange={next => {
            if (typeof next === "string") setVariant(next as TabsVariant);
          }}
        />
        <MpCheckbox checked={large} onValueChange={next => setLarge(next === true)}>大尺寸</MpCheckbox>
        <MpCheckbox checked={stretch} onValueChange={next => setStretch(next === true)}>填满容器高度</MpCheckbox>
      </div>
      <MpTabs tabListAriaLabel="配送进度" variant={variant} size={large ? "lg" : "sm"} justify={stretch} style={{ minHeight: 130 }}>
        <MpTabs.TabPane name="overview" title="概览">订单已确认。</MpTabs.TabPane>
        <MpTabs.TabPane name="tracking" title="物流">包裹已从仓库发出。</MpTabs.TabPane>
        <MpTabs.TabPane name="archived" title="已归档" disabled>该记录已归档。</MpTabs.TabPane>
      </MpTabs>
    </section>
  );
}
