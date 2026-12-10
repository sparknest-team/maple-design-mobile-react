export default function Icons() {
  return (
    <MpTabs>
      <MpTabs.TabsNavs aria-label="配送进度" prefix={<span>运单</span>} suffix={<span>示例记录</span>}>
        <MpTabs.TabNav name="overview" title="概览" icon={<span aria-hidden="true">◉</span>} itemVertical />
        <MpTabs.TabNav name="tracking" title="物流" icon={<span aria-hidden="true">➜</span>} itemVertical />
      </MpTabs.TabsNavs>
      <MpTabs.TabsItems>
        <MpTabs.TabItem name="overview">订单已确认。</MpTabs.TabItem>
        <MpTabs.TabItem name="tracking">包裹已从仓库发出。</MpTabs.TabItem>
      </MpTabs.TabsItems>
    </MpTabs>
  );
}
