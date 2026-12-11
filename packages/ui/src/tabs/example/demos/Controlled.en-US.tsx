import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function Controlled() {
  const [value, setValue] = useState<TabsName>("overview");
  const [allowChange, setAllowChange] = useState(true);
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <button type="button" onClick={() => setValue("tracking")}>Open tracking</button>
        <label><input type="checkbox" checked={allowChange} onChange={event => setAllowChange(event.currentTarget.checked)} /> Accept tab selection requests</label>
      </div>
      <MpTabs tabListAriaLabel="Delivery progress" value={value} onChange={name => { if (allowChange) setValue(name); }}>
        <MpTabs.TabPane name="overview" title="Overview">The order is confirmed.</MpTabs.TabPane>
        <MpTabs.TabPane name="tracking" title="Tracking">The parcel has left the warehouse.</MpTabs.TabPane>
      </MpTabs>
    </section>
  );
}
