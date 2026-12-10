import type { TabsVariant } from "@maple-design/ui-react/tabs";

export default function Variants() {
  const variants: [TabsVariant, string][] = [
    ["line", "Line"], ["card", "Card"], ["outline", "Outline"],
    ["plain", "Plain"], ["capsule", "Capsule"], ["enclosed", "Enclosed"],
  ];
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {variants.map(([variant, label]) => (
        <MpTabs key={variant} tabListAriaLabel={label} variant={variant}>
          <MpTabs.TabPane name="overview" title="Overview">The order is confirmed.</MpTabs.TabPane>
          <MpTabs.TabPane name="tracking" title="Tracking">The parcel has left the warehouse.</MpTabs.TabPane>
        </MpTabs>
      ))}
    </div>
  );
}
