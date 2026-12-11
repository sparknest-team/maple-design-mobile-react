import { useState } from "react";

export default function Position() {
  const [vertical, setVertical] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [contentFirst, setContentFirst] = useState(false);
  const nav = <MpTabs.TabsNavs key="navigation" aria-label="Delivery progress">
    <MpTabs.TabNav name="overview" title="Overview" />
    <MpTabs.TabNav name="tracking" title="Tracking" />
  </MpTabs.TabsNavs>;
  const items = <MpTabs.TabsItems key="content">
    <MpTabs.TabItem name="overview">The order is confirmed.</MpTabs.TabItem>
    <MpTabs.TabItem name="tracking">The parcel has left the warehouse.</MpTabs.TabItem>
  </MpTabs.TabsItems>;
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <label><input type="checkbox" checked={vertical} onChange={event => setVertical(event.currentTarget.checked)} /> Vertical navigation</label>
        <label><input type="checkbox" checked={reverse} onChange={event => setReverse(event.currentTarget.checked)} /> Reverse indicator position</label>
        <label><input type="checkbox" checked={contentFirst} onChange={event => setContentFirst(event.currentTarget.checked)} /> Place content before navigation</label>
      </div>
      <MpTabs orientation={vertical ? "vertical" : "horizontal"} indicatorPosition={reverse ? "reverse" : "normal"}>
        {contentFirst ? [items, nav] : [nav, items]}
      </MpTabs>
    </section>
  );
}
