export default function Icons() {
  return (
    <MpTabs>
      <MpTabs.TabsNavs aria-label="Delivery progress" prefix={<span>Shipment</span>} suffix={<span>Sample record</span>}>
        <MpTabs.TabNav name="overview" title="Overview" icon={<span aria-hidden="true">◉</span>} itemVertical />
        <MpTabs.TabNav name="tracking" title="Tracking" icon={<span aria-hidden="true">➜</span>} itemVertical />
      </MpTabs.TabsNavs>
      <MpTabs.TabsItems>
        <MpTabs.TabItem name="overview">The order is confirmed.</MpTabs.TabItem>
        <MpTabs.TabItem name="tracking">The parcel has left the warehouse.</MpTabs.TabItem>
      </MpTabs.TabsItems>
    </MpTabs>
  );
}
