import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function Navigation() {
  const [value, setValue] = useState<TabsName>("overview");
  return (
    <section>
      <MpTabs value={value} onChange={setValue} activationMode="manual">
        <MpTabs.TabsNavs aria-label="配送进度">
          <MpTabs.TabNav name="overview" title="概览" />
          <MpTabs.TabNav name="archived" title="已归档" disabled />
          <MpTabs.TabNav name="tracking" title="物流" />
        </MpTabs.TabsNavs>
      </MpTabs>
      <p role="status">{value === "overview" ? "已选中概览" : "已选中物流"}</p>
    </section>
  );
}
