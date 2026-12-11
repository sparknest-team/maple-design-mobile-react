import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function Navigation() {
  const [value, setValue] = useState<TabsName>("overview");
  return (
    <section>
      <MpTabs value={value} onChange={setValue} activationMode="manual">
        <MpTabs.TabsNavs aria-label="Delivery progress">
          <MpTabs.TabNav name="overview" title="Overview" />
          <MpTabs.TabNav name="archived" title="Archived" disabled />
          <MpTabs.TabNav name="tracking" title="Tracking" />
        </MpTabs.TabsNavs>
      </MpTabs>
      <p role="status">{value === "overview" ? "Overview selected" : "Tracking selected"}</p>
    </section>
  );
}
