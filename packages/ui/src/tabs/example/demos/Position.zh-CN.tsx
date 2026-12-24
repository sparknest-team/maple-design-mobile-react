import { useState } from "react";
import type { TabsIndicatorPosition } from "@maple-design/ui-react/tabs";

const orientations = ["horizontal", "vertical"] as const;
const positions: TabsIndicatorPosition[] = ["normal", "reverse"];

export default function Position() {
  const [orientation, setOrientation] = useState<(typeof orientations)[number]>("horizontal");
  const [indicatorPosition, setIndicatorPosition] = useState<TabsIndicatorPosition>("normal");
  const [componentOrder, setComponentOrder] = useState<"nav-first" | "items-first">("nav-first");

  const navs = (
    <MpTabsNavs key="navs" aria-label="方向示例">
      <MpTabNav name="first" title="第一个" />
      <MpTabNav name="second" title="第二个" />
      <MpTabNav name="third" title="第三个" />
    </MpTabsNavs>
  );

  const items = (
    <MpTabsItems key="items">
      <MpTabItem name="first">第一个面板</MpTabItem>
      <MpTabItem name="second">第二个面板</MpTabItem>
      <MpTabItem name="third">第三个面板</MpTabItem>
    </MpTabsItems>
  );

  return (
    <>
      <div style={{ display: "grid", gap: 12, marginBottom: 16 }}>
        <div style={{ display: "grid", gap: 12 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>排列方向</span>
          <MpRadioGroup
            aria-label="排列方向"
            value={orientation}
            options={[...orientations]}
            onValueChange={next => setOrientation(next as (typeof orientations)[number])}
          />
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>指示器位置</span>
          <MpRadioGroup
            aria-label="指示器位置"
            value={indicatorPosition}
            options={positions}
            onValueChange={next => setIndicatorPosition(next as TabsIndicatorPosition)}
          />
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>组件顺序</span>
          <MpRadioGroup
            aria-label="组件顺序"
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
