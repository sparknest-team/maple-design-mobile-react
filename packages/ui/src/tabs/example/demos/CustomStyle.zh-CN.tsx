export default function CustomStyle() {
  return (
    <MpTabs
      defaultValue="overview"
      itemClass="custom-tab-content"
      itemStyle={{ padding: "16px" }}
      itemWrapperClass="custom-tab-panel"
      itemWrapperStyle={{ border: "1px solid currentColor", borderRadius: "8px" }}
      tabClass="custom-tab-label"
      tabStyle={{ borderRadius: "8px" }}
    >
      <MpTabsNavs style={{ paddingInline: 0 }}>
        <MpTabNav name="overview" title="概览" />
        <MpTabNav name="details" title="详情" />
      </MpTabsNavs>
      <MpTabsItems>
        <MpTabItem name="overview">统一设置导航、内容和内容外层样式。</MpTabItem>
        <MpTabItem name="details">自定义类名保留内置选中状态，样式支持响应式更新。</MpTabItem>
      </MpTabsItems>
    </MpTabs>
  );
}
