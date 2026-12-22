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
        <MpCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>纵向导航</MpCheckbox>
        <MpCheckbox checked={reverse} onValueChange={next => setReverse(next === true)}>翻转指示器位置</MpCheckbox>
        <MpCheckbox checked={contentFirst} onValueChange={next => setContentFirst(next === true)}>正文放在导航前</MpCheckbox>
      </div>
      <MpTabs orientation={vertical ? "vertical" : "horizontal"} indicatorPosition={reverse ? "reverse" : "normal"}>
        {contentFirst ? [items, nav] : [nav, items]}
      </MpTabs>
    </section>
  );
}
