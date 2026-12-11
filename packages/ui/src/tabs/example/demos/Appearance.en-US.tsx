import { useState } from "react";
import type { TabsVariant } from "@maple-design/ui-react/tabs";

export default function Appearance() {
  const [variant, setVariant] = useState<TabsVariant>("line");
  const [large, setLarge] = useState(false);
  const [stretch, setStretch] = useState(false);
  return (
    <section>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <label>Variant <select value={variant} onChange={event => setVariant(event.currentTarget.value as TabsVariant)}>
          <option value="line">Line</option><option value="card">Card</option>
          <option value="outline">Outline</option><option value="plain">Plain</option>
          <option value="capsule">Capsule</option><option value="enclosed">Enclosed</option>
        </select></label>
        <label><input type="checkbox" checked={large} onChange={event => setLarge(event.currentTarget.checked)} /> Large size</label>
        <label><input type="checkbox" checked={stretch} onChange={event => setStretch(event.currentTarget.checked)} /> Fill container height</label>
      </div>
      <MpTabs tabListAriaLabel="Delivery progress" variant={variant} size={large ? "lg" : "sm"} justify={stretch} style={{ minHeight: 130 }}>
        <MpTabs.TabPane name="overview" title="Overview">The order is confirmed.</MpTabs.TabPane>
        <MpTabs.TabPane name="tracking" title="Tracking">The parcel has left the warehouse.</MpTabs.TabPane>
        <MpTabs.TabPane name="archived" title="Archived" disabled>This record has been archived.</MpTabs.TabPane>
      </MpTabs>
    </section>
  );
}
