import { useState } from "react";

export default function Position() {
  const [vertical, setVertical] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [contentFirst, setContentFirst] = useState(false);
  const nav = <MpTabs.TabsNavs key="navigation" aria-label="配送进度">
    <MpTabs.TabNav name="overview" title="概览" />
    <MpTabs.TabNav name="tracking" title="物流" />
  </MpTabs.TabsNavs>;
  const items = <MpTabs.TabsItems key="content">
    <MpTabs.TabItem name="overview">订单已确认。</MpTabs.TabItem>
    <MpTabs.TabItem name="tracking">包裹已从仓库发出。</MpTabs.TabItem>
  </MpTabs.TabsItems>;
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <label><input type="checkbox" checked={vertical} onChange={event => setVertical(event.currentTarget.checked)} /> 纵向导航</label>
        <label><input type="checkbox" checked={reverse} onChange={event => setReverse(event.currentTarget.checked)} /> 翻转指示器位置</label>
        <label><input type="checkbox" checked={contentFirst} onChange={event => setContentFirst(event.currentTarget.checked)} /> 正文放在导航前</label>
      </div>
      <MpTabs orientation={vertical ? "vertical" : "horizontal"} indicatorPosition={reverse ? "reverse" : "normal"}>
        {contentFirst ? [items, nav] : [nav, items]}
      </MpTabs>
    </section>
  );
}
