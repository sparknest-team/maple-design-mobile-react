import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function Scrollable() {
  const [value, setValue] = useState<TabsName>("overview");
  const [allowSwipe, setAllowSwipe] = useState(true);
  const stages = [
    ["overview", "概览", "订单已确认。"],
    ["archived", "已归档", "该记录已归档。"],
    ["tracking", "物流", "包裹已从仓库发出。"],
    ["route", "运输路线", "包裹正在转运。"],
    ["arrival", "预计到达", "预计明天下午送达。"],
    ["return", "退换规则", "签收后可以申请退货。"],
  ];
  return (
    <section>
      <label><input type="checkbox" checked={allowSwipe} onChange={event => setAllowSwipe(event.currentTarget.checked)} /> 允许滑动切换正文</label>
      <MpTabs value={value} onChange={setValue} swipeable scrollButtons={false} scrollPosition="center"
        style={{ width: 300, maxWidth: "100%" }}>
        <MpTabs.TabsNavs aria-label="配送进度">
          {stages.map(([name, title]) => <MpTabs.TabNav key={name} name={name} title={title} disabled={name === "archived"} />)}
        </MpTabs.TabsNavs>
        <MpTabs.TabsItems onTouchStart={event => { if (!allowSwipe) event.preventDefault(); }}>
          {stages.map(([name, , text]) => <MpTabs.TabItem key={name} name={name}>{text}</MpTabs.TabItem>)}
        </MpTabs.TabsItems>
      </MpTabs>
    </section>
  );
}
