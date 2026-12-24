import { useState } from "react";
import type { TabsIndicatorPosition } from "@maple-design/ui-react/tabs";

const orientations = ["horizontal", "vertical"] as const;
const positions: TabsIndicatorPosition[] = ["normal", "reverse"];

export default function Position() {
  const [orientation, setOrientation] = useState<(typeof orientations)[number]>("horizontal");
  const [indicatorPosition, setIndicatorPosition] = useState<TabsIndicatorPosition>("normal");
  const [componentOrder, setComponentOrder] = useState<"nav-first" | "items-first">("nav-first");

  const navs = (
    <MpTabsNavs key="navs" aria-label="Direction example">
      <MpTabNav name="first" title="First" />
      <MpTabNav name="second" title="Second" />
      <MpTabNav name="third" title="Third" />
    </MpTabsNavs>
  );

  const items = (
    <MpTabsItems key="items">
      <MpTabItem name="first">First panel</MpTabItem>
      <MpTabItem name="second">Second panel</MpTabItem>
      <MpTabItem name="third">Third panel</MpTabItem>
    </MpTabsItems>
  );

  return (
    <>
      <div style={{ display: "grid", gap: 12, marginBottom: 16 }}>
        <div style={{ display: "grid", gap: 12 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>Orientation</span>
          <MpRadioGroup
            aria-label="Orientation"
            value={orientation}
            options={[...orientations]}
            onValueChange={next => setOrientation(next as (typeof orientations)[number])}
          />
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>Indicator</span>
          <MpRadioGroup
            aria-label="Indicator"
            value={indicatorPosition}
            options={positions}
            onValueChange={next => setIndicatorPosition(next as TabsIndicatorPosition)}
          />
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>Component order</span>
          <MpRadioGroup
            aria-label="Component order"
            value={componentOrder}
            options={[
              { label: "TabsNavs → TabsItems", value: "nav-first" },
              { label: "TabsItems → TabsNavs", value: "items-first" },
            ]}
            onValueChange={next => setComponentOrder(next as "nav-first" | "items-first")}
          />
        </div>
      </div>
      <MpTabs orientation={orientation} indicatorPosition={indicatorPosition} defaultValue="first">
        {componentOrder === "items-first" ? [items, navs] : [navs, items]}
      </MpTabs>
    </>
  );
}
