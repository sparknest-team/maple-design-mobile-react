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
          aria-label="Variant"
          value={variant}
          options={[
            { label: "Line", value: "line" },
            { label: "Card", value: "card" },
            { label: "Outline", value: "outline" },
            { label: "Plain", value: "plain" },
            { label: "Capsule", value: "capsule" },
            { label: "Enclosed", value: "enclosed" },
          ]}
          onValueChange={next => {
            if (typeof next === "string") setVariant(next as TabsVariant);
          }}
        />
        <MpCheckbox checked={large} onValueChange={next => setLarge(next === true)}>Large size</MpCheckbox>
        <MpCheckbox checked={stretch} onValueChange={next => setStretch(next === true)}>Fill container height</MpCheckbox>
      </div>
      <MpTabs tabListAriaLabel="Delivery progress" variant={variant} size={large ? "lg" : "sm"} justify={stretch} style={{ minHeight: 130 }}>
        <MpTabs.TabPane name="overview" title="Overview">The order is confirmed.</MpTabs.TabPane>
        <MpTabs.TabPane name="tracking" title="Tracking">The parcel has left the warehouse.</MpTabs.TabPane>
        <MpTabs.TabPane name="archived" title="Archived" disabled>This record has been archived.</MpTabs.TabPane>
      </MpTabs>
    </section>
  );
}
