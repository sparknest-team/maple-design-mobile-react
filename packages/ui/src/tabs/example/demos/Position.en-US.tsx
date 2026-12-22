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
        <MpCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>Vertical navigation</MpCheckbox>
        <MpCheckbox checked={reverse} onValueChange={next => setReverse(next === true)}>Reverse indicator position</MpCheckbox>
        <MpCheckbox checked={contentFirst} onValueChange={next => setContentFirst(next === true)}>Place content before navigation</MpCheckbox>
      </div>
      <MpTabs orientation={vertical ? "vertical" : "horizontal"} indicatorPosition={reverse ? "reverse" : "normal"}>
        {contentFirst ? [items, nav] : [nav, items]}
      </MpTabs>
    </section>
  );
}
