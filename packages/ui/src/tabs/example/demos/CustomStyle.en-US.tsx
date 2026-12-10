export default function CustomStyle() {
  return (
    <MpTabs tabListAriaLabel="Delivery progress" variant="outline"
      itemStyle={{ padding: 16 }} itemWrapperStyle={{ border: "1px solid #a8b4c0", borderRadius: 8 }}
      tabStyle={{ fontWeight: 600 }}>
      <MpTabs.TabPane name="overview" title="Overview">The order is confirmed.</MpTabs.TabPane>
        <MpTabs.TabPane name="tracking" title="Tracking">The parcel has left the warehouse.</MpTabs.TabPane>
    </MpTabs>
  );
}
