export default function CustomStyle() {
  return (
    <MpTabs tabListAriaLabel="配送进度" variant="outline"
      itemStyle={{ padding: 16 }} itemWrapperStyle={{ border: "1px solid #a8b4c0", borderRadius: 8 }}
      tabStyle={{ fontWeight: 600 }}>
      <MpTabs.TabPane name="overview" title="概览">订单已确认。</MpTabs.TabPane>
        <MpTabs.TabPane name="tracking" title="物流">包裹已从仓库发出。</MpTabs.TabPane>
    </MpTabs>
  );
}
