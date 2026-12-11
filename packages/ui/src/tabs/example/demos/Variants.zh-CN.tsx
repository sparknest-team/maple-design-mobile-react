import type { TabsVariant } from "@maple-design/ui-react/tabs";

export default function Variants() {
  const variants: [TabsVariant, string][] = [
    ["line", "线条"], ["card", "卡片"], ["outline", "描边"],
    ["plain", "简洁"], ["capsule", "胶囊"], ["enclosed", "围合"],
  ];
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {variants.map(([variant, label]) => (
        <MpTabs key={variant} tabListAriaLabel={label} variant={variant}>
          <MpTabs.TabPane name="overview" title="概览">订单已确认。</MpTabs.TabPane>
          <MpTabs.TabPane name="tracking" title="物流">包裹已从仓库发出。</MpTabs.TabPane>
        </MpTabs>
      ))}
    </div>
  );
}
